import { Order, CartItem, DigitalCredential, InventoryItem } from '../types';
import { ALL_PRODUCTS, convertUsdToIdr, convertIdrToUsd, getFlashSaleCycleInfo } from '../data/products';
import { getActiveExchangeRate } from './currencyService';
import { generateDynamicQRIS } from './qrisEngine';

const STORAGE_KEY_ORDERS = 'buybits_orders_v1';

function getStoredOrders(): Order[] {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ORDERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStoredOrders(orders: Order[]) {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(orders));
  } catch (err) {
    console.error('Failed to save orders to localStorage:', err);
  }
}

export function createCheckoutOrder(params: {
  customerName: string;
  customerEmail: string;
  customerWhatsApp?: string;
  items: CartItem[];
  uniqueCode?: number;
}): { order: Order; qrisPayload: string; finalTotalIdr: number } {
  const { customerName, customerEmail, customerWhatsApp, items, uniqueCode: customUniqueCode } = params;

  // Calculate prices strictly from catalog with IDR as single source of truth
  const cycle = getFlashSaleCycleInfo();
  let baseTotalIdr = 0;
  const validatedItems: CartItem[] = [];

  for (const item of items) {
    const prod = ALL_PRODUCTS.find((p) => p.id === item.product.id) || item.product;
    const isFlashSale = prod.inFlashSaleBatch === cycle.currentBatch;
    const tierPrice = item.product.selectedTier?.price;
    const finalPriceIdr = tierPrice ?? prod.priceIdr ?? convertUsdToIdr(item.finalPriceUsd);
    const finalPriceUsd = convertIdrToUsd(finalPriceIdr);

    baseTotalIdr += finalPriceIdr * item.quantity;
    validatedItems.push({
      product: prod,
      quantity: item.quantity,
      isFlashSale,
      finalPriceUsd,
      finalPriceIdr,
    });
  }

  const currentRate = getActiveExchangeRate();

  // 3-digit unique code at the end of transaction price (e.g. 17.872)
  const uniqueCode =
    customUniqueCode && customUniqueCode >= 100 && customUniqueCode <= 999
      ? customUniqueCode
      : Math.floor(100 + Math.random() * 900);

  const baseThousands = Math.floor(baseTotalIdr / 1000) * 1000;
  const finalTotalIdr = baseThousands + uniqueCode;
  const calculatedTotalUsd = convertIdrToUsd(finalTotalIdr);

  const timestamp = Date.now();
  const orderId = `ord-${timestamp}-${Math.random().toString(36).substring(2, 6)}`;
  const orderNumber = `AIS-${timestamp.toString().slice(-6)}`;
  const expiresAt = new Date(timestamp + 15 * 60 * 1000).toISOString();

  // Generate Dynamic QRIS for this exact nominal
  const qrisPayload = generateDynamicQRIS({
    amount: finalTotalIdr,
    orderId: orderNumber,
    merchantName: 'BUYBITS OFFICIAL',
  });

  const newOrder: Order = {
    id: orderId,
    orderNumber,
    createdAt: new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
    customerName: customerName.trim() || 'Pelanggan Buybits',
    customerEmail: customerEmail.trim().toLowerCase(),
    customerWhatsApp: customerWhatsApp?.trim(),
    items: validatedItems,
    totalUsd: calculatedTotalUsd,
    totalIdr: baseTotalIdr,
    exchangeRate: currentRate,
    uniqueCode,
    finalTotalIdr,
    paymentMethod: 'Dynamic QRIS Realtime',
    status: 'PENDING',
    qrisPayload,
    expiresAt,
  };

  const existing = getStoredOrders();
  existing.unshift(newOrder);
  saveStoredOrders(existing);

  // Sync to server in background with the same orderId & orderNumber
  fetch('/api/orders/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      orderId: newOrder.id,
      orderNumber: newOrder.orderNumber,
      customerName,
      customerEmail,
      customerWhatsApp,
      items: validatedItems,
      uniqueCode,
    }),
  }).catch(() => {});

  return { order: newOrder, qrisPayload, finalTotalIdr };
}

