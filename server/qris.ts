/**
 * EMVCo Dynamic QRIS Reconstruction Engine (Server-side)
 * 
 * Reconstructs authentic Indonesian Dynamic QRIS with exact order nominal (Tag 54)
 * based on the registered merchant QRIS payload from public/foto/qris.png:
 * Merchant: Toko Kelontong
 * NMID: ID1025428862870
 * Acquirer: COM.GO-JEK.WWW (PT Dompet Anak Bangsa)
 */

export const MERCHANT_STATIC_QRIS =
  '00020101021126610014COM.GO-JEK.WWW01189360091433118405080210G3118405080303UMI51440014ID.CO.QRIS.WWW0215ID10254288628700303UMI5204581253033605802ID5914Toko Kelontong6015JAKARTA SELATAN61051243062070703A016304EA89';

export const MERCHANT_INFO = {
  name: 'Toko Kelontong',
  city: 'JAKARTA SELATAN',
  postalCode: '12430',
  nmid: 'ID1025428862870',
  acquirer: 'COM.GO-JEK.WWW',
  mcc: '5812',
  currency: '360',
};

/**
 * Calculates the CRC16-CCITT checksum for EMVCo QR code string.
 * Polynomial: 0x1021, Initial Value: 0xFFFF
 */
export function calculateCRC16(data: string): string {
  let crc = 0xffff;
  for (let i = 0; i < data.length; i++) {
    crc ^= data.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Helper to format EMVCo Tag-Length-Value
 */
export function formatTLV(tag: string, value: string): string {
  const length = value.length.toString().padStart(2, '0');
  return `${tag}${length}${value}`;
}

/**
 * Parses an EMVCo TLV string into a key-value Map
 */
export function parseTLV(str: string): Map<string, string> {
  const map = new Map<string, string>();
  let i = 0;
  while (i < str.length) {
    const tag = str.substr(i, 2);
    const lenStr = str.substr(i + 2, 2);
    const len = parseInt(lenStr, 10);
    if (isNaN(len) || i + 4 + len > str.length) break;
    const val = str.substr(i + 4, len);
    map.set(tag, val);
    i += 4 + len;
  }
  return map;
}

export interface DynamicQrisOptions {
  amount: number;
  orderId?: string;
  merchantName?: string;
  merchantCity?: string;
  merchantNmid?: string;
  postalCode?: string;
  baseStaticQris?: string;
}

/**
 * Generates an official Indonesian Dynamic QRIS string with the exact transaction amount
 * using authentic merchant payload reconstruction.
 */
export function generateDynamicQRIS(options: DynamicQrisOptions): string {
  const { amount, orderId, baseStaticQris = MERCHANT_STATIC_QRIS } = options;

  if (!amount || amount <= 0) {
    throw new Error('Nominal transaksi harus lebih besar dari 0');
  }

  // Strip Tag 63 (CRC) if present
  let clean = baseStaticQris.trim();
  const crcIdx = clean.lastIndexOf('6304');
  if (crcIdx !== -1) {
    clean = clean.substring(0, crcIdx);
  }

  const tlv = parseTLV(clean);

  // 1. Point of Initiation Method: 11 (Static) -> 12 (Dynamic)
  tlv.set('01', '12');

  // 2. Exact transaction amount in Tag 54
  const formattedAmount = Math.round(amount).toString();
  tlv.set('54', formattedAmount);

  // 3. Additional Data Field (Tag 62) with Order ID
  if (orderId) {
    const existingTag62 = tlv.get('62') || '';
    let terminalSubtag = '';
    const tMatch = existingTag62.match(/07\d{2}[A-Za-z0-9_-]+/);
    if (tMatch) {
      terminalSubtag = tMatch[0];
    } else {
      terminalSubtag = formatTLV('07', 'A01');
    }

    const cleanOrderId = orderId.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 25);
    const orderSubtag = formatTLV('01', cleanOrderId);
    tlv.set('62', orderSubtag + terminalSubtag);
  }

  // 4. Assemble EMVCo MPM tags in strictly ordered sequence
  const standardOrder = ['00', '01', '26', '51', '52', '53', '54', '58', '59', '60', '61', '62'];
  let payload = '';

  for (const tag of standardOrder) {
    if (tlv.has(tag)) {
      payload += formatTLV(tag, tlv.get(tag)!);
    }
  }

  for (const [tag, val] of tlv.entries()) {
    if (!standardOrder.includes(tag) && tag !== '63') {
      payload += formatTLV(tag, val);
    }
  }

  // 5. Append Tag 63 with CRC16-CCITT
  const payloadWithCrcTag = payload + '6304';
  const checksum = calculateCRC16(payloadWithCrcTag);

  return payloadWithCrcTag + checksum;
}

/**
 * Backward-compatible alias for converting static QRIS to dynamic QRIS
 */
export function convertStaticToDynamicQris(staticQris: string, amount: number, orderId?: string): string {
  return generateDynamicQRIS({
    amount,
    orderId,
    baseStaticQris: staticQris || MERCHANT_STATIC_QRIS,
  });
}

/**
 * Decodes and validates any EMVCo QRIS string
 */
export function decodeAndValidateQRIS(qrisString: string): {
  isValid: boolean;
  crcMatch: boolean;
  pointOfInitiation: 'STATIC' | 'DYNAMIC' | 'UNKNOWN';
  amount?: number;
  orderId?: string;
  merchantName?: string;
  merchantCity?: string;
  nmid?: string;
  expectedCrc: string;
  actualCrc: string;
} {
  const clean = qrisString.trim();
  const crcIdx = clean.lastIndexOf('6304');

  if (crcIdx === -1 || clean.length < crcIdx + 8) {
    return {
      isValid: false,
      crcMatch: false,
      pointOfInitiation: 'UNKNOWN',
      expectedCrc: '',
      actualCrc: '',
    };
  }

  const payloadToCrcTag = clean.substring(0, crcIdx + 4);
  const actualCrc = clean.substring(crcIdx + 4, crcIdx + 8).toUpperCase();
  const expectedCrc = calculateCRC16(payloadToCrcTag);
  const crcMatch = actualCrc === expectedCrc;

  const tlv = parseTLV(clean);
  const poiCode = tlv.get('01');
  const pointOfInitiation = poiCode === '12' ? 'DYNAMIC' : poiCode === '11' ? 'STATIC' : 'UNKNOWN';

  const amountStr = tlv.get('54');
  const amount = amountStr ? parseInt(amountStr, 10) : undefined;

  let orderId: string | undefined;
  const tag62 = tlv.get('62');
  if (tag62) {
    const oMatch = tag62.match(/01(\d{2})([A-Za-z0-9_-]+)/);
    if (oMatch) {
      const len = parseInt(oMatch[1], 10);
      orderId = oMatch[2].slice(0, len);
    }
  }

  let nmid: string | undefined;
  const tag51 = tlv.get('51');
  if (tag51) {
    const subIdx = tag51.indexOf('02');
    if (subIdx !== -1) {
      const len = parseInt(tag51.substr(subIdx + 2, 2), 10);
      if (!isNaN(len)) {
        nmid = tag51.substr(subIdx + 4, len);
      }
    }
  }

  return {
    isValid: crcMatch && tlv.has('00') && tlv.has('01') && tlv.has('51'),
    crcMatch,
    pointOfInitiation,
    amount,
    orderId,
    merchantName: tlv.get('59'),
    merchantCity: tlv.get('60'),
    nmid,
    expectedCrc,
    actualCrc,
  };
}
