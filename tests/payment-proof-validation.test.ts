import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import {
  parseAndValidateImageDataUrl,
  evaluateReceiptAnalysis,
  validateAndStorePaymentProof,
  MAX_PROOF_FILE_SIZE_BYTES,
  AiVisionReceiptAnalysis,
} from '../server/proofValidator.js';

let passed = 0;
let failed = 0;

async function runTest(name: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    console.log(`✅ [PASS] ${name}`);
    passed++;
  } catch (err: any) {
    console.error(`❌ [FAIL] ${name}: ${err?.message || err}`);
    failed++;
  }
}

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makePngChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

/**
 * Generate a real, valid, non-trivial PNG buffer of given dimensions.
 */
function createValidPngDataUrl(width = 200, height = 200, seed = 1): string {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  // Build noisy scanlines so compressed size > 1500 bytes (not treated as blank)
  const rawRows: Buffer[] = [];
  for (let y = 0; y < height; y++) {
    const row = Buffer.alloc(1 + width * 3);
    row[0] = 0; // filter none
    for (let x = 0; x < width; x++) {
      const idx = 1 + x * 3;
      row[idx] = (x * 13 + y * 7 + seed * 31) & 0xff;
      row[idx + 1] = (x * 5 + y * 17 + seed * 19) & 0xff;
      row[idx + 2] = (x * 23 + y * 3 + seed * 11) & 0xff;
    }
    rawRows.push(row);
  }
  const idatData = zlib.deflateSync(Buffer.concat(rawRows));
  const pngBuf = Buffer.concat([
    sig,
    makePngChunk('IHDR', ihdr),
    makePngChunk('IDAT', idatData),
    makePngChunk('IEND', Buffer.alloc(0)),
  ]);
  return `data:image/png;base64,${pngBuf.toString('base64')}`;
}

/**
 * Generate a minimal valid JPEG buffer with SOF0 dimensions.
 */
function createValidJpegDataUrl(width = 300, height = 400): string {
  const soi = Buffer.from([0xff, 0xd8]);
  const app0 = Buffer.from([
    0xff, 0xe0, 0x00, 0x10,
    0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00,
  ]);
  const sof0 = Buffer.alloc(13);
  sof0[0] = 0xff;
  sof0[1] = 0xc0;
  sof0.writeUInt16BE(11, 2);
  sof0[4] = 8;
  sof0.writeUInt16BE(height, 5);
  sof0.writeUInt16BE(width, 7);
  sof0[9] = 1;
  sof0[10] = 1;
  sof0[11] = 0x11;
  sof0[12] = 0;

  // Pad payload > 1500 bytes before EOI
  const comPayload = Buffer.alloc(1800, 0xab);
  const com = Buffer.alloc(4 + comPayload.length);
  com[0] = 0xff;
  com[1] = 0xfe;
  com.writeUInt16BE(2 + comPayload.length, 2);
  comPayload.copy(com, 4);

  const eoi = Buffer.from([0xff, 0xd9]);
  const jpegBuf = Buffer.concat([soi, app0, sof0, com, eoi]);
  return `data:image/jpeg;base64,${jpegBuf.toString('base64')}`;
}

