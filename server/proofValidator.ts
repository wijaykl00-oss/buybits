import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { PaymentProofValidation } from '../src/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROOFS_DIR = path.join(__dirname, '../data_store/payment_proofs');

export const MAX_PROOF_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_PROOF_MIME_TYPES = ['image/jpeg', 'image/png'] as const;
export type AllowedProofMime = (typeof ALLOWED_PROOF_MIME_TYPES)[number];

export interface ParsedImageResult {
  valid: boolean;
  error?: string;
  mimeType?: AllowedProofMime;
  extension?: 'jpg' | 'png';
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
    // Skip padding 0xFF bytes
    while (offset < buffer.length && buffer[offset] === 0xff) {
      offset++;
    }
    if (offset >= buffer.length) break;

    const marker = buffer[offset];
    offset++;

    // Standalone markers (SOI, EOI, RST0-RST7, TEM)
    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      if (marker === 0xd9) break; // EOI
      continue;
    }

    if (offset + 2 > buffer.length) break;
    const segmentLength = buffer.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > buffer.length) {
      break;
    }

    // SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15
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

    // SOS (Start of Scan) means compressed image data starts
    if (marker === 0xda) {
      break;
    }

    offset += segmentLength;
  }

  if (!width || !height) {
    return { valid: false, error: 'File JPEG tidak memiliki metadata dimensi gambar yang valid.' };
  }

  return { valid: true, width, height };
}

/**
 * Strictly validate data URL format, MIME type, file size (<= 5MB), magic bytes, and dimensions.
 */
