import { Product, Review } from '../types.js';
import { Language } from '../i18n/translations.js';

// ============================================================================
// DIVERSE MULTI-NATIONAL REVIEWER NAMES (China, Indonesia, Malaysia, International)
// ============================================================================

export const INDONESIAN_REVIEWS_POOL: Review[] = [
  {
    id: 'rev-pool-1',
    userName: 'Rizky Pratama',
    userCity: 'Jakarta',
    avatar: '',
    rating: 5,
    date: '2 hari yang lalu',
    comment: 'Layanan cepat dan memuaskan. Akun langsung aktif!',
    isVerified: true,
    isDemo: true,
  },
  {
    id: 'rev-pool-2',
    userName: 'Aditya Saputra',
    userCity: 'Surabaya',
    avatar: '',
    rating: 5,
    date: '3 hari yang lalu',
    comment: 'Harga terbaik, CS responsif dan ramah.',
    isVerified: true,
    isDemo: true,
  },
];

export const REVIEWER_NAMES = [
  // China Names
  'Zhang Wei',
  'Li Ming',
  'Chen Xiaoyu',
  'Wang Jun',
  'Liu Yang',
  'Lin Feng',
  'Zhao Min',
  'Huang Lei',
  'Sun Qian',
  'Zhou Jie',
  'Chen Wei',
  'Xu Bo',
  'Yang Fan',
  'Guo Peng',
  'Wu Ting',

  // Indonesia Names
  'Rizky Pratama',
  'Aditya Saputra',
  'Dimas Setiawan',
  'Fajar Ramadhan',
  'Putri Maharani',
  'Budi Santoso',
  'Bayu Nugroho',
  'Hendra Wijaya',
  'Dian Sastro',
  'Rian Hidayat',
  'Teguh Wahyudi',
  'Bagus Perkasa',
  'Cindy Permata',
  'Dewi Anggraini',
  'Eko Prasetyo',

  // Malaysia Names
  'Muhammad Danish',
  'Amir Hakim',
  'Nur Aisyah',
  'Daniel Tan',
  'Lim Wei Jian',
  'Syamil Farhan',
  'Siti Sarah',
  'Hafizudin',
  'Tan Mei Ling',
  'Faris Iskandar',
  'Wan Azman',
  'Norhafizah',
  'Khairul Anuar',
  'Zikri Firdaus',
  'Chong Yee Wen',

  // English / International Names
  'James Wilson',
  'Michael Anderson',
  'Oliver Smith',
  'Daniel Brown',
  'Emily Johnson',
  'David Clark',
  'Alex Turner',
  'Sarah Miller',
  'Kevin Taylor',
  'Chris Evans',
  'William Davis',
  'Jessica White',
  'Robert Johnson',
  'Brandon Lee',
  'Matthew Taylor',
];

// ============================================================================
// BRAND-SPECIFIC COMMENTS (Multilingual: id, en, zh, ms)
// ============================================================================

interface CommentTemplate {
  id: string;
  en: string;
  zh: string;
  ms: string;
}

