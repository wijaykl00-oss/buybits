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
  productKeys: string[]; // Strict product ID matchers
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
      id: 'Trusted seller! Proses cepat dan semuanya berfungsi dengan baik. Gemini Ultra + Veo 2 video generation-nya luar biasa jernih, limit token sangat luas untuk deep reasoning.',
      en: 'Trusted seller! Fast process and everything works perfectly. Gemini Ultra + Veo 2 video generation is stunningly clear, token limits are huge for deep reasoning.',
      zh: '值得信赖的卖家！发货极快且一切功能运转完美。Gemini Ultra 搭配 Veo 2 视频生成效果极佳，深度推理额度十分充足。',
      ms: 'Penjual dipercayai! Proses pantas dan semuanya berfungsi dengan cemerlang. Gemini Ultra + Veo 2 video generation sangat jernih dan had token amat luas.',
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
      id: 'Good service, harga oke, recommended banget! Akun private Google Gemini Ultra beneran fresh bukan sharing. Langsung login tanpa kendala 2FA.',
      en: 'Good service, great price, highly recommended! The private Google Gemini Ultra account is genuinely fresh, not shared. Logged in seamlessly without 2FA issues.',
      zh: '服务极好，价格公道，非常推荐！这台 Google Gemini Ultra 是真正的独享新号，非共享，无任何 2FA 阻碍直接顺利登录。',
      ms: 'Perkhidmatan bagus, harga berpatutan, sangat disyorkan! Akaun peribadi Google Gemini Ultra memang segar dan bukan kongsi. Log masuk lancar.',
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
      id: 'Pelayanan responsif dan proses pembelian mudah. Akun Gemini Pro langsung aktif dalam hitungan detik setelah bayar via QRIS.',
      en: 'Responsive service and effortless purchasing process. Gemini Pro account was active within seconds after paying via QRIS.',
      zh: '客服响应迅捷，购买流程非常顺畅。通过 QRIS 扫码支付后，Gemini Pro 账号几秒钟内便自动到账激活。',
      ms: 'Khidmat responsif dan proses pembelian mudah. Akaun Gemini Pro terus aktif dalam beberapa saat selepas bayar melalui QRIS.',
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
    userName: 'Kevin Wijaya',
    userCity: 'Jakarta Barat',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    date: {
      id: '1 hari yang lalu',
      en: '1 day ago',
      zh: '1 天前',
      ms: '1 hari lalu',
    },
    comment: {
      id: 'ChatGPT Plus GPT-4o lancar jaya, fitur Advanced Voice Mode dan Canvas jalan semua tanpa kendala. Beneran private dedicated legal!',
      en: 'ChatGPT Plus with GPT-4o works flawlessly, Advanced Voice Mode and Canvas all run with zero issues. Truly 100% private dedicated legal account!',
      zh: 'ChatGPT Plus 的 GPT-4o 模型流畅无比，高级语音模式（Advanced Voice）和 Canvas 功能全部完好可用。纯正正版独享！',
      ms: 'ChatGPT Plus GPT-4o berfungsi cemerlang, ciri Advanced Voice dan Canvas berjalan lancar tanpa masalah. Memang akaun sah peribadi!',
    },
    isVerified: true,
    isDemo: true,
    productKeys: ['chatgpt-plus-1-month-promo', 'chatgpt-plus-promo-1-month', 'chatgpt-plus-promo-3-month', 'chatgpt-plus-1-month', 'chatgpt-plus-1-year'],
  },
  {
    id: 'rev-chatgpt-plus-2',
    userName: 'Siti Rahma',
    userCity: 'Malang',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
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
];

/**
 * Returns strictly isolated reviews for a specific product ID.
 * Gemini reviews only appear on Gemini, Claude on Claude, Netflix on Netflix, etc.
 * Never leaks or mixes reviews across unrelated products!
 */
export function getReviewsForProduct(product: Product, language: Language): Review[] {
  // 1. Any user-submitted reviews saved on the product object
  const userReviews = (product.reviews || []).filter((r) => !r.id.startsWith('rev-'));

  // 2. Filter matching reviews by product ID or product key matcher
  const matched = PRODUCT_SPECIFIC_REVIEWS.filter((r) => {
    // Exact ID match
    if (r.productKeys.includes(product.id)) return true;

    // Strict brand & name match fallback to prevent accidental mismatch
    const pId = product.id.toLowerCase();
    const pName = product.name.toLowerCase();

    if (pId.includes('gemini-ultra') || pName.includes('gemini ultra') || pName.includes('ai ultra')) {
      return r.productKeys.some((k) => k.includes('gemini-ultra') || k.includes('ai-ultra'));
    }
    if (pId.includes('gemini-pro') || pName.includes('gemini pro') || pName.includes('ai pro')) {
      return r.productKeys.some((k) => k.includes('gemini-pro') || k.includes('ai-pro'));
    }
    if (pId.includes('chatgpt-plus') || pName.includes('chatgpt plus')) {
      return r.productKeys.some((k) => k.includes('chatgpt-plus'));
    }
    if (pId.includes('chatgpt-pro') || pName.includes('chatgpt pro')) {
      return r.productKeys.some((k) => k.includes('chatgpt-pro'));
    }
    if (pId.includes('claude-max') || pName.includes('claude max')) {
      return r.productKeys.some((k) => k.includes('claude-max'));
    }
    if (pId.includes('claude-pro') || pName.includes('claude pro')) {
      return r.productKeys.some((k) => k.includes('claude-pro'));
    }
    if (pId.includes('cursor') || pName.includes('cursor')) {
      return r.productKeys.some((k) => k.includes('cursor'));
    }
    if (pId.includes('netflix') || pName.includes('netflix')) {
      return r.productKeys.some((k) => k.includes('netflix'));
    }
    if (pId.includes('spotify') || pName.includes('spotify')) {
      return r.productKeys.some((k) => k.includes('spotify'));
    }
    if (pId.includes('capcut') || pName.includes('capcut')) {
      return r.productKeys.some((k) => k.includes('capcut'));
    }
    if (pId.includes('openai') && product.category === 'API') {
      return r.productKeys.some((k) => k.includes('openai'));
    }
    if (pId.includes('deepseek') && product.category === 'API') {
      return r.productKeys.some((k) => k.includes('deepseek'));
    }
    if (pId.includes('leonardo') || pName.includes('leonardo')) {
      return r.productKeys.some((k) => k.includes('leonardo'));
    }
    if (pId.includes('wetv') || pName.includes('wetv')) {
      return r.productKeys.some((k) => k.includes('wetv'));
    }
    if (pId.includes('instagram') || pId.includes('tiktok') || pName.includes('followers')) {
      return r.productKeys.some((k) => k.includes('followers'));
    }
    if (pId.includes('kiro') || pId.includes('qoder') || pName.includes('kiro') || pName.includes('qoder')) {
      return r.productKeys.some((k) => k.includes('kiro') || k.includes('qoder'));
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
    productVariant: product.durationBadge,
  }));

  return [...userReviews, ...localizedItems];
}

export const getProductReviews = getReviewsForProduct;
