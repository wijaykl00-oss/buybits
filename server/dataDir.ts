import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveSeedDataDir(): string {
  const candidates = [
    path.resolve(__dirname, '../data_store'),
    path.resolve(process.cwd(), 'data_store'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(dir)) {
      return dir;
    }
  }
  return candidates[0];
}

export const SEED_DATA_DIR = resolveSeedDataDir();

let cachedWritableDir: string | null = null;

function ensureWritableDir(dir: string): boolean {
  try {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.accessSync(dir, fs.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

/**
 * Returns a writable runtime storage directory.
 * Uses local `data_store/` in Node/dev, and falls back to OS tmpdir on read-only serverless hosts (e.g. Vercel).
 */
export function getWritableDataDir(): string {
  if (cachedWritableDir) {
    return cachedWritableDir;
  }

  const isServerless = Boolean(
    process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.NOW_REGION
  );

  if (!isServerless && ensureWritableDir(SEED_DATA_DIR)) {
    cachedWritableDir = SEED_DATA_DIR;
    return cachedWritableDir;
  }

  const tmpDir = path.join(os.tmpdir(), 'buybits_data_store');
  ensureWritableDir(tmpDir);
  cachedWritableDir = tmpDir;
  return cachedWritableDir;
}

/**
 * Resolves the best path to read a data file: runtime writable file first, else bundled seed file.
 */
export function resolveReadableDataFile(filename: string): string {
  const runtimePath = path.join(getWritableDataDir(), filename);
  if (fs.existsSync(runtimePath)) {
    return runtimePath;
  }

  const seedPath = path.join(SEED_DATA_DIR, filename);
  if (fs.existsSync(seedPath)) {
    return seedPath;
  }

  return runtimePath;
}