const COMMENTS_CHATGPT: CommentTemplate[] = [
  {
    id: 'ChatGPT Plus akun private murni tanpa sharing. Akses o1 dan GPT-4o sangat responsif, buat riset dan coding cepat banget.',
    en: 'ChatGPT Plus truly private account without sharing. Access to o1 and GPT-4o is super responsive, makes research and coding extremely fast.',
    zh: 'ChatGPT Plus 纯独享账号无共享。o1 和 GPT-4o 响应速度极快，科研和编程效率提升数倍。',
    ms: 'ChatGPT Plus akaun peribadi tulen tanpa kongsi. Akses o1 dan GPT-4o sangat responsif, buat penyelidikan dan koding sangat pantas.',
  },
  {
    id: 'Order via QRIS instan kurang dari 2 menit langsung masuk email. Akun langsung aktif dan gak pernah kena limit.',
    en: 'Instant order via QRIS, credentials arrived in email in under 2 minutes. Account active immediately and never hit limit.',
    zh: '通过 QRIS 扫码支付不到2分钟就收到了发货邮件。账号秒开且额度充足，完全没有被限制。',
    ms: 'Pesanan melalui QRIS pantas kurang dari 2 minit terus masuk e-mel. Akaun terus aktif dan tidak pernah kena had.',
  },
  {
    id: 'Fitur voice mode canggih dan file analysis bekerja lancar. Sangat worth it dibanding beli kartu kredit luar.',
    en: 'Advanced voice mode and file analysis work smoothly. Much more convenient than foreign credit card billing.',
    zh: '高级语音模式和文件分析运行非常顺畅。比自己折腾国外信用卡方便太多了，超值！',
    ms: 'Ciri mod suara lanjutan dan analisis fail berfungsi lancar. Sangat berbaloi berbanding langganan kad kredit luar.',
  },
  {
    id: 'Sudah langganan kedua kalinya di BuyBits. Akun legal, amanah, dan selalu ada full warranty garansi.',
    en: 'Second time subscribing through BuyBits. Legal account, highly trusted, and always includes full warranty.',
    zh: '已经在 BuyBits 复购第二次了。官方正版号，信誉极高，且提供全程质保。',
    ms: 'Dah kali kedua melanggan di BuyBits. Akaun sah, amanah dan sentiasa ada jaminan penuh.',
  },
  {
    id: 'Kapasitas context GPT-4o besar sekali, bikin konten dan olah data excel ribuan baris selesai dalam sekejap.',
    en: 'Huge context capacity on GPT-4o, creating content and processing thousands of excel rows done in seconds.',
    zh: 'GPT-4o 上下文容量非常大，生成长文内容和处理数千行表格瞬间搞定。',
    ms: 'Kapasiti konteks GPT-4o sangat besar, buat kandungan dan proses data excel ribuan baris selesai sekelip mata.',
  },
];

const COMMENTS_CLAUDE: CommentTemplate[] = [
  {
    id: 'Claude Pro dengan Sonnet 3.5 & 4.6 mantap banget! Context window 200k token buat baca dokumentasi ribuan baris lancar.',
    en: 'Claude Pro with Sonnet 3.5 & 4.6 is phenomenal! 200k token context window reads through huge documentation effortlessly.',
    zh: 'Claude Pro 配备 Sonnet 3.5 与 4.6 极其强劲！200k 上下文窗口阅读上千行代码库毫无压力。',
    ms: 'Claude Pro dengan Sonnet 3.5 & 4.6 memang padu! Konteks 200k token baca dokumentasi beribu baris dengan lancar.',
  },
  {
    id: 'Fitur Artifacts dan Projects sangat membantu tim engineering kami. Pengiriman kredensial secepat kilat.',
    en: 'Artifacts and Projects features boost our engineering team productivity significantly. Instant credentials delivery.',
    zh: 'Artifacts 和 Projects 功能极大提升了我们团队的生产力。发货速度如闪电般迅速。',
    ms: 'Ciri Artifacts dan Projects sangat membantu pasukan kejuruteraan kami. Penghantaran kredensial sepantas kilat.',
  },
  {
    id: 'Akun private resmi, tidak ada pembatasan aneh-aneh. Rekomendasi wajib buat semua developer & researcher.',
    en: 'Official private account, no awkward limitations. Highly recommended for every developer and researcher.',
    zh: '官方独享纯净账号，没有任何奇怪的限制。开发者和科研人员的必备神器。',
    ms: 'Akaun peribadi rasmi, tiada sekatan pelik. Sangat disyorkan untuk semua pembangun dan penyelidik.',
  },
  {
    id: 'Claude Max kapasitas besar membuat coding seharian tanpa takut kena batas pesan. Kualitas penalaran terbaik!',
    en: 'Claude Max large message capacity allows full day coding without fear of limits. Top tier reasoning quality!',
    zh: 'Claude Max 大容量配额让全天写代码都不用担心撞墙限流。逻辑推理能力天花板！',
    ms: 'Kapasiti Claude Max yang besar membolehkan koding sepanjang hari tanpa bimbang limit mesej. Kualiti penaakulan terbaik!',
  },
];

