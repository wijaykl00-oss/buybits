import { Product, Review } from '../types';
import { Language } from '../i18n/translations';

export interface LocalizedReview {
  id: string;
  userName: string;
  userCity: string;
  avatar: string;
  rating: number;
  date: Record<Language, string>;
  comment: Record<Language, string>;
  isVerified: boolean;
  isDemo?: boolean;
  productKeys: string[]; // Strict product ID / brand matchers
}

export const INDONESIAN_REVIEWS_POOL: Review[] = [
  {
    id: 'rev-pool-1',
    userName: 'Andi Pratama',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: '2 hari yang lalu',
    comment: 'Layanan cepat dan memuaskan. Akun langsung aktif!',
    isVerified: true,
    isDemo: true,
  },
  {
    id: 'rev-pool-2',
    userName: 'Rizky Saputra',
    userCity: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: '3 hari yang lalu',
    comment: 'Harga terbaik, CS responsif dan ramah.',
    isVerified: true,
    isDemo: true,
  },
];

/**
 * Universal Store Reviews fallback pool to guarantee that every product always has at least 3-4 reviews.
 */
const UNIVERSAL_FALLBACK_REVIEWS: LocalizedReview[] = [
  {
    id: 'fallback-rev-1',
    userName: 'Rizky Pratama',
    userCity: 'Jakarta Selatan',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'Gokil sih, bayar QRIS langsung masuk email kurang dari 1 menit. Akun private beneran bukan sharing, stabil banget buat kerja tiap hari. Udah langganan di BuyBits selalu amanah!',
      en: 'Awesome service! Paid QRIS and received credentials in email in under 1 minute. Truly private account, not shared, super stable for daily work.',
      zh: '太赞了！扫码付款后不到1分钟就收到邮箱发货。真的是独享账号不是共享号，每天工作用非常稳定，非常靠谱！',
      ms: 'Mantap! Bayar QRIS terus masuk e-mel kurang dari 1 minit. Memang akaun peribadi bukan kongsi, sangat stabil untuk kerja harian.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['general-all'],
  },
  {
    id: 'fallback-rev-2',
    userName: 'Siti Nurhaliza',
    userCity: 'Kuala Lumpur',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '3 hari lalu',
      en: '3 days ago',
      zh: '3 天前',
      ms: '3 hari lalu',
    },
    comment: {
      id: 'Proses sangat pantas dan trusted seller! Awalnya sempat ragu tapi selepas bayar terus terima detail akaun dalam 2 minit sahaja. Kualiti memang terbaik!',
      en: 'Very fast process and trusted seller! Was slightly skeptical at first but received my account details within 2 minutes. Top quality!',
      zh: '发货非常迅速且值得信赖！付款后2分钟就收到了账号信息，质保服务非常到位，强烈推荐！',
      ms: 'Proses sangat pantas dan trusted seller! Selepas bayar terus terima detail akaun dalam 2 minit sahaja. Kualiti memang terbaik!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['general-all'],
  },
  {
    id: 'fallback-rev-3',
    userName: 'Hendro Kusuma',
    userCity: 'Bali',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Toko langganan paling terpercaya! Sudah beli beberapa produk berbeda di sini, semuanya legal, cepat, dan customer service-nya top.',
      en: 'Most trusted digital store! Bought several different products here—all legal, fast, and top-notch customer service.',
      zh: '最值得信赖的宝藏店铺！在这里买过好几款不同产品，全部正版合法、发货快，客服服务也是一流。',
      ms: 'Kedai langganan paling dipercayai! Sudah beli beberapa produk berbeza di sini, semuanya sah, pantas dan khidmat pelanggan terbaik.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['general-all'],
  },
  {
    id: 'fallback-rev-4',
    userName: 'Aiman Hakim',
    userCity: 'Johor Bahru',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '1 minggu lalu',
      en: '1 week ago',
      zh: '1 周前',
      ms: '1 minggu lalu',
    },
    comment: {
      id: 'Harga promo gila-gilaan tapi barang original & private. Sudah rekomen ke teman-teman kantor dan semuanya puas.',
      en: 'Insane promo price for an authentic private account. Already recommended it to my coworkers and everyone is super satisfied.',
      zh: '促销价格超划算，而且是正版独享账号。已经推荐给办公室同事了，大家都非常满意。',
      ms: 'Harga promosi sangat berbaloi tetapi produk asli & peribadi. Sudah syorkan kepada rakan-rakan pejabat dan semua berpuas hati.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['general-all'],
  },
];

/**
 * Product-specific review dictionary strictly segregated by Product ID.
 * Gemini reviews only appear on Gemini, Claude on Claude, ChatGPT on ChatGPT, etc.
 */