export function fulfillOrder(orderId: string): Order | null {
  const orders = getStoredOrders();
  const order = orders.find((o) => o.id === orderId || o.orderNumber === orderId);
  if (!order) return null;

  const now = new Date().toISOString();
  const credentials: DigitalCredential[] = [];

  // Generate separate credential per item and quantity
  for (const item of order.items) {
    for (let q = 0; q < item.quantity; q++) {
      const isApiKey = item.product.category === 'API';
      const randCode = Math.random().toString(36).substring(2, 7).toUpperCase();
      const duration = item.product.durationBadge || '1 Bulan';
      const expiresAt = duration.toLowerCase().includes('year') || duration.toLowerCase().includes('tahun')
        ? '365 Hari dari sekarang'
        : duration.toLowerCase().includes('3 month')
        ? '90 Hari dari sekarang'
        : '30 Hari dari sekarang';

      const serviceName = item.quantity > 1 ? `${item.product.name} (Akun #${q + 1})` : item.product.name;

      if (isApiKey) {
        credentials.push({
          serviceName,
          productId: item.product.id,
          licenseKey: `sk-proj-${item.product.brand}-${randCode}${Date.now().toString().slice(-6)}`,
          loginUrl: 'https://platform.openai.com/api-keys',
          instructions: 'Salin API Key di atas dan masukkan ke Authorization Bearer header aplikasi Anda.',
          expiresAt,
        });
      } else {
        const loginUrl =
          item.product.brand === 'claude'
            ? 'https://claude.ai/login'
            : item.product.brand === 'chatgpt'
            ? 'https://chatgpt.com/auth/login'
            : item.product.brand === 'cursor'
            ? 'https://cursor.com/login'
            : item.product.brand === 'google'
            ? 'https://gemini.google.com/app'
            : item.product.brand === 'leonardo'
            ? 'https://app.leonardo.ai'
            : item.product.brand === 'deepseek'
            ? 'https://chat.deepseek.com'
            : 'https://kiro.ai/login';

        credentials.push({
          serviceName,
          productId: item.product.id,
          accountEmail: `user.${item.product.brand}.${randCode.toLowerCase()}@buybitsofficial.id`,
          accountPassword: `Pass#${randCode}!2026`,
          loginUrl,
          instructions: 'Akun 100% Private & Legal. Anda dapat langsung login dan mengganti password sendiri.',
          expiresAt,
        });
      }
    }
  }

  order.status = 'FULFILLED';
  order.paidAt = now;
  order.fulfilledAt = now;
  order.transactionId = `tx_qris_${Date.now()}`;
  order.credentials = credentials;

  saveStoredOrders(orders);

  // Sync to server in background
  fetch('/api/admin/simulate-webhook', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderId: order.id, action: 'PAY_AND_FULFILL' }),
  }).catch(() => {});

  return order;
}

export async function submitPaymentProof(
  orderId: string,
  proof: {
    imageUrl: string;
    senderName: string;
    senderBank?: string;
    senderAccount?: string;
    transferAmount?: number;
    notes?: string;
  }
): Promise<Order> {
  const orders = getStoredOrders();
  const order = orders.find((o) => o.id === orderId || o.orderNumber === orderId);
  const targetId = order?.id || orderId;
  const uploadedAt = new Date().toISOString();

  const postProof = () =>
    fetch(`/api/orders/${encodeURIComponent(targetId)}/payment-proof`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: targetId,
        paymentProof: {
          ...proof,
          uploadedAt,
        },
      }),
    });

  let response = await postProof();

  // If backend hasn't received the order yet (e.g. fast upload right after checkout), sync order first
  if (response.status === 404 && order) {
    await fetch('/api/orders/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: order.id,
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerWhatsApp: order.customerWhatsApp,
        items: order.items,
        uniqueCode: order.uniqueCode,
      }),
    });
    response = await postProof();
  }

  let data: any = null;
  try {
    data = await response.json();
  } catch {
    throw new Error('Respons server validasi bukti pembayaran tidak valid.');
  }

  if (!response.ok || !data?.success) {
    throw new Error(data?.error || 'Bukti pembayaran ditolak oleh sistem validasi.');
  }

  const serverOrder: Order = data.order || {
    ...(order as Order),
    paymentProof: {
      ...proof,
      uploadedAt,
    },
  };

  // Never auto-mark as PAID or FULFILLED on proof upload; preserve PENDING status from server
  const updatedOrders = orders.some((o) => o.id === serverOrder.id)
    ? orders.map((o) => (o.id === serverOrder.id ? serverOrder : o))
    : [serverOrder, ...orders];
  saveStoredOrders(updatedOrders);

  return serverOrder;
}

export function lookupOrder(query: string, email?: string): Order | null {
  const orders = getStoredOrders();
  const q = query.trim().toLowerCase();
  const order = orders.find(
    (o) => o.orderNumber.toLowerCase() === q || o.id.toLowerCase() === q
  );

  if (!order) return null;
  return order;
}

export function getAllOrders(): Order[] {
  return getStoredOrders();
}