export function parseAndValidateImageDataUrl(imageDataUrl: string): ParsedImageResult {
  if (!imageDataUrl || typeof imageDataUrl !== 'string') {
    return { valid: false, error: 'Bukti pembayaran (gambar) wajib diunggah.' };
  }

  const match = /^data:([^;]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(imageDataUrl.trim());
  if (!match) {
    return {
      valid: false,
      error: 'Format unggahan tidak valid. Gunakan file gambar JPG, JPEG, atau PNG.',
    };
  }

  const rawMime = match[1].toLowerCase().trim();
  const normalizedMime: AllowedProofMime | null =
    rawMime === 'image/jpeg' || rawMime === 'image/jpg'
      ? 'image/jpeg'
      : rawMime === 'image/png'
      ? 'image/png'
      : null;

  if (!normalizedMime) {
    return {
      valid: false,
      error: `Format file "${rawMime}" tidak diizinkan. Hanya file JPG, JPEG, dan PNG yang diperbolehkan.`,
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

  // Verify actual binary magic bytes (anti extension/MIME spoofing)
  const isPngMagic =
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47;
  const isJpegMagic =
    buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;

  if (!isPngMagic && !isJpegMagic) {
    return {
      valid: false,
      error: 'File ditolak: isi file bukan gambar JPG/JPEG/PNG asli (kemungkinan file lain yang diubah ekstensinya).',
    };
  }

  if (normalizedMime === 'image/png' && !isPngMagic) {
    return {
      valid: false,
      error: 'File ditolak: header menyatakan PNG tetapi isi file bukan PNG asli.',
    };
  }

  if (normalizedMime === 'image/jpeg' && !isJpegMagic) {
    return {
      valid: false,
      error: 'File ditolak: header menyatakan JPG/JPEG tetapi isi file bukan JPEG asli.',
    };
  }

  const inspection = isPngMagic ? inspectPngBuffer(buffer) : inspectJpegBuffer(buffer);
  if (!inspection.valid || !inspection.width || !inspection.height) {
    return {
      valid: false,
      error: inspection.error || 'Struktur file gambar rusak atau tidak valid.',
    };
  }

  if (inspection.width < 100 || inspection.height < 100) {
    return {
      valid: false,
      error: 'Resolusi gambar terlalu kecil (minimal 100x100 piksel). Unggah screenshot bukti transfer yang jelas.',
    };
  }

  if (inspection.width > 10000 || inspection.height > 10000) {
    return {
      valid: false,
      error: 'Resolusi gambar terlalu besar untuk diproses.',
    };
  }

  // Basic blank/empty image heuristic: extremely tiny compressed payload for large pixel area
  const pixelCount = inspection.width * inspection.height;
  if (buffer.length < 1500 && pixelCount >= 10000) {
    return {
      valid: false,
      error: 'Gambar terdeteksi kosong atau tidak mengandung detail struk pembayaran.',
    };
  }

  const fileHash = crypto.createHash('sha256').update(buffer).digest('hex');

  return {
    valid: true,
    mimeType: normalizedMime,
    extension: isPngMagic ? 'png' : 'jpg',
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
  expectedAmountIdr: number
) => Promise<AiVisionReceiptAnalysis | null>;

/**
 * Call Gemini Vision API to inspect whether the uploaded image is a valid payment receipt.
 * Returns null if GEMINI_API_KEY is not configured or API call fails (caller falls back to manual review).
 */
export async function analyzeReceiptWithGeminiVision(
  buffer: Buffer,
  mimeType: AllowedProofMime,
  expectedAmountIdr: number
): Promise<AiVisionReceiptAnalysis | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = [
      'Anda adalah auditor keamanan pembayaran untuk toko digital Indonesia (BuyBits).',
      'Analisis gambar ini dengan sangat teliti dan tentukan apakah gambar benar-benar merupakan bukti transfer / struk pembayaran digital (QRIS, GoPay, DANA, OVO, ShopeePay, BCA, Mandiri, BRI, BNI, SeaBank, Jago, dll).',
      `Total tagihan pesanan yang diharapkan adalah ${formatIdrPlain(expectedAmountIdr)} (angka bulat: ${Math.round(expectedAmountIdr)}).`,
      '',
      'Klasifikasikan imageCategory:',
      '- PAYMENT_RECEIPT: Struk/screenshot transaksi pembayaran atau transfer bank/e-wallet/QRIS.',
      '- ANIME: Gambar karakter anime, ilustrasi, manga, atau fanart.',
      '- MEME: Meme, stiker, teks lelucon, atau gambar hiburan.',
      '- GAME_SCREENSHOT: Screenshot permainan video/game.',
      '- SELFIE_OR_PERSONAL: Foto wajah, selfie, foto pemandangan, atau foto pribadi.',
      '- BLANK_OR_SOLID: Gambar kosong, satu warna polos, atau blur total tidak terbaca.',
      '- OTHER_IRRELEVANT: Gambar acak lainnya yang bukan bukti transfer.',
      '',
      'Jika PAYMENT_RECEIPT, ekstrak:',
      '- transferAmountIdr: nominal total pembayaran/transfer dalam angka integer Rupiah (contoh: 110987), atau null jika tidak terbaca.',
      '- transactionDate: tanggal/waktu transaksi seperti tertulis di struk, atau null jika tidak terbaca.',
      '- recipientName: nama penerima / merchant (misal "Toko Kelontong", "BuyBits", atau nama tujuan), atau null jika tidak terbaca.',
      '- transactionStatus: SUCCESS (Berhasil/Sukses/Lunas/Pembayaran Berhasil), PENDING (Diproses/Menunggu), FAILED (Gagal/Dibatalkan), atau UNKNOWN.',
      '- confidence: HIGH (jelas & yakin), MEDIUM (agak buram/terpotong), LOW (sangat tidak jelas).',
      '- reason: penjelasan singkat dalam Bahasa Indonesia.',
    ].join('\n');

    const response = await ai.models.generateContent({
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

    const rawText = response.text;
    if (!rawText) return null;
    const parsed = JSON.parse(rawText) as AiVisionReceiptAnalysis;
    return parsed;
  } catch (err) {
    console.warn('[ProofValidator] Gemini Vision error, falling back to manual review:', err);
    return null;
  }
}

const IRRELEVANT_CATEGORY_MESSAGES: Record<string, string> = {
  ANIME: 'Gambar ditolak: terdeteksi gambar anime/ilustrasi, bukan bukti transfer pembayaran.',
  MEME: 'Gambar ditolak: terdeteksi meme/gambar hiburan, bukan bukti transfer pembayaran.',
  GAME_SCREENSHOT: 'Gambar ditolak: terdeteksi screenshot game, bukan bukti transfer pembayaran.',
  SELFIE_OR_PERSONAL: 'Gambar ditolak: terdeteksi foto pribadi/orang/objek, bukan bukti transfer pembayaran.',
  BLANK_OR_SOLID: 'Gambar ditolak: gambar kosong atau tidak terbaca.',
  OTHER_IRRELEVANT: 'Gambar ditolak: gambar tidak terdeteksi sebagai bukti transfer pembayaran yang sah.',
};

/**
 * Evaluate AI Vision analysis against order expectations.
 * Never approves an order as PAID; at most marks it AI_VERIFIED_PENDING_ADMIN or MANUAL_REVIEW.
 */
export function evaluateReceiptAnalysis(
  analysis: AiVisionReceiptAnalysis | null,
  expectedAmountIdr: number
): { accepted: boolean; error?: string; validation: PaymentProofValidation } {
  const checkedAt = new Date().toISOString();

  // If AI Vision is unavailable or errored -> route safely to manual admin review
  if (!analysis) {
    return {
      accepted: true,
      validation: {
        status: 'MANUAL_REVIEW',
        engine: 'HEURISTIC_FALLBACK',
        confidence: 'LOW',
        category: 'UNVERIFIED_IMAGE',
        extractedAmount: null,
        extractedDate: null,
        extractedRecipient: null,
        extractedStatus: 'UNKNOWN',
        amountMatchesOrder: false,
        reason: 'Pemeriksaan AI tidak tersedia; bukti transfer diteruskan untuk pemeriksaan manual admin.',
        checkedAt,
      },
    };
  }

  // Reject irrelevant images (anime, meme, game screenshot, personal photo, blank, random)
  if (!analysis.isPaymentReceipt || analysis.imageCategory !== 'PAYMENT_RECEIPT') {
    const reason =
      IRRELEVANT_CATEGORY_MESSAGES[analysis.imageCategory] ||
      analysis.reason ||
      'Gambar ditolak: bukan bukti transfer pembayaran yang sah.';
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
        extractedStatus: analysis.transactionStatus,
        amountMatchesOrder: false,
        reason,
        checkedAt,
      },
    };
  }

  // Reject failed transactions
  if (analysis.transactionStatus === 'FAILED') {
    const reason = 'Bukti transfer ditolak: status transaksi pada struk menunjukkan GAGAL atau DIBATALKAN.';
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
        extractedStatus: analysis.transactionStatus,
        amountMatchesOrder: false,
        reason,
        checkedAt,
      },
    };
  }

  // Check nominal match if AI extracted an amount
  const hasNumericAmount =
    typeof analysis.transferAmountIdr === 'number' &&
    Number.isFinite(analysis.transferAmountIdr) &&
    analysis.transferAmountIdr > 0;

  const expectedRounded = Math.round(expectedAmountIdr);
  const extractedRounded = hasNumericAmount ? Math.round(analysis.transferAmountIdr!) : null;
  const amountMatchesOrder = extractedRounded !== null && extractedRounded === expectedRounded;

  if (extractedRounded !== null && !amountMatchesOrder) {
    const reason = `Nominal pada bukti transfer (${formatIdrPlain(extractedRounded)}) tidak cocok dengan total tagihan pesanan (${formatIdrPlain(expectedRounded)}).`;
    return {
      accepted: false,
      error: reason,
      validation: {
        status: 'REJECTED',
        engine: 'GEMINI_VISION',
        confidence: analysis.confidence,
        category: analysis.imageCategory,
        extractedAmount: extractedRounded,
        extractedDate: analysis.transactionDate ?? null,
        extractedRecipient: analysis.recipientName ?? null,
        extractedStatus: analysis.transactionStatus,
        amountMatchesOrder: false,
        reason,
        checkedAt,
      },
    };
  }

  const hasDate = Boolean(analysis.transactionDate && analysis.transactionDate.trim());
  const hasRecipient = Boolean(analysis.recipientName && analysis.recipientName.trim());
  const isSuccessStatus = analysis.transactionStatus === 'SUCCESS';
  const fieldCount = [hasNumericAmount, hasDate, hasRecipient, isSuccessStatus].filter(Boolean).length;

  // Very blurry / low confidence with almost no transaction info -> reject and ask for clearer screenshot
  if (analysis.confidence === 'LOW' && fieldCount < 2) {
    const reason =
      'Bukti transfer terlalu buram atau informasi transaksi (nominal, tanggal, penerima, status berhasil) tidak terbaca. Unggah screenshot struk yang lebih jelas.';
    return {
      accepted: false,
      error: reason,
      validation: {
        status: 'REJECTED',
        engine: 'GEMINI_VISION',
        confidence: analysis.confidence,
        category: analysis.imageCategory,
        extractedAmount: extractedRounded,
        extractedDate: analysis.transactionDate ?? null,
        extractedRecipient: analysis.recipientName ?? null,
        extractedStatus: analysis.transactionStatus,
        amountMatchesOrder,
        reason,
        checkedAt,
      },
    };
  }

  // If AI is uncertain or some fields are missing -> route to manual admin review
  if (
    analysis.confidence !== 'HIGH' ||
    !amountMatchesOrder ||
    !hasDate ||
    !hasRecipient ||
    !isSuccessStatus
  ) {
    return {
      accepted: true,
      validation: {
        status: 'MANUAL_REVIEW',
        engine: 'GEMINI_VISION',
        confidence: analysis.confidence,
        category: analysis.imageCategory,
        extractedAmount: extractedRounded,
        extractedDate: analysis.transactionDate ?? null,
        extractedRecipient: analysis.recipientName ?? null,
        extractedStatus: analysis.transactionStatus,
        amountMatchesOrder,
        reason:
          analysis.reason ||
          'Sebagian detail bukti transfer memerlukan pemeriksaan manual oleh admin sebelum pesanan diproses.',
        checkedAt,
      },
    };
  }

  // High confidence & all fields match -> still requires admin/payment verification (NEVER auto-PAID)
  return {
    accepted: true,
    validation: {
      status: 'AI_VERIFIED_PENDING_ADMIN',
      engine: 'GEMINI_VISION',
      confidence: analysis.confidence,
      category: analysis.imageCategory,
      extractedAmount: extractedRounded,
      extractedDate: analysis.transactionDate ?? null,
      extractedRecipient: analysis.recipientName ?? null,
      extractedStatus: analysis.transactionStatus,
      amountMatchesOrder: true,
      reason:
        analysis.reason ||
        'Bukti transfer terbaca valid dan nominal sesuai tagihan. Menunggu verifikasi akhir admin.',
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
  imageDataUrl: string;
  findDuplicateOrderByHash: (fileHash: string, currentOrderId: string) => { orderNumber: string } | undefined;
  aiAnalyzer?: AiAnalyzerFn;
  persistFile?: boolean;
}): Promise<ProofValidationOutcome> {
  const {
    orderId,
    expectedAmountIdr,
    imageDataUrl,
    findDuplicateOrderByHash,
    aiAnalyzer = analyzeReceiptWithGeminiVision,
    persistFile = true,
  } = params;

  // 1. Validate format, MIME, size <= 5MB, magic bytes, dimensions
  const parsed = parseAndValidateImageDataUrl(imageDataUrl);
  if (!parsed.valid || !parsed.buffer || !parsed.mimeType || !parsed.fileHash || !parsed.extension) {
    return {
      accepted: false,
      httpStatus: 400,
      error: parsed.error || 'File bukti transfer tidak valid.',
    };
  }

  // 2. Prevent reuse of identical proof image across different orders
  const duplicateOrder = findDuplicateOrderByHash(parsed.fileHash, orderId);
  if (duplicateOrder) {
    return {
      accepted: false,
      httpStatus: 409,
      error: `Bukti transfer ini sudah pernah digunakan pada pesanan #${duplicateOrder.orderNumber}. Gunakan bukti transfer baru yang sesuai.`,
    };
  }

  // 3. AI Vision / OCR inspection
  const aiAnalysis = await aiAnalyzer(parsed.buffer, parsed.mimeType, expectedAmountIdr);
  const evaluation = evaluateReceiptAnalysis(aiAnalysis, expectedAmountIdr);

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

  // 4. Persist validated image to backend storage directory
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