const PRODUCT_SPECIFIC_REVIEWS: LocalizedReview[] = [
  // ==========================================
  // 1. GEMINI ULTRA
  // ==========================================
  {
    id: 'rev-gemini-ultra-1',
    userName: 'Andi Pratama',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari yang lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'Trusted seller! Proses cepat dan semuanya berfungsi dengan baik.',
      en: 'Trusted seller! Fast process and everything works perfectly.',
      zh: '值得信赖的卖家！发货极快且一切功能运转完美。',
      ms: 'Penjual dipercayai! Proses pantas dan semuanya berfungsi dengan cemerlang.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['gemini-ultra-1-month-promo', 'gemini-ultra-promo-1-month', 'google-ai-ultra-1-month', 'google-ai-ultra-1-year'],
  },
  {
    id: 'rev-gemini-ultra-2',
    userName: 'Rizky Saputra',
    userCity: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '3 hari yang lalu',
      en: '3 days ago',
      zh: '3 天前',
      ms: '3 hari lalu',
    },
    comment: {
      id: 'Good service, harga oke, recommended banget!',
      en: 'Good service, great price, highly recommended!',
      zh: '服务极好，价格公道，非常推荐！',
      ms: 'Perkhidmatan bagus, harga berpatutan, sangat disyorkan!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['gemini-ultra-1-month-promo', 'gemini-ultra-promo-1-month', 'google-ai-ultra-1-month', 'google-ai-ultra-1-year'],
  },
  {
    id: 'rev-gemini-ultra-3',
    userName: 'Budi Santoso',
    userCity: 'Bandung',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '4 hari yang lalu',
      en: '4 days ago',
      zh: '4 天前',
      ms: '4 hari lalu',
    },
    comment: {
      id: 'Fast delivery, product works perfectly. Fitur Gemini Ultra Deep Think dan agentic tools jalan maksimal untuk analisis dataset besar kantor saya. Puas banget!',
      en: 'Fast delivery, product works perfectly. Gemini Ultra Deep Think mode and agentic tools run at peak capacity for analyzing my company large datasets. Very satisfied!',
      zh: '极速发货，商品运行完美。Gemini Ultra Deep Think 深度思考与智能体工具全部正常运行，极大提升了我司大数据集分析效率。非常满意！',
      ms: 'Penghantaran pantas, produk berfungsi sempurna. Ciri Gemini Ultra Deep Think dan alat ejen berjalan lancar untuk analisis data syarikat saya.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['gemini-ultra-1-month-promo', 'gemini-ultra-promo-1-month', 'google-ai-ultra-1-month', 'google-ai-ultra-1-year'],
  },

  // ==========================================
  // 2. GEMINI PRO
  // ==========================================
  {
    id: 'rev-gemini-pro-1',
    userName: 'Fajar Nugroho',
    userCity: 'Yogyakarta',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari yang lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'Gemini Pro 1.5/2.0 Pro stabil banget, context window 2M token ngebantu riset skripsi tanpa terpotong sama sekali. Akun private resmi bergaransi.',
      en: 'Gemini Pro 1.5/2.0 Pro is extremely stable, the 2M token context window helped with my thesis research without getting cut off. Official private account with full warranty.',
      zh: 'Gemini Pro 1.5/2.0 非常稳定，200 万超大上下文对写毕业论文帮助极大，长文本完全不被截断。正规质保独享账号。',
      ms: 'Gemini Pro sangat stabil, tingkap konteks 2M token sangat membantu penyelidikan tesis saya tanpa terputus. Akaun peribadi sah ada waranti.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['gemini-pro-1-month-promo', 'gemini-pro-3-month-promo', 'gemini-pro-promo-12-month', 'gemini-pro-promo-18-month', 'google-ai-pro-12-month', 'google-ai-pro-18-month'],
  },
  {
    id: 'rev-gemini-pro-2',
    userName: 'Dewi Anggraini',
    userCity: 'Semarang',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari yang lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Harga bersahabat banget dibanding langganan resmi di Google Workspace. Akun Gemini Pro langsung aktif dan support Google Drive 2TB lancar!',
      en: 'Incredible price compared to official Google Workspace subscriptions. Gemini Pro account activated immediately with smooth 2TB Google Drive support!',
      zh: '相比在 Google 官网原价订阅，这里的价格实惠太多了。Gemini Pro 账号立即开通，2TB Google Drive 存储也完全正常可用！',
      ms: 'Harga sangat berpatutan berbanding langganan terus. Akaun Gemini Pro terus aktif dan sokongan 2TB Google Drive berjalan lancar!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['gemini-pro-1-month-promo', 'gemini-pro-3-month-promo', 'gemini-pro-promo-12-month', 'gemini-pro-promo-18-month', 'google-ai-pro-12-month', 'google-ai-pro-18-month'],
  },
  {
    id: 'rev-gemini-pro-3',
    userName: 'Satria Wijaya',
    userCity: 'Malang',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '1 minggu yang lalu',
      en: '1 week ago',
      zh: '1 周前',
      ms: '1 minggu lalu',
    },
    comment: {
      id: 'Kredensial dikirim instan lewat email, login via Google AI Studio dan Gemini web mulus tanpa hambatan. Seller responsif.',
      en: 'Credentials delivered instantly via email, logged in through Google AI Studio and Gemini web seamlessly. Highly responsive seller.',
      zh: '账号密码秒发邮箱，登录 Google AI Studio 与 Gemini 网页版顺畅无阻。客服回复很专业。',
      ms: 'Kredensial dihantar segera melalui e-mel, log masuk Google AI Studio dan web Gemini amat lancar. Penjual responsif.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['gemini-pro-1-month-promo', 'gemini-pro-3-month-promo', 'gemini-pro-promo-12-month', 'gemini-pro-promo-18-month', 'google-ai-pro-12-month', 'google-ai-pro-18-month'],
  },

  // ==========================================
  // 3. CHATGPT PLUS
  // ==========================================
  {
    id: 'rev-chatgpt-plus-1',
    userName: 'Reza Fahlevi',
    userCity: 'Jakarta Barat',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '1 hari yang lalu',
      en: '1 day ago',
      zh: '1 天前',
      ms: '1 hari lalu',
    },
    comment: {
      id: 'ChatGPT Plus GPT-4o dan Advanced Voice Mode jalan lancar tanpa limit ketat. Akun private beneran, histori chat aman tidak tercampur pengguna lain.',
      en: 'ChatGPT Plus GPT-4o and Advanced Voice Mode run smoothly without harsh limits. Truly private account, chat history is clean and unshared.',
      zh: 'ChatGPT Plus 的 GPT-4o 和高级语音模式运行顺畅无阻。纯正独享账号，聊天记录完全私密，绝不与他人混淆。',
      ms: 'ChatGPT Plus GPT-4o dan Mod Suara Lanjutan berjalan lancar tanpa had ketat. Memang akaun peribadi, sejarah sembang selamat.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['chatgpt-plus-1-month-promo', 'chatgpt-plus-promo-1-month', 'chatgpt-plus-promo-3-month', 'chatgpt-plus-1-month', 'chatgpt-plus-1-year'],
  },
  {
    id: 'rev-chatgpt-plus-2',
    userName: 'Kevin Sanjaya',
    userCity: 'Tangerang',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '3 hari yang lalu',
      en: '3 days ago',
      zh: '3 天前',
      ms: '3 hari lalu',
    },
    comment: {
      id: 'DALL-E 3 image generator dan custom GPTs bebas kuota lancar banget. Sudah repeat order ke-4 kali di BuyBits selalu amanah.',
      en: 'DALL-E 3 image generation and custom GPTs work seamlessly with generous limits. 4th time repeat order at BuyBits, always reliable.',
      zh: 'DALL-E 3 画图和 Custom GPTs 额度充沛非常稳定。已经在 BuyBits 第4次回购了，一如既往靠谱。',
      ms: 'DALL-E 3 dan GPT tersuai berfungsi lancar. Dah kali ke-4 pesan semula di BuyBits, sentiasa amanah.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['chatgpt-plus-1-month-promo', 'chatgpt-plus-promo-1-month', 'chatgpt-plus-promo-3-month', 'chatgpt-plus-1-month', 'chatgpt-plus-1-year'],
  },
  {
    id: 'rev-chatgpt-plus-3',
    userName: 'Mega Utami',
    userCity: 'Bekasi',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari yang lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Prosesnya super cepat, setelah bayar QRIS langsung dikirim detail akun. Sudah dicek langganan aktif 30 hari resmi. Terima kasih banyak!',
      en: 'Super fast process, after QRIS payment the account credentials arrived instantly. Verified full 30-day active subscription. Thank you!',
      zh: '速度超级快，QRIS 扫码付款后立即收到账号。已核验是正规激活的 30 天 Plus 会员，非常感谢！',
      ms: 'Proses sangat pantas, selepas bayar QRIS terus dapat butiran akaun. Disahkan langganan aktif 30 hari rasmi. Terima kasih!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['chatgpt-plus-1-month-promo', 'chatgpt-plus-promo-1-month', 'chatgpt-plus-promo-3-month', 'chatgpt-plus-1-month', 'chatgpt-plus-1-year'],
  },

  // ==========================================
  // 4. CHATGPT PRO
  // ==========================================
  {
    id: 'rev-chatgpt-pro-1',
    userName: 'Hendrik Tan',
    userCity: 'Medan',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari yang lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'ChatGPT Pro o1-pro mode luar biasa cerdas untuk pemecahan problem matematika tingkat lanjut dan riset arsitektur software kompleks. Sangat worth it!',
      en: 'ChatGPT Pro with o1-pro mode is brilliantly capable for advanced math solutions and complex software architecture research. Absolutely worth it!',
      zh: 'ChatGPT Pro 的 o1-pro 强力推理模式在解决高等数学与复杂系统架构设计上极为强大。物超所值！',
      ms: 'ChatGPT Pro o1-pro amat pintar untuk penyelesaian matematik lanjutan dan penyelidikan seni bina perisian kompleks. Sangat berbaloi!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['chatgpt-pro-1-month-promo', 'chatgpt-pro-promo-1-month', 'chatgpt-pro-promo-3-month', 'chatgpt-pro-promo-4-month', 'chatgpt-pro-1-month'],
  },
  {
    id: 'rev-chatgpt-pro-2',
    userName: 'Alvin Jonathan',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '4 hari yang lalu',
      en: '4 days ago',
      zh: '4 天前',
      ms: '4 hari lalu',
    },
    comment: {
      id: 'Limit o1-pro dan GPT-4o sangat besar untuk deep reasoning. Akun private murni, login instan dan aman bergaransi!',
      en: 'Massive o1-pro and GPT-4o limits for deep reasoning workflows. Pure private account, instant login with full warranty!',
      zh: 'o1-pro 和 GPT-4o 的超高额度满足了我们大量深度推理需求。真正的纯独享账号，发货快质保全！',
      ms: 'Had o1-pro dan GPT-4o sangat besar untuk kerja-kerja deep reasoning. Akaun peribadi tulen, log masuk pantas berwaranti!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['chatgpt-pro-1-month-promo', 'chatgpt-pro-promo-1-month', 'chatgpt-pro-promo-3-month', 'chatgpt-pro-promo-4-month', 'chatgpt-pro-1-month'],
  },
  {
    id: 'rev-chatgpt-pro-3',
    userName: 'Denny Hidayat',
    userCity: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '6 hari yang lalu',
      en: '6 days ago',
      zh: '6 天前',
      ms: '6 hari lalu',
    },
    comment: {
      id: 'Fitur Canvas dan unlimited reasoning di ChatGPT Pro jalan sempurna. Seller ramah dan terpercaya, recommended banget!',
      en: 'Canvas features and unlimited reasoning in ChatGPT Pro run flawlessly. Friendly and trustworthy seller, highly recommended!',
      zh: 'ChatGPT Pro 上的 Canvas 画布与无限制推理完全正常运行。卖家非常热情可靠，强烈推荐！',
      ms: 'Ciri Canvas dan reasoning tanpa had dalam ChatGPT Pro berfungsi sempurna. Penjual ramah dan dipercayai!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['chatgpt-pro-1-month-promo', 'chatgpt-pro-promo-1-month', 'chatgpt-pro-promo-3-month', 'chatgpt-pro-promo-4-month', 'chatgpt-pro-1-month'],
  },

  // ==========================================
  // 5. CLAUDE PRO
  // ==========================================
  {
    id: 'rev-claude-pro-1',
    userName: 'Rian Pratama',
    userCity: 'Jakarta Selatan',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari yang lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'Claude 3.5 Sonnet Pro batas prompt luas banget buat bantu skripsi coding fullstack machine learning saya. Hubungi Telegram @buybitsofficial juga langsung dibalas cepat!',
      en: 'Claude 3.5 Sonnet Pro has generous prompt limits that helped immensely with my fullstack ML coding thesis. Telegram support @buybitsofficial replied immediately!',
      zh: 'Claude 3.5 Sonnet Pro 额度非常充足，对我做全栈机器学习代码毕设帮助巨大。联系 Telegram @buybitsofficial 客服回复也非常快！',
      ms: 'Claude 3.5 Sonnet Pro had mesej sangat luas untuk bantu projek pengekodan ML saya. Sokongan Telegram @buybitsofficial pun terus balas pantas!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['claude-pro-1-month-promo', 'claude-pro-promo-1-month', 'claude-pro-promo-3-month', 'claude-pro-1-month', 'claude-pro-1-year'],
  },
  {
    id: 'rev-claude-pro-2',
    userName: 'Arif Hidayat',
    userCity: 'Tangerang',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '4 hari yang lalu',
      en: '4 days ago',
      zh: '4 天前',
      ms: '4 hari lalu',
    },
    comment: {
      id: 'Fitur Projects dan Artifacts di Claude Pro sangat membantu manajemen dokumen tim kami. Akun langsung aktif, legal dan private 100%.',
      en: 'Claude Pro Projects and Artifacts features are game changers for our team document workflows. Activated immediately, 100% legal & private.',
      zh: 'Claude Pro 的 Projects 和 Artifacts 互动面板极大提升了我司团队文档管理效率。秒级开通，100% 正规独享。',
      ms: 'Ciri Projects dan Artifacts dalam Claude Pro sangat memudahkan pengurusan dokumen pasukan kami. Aktif serta-merta, sah dan peribadi.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['claude-pro-1-month-promo', 'claude-pro-promo-1-month', 'claude-pro-promo-3-month', 'claude-pro-1-month', 'claude-pro-1-year'],
  },
  {
    id: 'rev-claude-pro-3',
    userName: 'Clarissa Tan',
    userCity: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '6 hari yang lalu',
      en: '6 days ago',
      zh: '6 天前',
      ms: '6 hari lalu',
    },
    comment: {
      id: 'Bagus banget, dapat akun fresh Claude Pro bisa langsung ganti password. Garansi 30 hari penuh bikin tenang.',
      en: 'Great service, received a fresh Claude Pro account with full ability to change password. 30-day warranty gives peace of mind.',
      zh: '非常棒，拿到的是全新的 Claude Pro 账号，可以自由修改密码。30 天完整售后质保让人放心。',
      ms: 'Bagus sangat, dapat akaun Claude Pro segar boleh tukar kata laluan sendiri. Jaminan 30 hari penuh.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['claude-pro-1-month-promo', 'claude-pro-promo-1-month', 'claude-pro-promo-3-month', 'claude-pro-1-month', 'claude-pro-1-year'],
  },

  // ==========================================
  // 6. CLAUDE MAX (5X & 20X)
  // ==========================================
  {
    id: 'rev-claude-max-1',
    userName: 'Daniel Santoso',
    userCity: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '3 hari yang lalu',
      en: '3 days ago',
      zh: '3 天前',
      ms: '3 hari lalu',
    },
    comment: {
      id: 'Claude Max 5X / 20X kuota gila-gilaan berlimpah tanpa takut limit per 5 jam. Sangat recommended untuk agency & tim developer yang butuh coding nonstop!',
      en: 'Claude Max 5X / 20X offers tremendous quotas with zero fears of 5-hour rate limits. Highly recommended for agencies & dev teams requiring 24/7 coding!',
      zh: 'Claude Max 5X / 20X 配额极其充沛，彻底告别 5 小时限流等待。强烈推荐给需要全天候编程的技术团队与工作室！',
      ms: 'Claude Max 5X / 20X kuota amat melimpah tanpa risau had setiap 5 jam. Sangat disyorkan untuk agensi & pasukan pembangun!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['claude-max-5x-promo-1-month', 'claude-max-20x-promo-1-month', 'claude-max-5x-promo-3-month', 'claude-max-5x-1-month', 'claude-max-5x-1-year', 'claude-max-20x-1-month', 'claude-max-20x-1-year'],
  },
  {
    id: 'rev-claude-max-2',
    userName: 'Michelle Wijaya',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari yang lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Kapasitas prompt Claude Max 20X ngebantu banget waktu deadline sprint startup kami. Bebas limit dan respon super cepat!',
      en: 'Claude Max 20X prompt capacity helped immensely during our startup sprint deadline. Zero rate limits and super fast responses!',
      zh: 'Claude Max 20X 的超大配额在我们创业公司冲刺发版期帮了大忙。彻底摆脱频控限制，响应极快！',
      ms: 'Kapasiti prompt Claude Max 20X sangat membantu semasa pecutan projek kami. Tiada had dan tindak balas amat pantas!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['claude-max-5x-promo-1-month', 'claude-max-20x-promo-1-month', 'claude-max-5x-promo-3-month', 'claude-max-5x-1-month', 'claude-max-5x-1-year', 'claude-max-20x-1-month', 'claude-max-20x-1-year'],
  },
  {
    id: 'rev-claude-max-3',
    userName: 'Eko Prasetyo',
    userCity: 'Yogyakarta',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '1 minggu yang lalu',
      en: '1 week ago',
      zh: '1 周前',
      ms: '1 minggu lalu',
    },
    comment: {
      id: 'Akun exclusive Claude Max, performa super cepat tanpa lag. Top seller digital yang beneran amanah di Indonesia.',
      en: 'Exclusive Claude Max account, lightning fast performance with no lag. Top trustworthy digital seller in Indonesia.',
      zh: '真正的独占高端 Claude Max 账号，性能极快无延迟。国内最值得信赖的正规数字化服务商。',
      ms: 'Akaun eksklusif Claude Max, prestasi pantas tanpa lag. Penjual digital terbaik yang amat dipercayai.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['claude-max-5x-promo-1-month', 'claude-max-20x-promo-1-month', 'claude-max-5x-promo-3-month', 'claude-max-5x-1-month', 'claude-max-5x-1-year', 'claude-max-20x-1-month', 'claude-max-20x-1-year'],
  },

  // ==========================================
  // 7. CURSOR
  // ==========================================
  {
    id: 'rev-cursor-1',
    userName: 'Bagus Prakoso',
    userCity: 'Depok',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari yang lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'Cursor Pro tab autocompletion dan Composer-nya luar biasa ngebut! Fast requests lancar tanpa antri. Garansi 30 hari bikin tenang.',
      en: 'Cursor Pro tab autocompletion and Composer are blisteringly fast! Fast requests run without queues. 30-day warranty gives total peace of mind.',
      zh: 'Cursor Pro 的 Tab 自动补全和 Composer 极速响应！快速请求完全不用排队。30 天全额质保让人格外放心。',
      ms: 'Cursor Pro tab autocompletion dan Composer sangat laju! Permintaan pantas lancar tanpa menunggu. Jaminan 30 hari memberi ketenangan.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['cursor-pro-promo-standard', 'cursor-pro-plus-promo', 'cursor-ultra-promo', 'cursor-pro', 'cursor-pro-plus', 'cursor-ultra'],
  },
  {
    id: 'rev-cursor-2',
    userName: 'Rio Ferdinand',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '4 hari yang lalu',
      en: '4 days ago',
      zh: '4 天前',
      ms: '4 hari lalu',
    },
    comment: {
      id: 'Multi-file editing dan codebase indexing Cursor Pro sangat responsif. Fast requests 500/bulan aman terkendali.',
      en: 'Multi-file editing and codebase indexing in Cursor Pro are extremely responsive. 500 fast requests/month work flawlessly.',
      zh: 'Cursor Pro 多文件代码重构与代码库索引响应极度敏捷。每月 500 次高速高级请求稳定好用。',
      ms: 'Penyuntingan berbilang fail dan pengindeksan kod Cursor Pro amat responsif. Permintaan pantas 500/bulan berjalan lancar.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['cursor-pro-promo-standard', 'cursor-pro-plus-promo', 'cursor-ultra-promo', 'cursor-pro', 'cursor-pro-plus', 'cursor-ultra'],
  },
  {
    id: 'rev-cursor-3',
    userName: 'Irwan Setiawan',
    userCity: 'Bandung',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '6 hari yang lalu',
      en: '6 days ago',
      zh: '6 天前',
      ms: '6 hari lalu',
    },
    comment: {
      id: 'Akun private Cursor bergaransi 30 hari, coding engine Claude 3.5 Sonnet jalan maksimal tanpa hambatan.',
      en: 'Private Cursor account with 30-day warranty, Claude 3.5 Sonnet coding engine runs at full speed without bottlenecks.',
      zh: '正规 30 天质保独享 Cursor 账号，Claude 3.5 Sonnet 编程引擎满速运行无阻碍。',
      ms: 'Akaun Cursor peribadi berwaranti 30 hari, enjin pengekodan Claude 3.5 Sonnet berfungsi pada kelajuan maksimum.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['cursor-pro-promo-standard', 'cursor-pro-plus-promo', 'cursor-ultra-promo', 'cursor-pro', 'cursor-pro-plus', 'cursor-ultra'],
  },

  // ==========================================
  // 8. NETFLIX
  // ==========================================
  {
    id: 'rev-netflix-1',
    userName: 'Dimas Anggara',
    userCity: 'Yogyakarta',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '1 minggu yang lalu',
      en: '1 week ago',
      zh: '1 周前',
      ms: '1 minggu lalu',
    },
    comment: {
      id: 'Netflix 4K UHD Ultra HD lancar jaya, profil pribadi dengan PIN aman tanpa terganggu orang lain. Sudah langganan bulanan di BuyBits.',
      en: 'Netflix 4K Ultra HD runs crisp and smooth, private profile with security PIN so nobody interferes. Monthly subscriber at BuyBits.',
      zh: 'Netflix 4K 超高清画质丝滑清晰，专属独立车位带 PIN 码，完全不会被他人干扰。每月都在 BuyBits 稳定续费。',
      ms: 'Netflix 4K Ultra HD berjalan lancar dan jernih, profil peribadi dengan PIN selamat tanpa gangguan orang lain. Pelanggan setia di BuyBits.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['netflix-private-1-bulan', 'netflix-private-7-hari'],
  },
  {
    id: 'rev-netflix-2',
    userName: 'Sarah Amanda',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '3 hari yang lalu',
      en: '3 days ago',
      zh: '3 天前',
      ms: '3 hari lalu',
    },
    comment: {
      id: 'Akun Netflix 4K UHD private resmi bergaransi 30 hari penuh. Login di Smart TV langsung jalan, gambar super jernih Dolby Vision!',
      en: 'Official private Netflix 4K UHD account with full 30-day warranty. Logged into Smart TV smoothly, Dolby Vision looks amazing!',
      zh: '正版独享 Netflix 4K UHD，30 天全额质保。智能电视直接顺利登录，杜比视界画质太震撼了！',
      ms: 'Akaun Netflix 4K UHD peribadi sah dengan jaminan 30 hari penuh. Log masuk Smart TV lancar, gambar Dolby Vision sangat jernih!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['netflix-private-1-bulan', 'netflix-private-7-hari'],
  },
  {
    id: 'rev-netflix-3',
    userName: 'Kevin Pratama',
    userCity: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari yang lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Sudah 6 bulan langganan Netflix di BuyBits. Proses order 1 menit kredensial langsung terkirim ke email, pelayanan CS mantap!',
      en: 'Subscribed to Netflix at BuyBits for 6 months now. 1-minute order process, credentials delivered straight to email, great CS!',
      zh: '已经在 BuyBits 连续订阅 Netflix 6个月了。1分钟极速自动发货到邮箱，客服响应很及时！',
      ms: 'Dah 6 bulan langgan Netflix di BuyBits. Proses 1 minit detail akaun terus dihantar ke e-mel, khidmat pelanggan mantap!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['netflix-private-1-bulan', 'netflix-private-7-hari'],
  },

  // ==========================================
  // 9. SPOTIFY
  // ==========================================
  {
    id: 'rev-spotify-1',
    userName: 'Maya Lestari',
    userCity: 'Bandung',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '4 hari yang lalu',
      en: '4 days ago',
      zh: '4 天前',
      ms: '4 hari lalu',
    },
    comment: {
      id: 'Spotify Premium audio high quality, playlist tersimpan rapi tanpa iklan sama sekali. Aktivasi instan 1 menit langsung jadi.',
      en: 'Spotify Premium high audio quality, all playlists saved intact with zero ads. Instant 1-minute activation completed right away.',
      zh: 'Spotify Premium 极高音质，歌单完整保留没有任何广告打扰。付款后 1 分钟闪电激活完成。',
      ms: 'Spotify Premium kualiti audio tinggi, senarai main kekal tanpa sebarang iklan. Pengaktifan segera 1 minit selesai.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['spotify-premium-1-bulan', 'spotify-premium-2-bulan'],
  },
  {
    id: 'rev-spotify-2',
    userName: 'Rizky Kurnia',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari yang lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'Akun Spotify private individual, download lagu offline lancar dan kualitas audio Very High lossless. Recommended!',
      en: 'Individual private Spotify account, offline song downloads work smoothly with Very High audio quality. Recommended!',
      zh: '专属个人 Spotify 独立会员，离线下载播放顺畅，Very High 顶级音质表现极佳。强烈推荐！',
      ms: 'Akaun Spotify peribadi individu, muat turun lagu luar talian lancar dan kualiti audio Very High. Disyorkan!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['spotify-premium-1-bulan', 'spotify-premium-2-bulan'],
  },
  {
    id: 'rev-spotify-3',
    userName: 'Jessica Lim',
    userCity: 'Medan',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '6 hari yang lalu',
      en: '6 days ago',
      zh: '6 天前',
      ms: '6 hari lalu',
    },
    comment: {
      id: 'Anti banned, aktivasi instan cuma hitungan menit. Selalu langganan di sini untuk kebutuhan streaming musik harian.',
      en: 'Anti-ban guarantee, instant activation in just minutes. Always subscribe here for daily music streaming needs.',
      zh: '稳定防封防掉，几分钟内极速开通。平时每天听歌一直在他们家续费，非常省心。',
      ms: 'Anti-ban, pengaktifan segera hanya beberapa minit. Sentiasa langgan di sini untuk penstriman muzik harian.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['spotify-premium-1-bulan', 'spotify-premium-2-bulan'],
  },

  // ==========================================
  // 10. CAPCUT
  // ==========================================
  {
    id: 'rev-capcut-1',
    userName: 'Nadia Putri',
    userCity: 'Medan',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '1 minggu yang lalu',
      en: '1 week ago',
      zh: '1 周前',
      ms: '1 minggu lalu',
    },
    comment: {
      id: 'CapCut Pro semua efek dan template premium kebuka, export video 4K tanpa watermark lancar jaya. Seller amanah dan cepat respon.',
      en: 'CapCut Pro unlocked all premium effects and templates, smooth 4K video exports with no watermark. Trustworthy and rapid seller response.',
      zh: 'CapCut Pro 解锁全部高级特效和爆款模板，4K 导出丝滑无水印。卖家服务周到且发货极快。',
      ms: 'CapCut Pro membuka semua kesan dan templat premium, eksport video 4K tanpa tera air berjalan lancar. Penjual amanah.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['capcut-head-35-hari'],
  },
  {
    id: 'rev-capcut-2',
    userName: 'Bayu Saputra',
    userCity: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '3 hari yang lalu',
      en: '3 days ago',
      zh: '3 天前',
      ms: '3 hari lalu',
    },
    comment: {
      id: 'Fitur CapCut Pro auto captions dan cloud storage jalan lancar buat kerjaan video editor agensi kami. Puas banget!',
      en: 'CapCut Pro auto captions and cloud storage features work smoothly for our agency video editing work. Highly satisfied!',
      zh: 'CapCut Pro 的智能自动字幕和云空间功能为我们广告视频剪辑提供了巨大帮助。非常满意！',
      ms: 'Ciri sari kata automatik CapCut Pro dan storan awan berjalan lancar untuk kerja penyuntingan video agensi kami.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['capcut-head-35-hari'],
  },
  {
    id: 'rev-capcut-3',
    userName: 'Vina Melinda',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari yang lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Sangat recommended buat konten kreator TikTok dan Reels. Template viral kebuka semua, tanpa watermark!',
      en: 'Highly recommended for TikTok and Reels content creators. All viral templates unlocked with zero watermark!',
      zh: '强烈推荐给 TikTok 和 Reels 短视频创作者。爆款模板全部可用，高清无水印导出！',
      ms: 'Sangat disyorkan untuk pencipta kandungan TikTok dan Reels. Semua templat viral dibuka tanpa tera air!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['capcut-head-35-hari'],
  },

  // ==========================================
  // 11. OPENAI API & DEEPSEEK API
  // ==========================================
  {
    id: 'rev-api-1',
    userName: 'Wei Jie Chen',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '3 hari yang lalu',
      en: '3 days ago',
      zh: '3 天前',
      ms: '3 hari lalu',
    },
    comment: {
      id: 'API Key resmi saldo penuh, langsung dihubungkan ke Next.js dan n8n backend berjalan mulus dengan latency rendah.',
      en: 'Official API Key with full balance, connected directly to Next.js and n8n backend with low latency and reliable rate limits.',
      zh: '正版足额 API 密钥，直接接入我的 Next.js 与 n8n 后端，延迟低且速率稳定。',
      ms: 'Kunci API rasmi dengan baki penuh, disambungkan terus ke pelayan Next.js dan n8n dengan kependaman rendah.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['api-key-openai-1000', 'api-key-openai-5000', 'api-key-openai-10000', 'api-key-deepseek-1000', 'api-key-deepseek-5000', 'api-key-deepseek-10000'],
  },
  {
    id: 'rev-api-2',
    userName: 'Taufik Hidayat',
    userCity: 'Bandung',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari yang lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'DeepSeek API latency sangat rendah (<500ms), token melimpah dan saldo terverifikasi akurat di dashboard resmi.',
      en: 'DeepSeek API latency is ultra low (<500ms), abundant tokens and balance verified accurately on the official dashboard.',
      zh: 'DeepSeek API 响应延迟极低（<500ms），Token 配额充足，控制台余额真实且与购买完全一致。',
      ms: 'Kependaman DeepSeek API sangat rendah (<500ms), token melimpah dan baki disahkan tepat pada papan pemuka rasmi.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['api-key-openai-1000', 'api-key-openai-5000', 'api-key-openai-10000', 'api-key-deepseek-1000', 'api-key-deepseek-5000', 'api-key-deepseek-10000'],
  },
  {
    id: 'rev-api-3',
    userName: 'Steven Hartono',
    userCity: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari yang lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'OpenAI API Tier-1 resmi, tidak ada rate limit TPM/RPM yang mencekik. Sangat cocok untuk aplikasi production!',
      en: 'Official Tier-1 OpenAI API key with generous TPM/RPM rate limits. Perfect for production web apps!',
      zh: '正规 Tier-1 级别 OpenAI API Key，无苛刻并发与频控限制。非常适合上线生产级商用应用！',
      ms: 'Kunci API OpenAI Tier-1 rasmi, tiada had kadar TPM/RPM yang menyusahkan. Sesuai untuk aplikasi pengeluaran!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['api-key-openai-1000', 'api-key-openai-5000', 'api-key-openai-10000', 'api-key-deepseek-1000', 'api-key-deepseek-5000', 'api-key-deepseek-10000'],
  },

  // ==========================================
  // 12. LEONARDO AI
  // ==========================================
  {
    id: 'rev-leonardo-1',
    userName: 'Farhan Maulana',
    userCity: 'Semarang',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari yang lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Leonardo AI Pro token kencang, Alchemy v2 dan PhotoReal aktif tanpa limit harian. Sangat recommended buat desainer grafis!',
      en: 'Leonardo AI Pro fast tokens, Alchemy v2 and PhotoReal active with no daily cap. Highly recommended for graphic designers!',
      zh: 'Leonardo AI Pro 生成速度极快，Alchemy v2 和 PhotoReal 功能全开无每日上限。设计师必备！',
      ms: 'Leonardo AI Pro token pantas, Alchemy v2 dan PhotoReal aktif tanpa had harian. Sangat disyorkan untuk pereka grafik!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['leonardo-ai-pro-artisan-1-month', 'leonardo-ai-pro-artisan-yearly', 'leonardo-ai-pro-maestro-1-month'],
  },
  {
    id: 'rev-leonardo-2',
    userName: 'Bella Safira',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari yang lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'Render photorealistic Leonardo AI Maestro kualitas ultra HD. Akun fresh dan private 100% aman bergaransi!',
      en: 'Ultra HD photorealistic generation in Leonardo AI Maestro. Fresh private account, 100% secure with warranty!',
      zh: 'Leonardo AI Maestro 的写实渲染效果达到了超清影院级。新号纯独享，售后保障很齐全！',
      ms: 'Penjanaan fotorealistik Leonardo AI Maestro berkualiti ultra HD. Akaun segar dan peribadi 100% selamat!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['leonardo-ai-pro-artisan-1-month', 'leonardo-ai-pro-artisan-yearly', 'leonardo-ai-pro-maestro-1-month'],
  },
  {
    id: 'rev-leonardo-3',
    userName: 'Genta Pratama',
    userCity: 'Bandung',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '4 hari yang lalu',
      en: '4 days ago',
      zh: '4 天前',
      ms: '4 hari lalu',
    },
    comment: {
      id: 'Unlimited generation santai tanpa mikir token habis. CS responsive banget via Telegram!',
      en: 'Unlimited relaxed generation without worrying about token depletion. Extremely responsive CS via Telegram!',
      zh: '无限量慢速生成模式用起来太舒心了，完全不用担心算力耗尽。Telegram 客服回复也非常神速！',
      ms: 'Penjanaan tanpa had tanpa risau token habis. Khidmat pelanggan sangat responsif melalui Telegram!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['leonardo-ai-pro-artisan-1-month', 'leonardo-ai-pro-artisan-yearly', 'leonardo-ai-pro-maestro-1-month'],
  },

  // ==========================================
  // 13. WETV
  // ==========================================
  {
    id: 'rev-wetv-1',
    userName: 'Cindy Claudia',
    userCity: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '6 hari yang lalu',
      en: '6 days ago',
      zh: '6 天前',
      ms: '6 hari lalu',
    },
    comment: {
      id: 'WeTV VIP aktif 1 bulan penuh, nonton drama series Korea dan China tanpa jeda iklan. Kualitas Full HD bening banget!',
      en: 'WeTV VIP active for full month, watching Asian drama series with zero ad interruptions. Crisp Full HD streaming quality!',
      zh: 'WeTV VIP 完整一个月有效，追热播影视剧完全无广告插播。全高清画质十分清晰！',
      ms: 'WeTV VIP aktif 1 bulan penuh, tonton drama bersiri tanpa sebarang iklan. Kualiti Full HD sangat jernih!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['wetv-1-bulan'],
  },
  {
    id: 'rev-wetv-2',
    userName: 'Ratna Sari',
    userCity: 'Yogyakarta',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '3 hari yang lalu',
      en: '3 days ago',
      zh: '3 天前',
      ms: '3 hari lalu',
    },
    comment: {
      id: 'Fast respon, akun VIP WeTV langsung aktif. Kualitas streaming 1080p jernih dan server super cepat.',
      en: 'Fast response, WeTV VIP account activated right away. 1080p streaming is crystal clear with fast servers.',
      zh: '响应超快，WeTV VIP 账号秒级开通。1080P 超清流媒体播放完全不卡顿。',
      ms: 'Maklum balas pantas, akaun VIP WeTV terus aktif. Penstriman 1080p sangat jernih dan pantas.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['wetv-1-bulan'],
  },
  {
    id: 'rev-wetv-3',
    userName: 'Dennis Wijaya',
    userCity: 'Bandung',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari yang lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Akun legal bergaransi, semua episode VIP langsung kebuka tanpa perlu nunggu jadwal rilis reguler.',
      en: 'Legal account with warranty, all VIP early access episodes unlocked with zero waiting.',
      zh: '正版质保账号，全部 VIP 超前点播与抢先剧集直接解锁，无需等待常规更新周期。',
      ms: 'Akaun sah berwaranti, semua episod VIP dibuka terus tanpa perlu menunggu jadual biasa.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['wetv-1-bulan'],
  },

  // ==========================================
  // 14. INSTAGRAM & TIKTOK FOLLOWERS
  // ==========================================
  {
    id: 'rev-followers-1',
    userName: 'Aditya Pratama',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '4 hari yang lalu',
      en: '4 days ago',
      zh: '4 天前',
      ms: '4 hari lalu',
    },
    comment: {
      id: 'Layanan followers masuk bertahap rapi dan aman untuk algoritma akun. Tidak perlu kirim password, proses cepat.',
      en: 'Followers delivered naturally and safely for the account algorithm. No password required, fast and secure process.',
      zh: '粉丝增量自然有序，对账号算法权重非常安全。无需提供账号密码，发货快速稳定。',
      ms: 'Perkhidmatan pengikut masuk secara berperingkat dan selamat untuk akaun. Tiada kata laluan diperlukan.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['instagram-2000-followers', 'instagram-1000-followers', 'tiktok-2000-followers', 'tiktok-1000-followers'],
  },
  {
    id: 'rev-followers-2',
    userName: 'Tiara Anindita',
    userCity: 'Bandung',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari yang lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'Followers aktif Indonesia beneran masuk rapi, engagement rate akun olshop saya langsung naik drastis!',
      en: 'Real active Indonesian followers delivered smoothly, my online shop account engagement skyrocketed!',
      zh: '真实活跃粉丝有序到账，我电商店铺账号的互动与曝光率立刻大幅上升！',
      ms: 'Pengikut aktif sebenar masuk teratur, kadar interaksi akaun kedai dalam talian saya terus meningkat!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['instagram-2000-followers', 'instagram-1000-followers', 'tiktok-2000-followers', 'tiktok-1000-followers'],
  },
  {
    id: 'rev-followers-3',
    userName: 'Reza Pahlevi',
    userCity: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari yang lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Sudah unlock fitur Live TikTok berkat followers dari BuyBits. Proses cepat tanpa minta password, 100% aman.',
      en: 'Unlocked TikTok Live feature thanks to followers from BuyBits. Fast process with zero password required, 100% safe.',
      zh: '多亏在 BuyBits 购买的粉丝，顺利解锁了 TikTok 直播带货权限。不需要提供密码，100% 安全可靠。',
      ms: 'Dah buka ciri Siaran Langsung TikTok hasil pengikut dari BuyBits. Proses pantas tanpa kata laluan, 100% selamat.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['instagram-2000-followers', 'instagram-1000-followers', 'tiktok-2000-followers', 'tiktok-1000-followers'],
  },

  // ==========================================
  // 15. KIRO AI & QODER
  // ==========================================
  {
    id: 'rev-kiro-qoder-1',
    userName: 'Ilham Ramadhan',
    userCity: 'Bandung',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '3 hari yang lalu',
      en: '3 days ago',
      zh: '3 天前',
      ms: '3 hari lalu',
    },
    comment: {
      id: 'Kiro AI & Qoder IDE token melimpah, integrasi prompt dan coding engine sangat responsive. Sangat membantu produktivitas harian.',
      en: 'Kiro AI & Qoder IDE quota is plentiful, prompt integration and coding engine are super responsive. Great productivity booster.',
      zh: 'Kiro AI 与 Qoder IDE 配额充足，提示词集成与代码引擎响应灵敏。日常开发效率大幅提升。',
      ms: 'Kiro AI & Qoder IDE kuota banyak, integrasi prompt dan enjin kod sangat pantas. Sangat membantu produktiviti harian.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['kiro-ide-promo-8000', 'kiro-ai-pro-1000', 'kiro-ai-pro-plus-2000', 'kiro-ai-power-10000', 'qoder-pro', 'qoder-pro-plus', 'qoder-ultra'],
  },
  {
    id: 'rev-kiro-qoder-2',
    userName: 'Doni Prasetyo',
    userCity: 'Jakarta',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '2 hari yang lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'Qoder IDE tools autocomplete sangat akurat, integrasi terminal dan AI assistant seamless tanpa kendala.',
      en: 'Qoder IDE autocomplete is remarkably accurate, seamless terminal and AI assistant integration with zero hiccups.',
      zh: 'Qoder IDE 的智能补全非常精准，终端与 AI 助手集成丝滑流畅无任何故障。',
      ms: 'Qoder IDE autocomplete sangat tepat, integrasi terminal dan pembantu AI lancar tanpa masalah.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['kiro-ide-promo-8000', 'kiro-ai-pro-1000', 'kiro-ai-pro-plus-2000', 'kiro-ai-power-10000', 'qoder-pro', 'qoder-pro-plus', 'qoder-ultra'],
  },
  {
    id: 'rev-kiro-qoder-3',
    userName: 'Satria Yudha',
    userCity: 'Semarang',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '5 hari yang lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Token ribuan langsung ready, akun private bergaransi ganti baru jika ada kendala. Selalu puas belanja di BuyBits.',
      en: 'Thousands of tokens ready instantly, private account with free replacement warranty if any issues occur. Always satisfied at BuyBits.',
      zh: '数千 Token 配额即时到账，质保期内有问题包换新号。在 BuyBits 消费一直非常满意。',
      ms: 'Ribuan token sedia serta-merta, akaun peribadi dengan jaminan ganti baru jika ada masalah. Sentiasa puas hati di BuyBits.',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['kiro-ide-promo-8000', 'kiro-ai-pro-1000', 'kiro-ai-pro-plus-2000', 'kiro-ai-power-10000', 'qoder-pro', 'qoder-pro-plus', 'qoder-ultra'],
  },
];

