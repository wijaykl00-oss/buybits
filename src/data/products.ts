import { Product } from '../types';
import { INDONESIAN_REVIEWS_POOL } from './reviews';

export const ALL_PRODUCTS: Product[] = [
  // [1/41] Claude Pro (AI Assistant)
  {
    id: "claude-pro",
    name: "Claude Pro",
    category: "AI Assistant",
    vendor: "Anthropic",
    subCategory: "ANTHROPIC",
    categoryBadgeText: "Anthropic",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Asisten AI paling cerdas untuk riset, koding, dan menulis.",
    description: "Akses ke semua model Claude termasuk Sonnet 4.6 dan Opus 4.7, jauh di atas batas tier gratis. Termasuk Claude Code, Cowork, Skills, dan MCP untuk workflow developer, ditambah mode Research, Projects tanpa batas, extended thinking, dan integrasi Microsoft 365.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 1280,
    priceIdr: 326000,
    priceUsd: 19.64,
    priceUnit: "/bln",
    brand: "claude",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    features: [
          "Semua model Claude (Sonnet 4.6 & Opus 4.7)",
          "Claude Code, Cowork, Skills & MCP",
          "Research, Projects tanpa batas, extended thinking",
          "Integrasi Microsoft 365 & voice mode"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 326000,
                "priceIntl": 1847,
                "priceUsd": 19.64
          },
          {
                "label": "1 Tahun",
                "price": 3325200,
                "note": "Hemat ~17%",
                "priceIntl": 18840,
                "priceUsd": 200.31
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [2/41] Claude Max 5x (AI Assistant)
  {
    id: "claude-max-5x",
    name: "Claude Max 5x",
    category: "AI Assistant",
    vendor: "Anthropic",
    subCategory: "ANTHROPIC",
    categoryBadgeText: "Anthropic",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Kapasitas 5x lipat Claude Pro untuk pengguna intensif.",
    description: "Kapasitas pemakaian 5x lipat dibanding Claude Pro dengan prioritas akses saat traffic tinggi. Cocok untuk pengguna harian intensif yang sering kena limit di paket Pro, dengan akses penuh ke Opus 4.7 dan seluruh tooling termasuk Claude Code.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 420,
    priceIdr: 1630000,
    priceUsd: 98.19,
    priceUnit: "/bln",
    brand: "claude",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    features: [
          "Kapasitas pemakaian 5x lipat Claude Pro",
          "Prioritas akses saat traffic tinggi",
          "Cocok untuk pengguna harian intensif",
          "Akses penuh Opus 4.7 + seluruh tooling"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 1630000,
                "priceIntl": 9235,
                "priceUsd": 98.19
          },
          {
                "label": "1 Tahun",
                "price": 17604000,
                "note": "Hemat ~10%",
                "priceIntl": 99739,
                "priceUsd": 1060.48
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [3/41] Claude Max 20x (AI Assistant)
  {
    id: "claude-max-20x",
    name: "Claude Max 20x",
    category: "AI Assistant",
    vendor: "Anthropic",
    subCategory: "ANTHROPIC",
    categoryBadgeText: "Anthropic",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Kelas power user — kapasitas 20x lipat Claude Pro.",
    description: "Kapasitas pemakaian 20x lipat dibanding Claude Pro — kelas power user. Ideal untuk menjalankan beberapa instance Claude Code paralel, dengan prioritas tertinggi dan akses penuh seluruh model dan fitur. Disebut deal terbaik di pasar untuk single power user.",
    isPrivate: true,
    rating: 5,
    soldCount: 260,
    priceIdr: 3260000,
    priceUsd: 196.39,
    priceUnit: "/bln",
    brand: "claude",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    features: [
          "Kapasitas pemakaian 20x lipat Claude Pro",
          "Jalankan beberapa instance Claude Code paralel",
          "Prioritas tertinggi di antara semua tier",
          "Akses penuh seluruh model & fitur"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 3260000,
                "priceIntl": 18470,
                "priceUsd": 196.39
          },
          {
                "label": "1 Tahun",
                "price": 35208000,
                "note": "Hemat ~10%",
                "priceIntl": 199479,
                "priceUsd": 2120.96
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [4/41] Google AI Pro (AI Assistant)
  {
    id: "google-ai-pro",
    name: "Google AI Pro",
    category: "AI Assistant",
    vendor: "Google",
    subCategory: "GOOGLE",
    categoryBadgeText: "Google",
    durationBadge: "12 BULAN",
    badgeStyle: 'outline',
    tagline: "Gemini 3 Pro dengan integrasi penuh ekosistem Google.",
    description: "Akses penuh Gemini 3 Pro dengan fitur lanjutan seperti Deep Research dan Nano Banana Pro. Kuota lebih tinggi dari tier gratis, integrasi Gmail, Docs, dan Workspace, bonus YouTube Premium Lite, serta storage Google One yang besar. Tersedia dalam paket berlangganan 12 dan 18 bulan.",
    isPrivate: true,
    rating: 4.8,
    soldCount: 940,
    priceIdr: 3520800,
    priceUsd: 212.1,
    priceUnit: "/12 bln",
    brand: "google",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    features: [
          "Gemini 3 Pro + Deep Research & Nano Banana Pro",
          "Integrasi Gmail, Docs & Workspace",
          "Bonus YouTube Premium Lite",
          "Storage Google One besar"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "12 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "12 Bulan",
                "price": 3520800,
                "note": "Hemat ~10%",
                "priceIntl": 19948,
                "priceUsd": 212.1
          },
          {
                "label": "18 Bulan",
                "price": 5040000,
                "note": "Paling hemat ~14%",
                "priceIntl": 28555,
                "priceUsd": 303.61
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [5/41] Gemini Pro Private Head (AI Assistant)
  {
    id: "google-ai-pro-private-head-18",
    name: "Gemini Pro Private Head",
    category: "AI Assistant",
    vendor: "Google",
    subCategory: "GOOGLE",
    categoryBadgeText: "Google",
    durationBadge: "18 BULAN",
    badgeStyle: 'outline',
    tagline: "Gemini Pro akun private Head dengan masa aktif 18 bulan.",
    description: "Paket Gemini Pro untuk penggunaan private Head dengan masa aktif 18 bulan.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 30000,
    priceUsd: 1.81,
    priceUnit: "/18 bln",
    brand: "google",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    features: [
          "Gemini Pro",
          "Akun private Head",
          "Masa aktif 18 bulan"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "18 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "18 Bulan",
                "price": 30000,
                "priceIntl": 170,
                "priceUsd": 1.81
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [6/41] Google AI Ultra (AI Assistant)
  {
    id: "google-ai-ultra",
    name: "Google AI Ultra",
    category: "AI Assistant",
    vendor: "Google",
    subCategory: "GOOGLE",
    categoryBadgeText: "Google",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Limit tertinggi Gemini + Veo, Deep Think, dan agentic tools.",
    description: "Limit pemakaian 5x lebih tinggi dari AI Pro (hingga 20x di tier teratas). Akses awal fitur canggih: Deep Think, Gemini Spark, Veo untuk video generation, dan Flow. Termasuk storage 20 TB, YouTube Premium Lite, dan agentic tools seperti Project Mariner.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 310,
    priceIdr: 1629000,
    priceUsd: 98.13,
    priceUnit: "/bln",
    brand: "google",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    features: [
          "Limit 5x–20x lebih tinggi dari AI Pro",
          "Deep Think, Gemini Spark, Veo & Flow",
          "Storage 20 TB + YouTube Premium Lite",
          "Agentic tools (Project Mariner / Agent Mode)"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 1629000,
                "priceIntl": 9229,
                "priceUsd": 98.13
          },
          {
                "label": "1 Tahun",
                "price": 17593200,
                "note": "Hemat ~10%",
                "priceIntl": 99678,
                "priceUsd": 1059.83
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [7/41] ChatGPT Plus (AI Assistant)
  {
    id: "chatgpt-plus",
    name: "ChatGPT Plus",
    category: "AI Assistant",
    vendor: "OpenAI",
    subCategory: "OPENAI",
    categoryBadgeText: "OpenAI",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Akses GPT-5.5 dengan limit tinggi, Sora, dan Agent Mode.",
    description: "Akses GPT-5.5 (model flagship default) dengan limit mingguan tinggi dan bebas iklan. Termasuk Deep Research (10 run/bulan), Sora untuk video, Codex, Agent Mode, image generation 2.0, advanced voice mode, Custom GPTs, dan context window besar (~320 halaman teks).",
    isPrivate: true,
    rating: 4.8,
    soldCount: 1560,
    priceIdr: 326000,
    priceUsd: 19.64,
    priceUnit: "/bln",
    brand: "chatgpt",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    features: [
          "GPT-5.5 flagship, limit mingguan tinggi, bebas iklan",
          "Deep Research, Sora (video), Codex & Agent Mode",
          "Image generation 2.0 + advanced voice mode",
          "Context window ~320 halaman per percakapan"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 326000,
                "priceIntl": 1847,
                "priceUsd": 19.64
          },
          {
                "label": "1 Tahun",
                "price": 3520800,
                "note": "Hemat ~10%",
                "priceIntl": 19948,
                "priceUsd": 212.1
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [8/41] ChatGPT Pro (AI Assistant)
  {
    id: "chatgpt-pro",
    name: "ChatGPT Pro",
    category: "AI Assistant",
    vendor: "OpenAI",
    subCategory: "OPENAI",
    categoryBadgeText: "OpenAI",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "GPT-5.5 Pro untuk pekerjaan profesional paling kompleks.",
    description: "Akses penuh GPT-5.5 Pro — mode komputasi maksimal untuk jawaban paling andal pada tugas kompleks. Termasuk akses tanpa batas (sesuai kebijakan wajar) ke seluruh model reasoning, mode suara lanjutan, Deep Research, Sora untuk video, dan Operator/Agent Mode. Paket bulanan resmi $200/bln.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 480,
    priceIdr: 3260000,
    priceUsd: 196.39,
    priceUnit: "/bln",
    brand: "chatgpt",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    features: [
          "GPT-5.5 Pro — mode komputasi maksimal",
          "Akses tanpa batas seluruh model reasoning",
          "Deep Research, Sora (video) & Agent Mode",
          "Mode suara lanjutan tanpa batas"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 3260000,
                "priceIntl": 18470,
                "priceUsd": 196.39
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [9/41] Kiro AI (Developer)
  {
    id: "kiro-ai",
    name: "Kiro AI",
    category: "Developer",
    vendor: "Kiro",
    subCategory: "KIRO",
    categoryBadgeText: "Kiro",
    durationBadge: "PRO — 1.000 KREDIT",
    badgeStyle: 'outline',
    tagline: "AI IDE spec-driven bertenaga Opus 4.8 dari AWS.",
    description: "AI IDE berbasis spec-driven workflow yang membawa rigor engineering ke AI coding. Dilengkapi agent hooks untuk otomatisasi test, dokumentasi, dan scan saat event terjadi, sistem pay-as-you-go ($0.04/kredit) agar kerja tak berhenti mendadak, dan akses penuh Opus 4.8.",
    isPrivate: true,
    rating: 4.8,
    soldCount: 430,
    priceIdr: 326000,
    priceUsd: 19.64,
    priceUnit: "/bln",
    brand: "kiro",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    features: [
          "Spec-driven workflow — rigor engineering untuk AI coding",
          "Agent hooks: otomatisasi test, docs & scan",
          "Pay-as-you-go $0.04/kredit, kerja tak berhenti",
          "Akses penuh Opus 4.8"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "PRO — 1.000 KREDIT",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "Pro — 1.000 kredit",
                "price": 326000,
                "priceIntl": 1847,
                "priceUsd": 19.64
          },
          {
                "label": "Pro+ — 2.000 kredit",
                "price": 652000,
                "priceIntl": 3694,
                "priceUsd": 39.28
          },
          {
                "label": "Power — 10.000 kredit",
                "price": 3260000,
                "note": "Power user",
                "priceIntl": 18470,
                "priceUsd": 196.39
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [10/41] Cursor (Developer)
  {
    id: "cursor",
    name: "Cursor",
    category: "Developer",
    vendor: "Anysphere",
    subCategory: "ANYSPHERE",
    categoryBadgeText: "Anysphere",
    durationBadge: "PRO",
    badgeStyle: 'outline',
    tagline: "AI code editor tercepat dengan Agent & tab completion pintar.",
    description: "Cursor adalah AI code editor (berbasis VS Code) dengan tab completion super cepat, Agent mode untuk menyelesaikan tugas lintas-file secara otomatis, dan akses ke model frontier (Claude, GPT, Gemini). Tiap paket berbayar menyertakan kuota kredit pemakaian model premium senilai harga paketnya.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 1120,
    priceIdr: 326000,
    priceUsd: 19.64,
    priceUnit: "/bln",
    brand: "cursor",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    features: [
          "Tab completion super cepat & Auto mode tanpa batas",
          "Agent mode untuk tugas lintas-file otomatis",
          "Akses model frontier (Claude, GPT, Gemini)",
          "Kredit pemakaian model premium sesuai paket"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "PRO",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "Pro",
                "price": 326000,
                "priceIntl": 1847,
                "priceUsd": 19.64
          },
          {
                "label": "Pro+",
                "price": 978000,
                "note": "Kredit 3x Pro",
                "priceIntl": 5541,
                "priceUsd": 58.92
          },
          {
                "label": "Ultra",
                "price": 3260000,
                "note": "Multiplier 20x",
                "priceIntl": 18470,
                "priceUsd": 196.39
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [11/41] Qoder (Developer)
  {
    id: "qoder",
    name: "Qoder",
    category: "Developer",
    vendor: "Alibaba",
    subCategory: "ALIBABA",
    categoryBadgeText: "Alibaba",
    durationBadge: "PRO",
    badgeStyle: 'outline',
    tagline: "Platform coding agentik dengan Quest Mode & Repo Wiki.",
    description: "Qoder adalah platform coding agentik dari Alibaba untuk pengembangan software nyata. Dilengkapi Quest Mode untuk delegasi tugas otonom, Repo Wiki yang membuat dokumentasi otomatis, completion & edit tanpa batas, serta sistem kredit untuk chat dan permintaan agent sesuai paket.",
    isPrivate: true,
    rating: 4.8,
    soldCount: 640,
    priceIdr: 326000,
    priceUsd: 19.64,
    priceUnit: "/bln",
    brand: "qoder",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    features: [
          "Quest Mode — delegasi tugas otonom",
          "Repo Wiki — dokumentasi otomatis",
          "Completion & edit tanpa batas",
          "Kredit chat & agent sesuai paket"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "PRO",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "Pro",
                "price": 326000,
                "note": "2.000 kredit",
                "priceIntl": 1847,
                "priceUsd": 19.64
          },
          {
                "label": "Pro+",
                "price": 978000,
                "note": "Kuota lebih besar",
                "priceIntl": 5541,
                "priceUsd": 58.92
          },
          {
                "label": "Ultra",
                "price": 3260000,
                "note": "20.000 kredit",
                "priceIntl": 18470,
                "priceUsd": 196.39
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [12/41] API Key DeepSeek (API)
  {
    id: "api-deepseek",
    name: "API Key DeepSeek",
    category: "API",
    vendor: "DeepSeek",
    subCategory: "DEEPSEEK",
    categoryBadgeText: "DeepSeek",
    durationBadge: "1.000 REQUEST",
    badgeStyle: 'outline',
    tagline: "Bayar per request — API termurah, ikut diskon off-peak DeepSeek.",
    description: "API key DeepSeek dengan tarif per request, bukan langganan mahal. Salah satu API termurah di pasar dan otomatis mengikuti diskon off-peak DeepSeek (hemat 50–75% di jam tertentu). Context window 1M token, mode thinking & non-thinking, plus context caching otomatis yang menekan biaya tiap request.",
    isPrivate: true,
    rating: 4.7,
    soldCount: 720,
    priceIdr: 25000,
    priceUsd: 1.51,
    priceUnit: "/paket",
    brand: "deepseek",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    features: [
          "Tarif per request — mulai puluhan ribu rupiah",
          "Ikut diskon off-peak DeepSeek hemat 50–75%",
          "Context caching otomatis tekan biaya",
          "Context window 1M token, mode thinking & non-thinking"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1.000 REQUEST",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1.000 request",
                "price": 25000,
                "priceIntl": 142,
                "priceUsd": 1.51
          },
          {
                "label": "5.000 request",
                "price": 110000,
                "note": "Populer",
                "priceIntl": 623,
                "priceUsd": 6.63
          },
          {
                "label": "10.000 request",
                "price": 200000,
                "note": "Hemat",
                "priceIntl": 1133,
                "priceUsd": 12.05
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [13/41] API Key OpenAI (API)
  {
    id: "api-openai",
    name: "API Key OpenAI",
    category: "API",
    vendor: "OpenAI",
    subCategory: "OPENAI",
    categoryBadgeText: "OpenAI",
    durationBadge: "1.000 REQUEST",
    badgeStyle: 'outline',
    tagline: "Bayar per request — hemat dengan cached input & Batch API OpenAI.",
    description: "API key OpenAI dengan tarif per request, bukan langganan mahal. Otomatis mengikuti diskon platform OpenAI: cached input hemat hingga 90% dan Batch API hemat 50%. Ladder model lengkap dari GPT-5.4 Nano hingga GPT-5.5 Pro untuk fleksibel routing, dengan context window hingga 1.05M token.",
    isPrivate: true,
    rating: 4.8,
    soldCount: 540,
    priceIdr: 45000,
    priceUsd: 2.71,
    priceUnit: "/paket",
    brand: "chatgpt",
    flashSaleStockPercent: 88,
    features: [
          "Tarif per request — bayar sesuai pemakaian",
          "Cached input diskon hingga 90% (ikut platform)",
          "Batch API hemat 50% input & output",
          "Ladder model GPT-5.4 Nano → GPT-5.5 Pro"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1.000 REQUEST",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1.000 request",
                "price": 45000,
                "priceIntl": 255,
                "priceUsd": 2.71
          },
          {
                "label": "5.000 request",
                "price": 200000,
                "note": "Populer",
                "priceIntl": 1133,
                "priceUsd": 12.05
          },
          {
                "label": "10.000 request",
                "price": 380000,
                "note": "Hemat",
                "priceIntl": 2153,
                "priceUsd": 22.89
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [14/41] Leonardo AI Pro (AI Image)
  {
    id: "leonardo-ai-pro",
    name: "Leonardo AI Pro",
    category: "AI Image",
    vendor: "Leonardo",
    subCategory: "LEONARDO",
    categoryBadgeText: "Leonardo",
    durationBadge: "ARTISAN — 1 BULAN",
    badgeStyle: 'outline',
    tagline: "Image generation kelas pro + akses Seedance 2.0.",
    description: "Tier Artisan Leonardo AI (umumnya disebut Pro) dengan 25.000 kredit. AI image generation kelas pro: Phoenix, PhotoReal v2, Alchemy Refiner tanpa biaya per-use, akses model video pihak ketiga termasuk Seedance, Veo 3, Sora 2, dan Kling, plus Consistent Character Engine, LoRA training, dan Unified Canvas.",
    isPrivate: true,
    rating: 4.7,
    soldCount: 350,
    priceIdr: 489000,
    priceUsd: 29.46,
    priceUnit: "/bln",
    brand: "leonardo",
    flashSaleStockPercent: 88,
    features: [
          "Phoenix, PhotoReal v2 & Alchemy Refiner",
          "Akses Seedance, Veo 3, Sora 2 & Kling",
          "Consistent Character Engine + LoRA training",
          "Unified Canvas: inpainting & outpainting"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "ARTISAN — 1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "Artisan — 1 Bulan",
                "price": 489000,
                "priceIntl": 2771,
                "priceUsd": 29.46
          },
          {
                "label": "Artisan — Tahunan",
                "price": 391000,
                "note": "Per bln, hemat 20%",
                "priceIntl": 2215,
                "priceUsd": 23.55
          },
          {
                "label": "Maestro — 1 Bulan",
                "price": 978000,
                "note": "60.000 kredit",
                "priceIntl": 5541,
                "priceUsd": 58.92
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [15/41] CapCut Pro (Entertainment)
  {
    id: "capcut-pro",
    name: "CapCut Pro",
    category: "Entertainment",
    vendor: "ByteDance",
    subCategory: "BYTEDANCE",
    categoryBadgeText: "ByteDance",
    durationBadge: "7 HARI",
    badgeStyle: 'outline',
    tagline: "Edit video tanpa watermark dengan seluruh fitur Pro.",
    description: "CapCut Pro untuk editing video, template premium, efek, filter, dan ekspor tanpa watermark. Pilih paket 7 hari atau 30 hari sesuai kebutuhan.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 11000,
    priceUsd: 0.66,
    priceUnit: "/7 hari",
    brand: "capcut",
    flashSaleStockPercent: 88,
    features: [
          "Seluruh fitur CapCut Pro",
          "Template dan efek premium",
          "Ekspor tanpa watermark"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "7 HARI",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "7 Hari",
                "price": 11000,
                "priceIntl": 62,
                "priceUsd": 0.66
          },
          {
                "label": "30 Hari",
                "price": 351000,
                "priceIntl": 1989,
                "priceUsd": 21.14
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [16/41] Spotify Premium (Entertainment)
  {
    id: "spotify-premium",
    name: "Spotify Premium",
    category: "Entertainment",
    vendor: "Spotify",
    subCategory: "SPOTIFY",
    categoryBadgeText: "Spotify",
    durationBadge: "3 BULAN",
    badgeStyle: 'outline',
    tagline: "Dengarkan musik tanpa iklan dan bisa diputar offline.",
    description: "Spotify Premium dengan pemutaran tanpa iklan, kualitas audio tinggi, skip tanpa batas, dan download lagu untuk didengarkan offline.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 20000,
    priceUsd: 1.2,
    priceUnit: "/3 bln",
    brand: "spotify",
    flashSaleStockPercent: 88,
    features: [
          "Musik tanpa iklan",
          "Download dan putar offline",
          "Kualitas audio tinggi"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "3 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "3 Bulan",
                "price": 20000,
                "priceIntl": 113,
                "priceUsd": 1.2
          },
          {
                "label": "1 Tahun",
                "price": 123000,
                "priceIntl": 697,
                "priceUsd": 7.41
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [17/41] Netflix Premium 4K (Entertainment)
  {
    id: "netflix-premium-4k",
    name: "Netflix Premium 4K",
    category: "Entertainment",
    vendor: "Netflix",
    subCategory: "NETFLIX",
    categoryBadgeText: "Netflix",
    durationBadge: "1 PROFIL PRIVATE",
    badgeStyle: 'outline',
    tagline: "Streaming film dan serial Netflix hingga kualitas 4K.",
    description: "Netflix Premium 4K tersedia dalam pilihan profil private atau akses sharing. Pilih paket yang sesuai pada halaman produk.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 35000,
    priceUsd: 2.11,
    priceUnit: "/bln",
    brand: "netflix",
    flashSaleStockPercent: 88,
    features: [
          "Kualitas hingga Ultra HD 4K",
          "Film dan serial Netflix",
          "Pilihan private atau sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 PROFIL PRIVATE",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Profil Private",
                "price": 35000,
                "priceIntl": 198,
                "priceUsd": 2.11
          },
          {
                "label": "Sharing",
                "price": 8200,
                "priceIntl": 46,
                "priceUsd": 0.49
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [18/41] iCloud 1TB (Cloud)
  {
    id: "icloud-1tb",
    name: "iCloud 1TB",
    category: "Cloud",
    vendor: "Apple",
    subCategory: "APPLE",
    categoryBadgeText: "Apple",
    durationBadge: "1 TAHUN",
    badgeStyle: 'outline',
    tagline: "Penyimpanan cloud 1 TB untuk satu tahun.",
    description: "Kapasitas iCloud 1 TB selama satu tahun untuk menyimpan foto, video, dokumen, dan backup perangkat Apple.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 320000,
    priceUsd: 19.28,
    priceUnit: "/thn",
    brand: "apple",
    flashSaleStockPercent: 88,
    features: [
          "Kapasitas 1 TB",
          "Masa aktif 1 tahun",
          "Backup dan sinkronisasi perangkat"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 TAHUN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Tahun",
                "price": 320000,
                "priceIntl": 1813,
                "priceUsd": 19.28
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [19/41] Viu Premium (Entertainment)
  {
    id: "viu-premium",
    name: "Viu Premium",
    category: "Entertainment",
    vendor: "Viu",
    subCategory: "VIU",
    categoryBadgeText: "Viu",
    durationBadge: "1 TAHUN",
    badgeStyle: 'outline',
    tagline: "Nonton drama Asia favorit tanpa gangguan iklan.",
    description: "Viu Premium satu tahun untuk menikmati drama Korea, anime, dan tayangan Asia dengan akses premium.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 25000,
    priceUsd: 1.51,
    priceUnit: "/thn",
    brand: "viu",
    flashSaleStockPercent: 88,
    features: [
          "Masa aktif 1 tahun",
          "Konten premium Viu",
          "Tayangan drama dan hiburan Asia"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 TAHUN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Tahun",
                "price": 25000,
                "priceIntl": 142,
                "priceUsd": 1.51
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [20/41] Prime Video (Entertainment)
  {
    id: "prime-video",
    name: "Prime Video",
    category: "Entertainment",
    vendor: "Amazon",
    subCategory: "AMAZON",
    categoryBadgeText: "Amazon",
    durationBadge: "30 HARI",
    badgeStyle: 'outline',
    tagline: "Streaming film dan serial Amazon Prime Video.",
    description: "Akses Prime Video untuk menikmati film, serial original Amazon, dan berbagai tayangan populer dalam pilihan 30 hari atau satu tahun.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 23000,
    priceUsd: 1.39,
    priceUnit: "/30 hari",
    brand: "amazon",
    flashSaleStockPercent: 88,
    features: [
          "Film dan serial Prime Video",
          "Amazon Originals",
          "Pilihan 30 hari atau 1 tahun"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "30 HARI",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "30 Hari",
                "price": 23000,
                "priceIntl": 130,
                "priceUsd": 1.39
          },
          {
                "label": "1 Tahun",
                "price": 52000,
                "priceIntl": 295,
                "priceUsd": 3.13
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [21/41] Alight Motion Pro (Creative)
  {
    id: "alight-motion-pro",
    name: "Alight Motion Pro",
    category: "Creative",
    vendor: "Alight Creative",
    subCategory: "ALIGHT CREATIVE",
    categoryBadgeText: "Alight Creative",
    durationBadge: "1 TAHUN",
    badgeStyle: 'outline',
    tagline: "Motion graphics dan video editing versi Pro.",
    description: "Alight Motion Pro satu tahun dengan fitur motion graphics, visual effects, keyframe animation, dan ekspor tanpa watermark.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 5000,
    priceUsd: 0.3,
    priceUnit: "/thn",
    brand: "alight",
    flashSaleStockPercent: 88,
    features: [
          "Masa aktif 1 tahun",
          "Fitur motion graphics Pro",
          "Ekspor tanpa watermark"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 TAHUN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Tahun",
                "price": 5000,
                "priceIntl": 28,
                "priceUsd": 0.3
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [22/41] YouTube Premium (Entertainment)
  {
    id: "youtube-premium",
    name: "YouTube Premium",
    category: "Entertainment",
    vendor: "Google",
    subCategory: "GOOGLE",
    categoryBadgeText: "Google",
    durationBadge: "30 HARI",
    badgeStyle: 'outline',
    tagline: "YouTube tanpa iklan, background play, dan download offline.",
    description: "YouTube Premium dengan video tanpa iklan, background play, download offline, dan akses YouTube Music Premium.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 10000,
    priceUsd: 0.6,
    priceUnit: "/30 hari",
    brand: "google",
    flashSaleStockPercent: 88,
    features: [
          "YouTube tanpa iklan",
          "Background play dan download offline",
          "YouTube Music Premium"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "30 HARI",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "30 Hari",
                "price": 10000,
                "priceIntl": 57,
                "priceUsd": 0.6
          },
          {
                "label": "1 Tahun",
                "price": 58000,
                "priceIntl": 329,
                "priceUsd": 3.49
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [23/41] Gemini Pro (Promo)
  {
    id: "google-ai-pro-promo-18",
    name: "Gemini Pro",
    category: "Promo",
    vendor: "Google",
    subCategory: "GOOGLE",
    categoryBadgeText: "Google",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Gemini Pro private untuk pemakaian 1 bulan.",
    description: "Gemini Pro akun private dengan masa aktif 1 bulan.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 80000,
    priceUsd: 4.82,
    originalPriceIdr: 242424,
    originalPriceUsd: 14.6,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "google",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 4.82,
    features: [
          "Gemini Pro penuh",
          "Masa aktif 1 bulan",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 80000,
                "priceIntl": 453,
                "priceUsd": 4.82
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [24/41] Gemini Ultra (Promo)
  {
    id: "google-ai-ultra-promo",
    name: "Gemini Ultra",
    category: "Promo",
    vendor: "Google",
    subCategory: "GOOGLE",
    categoryBadgeText: "Google",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial Gemini Ultra — model tertinggi Google.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 250000,
    priceUsd: 15.06,
    originalPriceIdr: 757576,
    originalPriceUsd: 45.64,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "google",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 15.06,
    features: [
          "Gemini 3 Ultra + Deep Think",
          "Veo & alat kreatif",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 250000,
                "priceIntl": 1416,
                "priceUsd": 15.06
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [25/41] ChatGPT Plus (Promo)
  {
    id: "chatgpt-plus-promo",
    name: "ChatGPT Plus",
    category: "Promo",
    vendor: "OpenAI",
    subCategory: "OPENAI",
    categoryBadgeText: "OpenAI",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial ChatGPT Plus — termurah.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 30000,
    priceUsd: 1.81,
    originalPriceIdr: 90909,
    originalPriceUsd: 5.48,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "chatgpt",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 1.81,
    features: [
          "GPT-5.x + reasoning",
          "Akses penuh fitur Plus",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 30000,
                "priceIntl": 170,
                "priceUsd": 1.81
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [26/41] ChatGPT Pro (Promo)
  {
    id: "chatgpt-pro-promo",
    name: "ChatGPT Pro",
    category: "Promo",
    vendor: "OpenAI",
    subCategory: "OPENAI",
    categoryBadgeText: "OpenAI",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial ChatGPT Pro — mode komputasi maksimal.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 80000,
    priceUsd: 4.82,
    originalPriceIdr: 242424,
    originalPriceUsd: 14.6,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "chatgpt",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 4.82,
    features: [
          "GPT-5.5 Pro penuh",
          "Akses tanpa batas wajar",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 80000,
                "priceIntl": 453,
                "priceUsd": 4.82
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [27/41] Claude Pro (Promo)
  {
    id: "claude-pro-promo",
    name: "Claude Pro",
    category: "Promo",
    vendor: "Anthropic",
    subCategory: "ANTHROPIC",
    categoryBadgeText: "Anthropic",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial Claude Pro — hemat banyak.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 80000,
    priceUsd: 4.82,
    originalPriceIdr: 242424,
    originalPriceUsd: 14.6,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "claude",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 4.82,
    features: [
          "Semua model Claude",
          "Claude Code & Projects",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 80000,
                "priceIntl": 453,
                "priceUsd": 4.82
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [28/41] Claude Max 5x (Promo)
  {
    id: "claude-max-5x-promo",
    name: "Claude Max 5x",
    category: "Promo",
    vendor: "Anthropic",
    subCategory: "ANTHROPIC",
    categoryBadgeText: "Anthropic",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial Claude Max 5x — kapasitas 5×.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 250000,
    priceUsd: 15.06,
    originalPriceIdr: 757576,
    originalPriceUsd: 45.64,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "claude",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 15.06,
    features: [
          "Limit 5× Claude Pro",
          "Untuk pemakaian intensif",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 250000,
                "priceIntl": 1416,
                "priceUsd": 15.06
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [29/41] Claude Max 20x (Promo)
  {
    id: "claude-max-20x-promo",
    name: "Claude Max 20x",
    category: "Promo",
    vendor: "Anthropic",
    subCategory: "ANTHROPIC",
    categoryBadgeText: "Anthropic",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial Claude Max 20x — limit tertinggi.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 1000000,
    priceUsd: 60.24,
    originalPriceIdr: 3030303,
    originalPriceUsd: 182.55,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "claude",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 60.24,
    features: [
          "Limit 20× Claude Pro",
          "Power user kelas atas",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 1000000,
                "priceIntl": 5666,
                "priceUsd": 60.24
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [30/41] Kiro IDE (Promo)
  {
    id: "kiro-ai-promo-8000",
    name: "Kiro IDE",
    category: "Promo",
    vendor: "Kiro",
    subCategory: "KIRO",
    categoryBadgeText: "Kiro",
    durationBadge: "8.000 KREDIT",
    badgeStyle: 'outline',
    tagline: "Promo spesial Kiro IDE — 8.000 kredit.",
    description: undefined,
    isPrivate: true,
    rating: 4.8,
    soldCount: 240,
    priceIdr: 50000,
    priceUsd: 3.01,
    originalPriceIdr: 151515,
    originalPriceUsd: 9.13,
    discountPercent: 67,
    priceUnit: "/paket",
    brand: "kiro",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 3.01,
    features: [
          "8.000 kredit agent",
          "Spec-driven workflow",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "8.000 KREDIT",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "8.000 kredit",
                "price": 50000,
                "priceIntl": 283,
                "priceUsd": 3.01
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [31/41] Cursor Pro (Promo)
  {
    id: "cursor-promo-pro",
    name: "Cursor Pro",
    category: "Promo",
    vendor: "Anysphere",
    subCategory: "ANYSPHERE",
    categoryBadgeText: "Anysphere",
    durationBadge: "STANDARD",
    badgeStyle: 'outline',
    tagline: "Promo spesial Cursor Pro Standard.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 50000,
    priceUsd: 3.01,
    originalPriceIdr: 151515,
    originalPriceUsd: 9.13,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "cursor",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 3.01,
    features: [
          "Tab completion super cepat",
          "Agent mode lintas-file",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "STANDARD",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "Standard",
                "price": 50000,
                "priceIntl": 283,
                "priceUsd": 3.01
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [32/41] Cursor Pro+ (Promo)
  {
    id: "cursor-promo-proplus",
    name: "Cursor Pro+",
    category: "Promo",
    vendor: "Anysphere",
    subCategory: "ANYSPHERE",
    categoryBadgeText: "Anysphere",
    durationBadge: "PRO+",
    badgeStyle: 'outline',
    tagline: "Promo spesial Cursor Pro+ — kredit 3×.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 100000,
    priceUsd: 6.02,
    originalPriceIdr: 303030,
    originalPriceUsd: 18.25,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "cursor",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 6.02,
    features: [
          "Kredit 3× Pro",
          "Model frontier penuh",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "PRO+",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "Pro+",
                "price": 100000,
                "priceIntl": 567,
                "priceUsd": 6.02
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [33/41] Cursor Ultra (Promo)
  {
    id: "cursor-promo-ultra",
    name: "Cursor Ultra",
    category: "Promo",
    vendor: "Anysphere",
    subCategory: "ANYSPHERE",
    categoryBadgeText: "Anysphere",
    durationBadge: "ULTRA",
    badgeStyle: 'outline',
    tagline: "Promo spesial Cursor Ultra — multiplier 20×.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 250000,
    priceUsd: 15.06,
    originalPriceIdr: 757576,
    originalPriceUsd: 45.64,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "cursor",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 15.06,
    features: [
          "Multiplier 20×",
          "Prioritas fitur baru",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "ULTRA",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "Ultra",
                "price": 250000,
                "priceIntl": 1416,
                "priceUsd": 15.06
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [34/41] Claude Pro (Promo)
  {
    id: "claude-pro-promo-multi",
    name: "Claude Pro",
    category: "Promo",
    vendor: "Anthropic",
    subCategory: "ANTHROPIC",
    categoryBadgeText: "Anthropic",
    durationBadge: "3 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial Claude Pro — pilih durasi, hemat banyak.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 125000,
    priceUsd: 7.53,
    originalPriceIdr: 378788,
    originalPriceUsd: 22.82,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "claude",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 7.53,
    features: [
          "Semua model Claude",
          "Claude Code & Projects",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "3 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "3 Bulan",
                "price": 125000,
                "priceIntl": 708,
                "priceUsd": 7.53
          },
          {
                "label": "6 Bulan",
                "price": 250000,
                "priceIntl": 1416,
                "priceUsd": 15.06
          },
          {
                "label": "1 Tahun",
                "price": 500000,
                "note": "Paling hemat",
                "priceIntl": 2833,
                "priceUsd": 30.12
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [35/41] ChatGPT Plus (Promo)
  {
    id: "chatgpt-plus-promo-multi",
    name: "ChatGPT Plus",
    category: "Promo",
    vendor: "OpenAI",
    subCategory: "OPENAI",
    categoryBadgeText: "OpenAI",
    durationBadge: "3 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial ChatGPT Plus — pilih durasi, harga promo.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 120000,
    priceUsd: 7.23,
    originalPriceIdr: 363636,
    originalPriceUsd: 21.91,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "chatgpt",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 7.23,
    features: [
          "GPT-5.x + reasoning",
          "Akses penuh fitur Plus",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "3 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "3 Bulan",
                "price": 120000,
                "priceIntl": 680,
                "priceUsd": 7.23
          },
          {
                "label": "6 Bulan",
                "price": 220000,
                "priceIntl": 1246,
                "priceUsd": 13.25
          },
          {
                "label": "1 Tahun",
                "price": 500000,
                "note": "Paling hemat",
                "priceIntl": 2833,
                "priceUsd": 30.12
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [36/41] ChatGPT Pro (Promo)
  {
    id: "chatgpt-pro-promo-multi",
    name: "ChatGPT Pro",
    category: "Promo",
    vendor: "OpenAI",
    subCategory: "OPENAI",
    categoryBadgeText: "OpenAI",
    durationBadge: "3 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial ChatGPT Pro — komputasi maksimal, harga promo.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 150000,
    priceUsd: 9.04,
    originalPriceIdr: 454545,
    originalPriceUsd: 27.38,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "chatgpt",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 9.04,
    features: [
          "GPT-5.5 Pro penuh",
          "Akses tanpa batas wajar",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "3 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "3 Bulan",
                "price": 150000,
                "priceIntl": 850,
                "priceUsd": 9.04
          },
          {
                "label": "6 Bulan",
                "price": 250000,
                "priceIntl": 1416,
                "priceUsd": 15.06
          },
          {
                "label": "1 Tahun",
                "price": 550000,
                "note": "Paling hemat",
                "priceIntl": 3116,
                "priceUsd": 33.13
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [37/41] ChatGPT Pro (Promo)
  {
    id: "chatgpt-pro-promo-4bln",
    name: "ChatGPT Pro",
    category: "Promo",
    vendor: "OpenAI",
    subCategory: "OPENAI",
    categoryBadgeText: "OpenAI",
    durationBadge: "4 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial ChatGPT Pro 4 Bulan — komputasi maksimal, lebih hemat.",
    description: undefined,
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 330000,
    priceUsd: 19.88,
    originalPriceIdr: 1000000,
    originalPriceUsd: 60.24,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "chatgpt",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 19.88,
    features: [
          "GPT-5.5 Pro penuh",
          "Akses tanpa batas wajar",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "4 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "4 Bulan",
                "price": 330000,
                "priceIntl": 1870,
                "priceUsd": 19.88
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [38/41] Claude Max 5x (Promo)
  {
    id: "claude-max-5x-promo-multi",
    name: "Claude Max 5x",
    category: "Promo",
    vendor: "Anthropic",
    subCategory: "ANTHROPIC",
    categoryBadgeText: "Anthropic",
    durationBadge: "3 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial Claude Max 5x — kapasitas 5×, pilih durasi.",
    description: undefined,
    isPrivate: true,
    rating: 5,
    soldCount: 240,
    priceIdr: 250000,
    priceUsd: 15.06,
    originalPriceIdr: 757576,
    originalPriceUsd: 45.64,
    discountPercent: 67,
    priceUnit: "/bln",
    brand: "claude",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 15.06,
    features: [
          "Limit 5× Claude Pro",
          "Untuk pemakaian intensif",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "3 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "Instant 1-3 Menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "Instant 1-3 Menit",
    availableStock: 50,
    tiers: [
          {
                "label": "3 Bulan",
                "price": 250000,
                "priceIntl": 1416,
                "priceUsd": 15.06
          },
          {
                "label": "6 Bulan",
                "price": 800000,
                "priceIntl": 4533,
                "priceUsd": 48.19
          },
          {
                "label": "1 Tahun",
                "price": 1000000,
                "note": "Paling hemat",
                "priceIntl": 5666,
                "priceUsd": 60.24
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [39/41] Higgsfield Basic (Promo)
  {
    id: "higgsfield-ai-basic",
    name: "Higgsfield Basic",
    category: "Promo",
    vendor: "Higgsfield",
    subCategory: "HIGGSFIELD",
    categoryBadgeText: "Higgsfield",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial Higgsfield AI Basic — akun private, diskon 80%.",
    description: "Platform AI video & gambar generatif — bikin video sinematik, animasi karakter, dan iklan produk dengan kontrol penuh. Paket Basic: 120 kredit per bulan, unlimited free generation Nano Banana Pro & Nano Banana 2, parallel hingga 2 video & 2 image, akses Supercomputer, plus Seedance 2.0 Fast & 2.0 Mini. Akun private, tanpa sharing.",
    isPrivate: true,
    rating: 4.7,
    soldCount: 240,
    priceIdr: 158850,
    priceUsd: 9.57,
    originalPriceIdr: 794250,
    originalPriceUsd: 47.85,
    discountPercent: 80,
    priceUnit: "/bln",
    brand: "higgsfield",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 9.57,
    features: [
          "Higgsfield Basic penuh",
          "120 kredit/bulan",
          "Unlimited gen Nano Banana Pro & 2",
          "Parallel hingga 2 video, 2 image",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 31770,
                "note": "Diskon 80%",
                "priceIntl": 180,
                "priceUsd": 1.91
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  },

  // [40/41] Higgsfield Pro (Promo)
  {
    id: "higgsfield-ai-pro",
    name: "Higgsfield Pro",
    category: "Promo",
    vendor: "Higgsfield",
    subCategory: "HIGGSFIELD",
    categoryBadgeText: "Higgsfield",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial Higgsfield AI Pro — akun private, diskon 80%.",
    description: "Platform AI video & gambar generatif — bikin video sinematik, animasi karakter, dan iklan produk dengan kontrol penuh. Paket Pro: 600 kredit per bulan, unlimited free generation Nano Banana Pro & Nano Banana 2 plus 7 model lain, full line-up Seedance (2.5 1080p & 2.0 4K), parallel hingga 3 video & 4 image, dan akses Supercomputer. Akun private, tanpa sharing.",
    isPrivate: true,
    rating: 4.8,
    soldCount: 240,
    priceIdr: 511850,
    priceUsd: 30.83,
    originalPriceIdr: 2559250,
    originalPriceUsd: 154.17,
    discountPercent: 80,
    priceUnit: "/bln",
    brand: "higgsfield",
    inFlashSaleBatch: 2,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 30.83,
    features: [
          "Higgsfield Pro penuh",
          "600 kredit/bulan",
          "Seedance 2.5 & 2.0 full access",
          "Parallel hingga 3 video, 4 image",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 102370,
                "note": "Diskon 80%",
                "priceIntl": 580,
                "priceUsd": 6.17
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[1]]
  },

  // [41/41] Higgsfield Max (Promo)
  {
    id: "higgsfield-ai-max",
    name: "Higgsfield Max",
    category: "Promo",
    vendor: "Higgsfield",
    subCategory: "HIGGSFIELD",
    categoryBadgeText: "Higgsfield",
    durationBadge: "1 BULAN",
    badgeStyle: 'outline',
    tagline: "Promo spesial Higgsfield AI Max — best value, akun private, diskon 80%.",
    description: "Platform AI video & gambar generatif — bikin video sinematik, animasi karakter, dan iklan produk dengan kontrol penuh. Paket Max — best value: 1.800 kredit per bulan, unlimited free generation Nano Banana Pro & Nano Banana 2 (2K, 7-day unlimited) plus 7 model lain, full line-up Seedance (2.5 1080p & 2.0 4K), parallel generations tanpa batas, dan akses Supercomputer. Akun private, tanpa sharing.",
    isPrivate: true,
    rating: 4.9,
    soldCount: 240,
    priceIdr: 1394350,
    priceUsd: 84,
    originalPriceIdr: 6971750,
    originalPriceUsd: 419.98,
    discountPercent: 80,
    priceUnit: "/bln",
    brand: "higgsfield",
    inFlashSaleBatch: 1,
    flashSaleStockPercent: 88,
    flashSalePriceUsd: 84,
    features: [
          "Higgsfield Max penuh",
          "1.800 kredit/bulan",
          "Parallel generations tanpa batas",
          "Seedance 2.5 & 2.0 full access",
          "Akun private no sharing"
    ],
    specs: {
          "Tipe Akun": "Akun Private Resmi",
          "Durasi": "1 BULAN",
          "Garansi": "Garansi Penuh 100%",
          "Pengiriman": "10–20 menit"
    },
    warrantyText: "Garansi Penuh 100% ganti akun baru jika terjadi kendala login atau masa aktif.",
    deliveryTime: "10–20 menit",
    availableStock: 50,
    tiers: [
          {
                "label": "1 Bulan",
                "price": 278870,
                "note": "Diskon 80%",
                "priceIntl": 1580,
                "priceUsd": 16.8
          }
    ],
    reviews: [INDONESIAN_REVIEWS_POOL[0]]
  }

];

import {
  getActiveExchangeRate,
  convertUsdToIdr as convertUsdToIdrUnified,
  formatIdr as formatIdrUnified,
  formatUsd as formatUsdUnified,
  formatUsdAsIdr as formatUsdAsIdrUnified,
  SAFE_DEFAULT_RATE,
} from '../services/currencyService';

// Dynamic rate getter; retains USD_TO_IDR_RATE alias for backward compatibility
export const USD_TO_IDR_RATE = SAFE_DEFAULT_RATE;

export function convertUsdToIdr(amountUsd: number, customRate?: number): number {
  return convertUsdToIdrUnified(amountUsd, customRate);
}

export function formatUsd(amountUsd: number): string {
  return formatUsdUnified(amountUsd);
}

/** Format an IDR amount (already in Rupiah) as "Rp xxx.xxx" */
export function formatIdr(amountIdr: number): string {
  return formatIdrUnified(amountIdr);
}

/** Convert USD to IDR and format */
export function formatUsdAsIdr(amountUsd: number, customRate?: number): string {
  return formatUsdAsIdrUnified(amountUsd, customRate);
}

export function getFlashSaleCycleInfo() {
  const CYCLE_DURATION_HOURS = 12;
  const CYCLE_DURATION_MS = CYCLE_DURATION_HOURS * 60 * 60 * 1000;

  const now = Date.now();
  const currentBatch: 1 | 2 = Math.floor(now / CYCLE_DURATION_MS) % 2 === 0 ? 1 : 2;

  const msIntoCurrentCycle = now % CYCLE_DURATION_MS;
  const msRemaining = CYCLE_DURATION_MS - msIntoCurrentCycle;
  const secondsRemaining = Math.floor(msRemaining / 1000);

  return {
    currentBatch,
    secondsRemaining,
  };
}
