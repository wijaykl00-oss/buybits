import fs from 'fs';
import path from 'path';
import { Order, InventoryItem, Product, AdminAuditLog } from '../src/types.js';
import { ALL_PRODUCTS, USD_TO_IDR_RATE } from '../src/data/products.js';
import { AdminAccountRecord, hashPasswordScrypt } from './adminAuth.js';
import { getWritableDataDir, resolveReadableDataFile } from './dataDir.js';

const DATA_DIR = getWritableDataDir();
const DB_FILE = path.join(DATA_DIR, 'db.json');

export interface DatabaseSchema {
  orders: Order[];
  inventory: InventoryItem[];
  processedWebhooks: {
    transactionId: string;
    orderId: string;
    receivedAt: string;
    amount: number;
  }[];
  admins?: AdminAccountRecord[];
  adminAuditLogs?: AdminAuditLog[];
}

class AsyncMutex {
  private queue: Array<() => void> = [];
  private locked = false;

  async acquire(): Promise<() => void> {
    return new Promise((resolve) => {
      const run = () => {
        this.locked = true;
        resolve(() => {
          this.locked = false;
          const next = this.queue.shift();
          if (next) {
            next();
          }
        });
      };

      if (!this.locked) {
        run();
      } else {
        this.queue.push(run);
      }
    });
  }
}

export const dbMutex = new AsyncMutex();

function createInventoryForProduct(product: Product, now: string, count = 10): InventoryItem[] {
  const items: InventoryItem[] = [];
  const isApiKey = product.category === 'API';

  for (let i = 1; i <= count; i++) {
    const randSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    const numPad = i.toString().padStart(2, '0');

    if (isApiKey) {
      items.push({
        id: `inv-${product.id}-${numPad}`,
        productId: product.id,
        productName: product.name,
        type: 'LICENSE_KEY',
        licenseKey: `sk-proj-${product.brand}-${randSuffix}${Date.now().toString().slice(-6)}`,
        loginUrl: 'https://platform.openai.com/api-keys',
        instructions: 'Salin API Secret Key di atas dan masukkan ke environment variable atau Authorization Bearer Header Anda.',
        status: 'AVAILABLE',
        createdAt: now,
      });
    } else {
      const loginUrl =
        product.brand === 'claude'
          ? 'https://claude.ai/login'
          : product.brand === 'chatgpt'
          ? 'https://chatgpt.com/auth/login'
          : product.brand === 'cursor'
          ? 'https://cursor.com/login'
          : product.brand === 'google'
          ? 'https://gemini.google.com/app'
          : 'https://kiro.ai/login';

      items.push({
        id: `inv-${product.id}-${numPad}`,
        productId: product.id,
        productName: product.name,
        type: 'ACCOUNT',
        accountEmail: `user.${product.brand}.${randSuffix.toLowerCase()}@buybits.id`,
        accountPassword: `Pass#${randSuffix}!2026`,
        loginUrl,
        instructions: 'Akun 100% Legal & Private. Anda dapat langsung login dan mengganti password serta mengaktifkan 2FA sendiri.',
        status: 'AVAILABLE',
        createdAt: now,
      });
    }
  }

  return items;
}

function generateInitialInventory(): InventoryItem[] {
  const now = new Date().toISOString();
  return ALL_PRODUCTS.flatMap((product) => createInventoryForProduct(product, now, 10));
}

export class Database {
  private data: DatabaseSchema;

  constructor() {
    this.data = {
      orders: [],
      inventory: [],
      processedWebhooks: [],
    };
    this.init();
  }

