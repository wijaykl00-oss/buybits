import { generateDynamicQRIS, decodeAndValidateQRIS, calculateCRC16, MERCHANT_STATIC_QRIS, MERCHANT_INFO } from '../server/qris.js';

console.log('===============================================================');
console.log('🧪 PENGUJIAN LENGKAP SISTEM DYNAMIC QRIS REKONSTRUKSI EMVCo');
console.log('===============================================================\n');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition: boolean, title: string, detail?: string) {
  totalTests++;
  if (condition) {
    console.log(`✅ [PASS] ${title}`);
    passedTests++;
  } else {
    console.error(`❌ [FAIL] ${title} - ${detail || 'Assertion failed'}`);
    failedTests++;
  }
}

// --------------------------------------------------------------------------
// TEST 1: Analisis Base Static QRIS Merchant
// --------------------------------------------------------------------------
console.log('--- TEST 1: Base Static QRIS Validation ---');
const baseDecoded = decodeAndValidateQRIS(MERCHANT_STATIC_QRIS);
assert(baseDecoded.isValid, 'Base static QRIS is syntactically valid EMVCo');
assert(baseDecoded.pointOfInitiation === 'STATIC', 'Base QRIS Point of Initiation is STATIC (11)');
assert(baseDecoded.merchantName === MERCHANT_INFO.name, `Merchant Name is "${MERCHANT_INFO.name}"`);
assert(baseDecoded.nmid === MERCHANT_INFO.nmid, `NMID matches official merchant ID "${MERCHANT_INFO.nmid}"`);
assert(baseDecoded.crcMatch, `Base CRC16 checksum matches (${baseDecoded.actualCrc})`);

// --------------------------------------------------------------------------
// TEST 2: Rekonstruksi Dynamic QRIS dengan 3 Nominal Wajib + Variasi
// --------------------------------------------------------------------------
console.log('\n--- TEST 2: Dynamic QRIS Reconstruction with Price Variations ---');

const testCases = [
  { amount: 31770, expectedCrc: '16A4', note: 'Nominal wajib 1: Rp31.770 (Higgsfield Basic)' },
  { amount: 80123, expectedCrc: '6F87', note: 'Nominal wajib 2: Rp80.123 (Gemini Pro + Kode Unik)' },
  { amount: 110987, expectedCrc: '18E5', note: 'Nominal wajib 3: Rp110.987 (Total Pesanan + Kode Unik)' },
  { amount: 251456, expectedCrc: '52DA', note: 'Nominal Claude Max dengan biaya layanan' },
  { amount: 1000789, expectedCrc: 'C9D9', note: 'Nominal besar Claude 20X' },
];

for (const tc of testCases) {
  const dynamicQris = generateDynamicQRIS({
    amount: tc.amount,
  });

  const decoded = decodeAndValidateQRIS(dynamicQris);

  assert(decoded.isValid, `[${tc.amount}] Valid EMVCo format (${tc.note})`);
  assert(decoded.pointOfInitiation === 'DYNAMIC', `[${tc.amount}] Point of Initiation is DYNAMIC (12)`);
  assert(decoded.amount === tc.amount, `[${tc.amount}] Tag 54 correctly contains ${tc.amount}`);
  assert(decoded.nmid === MERCHANT_INFO.nmid, `[${tc.amount}] NMID preserved without alteration`);
  assert(decoded.crcMatch, `[${tc.amount}] CRC16 checksum is mathematically verified (${decoded.actualCrc})`);
  assert(decoded.actualCrc === tc.expectedCrc, `[${tc.amount}] CRC16 matches expected benchmark (${tc.expectedCrc})`);
  assert(dynamicQris.startsWith('000201010212'), `[${tc.amount}] Prefix 000201010212 verified`);
  assert(dynamicQris.includes('62070703A01'), `[${tc.amount}] Authentic GoPay Tag 62 preserved for DANA/e-wallet scanner compatibility`);
}

// --------------------------------------------------------------------------
// TEST 3: Verifikasi Independen Checksum CRC16-CCITT
// --------------------------------------------------------------------------
console.log('\n--- TEST 3: Independent Table-Driven CRC16-CCITT Verification ---');

function independentTableCRC16(data: string): string {
  const table = new Uint16Array(256);
  for (let i = 0; i < 256; i++) {
    let curr = i << 8;
    for (let j = 0; j < 8; j++) {
      if ((curr & 0x8000) !== 0) {
        curr = ((curr << 1) ^ 0x1021) & 0xffff;
      } else {
        curr = (curr << 1) & 0xffff;
      }
    }
    table[i] = curr;
  }

  let crc = 0xffff;
  for (let i = 0; i < data.length; i++) {
    const byte = data.charCodeAt(i);
    crc = ((crc << 8) ^ table[((crc >> 8) ^ byte) & 0xff]) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

const samplePayload = generateDynamicQRIS({ amount: 110987, orderId: 'AIS-110987' });
const payloadNoCrc = samplePayload.slice(0, -4);
const directCrc = calculateCRC16(payloadNoCrc);
const tableCrc = independentTableCRC16(payloadNoCrc);

assert(directCrc === tableCrc, `Direct CRC (${directCrc}) matches Independent Table CRC (${tableCrc})`);
assert(samplePayload.endsWith(directCrc), `Payload ends with exact valid CRC (${directCrc})`);

// --------------------------------------------------------------------------
// TEST 4: Verifikasi Urutan Tag & Panjang TLV
// --------------------------------------------------------------------------
console.log('\n--- TEST 4: TLV Tag Order & Length Integrity ---');

let index = 0;
let previousTag = '';
const tagsFound: string[] = [];
let tlvIntegrityPassed = true;

while (index < samplePayload.length) {
  const tag = samplePayload.substr(index, 2);
  const len = parseInt(samplePayload.substr(index + 2, 2), 10);
  const val = samplePayload.substr(index + 4, len);

  tagsFound.push(tag);
  if (val.length !== len) {
    tlvIntegrityPassed = false;
    break;
  }
  index += 4 + len;
}

assert(tlvIntegrityPassed, 'All TLV lengths exactly match parsed values');
assert(tagsFound.indexOf('54') < tagsFound.indexOf('58'), 'Tag 54 is positioned before Tag 58');
assert(tagsFound[tagsFound.length - 1] === '63', 'Tag 63 (CRC) is the last element');

console.log('\n===============================================================');
console.log(`HASIL: ${passedTests} LULUS, ${failedTests} GAGAL (Total: ${totalTests} pengujian)`);
console.log('===============================================================\n');

if (failedTests > 0) {
  process.exit(1);
}
