import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  PaymentProofValidation,
  PaymentCurrency,
  USDT_BEP20_WALLET_ADDRESS,
} from '../src/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROOFS_DIR = path.join(__dirname, '../data_store/payment_proofs');

export const MAX_PROOF_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_PROOF_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
  'image/gif',
  'image/bmp',
  'image/avif',
] as const;
export type AllowedProofMime = (typeof ALLOWED_PROOF_MIME_TYPES)[number];
export type AllowedProofExtension = 'jpg' | 'png' | 'webp' | 'heic' | 'heif' | 'gif' | 'bmp' | 'avif';
const AI_VISION_TIMEOUT_MS = 12000;

export interface ParsedImageResult {
  valid: boolean;
  error?: string;
  mimeType?: AllowedProofMime;
  extension?: AllowedProofExtension;
  buffer?: Buffer;
  fileSizeBytes?: number;
  width?: number;
  height?: number;
  fileHash?: string;
}

export interface AiVisionReceiptAnalysis {
  isPaymentReceipt: boolean;
  imageCategory:
    | 'PAYMENT_RECEIPT'
    | 'ANIME'
    | 'MEME'
    | 'GAME_SCREENSHOT'
    | 'SELFIE_OR_PERSONAL'
    | 'BLANK_OR_SOLID'
    | 'OTHER_IRRELEVANT';
  transferAmountIdr: number | null;
  transactionDate: string | null;
  recipientName: string | null;
  senderName?: string | null;
  bankOrProvider?: string | null;
  transactionStatus: 'SUCCESS' | 'PENDING' | 'FAILED' | 'UNKNOWN';
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  reason: string;
}

export interface ProofValidationOutcome {
  accepted: boolean;
  httpStatus: number;
  error?: string;
  fileHash?: string;
  mimeType?: AllowedProofMime;
  fileSizeBytes?: number;
  storedFilePath?: string;
  validation?: PaymentProofValidation;
}