const COMMENTS_CURSOR: CommentTemplate[] = [
  {
    id: 'Cursor Pro autocomplete AI super kencang. Fitur composer multi-file edit menghemat waktu coding berjam-jam.',
    en: 'Cursor Pro AI autocomplete is blazing fast. Multi-file composer edits save hours of development time daily.',
    zh: 'Cursor Pro 代码智能补全速度飞快。Composer 多文件编辑每天节省数小时开发时间。',
    ms: 'Cursor Pro pelengkapan automatik AI sangat pantas. Ciri composer suntingan multi-fail jimatkan masa berjam-jam.',
  },
  {
    id: 'Tab completion responsive banget, akun aktif sebulan penuh tanpa kendala. Terminal context sangat akurat.',
    en: 'Tab completion is ultra responsive, active full month without issues. Terminal context awareness is precise.',
    zh: 'Tab 补全响应极快，整月使用没有任何掉线或异常。终端上下文识别非常准确。',
    ms: 'Tab completion sangat responsif, akaun aktif sebulan penuh tanpa masalah. Konteks terminal sangat tepat.',
  },
  {
    id: 'Pilihan model Claude 3.5 Sonnet di Cursor sangat powerful. Langsung integrasi ke git repo proyek saya.',
    en: 'Option to use Claude 3.5 Sonnet model inside Cursor is very powerful. Seamlessly integrated into my git repos.',
    zh: '在 Cursor 内部调用 Claude 3.5 Sonnet 模型体验极佳，直接与我的本地代码仓库无缝融合。',
    ms: 'Pilihan model Claude 3.5 Sonnet dalam Cursor sangat berkuasa. Terus bersepadu dengan repo git projek saya.',
  },
];

const COMMENTS_KIRO: CommentTemplate[] = [
  {
    id: 'Kiro IDE 8.000 kredit melimpah, integrasi spec-driven bertenaga Opus sangat cerdas untuk proyek skala besar.',
    en: 'Kiro IDE 8,000 credits are generous, Opus-powered spec-driven integration handles large scale projects with ease.',
    zh: 'Kiro IDE 8,000点充裕额度，基于 Opus 的规范驱动编程在大型项目中表现极其惊艳。',
    ms: 'Kiro IDE 8,000 kredit sangat banyak, integrasi spec-driven berkuasa Opus sangat bijak untuk projek berskala besar.',
  },
  {
    id: 'Tool autocomplete dan coding engine sangat responsive. Sangat membantu produktivitas harian tim pengembang.',
    en: 'Autocomplete tools and coding engine are super responsive. Tremendously elevates daily developer productivity.',
    zh: '代码自动补全工具与开发引擎响应极佳。极大提升了开发团队日常的生产效率。',
    ms: 'Alat pelengkap automatik dan enjin koding sangat responsif. Membantu produktiviti harian pasukan kami.',
  },
];

const COMMENTS_GEMINI: CommentTemplate[] = [
  {
    id: 'Gemini Pro / Ultra kapasitas input video dan dokumen PDF tebal sangat superior. Integrasi Google Workspace mantap.',
    en: 'Gemini Pro / Ultra video input capacity and giant PDF handling is superior. Google Workspace integration is great.',
    zh: 'Gemini Pro / Ultra 处理超大长视频和几百页 PDF 的能力独一档。与 Google 生态系统完美融合。',
    ms: 'Kapasiti input video dan dokumen PDF tebal Gemini Pro / Ultra sangat hebat. Integrasi Google Workspace mantap.',
  },
  {
    id: 'Model 2M context window bekerja luar biasa saat menganalisis ribuan data riset sekaligus.',
    en: '2M context window model performs exceptionally well when analyzing massive research datasets simultaneously.',
    zh: '200万超大上下文窗口在同时分析海量科研数据集时表现极为出色，精准提取核心洞察。',
    ms: 'Model tetingkap konteks 2M berfungsi cemerlang semasa menganalisis ribuan data kajian sekali gus.',
  },
];