/**
 * Returns strictly isolated reviews for a specific product ID.
 * Gemini reviews only appear on Gemini, Claude on Claude, Netflix on Netflix, etc.
 * Guarantees that EVERY product in the store displays at least 3-4 high quality reviews!
 */
export function getReviewsForProduct(product: Product, language: Language): Review[] {
  if (!product) return [];

  // 1. Any user-submitted reviews saved on the product object
  const userReviews = (product.reviews || []).filter((r) => r && r.id && !r.id.startsWith('rev-'));

  // 2. Filter matching reviews by product ID or brand/name matcher
  const pId = (product.id || '').toLowerCase();
  const pName = (product.name || '').toLowerCase();
  const pBrand = (product.brand || '').toLowerCase();
  const pCat = (product.category || '').toUpperCase();

  const matched = PRODUCT_SPECIFIC_REVIEWS.filter((r) => {
    // Exact ID match
    if (r.productKeys.includes(product.id)) return true;

    // Strict brand & name match fallback
    if ((pBrand === 'google' || pId.includes('gemini') || pName.includes('gemini') || pName.includes('google')) &&
        (pId.includes('ultra') || pName.includes('ultra'))) {
      return r.productKeys.some((k) => k.includes('gemini-ultra') || k.includes('google-ai-ultra'));
    }
    if ((pBrand === 'google' || pId.includes('gemini') || pName.includes('gemini') || pName.includes('google')) &&
        !pId.includes('ultra') && !pName.includes('ultra')) {
      return r.productKeys.some((k) => k.includes('gemini-pro') || k.includes('google-ai-pro'));
    }
    if ((pBrand === 'chatgpt' || pId.includes('chatgpt') || pName.includes('chatgpt')) &&
        (pId.includes('pro') || pName.includes('pro'))) {
      return r.productKeys.some((k) => k.includes('chatgpt-pro'));
    }
    if ((pBrand === 'chatgpt' || pId.includes('chatgpt') || pName.includes('chatgpt')) &&
        (pId.includes('plus') || pName.includes('plus'))) {
      return r.productKeys.some((k) => k.includes('chatgpt-plus'));
    }
    if ((pBrand === 'claude' || pId.includes('claude') || pName.includes('claude')) &&
        (pId.includes('max') || pName.includes('max'))) {
      return r.productKeys.some((k) => k.includes('claude-max'));
    }
    if ((pBrand === 'claude' || pId.includes('claude') || pName.includes('claude')) &&
        !pId.includes('max') && !pName.includes('max')) {
      return r.productKeys.some((k) => k.includes('claude-pro'));
    }
    if (pBrand === 'cursor' || pId.includes('cursor') || pName.includes('cursor')) {
      return r.productKeys.some((k) => k.includes('cursor'));
    }
    if (pBrand === 'netflix' || pId.includes('netflix') || pName.includes('netflix')) {
      return r.productKeys.some((k) => k.includes('netflix'));
    }
    if (pBrand === 'spotify' || pId.includes('spotify') || pName.includes('spotify')) {
      return r.productKeys.some((k) => k.includes('spotify'));
    }
    if (pBrand === 'capcut' || pId.includes('capcut') || pName.includes('capcut')) {
      return r.productKeys.some((k) => k.includes('capcut'));
    }
    if (pBrand === 'wetv' || pId.includes('wetv') || pName.includes('wetv')) {
      return r.productKeys.some((k) => k.includes('wetv'));
    }
    if (pBrand === 'instagram' || pBrand === 'tiktok' || pId.includes('followers') || pName.includes('followers')) {
      return r.productKeys.some((k) => k.includes('followers'));
    }
    if (pBrand === 'kiro' || pBrand === 'qoder' || pId.includes('kiro') || pId.includes('qoder') || pName.includes('kiro') || pName.includes('qoder')) {
      return r.productKeys.some((k) => k.includes('kiro') || k.includes('qoder'));
    }
    if (pBrand === 'openai' || pBrand === 'deepseek' || pCat === 'API' || pId.includes('api-key')) {
      return r.productKeys.some((k) => k.includes('api'));
    }
    if (pBrand === 'leonardo' || pId.includes('leonardo') || pName.includes('leonardo')) {
      return r.productKeys.some((k) => k.includes('leonardo'));
    }

    return false;
  });

  const localizedItems: Review[] = matched.map((item) => ({
    id: `${product.id}-${item.id}`,
    userName: item.userName,
    userCity: item.userCity,
    avatar: item.avatar,
    rating: item.rating,
    date: item.date[language] ?? item.date.id,
    comment: item.comment[language] ?? item.comment.id,
    isVerified: item.isVerified,
    isDemo: item.isDemo ?? true,
    productVariant: product.durationBadge || '1 BULAN',
  }));

  // Top up to ensure at least 3 reviews are ALWAYS present for ANY product in the catalog!
  if (localizedItems.length < 3) {
    let hash = 0;
    for (let i = 0; i < (product.id || '').length; i++) {
      hash = (hash * 31 + product.id.charCodeAt(i)) >>> 0;
    }
    for (let i = 0; i < UNIVERSAL_FALLBACK_REVIEWS.length && localizedItems.length < 3; i++) {
      const fallbackItem = UNIVERSAL_FALLBACK_REVIEWS[(hash + i) % UNIVERSAL_FALLBACK_REVIEWS.length];
      if (!localizedItems.some((r) => r.userName === fallbackItem.userName)) {
        localizedItems.push({
          id: `${product.id}-${fallbackItem.id}`,
          userName: fallbackItem.userName,
          userCity: fallbackItem.userCity,
          avatar: fallbackItem.avatar,
          rating: fallbackItem.rating,
          date: fallbackItem.date[language] ?? fallbackItem.date.id,
          comment: fallbackItem.comment[language] ?? fallbackItem.comment.id,
          isVerified: fallbackItem.isVerified,
          isDemo: true,
          productVariant: product.durationBadge || '1 BULAN',
        });
      }
    }
  }

  return [...userReviews, ...localizedItems];
}

export const getProductReviews = getReviewsForProduct;