function formatIdrPlain(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`;
}

function formatUsdtPlain(amount: number): string {
  return `${Number(amount).toFixed(2)} USDT`;
}

/**
 * Extract PNG dimensions from IHDR chunk and verify PNG magic bytes.
 */
function inspectPngBuffer(buffer: Buffer): { valid: boolean; width?: number; height?: number; error?: string } {
  const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (buffer.length < 24) {
    return { valid: false, error: 'File PNG tidak lengkap atau rusak.' };
  }
  for (let i = 0; i < PNG_SIG.length; i++) {
    if (buffer[i] !== PNG_SIG[i]) {
      return { valid: false, error: 'Signature file bukan PNG asli.' };
    }
  }
  const ihdr = buffer.subarray(12, 16).toString('ascii');
  if (ihdr !== 'IHDR') {
    return { valid: false, error: 'Struktur header PNG (IHDR) tidak valid.' };
  }
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  return { valid: true, width, height };
}

/**
 * Extract JPEG dimensions from SOF marker and verify JPEG magic bytes.
 */
function inspectJpegBuffer(buffer: Buffer): { valid: boolean; width?: number; height?: number; error?: string } {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8 || buffer[2] !== 0xff) {
    return { valid: false, error: 'Signature file bukan JPEG/JPG asli.' };
  }

  let offset = 2;
  let width: number | undefined;
  let height: number | undefined;

  while (offset + 3 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset++;
      continue;
    }
    while (offset < buffer.length && buffer[offset] === 0xff) {
      offset++;
    }
    if (offset >= buffer.length) break;

    const marker = buffer[offset];
    offset++;

    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      if (marker === 0xd9) break;
      continue;
    }

    if (offset + 2 > buffer.length) break;
    const segmentLength = buffer.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > buffer.length) {
      break;
    }

    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);

    if (isSof && offset + 7 <= buffer.length) {
      height = buffer.readUInt16BE(offset + 3);
      width = buffer.readUInt16BE(offset + 5);
      break;
    }

    if (marker === 0xda) {
      break;
    }

    offset += segmentLength;
  }

  if (!width || !height) {
    return { valid: false, error: 'File JPEG rusak atau tidak memiliki dimensi gambar yang valid.' };
  }

  return { valid: true, width, height };
}

function inspectWebpBuffer(buffer: Buffer): { valid: boolean; width?: number; height?: number; error?: string } {
  if (
    buffer.length < 16 ||
    buffer.subarray(0, 4).toString('ascii') !== 'RIFF' ||
    buffer.subarray(8, 12).toString('ascii') !== 'WEBP'
  ) {
    return { valid: false, error: 'Signature file bukan WEBP asli.' };
  }
  const chunkHeader = buffer.subarray(12, 16).toString('ascii');
  if (chunkHeader === 'VP8X' && buffer.length >= 30) {
    const width = 1 + buffer.readUIntLE(24, 3);
    const height = 1 + buffer.readUIntLE(27, 3);
    return { valid: true, width, height };
  }
  if (chunkHeader === 'VP8L' && buffer.length >= 25) {
    const bits = buffer.readUInt32LE(21);
    const width = (bits & 0x3fff) + 1;
    const height = ((bits >> 14) & 0x3fff) + 1;
    return { valid: true, width, height };
  }
  if (chunkHeader === 'VP8 ' && buffer.length >= 30) {
    const width = buffer.readUInt16LE(26) & 0x3fff;
    const height = buffer.readUInt16LE(28) & 0x3fff;
    return { valid: true, width, height };
  }
  return { valid: true };
}

function inspectGifBuffer(buffer: Buffer): { valid: boolean; width?: number; height?: number; error?: string } {
  if (buffer.length < 10) {
    return { valid: false, error: 'File GIF tidak lengkap atau rusak.' };
  }
  const header = buffer.subarray(0, 6).toString('ascii');
  if (header !== 'GIF87a' && header !== 'GIF89a') {
    return { valid: false, error: 'Signature file bukan GIF asli.' };
  }
  const width = buffer.readUInt16LE(6);
  const height = buffer.readUInt16LE(8);
  return { valid: true, width, height };
}

function inspectBmpBuffer(buffer: Buffer): { valid: boolean; width?: number; height?: number; error?: string } {
  if (buffer.length < 26 || buffer[0] !== 0x42 || buffer[1] !== 0x4d) {
    return { valid: false, error: 'Signature file bukan BMP asli.' };
  }
  const width = buffer.readInt32LE(18);
  const height = Math.abs(buffer.readInt32LE(22));
  if (width <= 0 || height <= 0) {
    return { valid: false, error: 'Dimensi gambar BMP tidak valid.' };
  }
  return { valid: true, width, height };
}

function detectIsobmffImage(buffer: Buffer): { mime: 'image/heic' | 'image/heif' | 'image/avif'; ext: 'heic' | 'heif' | 'avif' } | null {
  if (buffer.length < 16 || buffer.subarray(4, 8).toString('ascii') !== 'ftyp') {
    return null;
  }
  const brand = buffer.subarray(8, 12).toString('ascii').toLowerCase();
  if (['avif', 'avis'].includes(brand)) {
    return { mime: 'image/avif', ext: 'avif' };
  }
  if (['heic', 'heix', 'hevc', 'hevx'].includes(brand)) {
    return { mime: 'image/heic', ext: 'heic' };
  }
  if (['mif1', 'msf1', 'heif', 'heis', 'hevs'].includes(brand)) {
    return { mime: 'image/heif', ext: 'heif' };
  }
  return null;
}

const RAW_MIME_MAP: Record<string, AllowedProofMime> = {
  'image/jpeg': 'image/jpeg',
  'image/jpg': 'image/jpeg',
  'image/pjpeg': 'image/jpeg',
  'image/png': 'image/png',
  'image/x-png': 'image/png',
  'image/webp': 'image/webp',
  'image/heic': 'image/heic',
  'image/heif': 'image/heif',
  'image/gif': 'image/gif',
  'image/bmp': 'image/bmp',
  'image/x-ms-bmp': 'image/bmp',
  'image/avif': 'image/avif',
};

/**
 * Validate data URL format, photo MIME type, file size (<= 5MB), and real image magic bytes.
 * Accepts all raster photo/screenshot formats while rejecting spoofed non-images and SVGs.
 */
export function parseAndValidateImageDataUrl(imageDataUrl: string): ParsedImageResult {
  if (!imageDataUrl || typeof imageDataUrl !== 'string') {
    return { valid: false, error: 'Bukti pembayaran (foto/screenshot) wajib diunggah.' };
  }

  const match = /^data:([^;]*);base64,([A-Za-z0-9+/=\s]+)$/.exec(imageDataUrl.trim());
  if (!match) {
    return {
      valid: false,
      error: 'Format unggahan tidak valid. Gunakan file foto atau screenshot transaksi (maksimal 5 MB).',
    };
  }

  const rawMime = match[1].toLowerCase().trim();
  const isGenericBinaryMime = rawMime === '' || rawMime === 'application/octet-stream';
  const normalizedDeclaredMime = RAW_MIME_MAP[rawMime] || null;

  if (!isGenericBinaryMime && !normalizedDeclaredMime) {
    return {
      valid: false,
      error: `Format file "${rawMime}" tidak diizinkan. Hanya file foto/gambar transaksi yang diperbolehkan.`,
    };
  }

  const base64Body = match[2].replace(/\s+/g, '');
  const buffer = Buffer.from(base64Body, 'base64');

  if (!buffer || buffer.length === 0) {
    return { valid: false, error: 'File gambar kosong atau rusak.' };
  }

  if (buffer.length > MAX_PROOF_FILE_SIZE_BYTES) {
    const sizeMb = (buffer.length / (1024 * 1024)).toFixed(2);
    return {
      valid: false,
      error: `Ukuran file (${sizeMb} MB) melebihi batas maksimal 5 MB.`,
    };
  }

  const isPngMagic =
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47;
  const isJpegMagic =
    buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  const isWebpMagic =
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP';
  const isGifMagic =
    buffer.length >= 6 &&
    (buffer.subarray(0, 6).toString('ascii') === 'GIF87a' ||
      buffer.subarray(0, 6).toString('ascii') === 'GIF89a');
  const isBmpMagic = buffer.length >= 26 && buffer[0] === 0x42 && buffer[1] === 0x4d;
  const isobmff = detectIsobmffImage(buffer);

  let detectedMime: AllowedProofMime | null = null;
  let extension: AllowedProofExtension | null = null;
  let inspection: { valid: boolean; width?: number; height?: number; error?: string } = { valid: true };

  if (isPngMagic) {
    detectedMime = 'image/png';
    extension = 'png';
    inspection = inspectPngBuffer(buffer);
  } else if (isJpegMagic) {
    detectedMime = 'image/jpeg';
    extension = 'jpg';
    inspection = inspectJpegBuffer(buffer);
  } else if (isWebpMagic) {
    detectedMime = 'image/webp';
    extension = 'webp';
    inspection = inspectWebpBuffer(buffer);
  } else if (isGifMagic) {
    detectedMime = 'image/gif';
    extension = 'gif';
    inspection = inspectGifBuffer(buffer);
  } else if (isBmpMagic) {
    detectedMime = 'image/bmp';
    extension = 'bmp';
    inspection = inspectBmpBuffer(buffer);
  } else if (isobmff) {
    detectedMime = isobmff.mime;
    extension = isobmff.ext;
    if (buffer.length < 64) {
      inspection = { valid: false, error: 'File gambar HEIC/AVIF terlalu kecil atau rusak.' };
    }
  } else {
    return {
      valid: false,
      error:
        'File ditolak: isi file bukan foto atau gambar asli (kemungkinan dokumen, PDF, atau file lain yang diubah ekstensinya).',
    };
  }

  if (!inspection.valid) {
    return {
      valid: false,
      error: inspection.error || 'Struktur file gambar rusak atau tidak valid.',
    };
  }

  if (inspection.width !== undefined && inspection.height !== undefined) {
    if (inspection.width < 40 || inspection.height < 40) {
      return {
        valid: false,
        error: 'Resolusi gambar terlalu kecil (minimal 40x40 piksel). Unggah foto atau screenshot transaksi yang terlihat.',
      };
    }

    if (inspection.width > 16000 || inspection.height > 16000) {
      return {
        valid: false,
        error: 'Resolusi gambar terlalu besar untuk diproses.',
      };
    }

    const pixelCount = inspection.width * inspection.height;
    if (buffer.length < 500 && pixelCount >= 10000) {
      return {
        valid: false,
        error: 'Gambar terdeteksi kosong atau rusak.',
      };
    }
  }

  const fileHash = crypto.createHash('sha256').update(buffer).digest('hex');

  return {
    valid: true,
    mimeType: detectedMime,
    extension,
    buffer,
    fileSizeBytes: buffer.length,
    width: inspection.width,
    height: inspection.height,
    fileHash,
  };
}

export type AiAnalyzerFn = (
  buffer: Buffer,
  mimeType: AllowedProofMime,
  expectedAmountIdr: number,
  options?: { paymentCurrency?: PaymentCurrency; expectedAmountUsdt?: number }
) => Promise<{ analysis: AiVisionReceiptAnalysis | null; timedOut?: boolean; error?: string }>;

const GEMINI_SUPPORTED_MIMES = new Set<AllowedProofMime>([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]);

/**
 * Call Gemini Vision API with timeout protection to inspect payment receipts flexibly.
 * Tolerates mobile banking, internet banking, e-wallet, QRIS, crypto USDT (BEP20), screenshots, and camera photos.
 */
export async function analyzeReceiptWithGeminiVision(
  buffer: Buffer,
  mimeType: AllowedProofMime,
  expectedAmountIdr: number,
  optionsOrTimeout?:
    | number
    | { timeoutMs?: number; paymentCurrency?: PaymentCurrency; expectedAmountUsdt?: number }
): Promise<{ analysis: AiVisionReceiptAnalysis | null; timedOut?: boolean; error?: string }> {
  const timeoutMs =
    typeof optionsOrTimeout === 'number'
      ? optionsOrTimeout
      : optionsOrTimeout?.timeoutMs ?? AI_VISION_TIMEOUT_MS;
  const paymentCurrency: PaymentCurrency =
    typeof optionsOrTimeout === 'object' && optionsOrTimeout?.paymentCurrency === 'USDT'
      ? 'USDT'
      : 'IDR';
  const expectedAmountUsdt =
    typeof optionsOrTimeout === 'object' ? optionsOrTimeout?.expectedAmountUsdt : undefined;

  if (!GEMINI_SUPPORTED_MIMES.has(mimeType)) {
    return {
      analysis: null,
      error: `Format ${mimeType} dialihkan ke pemeriksaan manual admin.`,
    };
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return { analysis: null, error: 'GEMINI_API_KEY belum dikonfigurasi' };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const isUsdtOrder = paymentCurrency === 'USDT' && (expectedAmountUsdt ?? 0) > 0;
    const prompt = [
      'Anda adalah asisten auditor pembayaran untuk toko digital Indonesia (BuyBits).',
      isUsdtOrder
        ? 'Pesanan ini menggunakan pembayaran CRYPTO USDT (BEP20 / BNB Smart Chain). Periksa gambar ini untuk menentukan apakah ini foto/screenshot bukti transfer USDT dari:'
        : 'Periksa gambar ini untuk menentukan apakah ini bukti transfer / struk pembayaran dari:',
      ...(isUsdtOrder
        ? [
            '- Exchange / Wallet Crypto (Binance, Bybit, OKX, Bitget, Trust Wallet, MetaMask, Tokocrypto, Indodax, Pintu, SafePal, BscScan)',
            `- Tujuan wallet merchant (BEP20): ${USDT_BEP20_WALLET_ADDRESS}`,
            '- Foto/screenshot bukti pengiriman USDT atau konfirmasi transaksi blockchain BSC/BEP20',
          ]
        : [
            '- Mobile banking (BCA, Mandiri, BRI, BNI, BSI, SeaBank, Jago, CIMB, Permata, dll)',
            '- Internet banking',
            '- E-wallet (GoPay, DANA, OVO, ShopeePay, LinkAja)',
            '- QRIS',
            '- Screenshot transaksi atau foto layar/struk dari kamera HP',
          ]),
      '',
      isUsdtOrder
        ? `Total tagihan pesanan: ${formatUsdtPlain(expectedAmountUsdt!)} (setara ~${formatIdrPlain(expectedAmountIdr)}).`
        : `Total tagihan pesanan: ${formatIdrPlain(expectedAmountIdr)} (${Math.round(expectedAmountIdr)}).`,
      '',
      'PENTING (Toleransi Bukti Asli & Filter Ketat Non-Transaksi):',
      '- Berikan toleransi terhadap perbedaan layout aplikasi, font, warna, resolusi rendah, foto kamera agak miring/sedikit buram, atau sebagian teks tidak terbaca.',
      '- Jika gambar tampak seperti foto/screenshot struk atau bukti transaksi pembayaran meski sebagian teks buram atau terpotong, klasifikasikan sebagai PAYMENT_RECEIPT dan isPaymentReceipt=true.',
      '- HANYA terima foto atau screenshot bukti transaksi pembayaran. Tolak (isPaymentReceipt=false) jika gambar BUKAN bukti transaksi (misalnya anime, meme, screenshot game, screenshot aplikasi/website/dashboard biasa, selfie/foto pribadi/pemandangan, gambar kosong polos, dokumen teks non-transfer, atau gambar random lain).',
      '',
      'Ekstrak informasi yang terbaca (isi null jika tidak terbaca jelas, jangan mengarang):',
      isUsdtOrder
        ? '- transferAmountIdr: isi dengan angka jumlah USDT yang ditransfer (boleh desimal, contoh: 12.5 atau 2.41), atau null jika ragu/tidak terbaca.'
        : '- transferAmountIdr: angka integer Rupiah (contoh: 110987), atau null jika ragu/tidak terbaca.',
      '- transactionDate: tanggal/waktu transaksi.',
      '- recipientName: nama penerima/merchant/alamat wallet tujuan jika tersedia.',
      '- senderName: nama/wallet pengirim jika tersedia.',
      isUsdtOrder
        ? '- bankOrProvider: nama wallet/exchange/jaringan (contoh: Binance BEP20, Trust Wallet BSC, Tokocrypto).'
        : '- bankOrProvider: nama bank/e-wallet/QRIS (contoh: BCA, DANA, GoPay, QRIS).',
      '- transactionStatus: SUCCESS (berhasil/sukses/lunas/completed/confirmed), PENDING (processing/confirming), FAILED (gagal/dibatalkan/failed), atau UNKNOWN.',
      '- confidence: HIGH (sangat yakin & jelas), MEDIUM (bukti transfer tetapi agak buram/sebagian teks hilang), LOW (sangat buram/kurang yakin).',
      '- reason: ringkasan singkat dalam Bahasa Indonesia.',
    ].join('\n');

    const timeoutPromise = new Promise<{ timedOut: true }>((resolve) => {
      setTimeout(() => resolve({ timedOut: true }), timeoutMs);
    });

    const apiPromise = ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType,
                data: buffer.toString('base64'),
              },
            },
          ],
        },
      ],
      config: {
        temperature: 0.1,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isPaymentReceipt: { type: Type.BOOLEAN },
            imageCategory: {
              type: Type.STRING,
              enum: [
                'PAYMENT_RECEIPT',
                'ANIME',
                'MEME',
                'GAME_SCREENSHOT',
                'SELFIE_OR_PERSONAL',
                'BLANK_OR_SOLID',
                'OTHER_IRRELEVANT',
              ],
            },
            transferAmountIdr: { type: Type.NUMBER, nullable: true },
            transactionDate: { type: Type.STRING, nullable: true },
            recipientName: { type: Type.STRING, nullable: true },
            senderName: { type: Type.STRING, nullable: true },
            bankOrProvider: { type: Type.STRING, nullable: true },
            transactionStatus: {
              type: Type.STRING,
              enum: ['SUCCESS', 'PENDING', 'FAILED', 'UNKNOWN'],
            },
            confidence: {
              type: Type.STRING,
              enum: ['HIGH', 'MEDIUM', 'LOW'],
            },
            reason: { type: Type.STRING },
          },
          required: [
            'isPaymentReceipt',
            'imageCategory',
            'transactionStatus',
            'confidence',
            'reason',
          ],
        },
      },
    });

    const raced = await Promise.race([apiPromise, timeoutPromise]);
    if ('timedOut' in raced) {
      console.warn('[ProofValidator] Gemini Vision timeout, routing to REVIEW');
      return { analysis: null, timedOut: true, error: 'OCR/AI timeout' };
    }

    const rawText = raced.text;
    if (!rawText) {
      return { analysis: null, error: 'Empty AI response' };
    }

    const parsed = JSON.parse(rawText) as AiVisionReceiptAnalysis;
    return { analysis: parsed };
  } catch (err: any) {
    console.warn('[ProofValidator] Gemini Vision error, routing to REVIEW:', err?.message || err);
    return { analysis: null, error: err?.message || 'AI Vision error' };
  }
}

const IRRELEVANT_CATEGORY_MESSAGES: Record<string, string> = {
  ANIME: 'Gambar ditolak: terdeteksi gambar anime/ilustrasi, bukan bukti transfer pembayaran.',
  MEME: 'Gambar ditolak: terdeteksi meme/gambar hiburan, bukan bukti transfer pembayaran.',
  GAME_SCREENSHOT: 'Gambar ditolak: terdeteksi screenshot game, bukan bukti transfer pembayaran.',
  SELFIE_OR_PERSONAL: 'Gambar ditolak: terdeteksi foto pribadi/orang/objek, bukan bukti transfer pembayaran.',
  BLANK_OR_SOLID: 'Gambar ditolak: gambar kosong atau tidak terbaca.',
  OTHER_IRRELEVANT: 'Gambar ditolak: gambar tidak terdeteksi sebagai bukti transfer pembayaran.',
};

/**
 * Evaluate AI Vision analysis with relaxed tolerance for genuine receipts.
 * Uses 4 statuses: VALID, REVIEW, REJECTED, ERROR.
 * Never marks an order as PAID.
 */
export function evaluateReceiptAnalysis(
  analysisResult: { analysis: AiVisionReceiptAnalysis | null; timedOut?: boolean; error?: string },
  expectedAmountIdr: number,
  options?: { paymentCurrency?: PaymentCurrency; expectedAmountUsdt?: number }
): { accepted: boolean; error?: string; validation: PaymentProofValidation } {
  const checkedAt = new Date().toISOString();
  const { analysis, timedOut } = analysisResult;
  const paymentCurrency: PaymentCurrency =
    options?.paymentCurrency === 'USDT' && (options?.expectedAmountUsdt ?? 0) > 0
      ? 'USDT'
      : 'IDR';
  const expectedAmountUsdt = options?.expectedAmountUsdt ?? 0;

  // 1. If AI is unavailable or timed out -> route safely to REVIEW (never REJECTED)
  if (!analysis) {
    return {
      accepted: true,
      validation: {
        status: 'REVIEW',
        engine: 'HEURISTIC_FALLBACK',
        confidence: 'LOW',
        category: 'UNVERIFIED_IMAGE',
        expectedCurrency: paymentCurrency,
        extractedAmount: null,
        extractedDate: null,
        extractedRecipient: null,
        extractedSender: null,
        extractedBank: null,
        extractedStatus: 'UNKNOWN',
        amountMatchesOrder: false,
        reason: timedOut
          ? 'Pemeriksaan OCR/AI mengalami timeout; bukti transfer diteruskan ke pemeriksaan manual admin.'
          : 'Pemeriksaan AI belum aktif atau mengalami kendala; bukti transfer diteruskan ke pemeriksaan manual admin.',
        checkedAt,
      },
    };
  }

  // 2. Reject clearly irrelevant images (anime, meme, game, personal photo, blank)
  const isStrictIrrelevant = [
    'ANIME',
    'MEME',
    'GAME_SCREENSHOT',
    'SELFIE_OR_PERSONAL',
    'BLANK_OR_SOLID',
  ].includes(analysis.imageCategory);

  if (!analysis.isPaymentReceipt && analysis.imageCategory !== 'PAYMENT_RECEIPT') {
    // If LOW confidence on OTHER_IRRELEVANT (e.g. blurry camera photo), send to REVIEW instead of false-rejecting
    if (analysis.imageCategory === 'OTHER_IRRELEVANT' && analysis.confidence === 'LOW') {
      return {
        accepted: true,
        validation: {
          status: 'REVIEW',
          engine: 'GEMINI_VISION',
          confidence: analysis.confidence,
          category: analysis.imageCategory,
          extractedAmount: analysis.transferAmountIdr ?? null,
          extractedDate: analysis.transactionDate ?? null,
          extractedRecipient: analysis.recipientName ?? null,
          extractedSender: analysis.senderName ?? null,
          extractedBank: analysis.bankOrProvider ?? null,
          extractedStatus: analysis.transactionStatus,
          amountMatchesOrder: false,
          reason:
            'Gambar kurang jelas untuk dipastikan otomatis; diteruskan ke pemeriksaan manual admin.',
          checkedAt,
        },
      };
    }

    if (isStrictIrrelevant || analysis.confidence !== 'LOW') {
      const reason =
        IRRELEVANT_CATEGORY_MESSAGES[analysis.imageCategory] ||
        analysis.reason ||
        'Gambar ditolak: bukan bukti transfer pembayaran.';
      return {
        accepted: false,
        error: reason,
        validation: {
          status: 'REJECTED',
          engine: 'GEMINI_VISION',
          confidence: analysis.confidence,
          category: analysis.imageCategory,
          extractedAmount: analysis.transferAmountIdr ?? null,
          extractedDate: analysis.transactionDate ?? null,
          extractedRecipient: analysis.recipientName ?? null,
          extractedSender: analysis.senderName ?? null,
          extractedBank: analysis.bankOrProvider ?? null,
          extractedStatus: analysis.transactionStatus,
          amountMatchesOrder: false,
          reason,
          checkedAt,
        },
      };
    }
  }

  // 3. Failed transaction status: reject only when AI is confident it's FAILED
  if (analysis.transactionStatus === 'FAILED') {
    if (analysis.confidence === 'HIGH') {
      const reason = 'Bukti transfer ditolak: status transaksi pada struk menunjukkan GAGAL / DIBATALKAN.';
      return {
        accepted: false,
        error: reason,
        validation: {
          status: 'REJECTED',
          engine: 'GEMINI_VISION',
          confidence: analysis.confidence,
          category: analysis.imageCategory,
          extractedAmount: analysis.transferAmountIdr ?? null,
          extractedDate: analysis.transactionDate ?? null,
          extractedRecipient: analysis.recipientName ?? null,
          extractedSender: analysis.senderName ?? null,
          extractedBank: analysis.bankOrProvider ?? null,
          extractedStatus: analysis.transactionStatus,
          amountMatchesOrder: false,
          reason,
          checkedAt,
        },
      };
    }

    return {
      accepted: true,
      validation: {
        status: 'REVIEW',
        engine: 'GEMINI_VISION',
        confidence: analysis.confidence,
        category: analysis.imageCategory,
        extractedAmount: analysis.transferAmountIdr ?? null,
        extractedDate: analysis.transactionDate ?? null,
        extractedRecipient: analysis.recipientName ?? null,
        extractedSender: analysis.senderName ?? null,
        extractedBank: analysis.bankOrProvider ?? null,
        extractedStatus: analysis.transactionStatus,
        amountMatchesOrder: false,
        reason: 'Status transaksi perlu dipastikan manual oleh admin.',
        checkedAt,
      },
    };
  }

  // 4. Nominal comparison (relaxed: only reject if HIGH confidence mismatch)
  const hasNumericAmount =
    typeof analysis.transferAmountIdr === 'number' &&
    Number.isFinite(analysis.transferAmountIdr) &&
    analysis.transferAmountIdr > 0;

  const extractedNormalized = hasNumericAmount
    ? paymentCurrency === 'USDT'
      ? Math.round(analysis.transferAmountIdr! * 100) / 100
      : Math.round(analysis.transferAmountIdr!)
    : null;

  const expectedFormatted =
    paymentCurrency === 'USDT'
      ? formatUsdtPlain(expectedAmountUsdt)
      : formatIdrPlain(Math.round(expectedAmountIdr));

  const extractedFormatted =
    extractedNormalized !== null
      ? paymentCurrency === 'USDT'
        ? formatUsdtPlain(extractedNormalized)
        : formatIdrPlain(extractedNormalized)
      : '';

  const amountMatchesOrder =
    extractedNormalized !== null &&
    (paymentCurrency === 'USDT'
      ? Math.abs(extractedNormalized - expectedAmountUsdt) <= 0.05
      : extractedNormalized === Math.round(expectedAmountIdr));

  if (extractedNormalized !== null && !amountMatchesOrder) {
    if (analysis.confidence === 'HIGH') {
      const reason = `Nominal pada bukti transfer (${extractedFormatted}) tidak sesuai dengan total tagihan pesanan (${expectedFormatted}).`;
      return {
        accepted: false,
        error: reason,
        validation: {
          status: 'REJECTED',
          engine: 'GEMINI_VISION',
          confidence: analysis.confidence,
          category: analysis.imageCategory,
          expectedCurrency: paymentCurrency,
          extractedAmount: extractedNormalized,
          extractedDate: analysis.transactionDate ?? null,
          extractedRecipient: analysis.recipientName ?? null,
          extractedSender: analysis.senderName ?? null,
          extractedBank: analysis.bankOrProvider ?? null,
          extractedStatus: analysis.transactionStatus,
          amountMatchesOrder: false,
          reason,
          checkedAt,
        },
      };
    }

    // Uncertain nominal read -> route to manual review
    return {
      accepted: true,
      validation: {
        status: 'REVIEW',
        engine: 'GEMINI_VISION',
        confidence: analysis.confidence,
        category: analysis.imageCategory,
        expectedCurrency: paymentCurrency,
        extractedAmount: extractedNormalized,
        extractedDate: analysis.transactionDate ?? null,
        extractedRecipient: analysis.recipientName ?? null,
        extractedSender: analysis.senderName ?? null,
        extractedBank: analysis.bankOrProvider ?? null,
        extractedStatus: analysis.transactionStatus,
        amountMatchesOrder: false,
        reason: `OCR membaca nominal ${extractedFormatted} dengan keyakinan ${analysis.confidence}; perlu pemeriksaan manual admin.`,
        checkedAt,
      },
    };
  }

  // 5. If nominal not readable or partial info or MEDIUM/LOW confidence -> REVIEW (never reject genuine blurry receipt)
  const isSuccessStatus = analysis.transactionStatus === 'SUCCESS';
  if (analysis.confidence !== 'HIGH' || !amountMatchesOrder || !isSuccessStatus) {
    return {
      accepted: true,
      validation: {
        status: 'REVIEW',
        engine: 'GEMINI_VISION',
        confidence: analysis.confidence,
        category: analysis.imageCategory,
        expectedCurrency: paymentCurrency,
        extractedAmount: extractedNormalized,
        extractedDate: analysis.transactionDate ?? null,
        extractedRecipient: analysis.recipientName ?? null,
        extractedSender: analysis.senderName ?? null,
        extractedBank: analysis.bankOrProvider ?? null,
        extractedStatus: analysis.transactionStatus,
        amountMatchesOrder,
        reason:
          analysis.reason ||
          'Bukti transfer diterima, namun sebagian informasi memerlukan pemeriksaan manual admin.',
        checkedAt,
      },
    };
  }

  // 6. High confidence, amount matches, transaction SUCCESS -> VALID (still pending admin approval!)
  return {
    accepted: true,
    validation: {
      status: 'VALID',
      engine: 'GEMINI_VISION',
      confidence: analysis.confidence,
      category: analysis.imageCategory,
      expectedCurrency: paymentCurrency,
      extractedAmount: extractedNormalized,
      extractedDate: analysis.transactionDate ?? null,
      extractedRecipient: analysis.recipientName ?? null,
      extractedSender: analysis.senderName ?? null,
      extractedBank: analysis.bankOrProvider ?? null,
      extractedStatus: analysis.transactionStatus,
      amountMatchesOrder: true,
      reason:
        analysis.reason ||
        'Lolos pemeriksaan awal: bukti transfer terbaca jelas dan nominal sesuai tagihan. Menunggu verifikasi admin.',
      checkedAt,
    },
  };
}

/**
 * Full backend validation pipeline for uploaded payment proof.
 */
export async function validateAndStorePaymentProof(params: {
  orderId: string;
  expectedAmountIdr: number;
  expectedAmountUsdt?: number;
  paymentCurrency?: PaymentCurrency;
  imageDataUrl: string;
  findDuplicateOrderByHash: (fileHash: string, currentOrderId: string) => { orderNumber: string } | undefined;
  aiAnalyzer?: AiAnalyzerFn;
  persistFile?: boolean;
}): Promise<ProofValidationOutcome> {
  const {
    orderId,
    expectedAmountIdr,
    expectedAmountUsdt,
    paymentCurrency = 'IDR',
    imageDataUrl,
    findDuplicateOrderByHash,
    aiAnalyzer = analyzeReceiptWithGeminiVision,
    persistFile = true,
  } = params;

  const parsed = parseAndValidateImageDataUrl(imageDataUrl);
  if (!parsed.valid || !parsed.buffer || !parsed.mimeType || !parsed.fileHash || !parsed.extension) {
    return {
      accepted: false,
      httpStatus: 400,
      error: parsed.error || 'File bukti transfer tidak valid.',
      validation: {
        status: 'REJECTED',
        engine: 'HEURISTIC_FALLBACK',
        confidence: 'HIGH',
        category: 'INVALID_FILE',
        amountMatchesOrder: false,
        reason: parsed.error || 'File bukti transfer tidak valid.',
        checkedAt: new Date().toISOString(),
      },
    };
  }

  const duplicateOrder = findDuplicateOrderByHash(parsed.fileHash, orderId);
  if (duplicateOrder) {
    const dupMsg = `Bukti transfer ini sudah pernah digunakan pada pesanan #${duplicateOrder.orderNumber}. Gunakan bukti transfer baru yang sesuai.`;
    return {
      accepted: false,
      httpStatus: 409,
      error: dupMsg,
      validation: {
        status: 'REJECTED',
        engine: 'HEURISTIC_FALLBACK',
        confidence: 'HIGH',
        category: 'DUPLICATE_PROOF',
        amountMatchesOrder: false,
        reason: dupMsg,
        checkedAt: new Date().toISOString(),
      },
    };
  }

  let aiResult: { analysis: AiVisionReceiptAnalysis | null; timedOut?: boolean; error?: string };
  try {
    aiResult = await aiAnalyzer(parsed.buffer, parsed.mimeType, expectedAmountIdr, {
      paymentCurrency,
      expectedAmountUsdt,
    });
  } catch (err: any) {
    aiResult = { analysis: null, error: err?.message || 'AI analyzer exception' };
  }

  const evaluation = evaluateReceiptAnalysis(aiResult, expectedAmountIdr, {
    paymentCurrency,
    expectedAmountUsdt,
  });

  if (!evaluation.accepted) {
    return {
      accepted: false,
      httpStatus: 400,
      error: evaluation.error,
      fileHash: parsed.fileHash,
      mimeType: parsed.mimeType,
      fileSizeBytes: parsed.fileSizeBytes,
      validation: evaluation.validation,
    };
  }

  let storedFilePath: string | undefined;
  if (persistFile) {
    try {
      if (!fs.existsSync(PROOFS_DIR)) {
        fs.mkdirSync(PROOFS_DIR, { recursive: true });
      }
      const safeOrderId = orderId.replace(/[^a-zA-Z0-9_-]/g, '_');
      const fileName = `${safeOrderId}-${Date.now()}.${parsed.extension}`;
      const fullPath = path.join(PROOFS_DIR, fileName);
      fs.writeFileSync(fullPath, parsed.buffer);
      storedFilePath = `data_store/payment_proofs/${fileName}`;
    } catch (err) {
      console.error('[ProofValidator] Failed to persist proof image to disk:', err);
    }
  }

  return {
    accepted: true,
    httpStatus: 200,
    fileHash: parsed.fileHash,
    mimeType: parsed.mimeType,
    fileSizeBytes: parsed.fileSizeBytes,
    storedFilePath,
    validation: evaluation.validation,
  };
}