const COMMENTS_HIGGSFIELD: CommentTemplate[] = [
  {
    id: 'Higgsfield generate AI video cinematic dan motion control luar biasa halus, kualitas render 1080p jernih.',
    en: 'Higgsfield cinematic AI video generation and motion control is remarkably smooth, crisp 1080p renders.',
    zh: 'Higgsfield 电影级 AI 视频生成和运镜控制非常细腻平滑，1080p 高清渲染画质震撼。',
    ms: 'Penjanaan video AI sinematik dan kawalan pergerakan Higgsfield sangat halus, kualiti render 1080p jelas.',
  },
  {
    id: 'Kredit masuk utuh, akun private langsung bisa dipakai buat bikin iklan video produk.',
    en: 'Full credits delivered instantly, private account ready to produce commercial video ads immediately.',
    zh: '点数全额到账，独享号开通即用，制作商业广告短视频效果一流。',
    ms: 'Kredit masuk penuh, akaun peribadi sedia digunakan untuk menghasilkan video iklan produk serta-merta.',
  },
];

const COMMENTS_GENERAL: CommentTemplate[] = [
  {
    id: 'Kredensial dikirim instan ke email, kualitas akun sangat premium dan bergaransi penuh.',
    en: 'Credentials delivered instantly to email, premium account quality and fully backed by warranty.',
    zh: '账号信息秒发至邮箱，账号品质极高且享有全周期官方质保。',
    ms: 'Kredensial dihantar serta-merta ke e-mel, kualiti akaun sangat premium dan berjaminan penuh.',
  },
  {
    id: 'Seller paling amanah dan responsif! Sudah repeat order berkali-kali tidak pernah mengecewakan.',
    en: 'Most trusted and responsive store! Repeated orders multiple times and never once disappointed.',
    zh: '最值得信赖的店铺！多次回购，发货快、服务好，从没让人失望过。',
    ms: 'Penjual paling amanah dan responsif! Dah berulang kali buat pesanan dan tidak pernah mengecewakan.',
  },
  {
    id: 'Harga sangat bersahabat dibanding langganan resmi, tapi kualitas akun 100% legal dan privat.',
    en: 'Great price compared to direct official billing, yet account quality is 100% legal and private.',
    zh: '相比官方原价优惠非常多，账号100%正版独享，性价比拉满。',
    ms: 'Harga sangat berpatutan berbanding langganan rasmi, tetapi kualiti akaun 100% sah dan peribadi.',
  },
];

// ============================================================================
// DETERMINISTIC REVIEW GENERATOR PER PRODUCT
// ============================================================================

function getBrandTemplates(brand: string, name: string): CommentTemplate[] {
  const b = (brand || '').toLowerCase();
  const n = (name || '').toLowerCase();
  if (b === 'chatgpt' || n.includes('chatgpt')) return COMMENTS_CHATGPT;
  if (b === 'claude' || n.includes('claude')) return COMMENTS_CLAUDE;
  if (b === 'cursor' || n.includes('cursor')) return COMMENTS_CURSOR;
  if (b === 'kiro' || n.includes('kiro')) return COMMENTS_KIRO;
  if (b === 'google' || n.includes('gemini') || n.includes('google')) return COMMENTS_GEMINI;
  if (b === 'higgsfield' || n.includes('higgsfield')) return COMMENTS_HIGGSFIELD;
  return COMMENTS_GENERAL;
}

function getRelativeDateString(index: number, language: Language): string {
  // Deterministic relative timestamps from hours to months ago
  const hoursAgo = [1, 2, 4, 7, 12, 18, 22];
  const daysAgo = [1, 2, 3, 4, 5, 6, 7, 8, 10, 14, 21, 28];

  if (index < hoursAgo.length) {
    const h = hoursAgo[index];
    switch (language) {
      case 'zh': return `${h} 小时前`;
      case 'en': return `${h} hours ago`;
      case 'ms': return `${h} jam lalu`;
      default:   return `${h} jam yang lalu`;
    }
  }

  const dayIndex = index - hoursAgo.length;
  const d = daysAgo[dayIndex % daysAgo.length] + Math.floor(dayIndex / daysAgo.length) * 7;

  switch (language) {
    case 'zh': return `${d} 天前`;
    case 'en': return `${d} days ago`;
    case 'ms': return `${d} hari lalu`;
    default:   return `${d} hari yang lalu`;
  }
}