async function main() {
  console.log('===============================================================');
  console.log('🧪 PENGUJIAN SISTEM VALIDASI BUKTI TRANSFER BUYBITS');
  console.log('===============================================================');

  await runTest('1. Terima file PNG asli dengan dimensi valid', () => {
    const res = parseAndValidateImageDataUrl(createValidPngDataUrl(200, 200));
    assert.equal(res.valid, true);
    assert.equal(res.mimeType, 'image/png');
    assert.equal(res.width, 200);
    assert.equal(res.height, 200);
    assert.ok(res.fileHash && res.fileHash.length === 64);
  });

  await runTest('2. Terima file JPEG/JPG asli dengan dimensi valid', () => {
    const res = parseAndValidateImageDataUrl(createValidJpegDataUrl(300, 400));
    assert.equal(res.valid, true);
    assert.equal(res.mimeType, 'image/jpeg');
    assert.equal(res.width, 300);
    assert.equal(res.height, 400);
  });

  await runTest('3. Tolak format non-JPG/PNG (WEBP, PDF, SVG)', () => {
    const webpRes = parseAndValidateImageDataUrl('data:image/webp;base64,UklGRh4AAABXRUJQVlA4');
    assert.equal(webpRes.valid, false);
    const pdfRes = parseAndValidateImageDataUrl('data:application/pdf;base64,JVBERi0xLjQ=');
    assert.equal(pdfRes.valid, false);
  });

  await runTest('4. Tolak file melebihi batas maksimal 5 MB', () => {
    const oversized = Buffer.alloc(MAX_PROOF_FILE_SIZE_BYTES + 1024, 0xff);
    oversized[0] = 0xff;
    oversized[1] = 0xd8;
    oversized[2] = 0xff;
    const res = parseAndValidateImageDataUrl(`data:image/jpeg;base64,${oversized.toString('base64')}`);
    assert.equal(res.valid, false);
    assert.match(res.error || '', /5 MB/i);
  });

  await runTest('5. Tolak file palsu yang ekstensinya diubah menjadi JPG (spoofed text/HTML)', () => {
    const fakeHtml = Buffer.from('<html><body><script>alert(1)</script></body></html>');
    const res = parseAndValidateImageDataUrl(`data:image/jpeg;base64,${fakeHtml.toString('base64')}`);
    assert.equal(res.valid, false);
    assert.match(res.error || '', /bukan gambar|diubah ekstensinya/i);
  });

  await runTest('6. Tolak MIME mismatch (header PNG tetapi isi JPEG)', () => {
    const jpegDataUrl = createValidJpegDataUrl(200, 200);
    const base64Only = jpegDataUrl.split(',')[1];
    const res = parseAndValidateImageDataUrl(`data:image/png;base64,${base64Only}`);
    assert.equal(res.valid, false);
    assert.match(res.error || '', /bukan PNG asli/i);
  });

  await runTest('7. Tolak gambar resolusi terlalu kecil (<100x100)', () => {
    const tinyPng = createValidPngDataUrl(20, 20);
    const res = parseAndValidateImageDataUrl(tinyPng);
    assert.equal(res.valid, false);
    assert.match(res.error || '', /Resolusi gambar terlalu kecil/i);
  });

  await runTest('8. AI Vision tolak gambar tidak relevan (anime, meme, screenshot game, foto pribadi, kosong)', () => {
    const categories: AiVisionReceiptAnalysis['imageCategory'][] = [
      'ANIME',
      'MEME',
      'GAME_SCREENSHOT',
      'SELFIE_OR_PERSONAL',
      'BLANK_OR_SOLID',
      'OTHER_IRRELEVANT',
    ];
    for (const cat of categories) {
      const out = evaluateReceiptAnalysis(
        {
          isPaymentReceipt: false,
          imageCategory: cat,
          transferAmountIdr: null,
          transactionDate: null,
          recipientName: null,
          transactionStatus: 'UNKNOWN',
          confidence: 'HIGH',
          reason: `Terdeteksi ${cat}`,
        },
        110987
      );
      assert.equal(out.accepted, false);
      assert.equal(out.validation.status, 'REJECTED');
    }
  });

  await runTest('9. AI Vision tolak nominal transfer yang tidak sesuai dengan total pesanan', () => {
    const out = evaluateReceiptAnalysis(
      {
        isPaymentReceipt: true,
        imageCategory: 'PAYMENT_RECEIPT',
        transferAmountIdr: 50000,
        transactionDate: '01 Des 2026 06:30',
        recipientName: 'Toko Kelontong',
        transactionStatus: 'SUCCESS',
        confidence: 'HIGH',
        reason: 'Struk BCA terdeteksi Rp50.000',
      },
      110987
    );
    assert.equal(out.accepted, false);
    assert.equal(out.validation.status, 'REJECTED');
    assert.match(out.error || '', /tidak cocok/i);
  });

  await runTest('10. AI Vision tolak bukti dengan status transaksi GAGAL', () => {
    const out = evaluateReceiptAnalysis(
      {
        isPaymentReceipt: true,
        imageCategory: 'PAYMENT_RECEIPT',
        transferAmountIdr: 110987,
        transactionDate: '01 Des 2026 06:30',
        recipientName: 'Toko Kelontong',
        transactionStatus: 'FAILED',
        confidence: 'HIGH',
        reason: 'Transaksi gagal',
      },
      110987
    );
    assert.equal(out.accepted, false);
    assert.match(out.error || '', /GAGAL/i);
  });

  await runTest('11. Bukti valid berkeyakinan tinggi -> AI_VERIFIED_PENDING_ADMIN (tidak pernah auto PAID)', () => {
    const out = evaluateReceiptAnalysis(
      {
        isPaymentReceipt: true,
        imageCategory: 'PAYMENT_RECEIPT',
        transferAmountIdr: 110987,
        transactionDate: '01 Des 2026 06:30',
        recipientName: 'Toko Kelontong',
        transactionStatus: 'SUCCESS',
        confidence: 'HIGH',
        reason: 'Struk valid dan sesuai nominal',
      },
      110987
    );
    assert.equal(out.accepted, true);
    assert.equal(out.validation.status, 'AI_VERIFIED_PENDING_ADMIN');
    assert.equal(out.validation.amountMatchesOrder, true);
  });

  await runTest('12. AI tidak tersedia atau ragu -> arahkan ke MANUAL_REVIEW', () => {
    const fallbackOut = evaluateReceiptAnalysis(null, 110987);
    assert.equal(fallbackOut.accepted, true);
    assert.equal(fallbackOut.validation.status, 'MANUAL_REVIEW');

    const mediumOut = evaluateReceiptAnalysis(
      {
        isPaymentReceipt: true,
        imageCategory: 'PAYMENT_RECEIPT',
        transferAmountIdr: 110987,
        transactionDate: null,
        recipientName: 'Toko Kelontong',
        transactionStatus: 'SUCCESS',
        confidence: 'MEDIUM',
        reason: 'Tanggal agak terpotong',
      },
      110987
    );
    assert.equal(mediumOut.accepted, true);
    assert.equal(mediumOut.validation.status, 'MANUAL_REVIEW');
  });

  await runTest('13. Cegah penggunaan ulang bukti transfer yang sama pada pesanan berbeda (anti-reuse)', async () => {
    const pngDataUrl = createValidPngDataUrl(220, 220, 7);
    const seenHashes = new Map<string, { orderId: string; orderNumber: string }>();

    const first = await validateAndStorePaymentProof({
      orderId: 'ord-001',
      expectedAmountIdr: 110987,
      imageDataUrl: pngDataUrl,
      persistFile: false,
      findDuplicateOrderByHash: (hash, curr) => {
        const entry = seenHashes.get(hash);
        return entry && entry.orderId !== curr ? entry : undefined;
      },
      aiAnalyzer: async () => ({
        isPaymentReceipt: true,
        imageCategory: 'PAYMENT_RECEIPT',
        transferAmountIdr: 110987,
        transactionDate: '01 Des 2026',
        recipientName: 'Toko Kelontong',
        transactionStatus: 'SUCCESS',
        confidence: 'HIGH',
        reason: 'OK',
      }),
    });
    assert.equal(first.accepted, true);
    assert.ok(first.fileHash);
    seenHashes.set(first.fileHash!, { orderId: 'ord-001', orderNumber: 'AIS-000001' });

    const second = await validateAndStorePaymentProof({
      orderId: 'ord-002',
      expectedAmountIdr: 110987,
      imageDataUrl: pngDataUrl,
      persistFile: false,
      findDuplicateOrderByHash: (hash, curr) => {
        const entry = seenHashes.get(hash);
        return entry && entry.orderId !== curr ? entry : undefined;
      },
      aiAnalyzer: async () => ({
        isPaymentReceipt: true,
        imageCategory: 'PAYMENT_RECEIPT',
        transferAmountIdr: 110987,
        transactionDate: '01 Des 2026',
        recipientName: 'Toko Kelontong',
        transactionStatus: 'SUCCESS',
        confidence: 'HIGH',
        reason: 'OK',
      }),
    });
    assert.equal(second.accepted, false);
    assert.equal(second.httpStatus, 409);
    assert.match(second.error || '', /AIS-000001/);
  });

  console.log('===============================================================');
  console.log(`HASIL: ${passed} LULUS, ${failed} GAGAL (Total: ${passed + failed} pengujian)`);
  console.log('===============================================================');
  if (failed > 0) process.exit(1);
}

main();