  private init() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }

      const readableDbFile = resolveReadableDataFile('db.json');
      if (fs.existsSync(readableDbFile)) {
        const raw = fs.readFileSync(readableDbFile, 'utf-8');
        this.data = JSON.parse(raw);
        // Ensure inventory exists for all catalog products (including newly added products)
        if (!this.data.inventory || this.data.inventory.length === 0) {
          this.data.inventory = generateInitialInventory();
          this.saveSync();
        } else {
          const existingProductIds = new Set(this.data.inventory.map((it) => it.productId));
          const now = new Date().toISOString();
          const missingItems = ALL_PRODUCTS.filter((p) => !existingProductIds.has(p.id)).flatMap((p) =>
            createInventoryForProduct(p, now, 10)
          );
          if (missingItems.length > 0) {
            this.data.inventory.push(...missingItems);
            this.saveSync();
          }
        }
        // Ensure at least one hashed admin account exists
        if (!this.data.admins || this.data.admins.length === 0) {
          this.data.admins = this.createInitialAdmins();
          this.saveSync();
        }
        if (!this.data.adminAuditLogs) {
          this.data.adminAuditLogs = [];
        }
      } else {
        this.data = {
          orders: [],
          inventory: generateInitialInventory(),
          processedWebhooks: [],
          admins: this.createInitialAdmins(),
          adminAuditLogs: [],
        };
        this.saveSync();
      }
    } catch (err) {
      console.error('[DB] Failed to load database file, creating fresh in-memory DB', err);
      this.data = {
        orders: [],
        inventory: generateInitialInventory(),
        processedWebhooks: [],
        admins: this.createInitialAdmins(),
        adminAuditLogs: [],
      };
    }
  }

  private createInitialAdmins(): AdminAccountRecord[] {
    const username = process.env.ADMIN_USERNAME?.trim() || 'admin';
    const envHash = process.env.ADMIN_PASSWORD_HASH?.trim();
    const envPlain = process.env.ADMIN_PASSWORD?.trim();
    const passwordHash =
      envHash && envHash.startsWith('scrypt$')
        ? envHash
        : hashPasswordScrypt(envPlain || 'BuybitsAdmin#2026');

    if (!envHash && !envPlain) {
      console.warn(
        '[SECURITY] ADMIN_PASSWORD / ADMIN_PASSWORD_HASH belum diset di .env; menggunakan akun admin default (username: "admin") dengan password ter-hash scrypt.'
      );
    }

    return [
      {
        id: 'adm-buybits-001',
        username,
        passwordHash,
        role: 'ADMIN',
        createdAt: new Date().toISOString(),
      },
    ];
  }

  private saveSync() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      // Compact JSON reduces db.json size and synchronous serialization overhead
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data), 'utf-8');
    } catch (err) {
      console.error('[DB] Failed to save database file', err);
    }
  }

  // --- Orders ---
  getOrders(): Order[] {
    return this.data.orders;
  }

  getOrderById(id: string): Order | undefined {
    return this.data.orders.find((o) => o.id === id || o.orderNumber === id);
  }

  findOrderByProofHash(fileHash: string, excludeOrderId?: string): Order | undefined {
    return this.data.orders.find(
      (o) =>
        o.id !== excludeOrderId &&
        o.orderNumber !== excludeOrderId &&
        o.paymentProof?.fileHash === fileHash
    );
  }

  saveOrder(order: Order): void {
    const idx = this.data.orders.findIndex((o) => o.id === order.id);
    if (idx !== -1) {
      this.data.orders[idx] = order;
    } else {
      this.data.orders.unshift(order);
    }
    this.saveSync();
  }

  // --- Inventory ---
  getInventory(): InventoryItem[] {
    return this.data.inventory;
  }

  getAvailableStockForProduct(productId: string): number {
    let count = 0;
    for (const item of this.data.inventory) {
      if (item.productId === productId && item.status === 'AVAILABLE') {
        count++;
      }
    }
    return count;
  }

  /**
   * Single-pass O(M) inventory tally for all products (avoids N*M nested scans on /api/products).
   */
  getAvailableStockMap(): Map<string, number> {
    const map = new Map<string, number>();
    for (const item of this.data.inventory) {
      if (item.status === 'AVAILABLE') {
        map.set(item.productId, (map.get(item.productId) || 0) + 1);
      }
    }
    return map;
  }

  addInventoryItems(newItems: InventoryItem[]): void {
    this.data.inventory.push(...newItems);
    this.saveSync();
  }

  updateInventoryItem(item: InventoryItem): void {
    const idx = this.data.inventory.findIndex((i) => i.id === item.id);
    if (idx !== -1) {
      this.data.inventory[idx] = item;
      this.saveSync();
    }
  }

  // --- Webhooks Idempotency ---
  isWebhookProcessed(transactionId: string): boolean {
    return this.data.processedWebhooks.some(
      (w) => w.transactionId === transactionId
    );
  }

  recordProcessedWebhook(transactionId: string, orderId: string, amount: number): void {
    this.data.processedWebhooks.push({
      transactionId,
      orderId,
      receivedAt: new Date().toISOString(),
      amount,
    });
    this.saveSync();
  }

  // --- Admins & Audit Logs ---
  getAdminByUsername(username: string): AdminAccountRecord | undefined {
    const normalized = username.trim().toLowerCase();
    return (this.data.admins || []).find((a) => a.username.toLowerCase() === normalized);
  }

  addAuditLog(log: AdminAuditLog): void {
    if (!this.data.adminAuditLogs) {
      this.data.adminAuditLogs = [];
    }
    this.data.adminAuditLogs.unshift(log);
    if (this.data.adminAuditLogs.length > 500) {
      this.data.adminAuditLogs = this.data.adminAuditLogs.slice(0, 500);
    }
    this.saveSync();
  }

  getAuditLogs(): AdminAuditLog[] {
    return this.data.adminAuditLogs || [];
  }

  // Reset helper for testing
  resetDb(): void {
    this.data = {
      orders: [],
      inventory: generateInitialInventory(),
      processedWebhooks: [],
      admins: this.createInitialAdmins(),
      adminAuditLogs: [],
    };
    this.saveSync();
  }
}

export const db = new Database();