/**
 * Returns complete reviews dataset for a product matching its soldCount/target count,
 * with multi-national names (China, Indonesia, Malaysia, International),
 * realistic star ratings, and mathematical star distribution.
 */
export function getProductReviewsData(
  product: Product,
  language: Language = 'id'
): {
  reviews: Review[];
  totalCount: number;
  rating: number;
  distribution: { star: number; percent: number; count: number }[];
} {
  // 1. Determine target review count based on product soldCount
  const targetCount = product.soldCount && product.soldCount > 0 ? product.soldCount : 240;
  const targetRating = product.rating || 4.9;

  // 2. Select comment pool
  const templates = getBrandTemplates(product.brand, product.name);
  const generalTemplates = COMMENTS_GENERAL;
  const allTemplates = [...templates, ...generalTemplates];

  // 3. User reviews saved directly on product object (submitted during checkout or review modal)
  const userReviews = (product.reviews || []).filter((r) => r && r.id && !r.id.startsWith('rev-gen-'));

  // 4. Generate deterministic reviews based on product id
  let seed = 0;
  for (let i = 0; i < (product.id || '').length; i++) {
    seed = (seed * 31 + product.id.charCodeAt(i)) >>> 0;
  }

  const generatedList: Review[] = [];
  const neededGenerated = Math.max(0, targetCount - userReviews.length);

  for (let i = 0; i < neededGenerated; i++) {
    // Deterministic selection of name from multi-national pool
    const nameIndex = (seed + i * 7) % REVIEWER_NAMES.length;
    const userName = REVIEWER_NAMES[nameIndex];

    // Rating determination to match targetRating (e.g. 4.9 -> ~92% 5-star, ~7% 4-star, ~1% 3-star)
    const ratingRoll = (seed + i * 13) % 100;
    let rating = 5;
    if (targetRating >= 4.9) {
      if (ratingRoll < 8) rating = 4;
      else if (ratingRoll === 9) rating = 3;
      else rating = 5;
    } else if (targetRating >= 4.8) {
      if (ratingRoll < 14) rating = 4;
      else if (ratingRoll < 16) rating = 3;
      else rating = 5;
    } else {
      if (ratingRoll < 20) rating = 4;
      else if (ratingRoll < 25) rating = 3;
      else rating = 5;
    }

    // Comment selection
    const tIndex = (seed + i * 3) % allTemplates.length;
    const comment = allTemplates[tIndex][language] || allTemplates[tIndex].id;

    // Relative date
    const date = getRelativeDateString(i, language);

    generatedList.push({
      id: `rev-gen-${product.id}-${i}`,
      userName,
      userCity: '',
      avatar: '',
      rating,
      date,
      comment,
      isVerified: true,
      productVariant: product.durationBadge || '1 BULAN',
      isDemo: true,
    });
  }

  const allReviews = [...userReviews, ...generatedList];
  const totalCount = allReviews.length;

  // 5. Calculate real star distribution
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const r of allReviews) {
    const star = Math.min(5, Math.max(1, Math.round(r.rating || 5))) as 1 | 2 | 3 | 4 | 5;
    counts[star] = (counts[star] || 0) + 1;
  }

  const distribution = [5, 4, 3, 2, 1].map((star) => {
    const c = counts[star as keyof typeof counts];
    const percent = totalCount > 0 ? Math.round((c / totalCount) * 100) : (star === 5 ? 100 : 0);
    return { star, percent, count: c };
  });

  return {
    reviews: allReviews,
    totalCount,
    rating: targetRating,
    distribution,
  };
}

/**
 * Backward compatibility alias: returns list of reviews for product
 */
export function getReviewsForProduct(product: Product, language: Language = 'id'): Review[] {
  return getProductReviewsData(product, language).reviews;
}

export const getProductReviews = getReviewsForProduct;
