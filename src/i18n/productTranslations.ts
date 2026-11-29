import { Product } from '../types';
import { Language } from './translations';

type LocalizedEntry = {
  id?: string;
  en: string;
  zh: string;
  ms: string;
};

const CATEGORY_LABELS: Record<string, Record<Language, string>> = {
  ALL: { id: 'SEMUA', en: 'ALL', zh: '全部', ms: 'SEMUA' },
  'PRODUK AKUN': { id: 'PRODUK AKUN', en: 'ACCOUNT', zh: '账号商品', ms: 'PRODUK AKAUN' },
  'AI Assistant': { id: 'AI ASSISTANT', en: 'AI ASSISTANT', zh: 'AI 助手', ms: 'PEMBANTU AI' },
  'AI ASSISTANT': { id: 'AI ASSISTANT', en: 'AI ASSISTANT', zh: 'AI 助手', ms: 'PEMBANTU AI' },
  Developer: { id: 'DEVELOPER', en: 'DEVELOPER', zh: '开发者工具', ms: 'PEMBANGUN' },
  DEVELOPER: { id: 'DEVELOPER', en: 'DEVELOPER', zh: '开发者工具', ms: 'PEMBANGUN' },
  'AI Image': { id: 'AI IMAGE', en: 'AI IMAGE', zh: 'AI 图像/视频', ms: 'IMEJ AI' },
  'AI IMAGE': { id: 'AI IMAGE', en: 'AI IMAGE', zh: 'AI 图像/视频', ms: 'IMEJ AI' },
  API: { id: 'API', en: 'API', zh: 'API 密钥', ms: 'API' },
  Entertainment: { id: 'HIBURAN', en: 'ENTERTAINMENT', zh: '流媒体娱乐', ms: 'HIBURAN' },
  HIBURAN: { id: 'HIBURAN', en: 'ENTERTAINMENT', zh: '流媒体娱乐', ms: 'HIBURAN' },
  Cloud: { id: 'CLOUD STORAGE', en: 'CLOUD STORAGE', zh: '云存储', ms: 'STORAN AWAN' },
  'CLOUD STORAGE': { id: 'CLOUD STORAGE', en: 'CLOUD STORAGE', zh: '云存储', ms: 'STORAN AWAN' },
  Creative: { id: 'KREATIF', en: 'CREATIVE', zh: '创意设计', ms: 'KREATIF' },
  KREATIF: { id: 'KREATIF', en: 'CREATIVE', zh: '创意设计', ms: 'KREATIF' },
  Promo: { id: 'PROMO', en: 'PROMO', zh: '特惠促销', ms: 'PROMOSI' },
  PROMO: { id: 'PROMO', en: 'PROMO', zh: '特惠促销', ms: 'PROMOSI' },
};

const PRODUCT_NAMES: Record<string, LocalizedEntry> = {
  'Netflix private 1 bulan': {
    en: 'Netflix Private 1 Month',
    zh: 'Netflix 独享账号 1个月',
    ms: 'Netflix Peribadi 1 Bulan',
  },
  'Netflix private 7 hari': {
    en: 'Netflix Private 7 Days',
    zh: 'Netflix 独享账号 7天',
    ms: 'Netflix Peribadi 7 Hari',
  },
  'Capcut head 35 hari': {
    en: 'CapCut Pro Head 35 Days',
    zh: 'CapCut Pro 专业版 35天',
    ms: 'CapCut Pro Head 35 Hari',
  },
  'Spotify premium 1 bulan': {
    en: 'Spotify Premium 1 Month',
    zh: 'Spotify Premium 会员 1个月',
    ms: 'Spotify Premium 1 Bulan',
  },
  'Spotify premium 2 bulan': {
    en: 'Spotify Premium 2 Months',
    zh: 'Spotify Premium 会员 2个月',
    ms: 'Spotify Premium 2 Bulan',
  },
  'Wetv 1 bulan': {
    en: 'WeTV VIP 1 Month',
    zh: 'WeTV 腾讯视频VIP 1个月',
    ms: 'WeTV VIP 1 Bulan',
  },
  '2.000 followers': {
    en: '2,000 Followers Account',
    zh: '2,000 粉丝活跃账号',
    ms: 'Akaun 2,000 Pengikut',
  },
  '1.000 followers': {
    en: '1,000 Followers Account',
    zh: '1,000 粉丝活跃账号',
    ms: 'Akaun 1,000 Pengikut',
  },
};

const DURATION_BADGES: Record<string, LocalizedEntry> = {
  '1 BULAN': { en: '1 MONTH', zh: '1个月', ms: '1 BULAN' },
  '7 HARI': { en: '7 DAYS', zh: '7天', ms: '7 HARI' },
  '35 HARI': { en: '35 DAYS', zh: '35天', ms: '35 HARI' },
  '2 BULAN': { en: '2 MONTHS', zh: '2个月', ms: '2 BULAN' },
  '2.000 FOLLOWERS': { en: '2,000 FOLLOWERS', zh: '2,000 粉丝', ms: '2,000 PENGIKUT' },
  '1.000 FOLLOWERS': { en: '1,000 FOLLOWERS', zh: '1,000 粉丝', ms: '1,000 PENGIKUT' },
  '1 MONTH': { en: '1 MONTH', zh: '1个月', ms: '1 BULAN' },
  '3 MONTHS': { en: '3 MONTHS', zh: '3个月', ms: '3 BULAN' },
  '12 MONTH': { en: '12 MONTHS', zh: '12个月', ms: '12 BULAN' },
  '18 MONTH': { en: '18 MONTHS', zh: '18个月', ms: '18 BULAN' },
  '8.000 CREDITS': { en: '8,000 CREDITS', zh: '8,000 积分', ms: '8,000 KREDIT' },
  STANDARD: { en: 'STANDARD', zh: '标准版', ms: 'STANDARD' },
  'PRO+': { en: 'PRO+', zh: 'PRO+ 增强版', ms: 'PRO+' },
  ULTRA: { en: 'ULTRA', zh: 'ULTRA 至尊版', ms: 'ULTRA' },
  '3 MONTH': { en: '3 MONTHS', zh: '3个月', ms: '3 BULAN' },
  '4 MONTH': { en: '4 MONTHS', zh: '4个月', ms: '4 BULAN' },
  '1 YEAR': { en: '1 YEAR', zh: '1年', ms: '1 TAHUN' },
  'PRO — 1.000 CREDITS': { en: 'PRO — 1,000 CREDITS', zh: 'PRO — 1,000 积分', ms: 'PRO — 1,000 KREDIT' },
  'PRO+ — 2.000 CREDITS': { en: 'PRO+ — 2,000 CREDITS', zh: 'PRO+ — 2,000 积分', ms: 'PRO+ — 2,000 KREDIT' },
  'POWER — 10.000 CREDITS': { en: 'POWER — 10,000 CREDITS', zh: 'POWER — 10,000 积分', ms: 'POWER — 10,000 KREDIT' },
  PRO: { en: 'PRO', zh: 'PRO 专业版', ms: 'PRO' },
  '1.000 REQUESTS': { en: '1,000 REQUESTS', zh: '1,000 次请求', ms: '1,000 PERMINTAAN' },
  '5.000 REQUESTS': { en: '5,000 REQUESTS', zh: '5,000 次请求', ms: '5,000 PERMINTAAN' },
  '10.000 REQUESTS': { en: '10,000 REQUESTS', zh: '10,000 次请求', ms: '10,000 PERMINTAAN' },
  'ARTISAN — 1 MONTH': { en: 'ARTISAN — 1 MONTH', zh: 'ARTISAN — 1个月', ms: 'ARTISAN — 1 BULAN' },
  'ARTISAN — YEARLY': { en: 'ARTISAN — YEARLY', zh: 'ARTISAN — 年付', ms: 'ARTISAN — TAHUNAN' },
  'MAESTRO — 1 MONTH': { en: 'MAESTRO — 1 MONTH', zh: 'MAESTRO — 1个月', ms: 'MAESTRO — 1 BULAN' },
};

const PRODUCT_DESCRIPTIONS: Record<string, LocalizedEntry> = {
  'Akun Netflix 1 Bulan Private Profile 4K UHD Resmi Garansi Penuh.': {
    en: 'Official 1-Month Netflix Private Profile 4K UHD account with full warranty.',
    zh: '官方正版 Netflix 1个月独享车位 4K UHD 高清账号，含全额质保。',
    ms: 'Akaun Netflix 1 Bulan Profil Peribadi 4K UHD rasmi dengan jaminan penuh.',
  },
  'Akun Netflix 7 Hari Private Profile 4K UHD Resmi.': {
    en: 'Official 7-Day Netflix Private Profile 4K UHD account.',
    zh: '官方正版 Netflix 7天独享车位 4K UHD 高清账号。',
    ms: 'Akaun Netflix 7 Hari Profil Peribadi 4K UHD rasmi.',
  },
  'Akun Capcut Pro Head 35 Hari fitur lengkap tanpa watermark & cloud space.': {
    en: 'CapCut Pro Head 35 Days with full features, no watermark & cloud space.',
    zh: 'CapCut Pro 35天专业版账号，全功能解锁、无水印导出并含云空间。',
    ms: 'Akaun CapCut Pro Head 35 Hari ciri lengkap tanpa tera air & ruang awan.',
  },
  'Spotify Premium Individual 1 Bulan bebas iklan & download lagu offline.': {
    en: 'Spotify Premium Individual 1 Month, ad-free & offline music downloads.',
    zh: 'Spotify Premium 个人会员 1个月，无广告畅听并支持离线下载。',
    ms: 'Spotify Premium Individu 1 Bulan tanpa iklan & muat turun lagu luar talian.',
  },
  'Spotify Premium Individual 2 Bulan bebas iklan & audio high quality.': {
    en: 'Spotify Premium Individual 2 Months, ad-free & high quality audio.',
    zh: 'Spotify Premium 个人会员 2个月，无广告畅听与高品质音质。',
    ms: 'Spotify Premium Individu 2 Bulan tanpa iklan & audio berkualiti tinggi.',
  },
  'Akun WeTV VIP 1 Bulan nonton drama Asia & film eksklusif tanpa iklan.': {
    en: 'WeTV VIP 1-Month account to watch Asian dramas & exclusive movies ad-free.',
    zh: 'WeTV VIP 1个月会员账号，无广告观看热门亚洲剧集与独家电影。',
    ms: 'Akaun WeTV VIP 1 Bulan tonton drama Asia & filem eksklusif tanpa iklan.',
  },
  'Akun Instagram Aktif dengan 2.000 Followers real aktif, siap pakai bisnis/personal.': {
    en: 'Active Instagram account with 2,000 real active followers, ready for business or personal use.',
    zh: '活跃 Instagram 账号，含 2,000 真实活跃粉丝，适合商业或个人直接使用。',
    ms: 'Akaun Instagram aktif dengan 2,000 pengikut sebenar aktif, sedia untuk perniagaan/peribadi.',
  },
  'Akun Instagram Aktif dengan 1.000 Followers real aktif, history bersih.': {
    en: 'Active Instagram account with 1,000 real active followers and clean history.',
    zh: '活跃 Instagram 账号，含 1,000 真实活跃粉丝，历史记录干净。',
    ms: 'Akaun Instagram aktif dengan 1,000 pengikut sebenar aktif, sejarah bersih.',
  },
  'Akun TikTok Aktif dengan 2.000 Followers, fitur Live streaming siap pakai.': {
    en: 'Active TikTok account with 2,000 followers and Live streaming ready.',
    zh: '活跃 TikTok 账号，含 2,000 粉丝，已开通直播功能可直接使用。',
    ms: 'Akaun TikTok aktif dengan 2,000 pengikut, ciri siaran langsung sedia digunakan.',
  },
  'Akun TikTok Aktif dengan 1.000 Followers, history bersih.': {
    en: 'Active TikTok account with 1,000 followers and clean history.',
    zh: '活跃 TikTok 账号，含 1,000 粉丝，历史记录干净。',
    ms: 'Akaun TikTok aktif dengan 1,000 pengikut, sejarah bersih.',
  },
  'Gemini 3 Pro Advanced with 2M token context window & Google Workspace integration.': {
    id: 'Gemini 3 Pro Advanced dengan jendela konteks 2 juta token & integrasi Google Workspace.',
    en: 'Gemini 3 Pro Advanced with 2M token context window & Google Workspace integration.',
    zh: 'Gemini 3 Pro 高级版，支持 200 万 Token 上下文窗口与 Google Workspace 深度集成。',
    ms: 'Gemini 3 Pro Advanced dengan tetingkap konteks 2M token & integrasi Google Workspace.',
  },
  'Gemini 3 Pro Extended Access with 2M context and full AI capabilities.': {
    id: 'Akses lanjutan Gemini 3 Pro dengan konteks 2 juta token dan kemampuan AI penuh.',
    en: 'Gemini 3 Pro Extended Access with 2M context and full AI capabilities.',
    zh: 'Gemini 3 Pro 扩展版，拥有 200 万上下文窗口及完整 AI 能力。',
    ms: 'Akses Lanjutan Gemini 3 Pro dengan konteks 2M dan keupayaan AI penuh.',
  },
  'Top Gemini limits + Veo 2 video generation, Deep Think, and agentic tools.': {
    id: 'Limit Gemini tertinggi + generator video Veo 2, Deep Think, dan fitur agentik.',
    en: 'Top Gemini limits + Veo 2 video generation, Deep Think, and agentic tools.',
    zh: 'Gemini 最高配额 + Veo 2 视频生成、Deep Think 深度思考与智能体工具。',
    ms: 'Had Gemini tertinggi + penjanaan video Veo 2, Deep Think dan alat agentik.',
  },
  'GPT-5.5 & GPT-4o high limit access with Sora video generator and Advanced Voice.': {
    id: 'Akses limit tinggi GPT-5.5 & GPT-4o dengan generator video Sora dan Advanced Voice.',
    en: 'GPT-5.5 & GPT-4o high limit access with Sora video generator and Advanced Voice.',
    zh: 'GPT-5.5 与 GPT-4o 高配额访问，支持 Sora 视频生成及高级语音模式。',
    ms: 'Akses had tinggi GPT-5.5 & GPT-4o dengan penjana video Sora dan Mod Suara Lanjutan.',
  },
  'Unlimited GPT-5.5, o1/o3 Pro reasoning models, and maximum compute capacity.': {
    id: 'GPT-5.5 tanpa batas, model penalaran o1/o3 Pro, dan kapasitas komputasi maksimal.',
    en: 'Unlimited GPT-5.5, o1/o3 Pro reasoning models, and maximum compute capacity.',
    zh: '无限量 GPT-5.5、o1/o3 Pro 推理模型以及最高算力优先级。',
    ms: 'GPT-5.5 tanpa had, model penaakulan o1/o3 Pro dan kapasiti pengkomputeran maksimum.',
  },
  'The smartest AI assistant for research, coding, and writing with Claude 3.7 Sonnet.': {
    id: 'Asisten AI paling cerdas untuk riset, coding, dan penulisan dengan Claude 3.7 Sonnet.',
    en: 'The smartest AI assistant for research, coding, and writing with Claude 3.7 Sonnet.',
    zh: '搭载 Claude 3.7 Sonnet 的智能 AI 助手，专为深度研究、编程与写作打造。',
    ms: 'Pembantu AI paling pintar untuk penyelidikan, pengekodan dan penulisan dengan Claude 3.7 Sonnet.',
  },
  'Gemini 3 Pro with full Google ecosystem integration.': {
    id: 'Gemini 3 Pro dengan integrasi penuh ekosistem Google.',
    en: 'Gemini 3 Pro with full Google ecosystem integration.',
    zh: 'Gemini 3 Pro，全面集成 Google 生态应用。',
    ms: 'Gemini 3 Pro dengan integrasi penuh ekosistem Google.',
  },
  'Top Gemini limits + Veo, Deep Think, and agentic tools.': {
    id: 'Limit Gemini tertinggi + Veo, Deep Think, dan fitur agentik.',
    en: 'Top Gemini limits + Veo, Deep Think, and agentic tools.',
    zh: 'Gemini 最高配额 + Veo 视频生成、Deep Think 与智能体工具。',
    ms: 'Had Gemini tertinggi + Veo, Deep Think dan alat agentik.',
  },
  'GPT-5.5 access with high limits, Sora, and Agent Mode.': {
    id: 'Akses GPT-5.5 limit tinggi, Sora, dan Agent Mode.',
    en: 'GPT-5.5 access with high limits, Sora, and Agent Mode.',
    zh: 'GPT-5.5 高配额访问，支持 Sora 与 Agent 智能体模式。',
    ms: 'Akses GPT-5.5 had tinggi, Sora dan Mod Ejen.',
  },
  'GPT-5.5 Pro for the most complex professional work.': {
    id: 'GPT-5.5 Pro untuk pekerjaan profesional paling kompleks.',
    en: 'GPT-5.5 Pro for the most complex professional work.',
    zh: 'GPT-5.5 Pro，专为高复杂度专业工作流打造。',
    ms: 'GPT-5.5 Pro untuk kerja profesional yang paling kompleks.',
  },
  'The smartest AI assistant for research, coding, and writing.': {
    id: 'Asisten AI paling cerdas untuk riset, coding, dan penulisan.',
    en: 'The smartest AI assistant for research, coding, and writing.',
    zh: '面向研究、编程与写作的最强 AI 助手。',
    ms: 'Pembantu AI paling pintar untuk penyelidikan, pengekodan dan penulisan.',
  },
  '5x the capacity of Claude Pro for intensive users.': {
    id: 'Kapasitas 5x lipat dari Claude Pro untuk pengguna intensif.',
    en: '5x the capacity of Claude Pro for intensive users.',
    zh: '高达 Claude Pro 5 倍的使用额度，适合高频重度用户。',
    ms: '5x kapasiti Claude Pro untuk pengguna intensif.',
  },
  'Power-user class — 20x the capacity of Claude Pro.': {
    id: 'Kelas power-user — kapasitas 20x lipat dari Claude Pro.',
    en: 'Power-user class — 20x the capacity of Claude Pro.',
    zh: '顶级重度用户规格 — 高达 Claude Pro 20 倍的使用额度。',
    ms: 'Kelas pengguna berkuasa — 20x kapasiti Claude Pro.',
  },
  'Spec-driven AI IDE powered by Opus 4.8 from AWS.': {
    id: 'IDE AI berbasis spesifikasi yang ditenagai Opus 4.8 dari AWS.',
    en: 'Spec-driven AI IDE powered by Opus 4.8 from AWS.',
    zh: '由 AWS 推出的 Opus 4.8 驱动的规范驱动型 AI IDE。',
    ms: 'IDE AI berasaskan spesifikasi yang dikuasakan oleh Opus 4.8 daripada AWS.',
  },
  'The fastest AI code editor with smart Agent & tab completion.': {
    id: 'Editor kode AI tercepat dengan Agent cerdas & tab completion.',
    en: 'The fastest AI code editor with smart Agent & tab completion.',
    zh: '极速 AI 代码编辑器，内置智能 Agent 与 Tab 自动补全。',
    ms: 'Editor kod AI terpantas dengan Ejen pintar & pelengkapan tab.',
  },
  'Agentic coding platform with Quest Mode & Repo Wiki.': {
    id: 'Platform coding agentik dengan Quest Mode & Repo Wiki.',
    en: 'Agentic coding platform with Quest Mode & Repo Wiki.',
    zh: '智能体编程平台，支持 Quest Mode 与 Repo Wiki 仓库百科。',
    ms: 'Platform pengekodan agentik dengan Quest Mode & Repo Wiki.',
  },
  'Pay per request — save with cached input & OpenAI Batch API.': {
    id: 'Bayar per request — lebih hemat dengan cached input & OpenAI Batch API.',
    en: 'Pay per request — save with cached input & OpenAI Batch API.',
    zh: '按次计费 — 支持缓存输入与 OpenAI Batch API，更加省钱。',
    ms: 'Bayar mengikut permintaan — jimat dengan input cache & OpenAI Batch API.',
  },
  'Pay per request — cheapest API, follows DeepSeek off-peak discounts.': {
    id: 'Bayar per request — API termurah mengikuti diskon off-peak DeepSeek.',
    en: 'Pay per request — cheapest API, follows DeepSeek off-peak discounts.',
    zh: '按次计费 — 超高性价比 API，同步 DeepSeek 错峰优惠。',
    ms: 'Bayar mengikut permintaan — API termurah mengikut diskaun luar puncak DeepSeek.',
  },
  'Pro-class image generation + Seedance 2.0 access.': {
    id: 'Generasi gambar kelas Pro + akses Seedance 2.0.',
    en: 'Pro-class image generation + Seedance 2.0 access.',
    zh: '专业级 AI 图像生成 + Seedance 2.0 视频动作生成权限。',
    ms: 'Penjanaan imej kelas Pro + akses Seedance 2.0.',
  },
};

const WARRANTY_TEXTS: Record<string, LocalizedEntry> = {
  'Garansi 30 Hari ganti akun instan jika ada kendala.': {
    en: '30-Day instant account replacement warranty if any issue occurs.',
    zh: '30天质保，如遇问题即时免费换号。',
    ms: 'Jaminan 30 Hari ganti akaun segera jika ada masalah.',
  },
  'Garansi 7 Hari ganti akun instan.': {
    en: '7-Day instant account replacement warranty.',
    zh: '7天质保，如遇问题即时换号。',
    ms: 'Jaminan 7 Hari ganti akaun segera.',
  },
  'Garansi 35 Hari penuh.': {
    en: 'Full 35-Day warranty.',
    zh: '35天全额质保。',
    ms: 'Jaminan 35 Hari penuh.',
  },
  'Garansi 30 Hari Penuh.': {
    en: 'Full 30-Day warranty.',
    zh: '30天全额质保。',
    ms: 'Jaminan 30 Hari penuh.',
  },
  'Garansi 60 Hari Penuh.': {
    en: 'Full 60-Day warranty.',
    zh: '60天全额质保。',
    ms: 'Jaminan 60 Hari penuh.',
  },
  'Garansi Login & Akses Awal 100% Berhasil.': {
    en: '100% First-Login & Initial Access Guarantee.',
    zh: '100% 首次登录与初始访问成功保障。',
    ms: 'Jaminan Log Masuk & Akses Awal 100% Berjaya.',
  },
  'Garansi 30 Hari penuh penggantian instan.': {
    en: 'Full 30-Day instant replacement warranty.',
    zh: '30天全额即时换新质保。',
    ms: 'Jaminan 30 Hari penuh penggantian segera.',
  },
  'Garansi 90 Hari Replace.': {
    en: '90-Day replacement warranty.',
    zh: '90天换新质保。',
    ms: 'Jaminan 90 Hari Ganti Baru.',
  },
  'Garansi 30 Hari penuh.': {
    en: 'Full 30-Day warranty.',
    zh: '30天全额质保。',
    ms: 'Jaminan 30 Hari penuh.',
  },
  'Garansi 30 Hari penuh ganti baru.': {
    en: 'Full 30-Day new replacement warranty.',
    zh: '30天全额换新质保。',
    ms: 'Jaminan 30 Hari penuh ganti baharu.',
  },
  'Garansi 30 Hari Penuh Replace.': {
    en: 'Full 30-Day replacement warranty.',
    zh: '30天全额换新质保。',
    ms: 'Jaminan 30 Hari Penuh Ganti Baru.',
  },
  'Garansi 30 Hari penuh replace baru jika terjadi kendala.': {
    en: 'Full 30-Day replacement warranty if any issue occurs.',
    zh: '30天全额质保，如有异常免费换新。',
    ms: 'Jaminan 30 Hari penuh ganti baharu jika berlaku masalah.',
  },
  'Full Garansi 12 Bulan.': {
    en: 'Full 12-Month warranty.',
    zh: '12个月全额质保。',
    ms: 'Jaminan Penuh 12 Bulan.',
  },
  'Garansi 18 Bulan Penggantian.': {
    en: '18-Month replacement warranty.',
    zh: '18个月换新质保。',
    ms: 'Jaminan 18 Bulan Penggantian.',
  },
  'Garansi 30 Hari.': {
    en: '30-Day warranty.',
    zh: '30天质保。',
    ms: 'Jaminan 30 Hari.',
  },
  'Garansi saldo penuh.': {
    en: 'Full balance warranty.',
    zh: '全额额度质保。',
    ms: 'Jaminan baki penuh.',
  },
  'Garansi 90 Hari replace.': {
    en: '90-Day replacement warranty.',
    zh: '90天换新质保。',
    ms: 'Jaminan 90 Hari ganti baharu.',
  },
  'Garansi 90 Hari.': {
    en: '90-Day warranty.',
    zh: '90天质保。',
    ms: 'Jaminan 90 Hari.',
  },
  'Garansi 90 Hari Penuh.': {
    en: 'Full 90-Day warranty.',
    zh: '90天全额质保。',
    ms: 'Jaminan 90 Hari Penuh.',
  },
  'Garansi 120 Hari.': {
    en: '120-Day warranty.',
    zh: '120天质保。',
    ms: 'Jaminan 120 Hari.',
  },
  'Full Garansi 1 Tahun 365 Hari penggantian akun baru.': {
    en: 'Full 1-Year (365 Days) new account replacement warranty.',
    zh: '全年 365天免费换新账号质保。',
    ms: 'Jaminan Penuh 1 Tahun 365 Hari penggantian akaun baharu.',
  },
  'Garansi 1 Tahun penuh replace & VIP support.': {
    en: 'Full 1-Year replacement warranty & VIP support.',
    zh: '1年全额换新质保及 VIP 专属客服支持。',
    ms: 'Jaminan 1 Tahun penuh ganti baharu & sokongan VIP.',
  },
  'Garansi 365 Hari Penggantian Baru.': {
    en: '365-Day new replacement warranty.',
    zh: '365天换新质保。',
    ms: 'Jaminan 365 Hari Penggantian Baharu.',
  },
  'Garansi 12 Bulan penuh.': {
    en: 'Full 12-Month warranty.',
    zh: '12个月全额质保。',
    ms: 'Jaminan 12 Bulan penuh.',
  },
  'Garansi 18 Bulan.': {
    en: '18-Month warranty.',
    zh: '18个月质保。',
    ms: 'Jaminan 18 Bulan.',
  },
  'Garansi 1 Tahun 365 Hari.': {
    en: '1-Year (365 Days) warranty.',
    zh: '1年 (365天) 质保。',
    ms: 'Jaminan 1 Tahun 365 Hari.',
  },
  'Garansi 1 Tahun penuh.': {
    en: 'Full 1-Year warranty.',
    zh: '1年全额质保。',
    ms: 'Jaminan 1 Tahun penuh.',
  },
  'Garansi 30 Hari resmi.': {
    en: 'Official 30-Day warranty.',
    zh: '30天官方质保。',
    ms: 'Jaminan 30 Hari rasmi.',
  },
  'Garansi 30 Hari replace kredit.': {
    en: '30-Day credit replacement warranty.',
    zh: '30天积分额度换新质保。',
    ms: 'Jaminan 30 Hari ganti kredit.',
  },
  'Garansi saldo utuh sampai habis.': {
    en: 'Full balance guaranteed until depleted.',
    zh: '质保余额完整有效直至用完。',
    ms: 'Jaminan baki penuh sehingga habis.',
  },
  'Garansi saldo utuh 100%.': {
    en: '100% intact balance warranty.',
    zh: '100% 余额完整质保。',
    ms: 'Jaminan baki penuh 100%.',
  },
  'Garansi saldo aktif.': {
    en: 'Active balance warranty.',
    zh: '有效余额质保。',
    ms: 'Jaminan baki aktif.',
  },
  'Garansi 30 Hari replace.': {
    en: '30-Day replacement warranty.',
    zh: '30天换新质保。',
    ms: 'Jaminan 30 Hari ganti baharu.',
  },
};

const DELIVERY_TIMES: Record<string, LocalizedEntry> = {
  'Instant 1-3 Menit': { en: 'Instant 1-3 Mins', zh: '1-3分钟极速发货', ms: 'Segera 1-3 Minit' },
  'Instant Delivery': { en: 'Instant Delivery', zh: '即时自动发货', ms: 'Penghantaran Segera' },
  'Instant 1-2 Menit': { en: 'Instant 1-2 Mins', zh: '1-2分钟极速发货', ms: 'Segera 1-2 Minit' },
  'Instant 1 Detik': { en: 'Instant 1 Sec', zh: '1秒极速发货', ms: 'Segera 1 Saat' },
  'Instant 1 Menit': { en: 'Instant 1 Min', zh: '1分钟极速发货', ms: 'Segera 1 Minit' },
  'Instant 1-3 Menit otomatis ke Email/WA': {
    en: 'Instant 1-3 Mins auto to Email/WA',
    zh: '1-3分钟自动发送至邮箱/WhatsApp',
    ms: 'Segera 1-3 Minit automatik ke E-mel/WA',
  },
  'Instant 1-5 Menit': { en: 'Instant 1-5 Mins', zh: '1-5分钟极速发货', ms: 'Segera 1-5 Minit' },
  'Instant 1 Detik di Layar': {
    en: 'Instant 1 Sec on Screen',
    zh: '1秒屏幕即时显示',
    ms: 'Segera 1 Saat di Skrin',
  },
};

const SPEC_KEYS: Record<string, LocalizedEntry> = {
  Tipe: { en: 'Type', zh: '类型', ms: 'Jenis' },
  Durasi: { en: 'Duration', zh: '有效期', ms: 'Tempoh' },
  Kualitas: { en: 'Quality', zh: '画质/音质', ms: 'Kualiti' },
  Garansi: { en: 'Warranty', zh: '质保', ms: 'Jaminan' },
  Platform: { en: 'Platform', zh: '支持平台', ms: 'Platform' },
  Followers: { en: 'Followers', zh: '粉丝数', ms: 'Pengikut' },
  Fitur: { en: 'Features', zh: '功能', ms: 'Ciri' },
  Model: { en: 'Model', zh: '模型', ms: 'Model' },
  Context: { en: 'Context', zh: '上下文', ms: 'Konteks' },
  Storage: { en: 'Storage', zh: '存储空间', ms: 'Storan' },
  Akun: { en: 'Account', zh: '账号类型', ms: 'Akaun' },
  Voice: { en: 'Voice', zh: '语音模式', ms: 'Suara' },
  Tier: { en: 'Tier', zh: '等级', ms: 'Tahap' },
  Reasoning: { en: 'Reasoning', zh: '推理能力', ms: 'Penaakulan' },
  'Harga Promo': { en: 'Promo Price', zh: '促销价', ms: 'Harga Promosi' },
  Promo: { en: 'Promo', zh: '优惠', ms: 'Promosi' },
  Harga: { en: 'Price', zh: '价格', ms: 'Harga' },
  Kapasitas: { en: 'Capacity', zh: '容量额度', ms: 'Kapasiti' },
  Credits: { en: 'Credits', zh: '积分额度', ms: 'Kredit' },
  'Context Window': { en: 'Context Window', zh: '上下文窗口', ms: 'Tetingkap Konteks' },
  'Tipe Akun': { en: 'Account Type', zh: '账号类型', ms: 'Jenis Akaun' },
  Compute: { en: 'Compute', zh: '算力资源', ms: 'Pengkomputeran' },
  Engine: { en: 'Engine', zh: '核心引擎', ms: 'Enjin' },
  'Fast Requests': { en: 'Fast Requests', zh: '快速请求', ms: 'Permintaan Pantas' },
  Requests: { en: 'Requests', zh: '请求次数', ms: 'Permintaan' },
  Format: { en: 'Format', zh: '格式', ms: 'Format' },
  'Masa Aktif': { en: 'Validity', zh: '有效期', ms: 'Tempoh Sah' },
  Tokens: { en: 'Tokens', zh: 'Tokens 额度', ms: 'Token' },
};

const SPEC_VALUES: Record<string, LocalizedEntry> = {
  'Private Profile': { en: 'Private Profile', zh: '独享车位', ms: 'Profil Peribadi' },
  '30 Hari': { en: '30 Days', zh: '30天', ms: '30 Hari' },
  '30 Hari Full': { en: '30 Days Full', zh: '30天全期', ms: '30 Hari Penuh' },
  '7 Hari': { en: '7 Days', zh: '7天', ms: '7 Hari' },
  '7 Hari Full': { en: '7 Days Full', zh: '7天全期', ms: '7 Hari Penuh' },
  '35 Hari': { en: '35 Days', zh: '35天', ms: '35 Hari' },
  '35 Hari Full': { en: '35 Days Full', zh: '35天全期', ms: '35 Hari Penuh' },
  '60 Hari': { en: '60 Days', zh: '60天', ms: '60 Hari' },
  '60 Hari Full': { en: '60 Days Full', zh: '60天全期', ms: '60 Hari Penuh' },
  '90 Hari': { en: '90 Days', zh: '90天', ms: '90 Hari' },
  '30 Hari Penuh': { en: '30 Days Full', zh: '30天全额', ms: '30 Hari Penuh' },
  '30 Hari Full Replace': { en: '30 Days Full Replace', zh: '30天全额换新', ms: '30 Hari Ganti Penuh' },
  '30 Hari Replace': { en: '30 Days Replace', zh: '30天换新', ms: '30 Hari Ganti' },
  '12 Bulan': { en: '12 Months', zh: '12个月', ms: '12 Bulan' },
  '18 Bulan Penuh': { en: '18 Months Full', zh: '18个月全期', ms: '18 Bulan Penuh' },
  '18 Bulan': { en: '18 Months', zh: '18个月', ms: '18 Bulan' },
  '1 Bulan': { en: '1 Month', zh: '1个月', ms: '1 Bulan' },
  '3 Bulan (90 Hari)': { en: '3 Months (90 Days)', zh: '3个月 (90天)', ms: '3 Bulan (90 Hari)' },
  '4 Bulan (120 Hari)': { en: '4 Months (120 Days)', zh: '4个月 (120天)', ms: '4 Bulan (120 Hari)' },
  '365 Hari (1 Tahun)': { en: '365 Days (1 Year)', zh: '365天 (1年)', ms: '365 Hari (1 Tahun)' },
  '365 Hari Full Warranty': { en: '365 Days Full Warranty', zh: '365天全额质保', ms: '365 Hari Jaminan Penuh' },
  '1 Tahun Full': { en: '1 Year Full', zh: '1年全期', ms: '1 Tahun Penuh' },
  '1 Tahun (365 Hari)': { en: '1 Year (365 Days)', zh: '1年 (365天)', ms: '1 Tahun (365 Hari)' },
  '1 Tahun': { en: '1 Year', zh: '1年', ms: '1 Tahun' },
  '2.000 (Aktif)': { en: '2,000 (Active)', zh: '2,000 (活跃)', ms: '2,000 (Aktif)' },
  '1.000 (Aktif)': { en: '1,000 (Active)', zh: '1,000 (活跃)', ms: '1,000 (Aktif)' },
  'Akun Siap Pakai': { en: 'Ready-to-Use Account', zh: '成品即用账号', ms: 'Akaun Sedia Digunakan' },
  'Garansi Akses Awal': { en: 'First-Login Warranty', zh: '首次登录保障', ms: 'Jaminan Akses Awal' },
  'Live Ready': { en: 'Live Ready', zh: '已开通直播', ms: 'Sedia Siaran Langsung' },
  'Private 100%': { en: '100% Private', zh: '100% 独享', ms: 'Peribadi 100%' },
  'Full Warranty': { en: 'Full Warranty', zh: '全额质保', ms: 'Jaminan Penuh' },
  'Private Dedicated': { en: 'Private Dedicated', zh: '专属独享', ms: 'Peribadi Khusus' },
  'Private 100% (No Sharing)': { en: '100% Private (No Sharing)', zh: '100% 独享 (不共享)', ms: 'Peribadi 100% (Tiada Kongsi)' },
  'Private Personal Account': { en: 'Private Personal Account', zh: '私人独享账号', ms: 'Akaun Peribadi Persendirian' },
  'Personal Private': { en: 'Personal Private', zh: '个人独享', ms: 'Peribadi Persendirian' },
  'Flash Deal Diskon 90%': { en: 'Flash Deal 90% Off', zh: '限时闪购 1折', ms: 'Tawaran Kilat Diskaun 90%' },
  'Flash Deal': { en: 'Flash Deal', zh: '限时闪购', ms: 'Tawaran Kilat' },
  '500 / month': { en: '500 / month', zh: '500次 / 月', ms: '500 / bulan' },
  '1,500 / mo': { en: '1,500 / mo', zh: '1,500次 / 月', ms: '1,500 / bulan' },
  Unlimited: { en: 'Unlimited', zh: '无限量', ms: 'Tanpa Had' },
  'Selamanya (Sampai habis)': { en: 'Never Expires (Until Depleted)', zh: '永久有效 (用完为止)', ms: 'Selamanya (Sehingga Habis)' },
  'Full Saldo Replace': { en: 'Full Balance Replace', zh: '全额余额换新', ms: 'Ganti Baki Penuh' },
  '8,500 / month': { en: '8,500 / month', zh: '8,500 / 月', ms: '8,500 / bulan' },
};

const FEATURES_MAP: Record<string, LocalizedEntry> = {
  '1 Profil Private dengan PIN': {
    en: '1 Private Profile with PIN',
    zh: '1个带 PIN 码的独享车位',
    ms: '1 Profil Peribadi dengan PIN',
  },
  'Kualitas 4K Ultra HD & Dolby Atmos': {
    en: '4K Ultra HD & Dolby Atmos Quality',
    zh: '4K 超高清画质 & 杜比全景声',
    ms: 'Kualiti 4K Ultra HD & Dolby Atmos',
  },
  'Bisa download film & series offline': {
    en: 'Offline movie & series downloads',
    zh: '支持离线下载电影与剧集',
    ms: 'Boleh muat turun filem & siri luar talian',
  },
  'Garansi 30 Hari Penuh': {
    en: 'Full 30-Day Warranty',
    zh: '30天全额质保',
    ms: 'Jaminan 30 Hari Penuh',
  },
  'Kualitas 4K Ultra HD': {
    en: '4K Ultra HD Quality',
    zh: '4K 超高清画质',
    ms: 'Kualiti 4K Ultra HD',
  },
  'Bisa tonton di HP / Laptop / TV': {
    en: 'Watch on Phone / Laptop / TV',
    zh: '支持手机 / 电脑 / 电视观看',
    ms: 'Boleh tonton di Telefon / Komputer Riba / TV',
  },
  'Garansi 7 Hari Penuh': {
    en: 'Full 7-Day Warranty',
    zh: '7天全额质保',
    ms: 'Jaminan 7 Hari Penuh',
  },
  'Semua Efek & Filter Pro Terbuka': {
    en: 'All Pro Effects & Filters Unlocked',
    zh: '解锁全部 Pro 特效与滤镜',
    ms: 'Semua Kesan & Penapis Pro Dibuka',
  },
  'Export Video 4K 60FPS Tanpa Watermark': {
    en: '4K 60FPS Video Export Without Watermark',
    zh: '支持 4K 60FPS 无水印视频导出',
    ms: 'Eksport Video 4K 60FPS Tanpa Tera Air',
  },
  'Cloud Space Tambahan': {
    en: 'Extra Cloud Storage Space',
    zh: '额外云端存储空间',
    ms: 'Ruang Awan Tambahan',
  },
  'Garansi 35 Hari Penuh': {
    en: 'Full 35-Day Warranty',
    zh: '35天全额质保',
    ms: 'Jaminan 35 Hari Penuh',
  },
  'Bebas Iklan Selamanya': {
    en: 'Completely Ad-Free Listening',
    zh: '全程无广告打扰',
    ms: 'Bebas Iklan Sepenuhnya',
  },
  'Download Musik Offline Tak Terbatas': {
    en: 'Unlimited Offline Music Downloads',
    zh: '无限量离线下载音乐',
    ms: 'Muat Turun Muzik Luar Talian Tanpa Had',
  },
  'Audio Kualitas Sangat Tinggi (320kbps)': {
    en: 'Very High Audio Quality (320kbps)',
    zh: '超高音质播放 (320kbps)',
    ms: 'Kualiti Audio Sangat Tinggi (320kbps)',
  },
  'Bisa di HP, Laptop & Smart TV': {
    en: 'Works on Phone, Laptop & Smart TV',
    zh: '支持手机、电脑与智能电视',
    ms: 'Berfungsi di Telefon, Komputer Riba & Smart TV',
  },
  'Bebas Iklan 2 Bulan Penuh': {
    en: 'Ad-Free for Full 2 Months',
    zh: '2个月全程无广告',
    ms: 'Bebas Iklan 2 Bulan Penuh',
  },
  'Download Lagu Offline': {
    en: 'Offline Song Downloads',
    zh: '支持离线下载歌曲',
    ms: 'Muat Turun Lagu Luar Talian',
  },
  'Kualitas Audio 320kbps': {
    en: '320kbps Audio Quality',
    zh: '320kbps 高音质',
    ms: 'Kualiti Audio 320kbps',
  },
  'Garansi 60 Hari Penuh': {
    en: 'Full 60-Day Warranty',
    zh: '60天全额质保',
    ms: 'Jaminan 60 Hari Penuh',
  },
  'Akses Semua Drama & Film VIP': {
    en: 'Access All VIP Dramas & Movies',
    zh: '畅看全站 VIP 剧集与电影',
    ms: 'Akses Semua Drama & Filem VIP',
  },
  'Kualitas Full HD 1080p & Fast Track': {
    en: 'Full HD 1080p Quality & Fast Track',
    zh: '1080p 全高清画质 & 抢先看特权',
    ms: 'Kualiti Full HD 1080p & Fast Track',
  },
  'Bebas Iklan Mengganggu': {
    en: 'No Annoying Ads',
    zh: '免除烦人广告',
    ms: 'Bebas Iklan Mengganggu',
  },
  '2.000 Real Active Followers': {
    en: '2,000 Real Active Followers',
    zh: '2,000 真实活跃粉丝',
    ms: '2,000 Pengikut Sebenar Aktif',
  },
  'Akun Bersih & Aman': {
    en: 'Clean & Safe Account',
    zh: '账号干净安全',
    ms: 'Akaun Bersih & Selamat',
  },
  'Bisa Ganti Email & Password': {
    en: 'Can Change Email & Password',
    zh: '支持修改邮箱与密码',
    ms: 'Boleh Tukar E-mel & Kata Laluan',
  },
  'Garansi Login Pertama': {
    en: 'First-Login Warranty',
    zh: '首次登录质保',
    ms: 'Jaminan Log Masuk Pertama',
  },
  '1.000 Real Active Followers': {
    en: '1,000 Real Active Followers',
    zh: '1,000 真实活跃粉丝',
    ms: '1,000 Pengikut Sebenar Aktif',
  },
  'Akun Bersih & Bebas Pelanggaran': {
    en: 'Clean Account & Violation-Free',
    zh: '账号干净无违规记录',
    ms: 'Akaun Bersih & Bebas Pelanggaran',
  },
  'Bisa Langsung Ganti Data': {
    en: 'Can Change Credentials Immediately',
    zh: '支持立即更换绑定资料',
    ms: 'Boleh Terus Tukar Maklumat Akaun',
  },
  '2.000 Followers Aktif': {
    en: '2,000 Active Followers',
    zh: '2,000 活跃粉丝',
    ms: '2,000 Pengikut Aktif',
  },
  'Fitur Live Streaming Siap Pakai': {
    en: 'Live Streaming Feature Ready',
    zh: '直播功能已开通可直接用',
    ms: 'Ciri Siaran Langsung Sedia Digunakan',
  },
  'Bisa Ubah Username & Password': {
    en: 'Can Change Username & Password',
    zh: '支持修改用户名与密码',
    ms: 'Boleh Ubah Nama Pengguna & Kata Laluan',
  },
  '1.000 Followers Aktif': {
    en: '1,000 Active Followers',
    zh: '1,000 活跃粉丝',
    ms: '1,000 Pengikut Aktif',
  },
  'Akun Aman & Siap Pakai': {
    en: 'Safe & Ready-to-Use Account',
    zh: '账号安全到手即用',
    ms: 'Akaun Selamat & Sedia Digunakan',
  },
  'Bisa Ganti Nomor & Email': {
    en: 'Can Change Phone & Email',
    zh: '支持更换手机号与邮箱',
    ms: 'Boleh Tukar Nombor & E-mel',
  },
  '3 Bulan Aktif Gemini 3 Pro Resmi': {
    en: '3 Months Official Gemini 3 Pro Active',
    zh: '3个月官方正版 Gemini 3 Pro',
    ms: '3 Bulan Aktif Gemini 3 Pro Rasmi',
  },
  'Integrasi Google Workspace & Deep Research': {
    en: 'Google Workspace Integration & Deep Research',
    zh: '集成 Google Workspace 与 Deep Research',
    ms: 'Integrasi Google Workspace & Deep Research',
  },
  'Garansi Full Replace 90 Hari': {
    en: '90-Day Full Replacement Warranty',
    zh: '90天全额换新质保',
    ms: 'Jaminan Ganti Penuh 90 Hari',
  },
  'Gemini Ultra Tier tertinggi': {
    en: 'Highest Gemini Ultra Tier',
    zh: '最高级别 Gemini Ultra 订阅',
    ms: 'Tahap Gemini Ultra Tertinggi',
  },
  'Tanpa batas limit pesan untuk GPT-5.5 & o3 Pro': {
    en: 'Unlimited messages for GPT-5.5 & o3 Pro',
    zh: 'GPT-5.5 与 o3 Pro 消息无限制',
    ms: 'Had mesej tanpa batas untuk GPT-5.5 & o3 Pro',
  },
  'Akses prioritas server compute tercepat OpenAI': {
    en: 'Priority access to OpenAI fastest compute servers',
    zh: '优先使用 OpenAI 最快算力服务器',
    ms: 'Akses keutamaan pelayan pengkomputeran terpantas OpenAI',
  },
  'Sora 4K Video Generation tanpa kuota': {
    en: 'Unlimited Sora 4K Video Generation',
    zh: '无限配额 Sora 4K 视频生成',
    ms: 'Penjanaan Video Sora 4K tanpa kuota',
  },
  'Promo Spesial 12 Bulan Aktif': {
    en: 'Special Promo 12 Months Active',
    zh: '12个月特惠版有效激活',
    ms: 'Promosi Khas 12 Bulan Aktif',
  },
  'Akses Gemini Advanced & Google Drive 2TB': {
    en: 'Gemini Advanced Access & 2TB Google Drive',
    zh: '包含 Gemini Advanced 与 2TB Google 云盘',
    ms: 'Akses Gemini Advanced & Google Drive 2TB',
  },
  'Super hemat untuk pelajar & profesional': {
    en: 'Super value for students & professionals',
    zh: '学生与专业人士超高性价比之选',
    ms: 'Sangat jimat untuk pelajar & profesional',
  },
  '18 Bulan Akses Gemini Advanced': {
    en: '18 Months Gemini Advanced Access',
    zh: '18个月 Gemini Advanced 使用权限',
    ms: '18 Bulan Akses Gemini Advanced',
  },
  'Paket Super Hemat Best Seller': {
    en: 'Best-Seller Super Saver Package',
    zh: '热销超值省钱套餐',
    ms: 'Pakej Super Jimat Terlaris',
  },
  'Private 100% tanpa batas waktu harian': {
    en: '100% Private with no daily time limits',
    zh: '100% 独享且无每日时间限制',
    ms: 'Peribadi 100% tanpa had masa harian',
  },
  'Termasuk Veo 2 Video Creator': {
    en: 'Includes Veo 2 Video Creator',
    zh: '包含 Veo 2 AI 视频生成器',
    ms: 'Termasuk Pencipta Video Veo 2',
  },
  'Harga Flash Sale Tergila Hanya $1.84': {
    en: 'Craziest Flash Sale Price Only $1.84',
    zh: '超值闪购价仅需 $1.84',
    ms: 'Harga Jualan Kilat Terhebat Hanya $1.84',
  },
  'Advanced Voice Mode Aktif': {
    en: 'Advanced Voice Mode Active',
    zh: '已开启高级语音模式',
    ms: 'Mod Suara Lanjutan Aktif',
  },
  'Akun Private langsung pakai': {
    en: 'Private Account Ready to Use',
    zh: '独享账号到手即用',
    ms: 'Akaun Peribadi Terus Guna',
  },
  'Akses o3 Unlimited Reasoning': {
    en: 'Unlimited o3 Reasoning Access',
    zh: '无限 o3 深度推理访问',
    ms: 'Akses Penaakulan o3 Tanpa Had',
  },
  'Super cepat tanpa antre': {
    en: 'Super fast with zero queue',
    zh: '极速响应无需排队',
    ms: 'Sangat pantas tanpa beratur',
  },
  'Harga Promo Spesial $4.91': {
    en: 'Special Promo Price $4.91',
    zh: '特惠促销价 $4.91',
    ms: 'Harga Promosi Khas $4.91',
  },
  'Unlimited coding & thinking mode': {
    en: 'Unlimited coding & thinking mode',
    zh: '无限编程与深度思考模式',
    ms: 'Mod pengekodan & pemikiran tanpa had',
  },
  '8,000 Opus 4.8 Credits Murah Meriah': {
    en: '8,000 Opus 4.8 Credits Super Affordable',
    zh: '8,000 Opus 4.8 积分超值包',
    ms: '8,000 Kredit Opus 4.8 Sangat Berpatutan',
  },
  'Super hemat untuk mahasiswa TI': {
    en: 'Super affordable for CS/IT students',
    zh: '计算机与软件工程学生超值首选',
    ms: 'Sangat jimat untuk pelajar IT',
  },
  'Cursor Pro Promo Hanya $3.07': {
    en: 'Cursor Pro Promo Only $3.07',
    zh: 'Cursor Pro 促销价仅需 $3.07',
    ms: 'Promosi Cursor Pro Hanya $3.07',
  },
  'Full garansi 30 hari no banned': {
    en: 'Full 30-day no-ban warranty',
    zh: '30天全额防封质保',
    ms: 'Jaminan penuh 30 hari bebas sekatan',
  },
  'Diskon Promo Spesial $6.13': {
    en: 'Special Promo Discount $6.13',
    zh: '特惠折扣价 $6.13',
    ms: 'Diskaun Promosi Khas $6.13',
  },
  'Harga Promo $15.34/mo': {
    en: 'Promo Price $15.34/mo',
    zh: '促销价 $15.34/月',
    ms: 'Harga Promosi $15.34/bulan',
  },
  '3 Bulan Claude Pro Private': {
    en: '3 Months Claude Pro Private',
    zh: '3个月 Claude Pro 独享版',
    ms: '3 Bulan Claude Pro Peribadi',
  },
  'Harga promo hemat 60%': {
    en: 'Promo price save 60%',
    zh: '特惠立省 60%',
    ms: 'Harga promosi jimat 60%',
  },
  'Garansi 90 hari replace': {
    en: '90-day replacement warranty',
    zh: '90天换新质保',
    ms: 'Jaminan 90 hari ganti baharu',
  },
  '3 Bulan ChatGPT Plus Private Legal': {
    en: '3 Months Official Private ChatGPT Plus',
    zh: '3个月官方正版独享 ChatGPT Plus',
    ms: '3 Bulan ChatGPT Plus Peribadi Sah',
  },
  '3 Bulan ChatGPT Pro High Compute': {
    en: '3 Months ChatGPT Pro High Compute',
    zh: '3个月 ChatGPT Pro 高算力版',
    ms: '3 Bulan ChatGPT Pro Pengkomputeran Tinggi',
  },
  'Akses o3 super reasoning': {
    en: 'o3 Super Reasoning Access',
    zh: '支持 o3 超级推理模型',
    ms: 'Akses penaakulan super o3',
  },
  '3 Bulan 5X Kapasitas Claude Pro': {
    en: '3 Months 5X Claude Pro Capacity',
    zh: '3个月 5倍 Claude Pro 额度',
    ms: '3 Bulan 5X Kapasiti Claude Pro',
  },
  'Bebas rate limit': {
    en: 'Rate-limit free',
    zh: '告别频率限制',
    ms: 'Bebas had kadar',
  },
  'Paket 4 Bulan ChatGPT Pro': {
    en: '4-Month ChatGPT Pro Package',
    zh: '4个月 ChatGPT Pro 套餐',
    ms: 'Pakej 4 Bulan ChatGPT Pro',
  },
  'Super stabil dan hemat': {
    en: 'Super stable and cost-effective',
    zh: '超稳定且高性价比',
    ms: 'Sangat stabil dan jimat',
  },
  '12 Bulan Langganan Claude Pro Resmi': {
    en: '12 Months Official Claude Pro Subscription',
    zh: '12个月官方正版 Claude Pro 订阅',
    ms: '12 Bulan Langganan Claude Pro Rasmi',
  },
  'Hemat 15% dibanding bulanan': {
    en: 'Save 15% compared to monthly',
    zh: '比按月订阅立省 15%',
    ms: 'Jimat 15% berbanding bulanan',
  },
  'Full Garansi 365 Hari Replace': {
    en: 'Full 365-Day Replacement Warranty',
    zh: '365天全额换新质保',
    ms: 'Jaminan Penuh 365 Hari Ganti Baharu',
  },
  'Email pribadi atau dari kami': {
    en: 'Your own email or provided by us',
    zh: '可使用个人邮箱或由我们提供',
    ms: 'E-mel peribadi atau disediakan oleh kami',
  },
  '500 pesan per 5 jam (5x lipat Pro standard)': {
    en: '500 messages per 5 hours (5x standard Pro)',
    zh: '每5小时 500 条消息 (标准 Pro 的 5倍)',
    ms: '500 mesej setiap 5 jam (5x ganda Pro standard)',
  },
  'Tanpa batas rate limit untuk power users': {
    en: 'No rate limits for power users',
    zh: '专为重度用户打造，无速率限制',
    ms: 'Tiada had kadar untuk pengguna berkuasa',
  },
  'Cocok untuk Agensi, Developer & Peneliti': {
    en: 'Ideal for Agencies, Developers & Researchers',
    zh: '适合代理机构、开发者与科研人员',
    ms: 'Sesuai untuk Agensi, Pembangun & Penyelidik',
  },
  'Mendukung coding script puluhan ribu baris': {
    en: 'Supports coding scripts with tens of thousands of lines',
    zh: '支持数万行大型代码脚本编写',
    ms: 'Menyokong skrip pengekodan puluhan ribu baris',
  },
  'Akses fitur eksperimental Anthropic lebih awal': {
    en: 'Early access to Anthropic experimental features',
    zh: '抢先体验 Anthropic 实验性新功能',
    ms: 'Akses awal ciri eksperimen Anthropic',
  },
  'Paket Tahunan Ultimate Claude 20X': {
    en: 'Ultimate Annual Claude 20X Package',
    zh: 'Claude 20X 至尊年付套餐',
    ms: 'Pakej Tahunan Ultimate Claude 20X',
  },
  'Hemat jutaan rupiah untuk tim profesional': {
    en: 'Save big for professional teams',
    zh: '为专业团队节省高额订阅成本',
    ms: 'Jimat besar untuk pasukan profesional',
  },
  'Garansi 365 Hari tanpa downtime': {
    en: '365-Day zero-downtime warranty',
    zh: '365天稳定无宕机质保',
    ms: 'Jaminan 365 Hari tanpa gangguan',
  },
  'Full 12 Bulan Garansi Resmi': {
    en: 'Full 12-Month Official Warranty',
    zh: '12个月全额官方质保',
    ms: 'Jaminan Rasmi 12 Bulan Penuh',
  },
  '18 Bulan Aktif Gemini Pro AI': {
    en: '18 Months Active Gemini Pro AI',
    zh: '18个月有效 Gemini Pro AI',
    ms: '18 Bulan Aktif Gemini Pro AI',
  },
  'Ekosistem Google lengkap + Drive 2TB': {
    en: 'Full Google Ecosystem + 2TB Drive',
    zh: '完整 Google 生态 + 2TB 云盘',
    ms: 'Ekosistem Google lengkap + Drive 2TB',
  },
  'Akses model audio, video, teks Gemini 3 Pro': {
    en: 'Gemini 3 Pro audio, video & text model access',
    zh: '支持 Gemini 3 Pro 音频、视频与文本多模态',
    ms: 'Akses model audio, video, teks Gemini 3 Pro',
  },
  'Paket 1 Tahun Google AI Ultra': {
    en: '1-Year Google AI Ultra Package',
    zh: '1年 Google AI Ultra 套餐',
    ms: 'Pakej 1 Tahun Google AI Ultra',
  },
  'Private account (Email & Password milik anda)': {
    en: 'Private account (Your own Email & Password)',
    zh: '独享账号（归您所有的邮箱与密码）',
    ms: 'Akaun peribadi (E-mel & Kata Laluan milik anda)',
  },
  '12 Bulan ChatGPT Plus Legal Resmi': {
    en: '12 Months Official Legal ChatGPT Plus',
    zh: '12个月官方正版 ChatGPT Plus',
    ms: '12 Bulan ChatGPT Plus Sah Rasmi',
  },
  'Garansi 365 hari penuh tanpa banned': {
    en: 'Full 365-day no-ban warranty',
    zh: '365天全额防封质保',
    ms: 'Jaminan 365 hari penuh tanpa sekatan',
  },
  'Dapat email original fresh': {
    en: 'Includes fresh original email',
    zh: '附带全新一手原始邮箱',
    ms: 'Dapat e-mel asal yang baharu',
  },
  '10,000 Credits untuk software studio': {
    en: '10,000 Credits for software studios',
    zh: '10,000 积分，专为软件工作室打造',
    ms: '10,000 Kredit untuk studio perisian',
  },
  'Private account (Bukan share)': {
    en: 'Private account (Not shared)',
    zh: '独享账号（非共享号）',
    ms: 'Akaun peribadi (Bukan kongsi)',
  },
  '1,000 Requests OpenAI API Official': {
    en: '1,000 Official OpenAI API Requests',
    zh: '1,000 次官方 OpenAI API 请求额度',
    ms: '1,000 Permintaan OpenAI API Rasmi',
  },
  'Format sk-... langsung pakai': {
    en: 'sk-... format ready to use',
    zh: 'sk-... 标准格式即插即用',
    ms: 'Format sk-... terus guna',
  },
  '5,000 API Requests Saldo Aktif': {
    en: '5,000 API Requests Active Balance',
    zh: '5,000 次 API 请求有效余额',
    ms: '5,000 Permintaan API Baki Aktif',
  },
  'Mendukung GPT-4o, GPT-4o mini, Embeddings, DALL-E': {
    en: 'Supports GPT-4o, GPT-4o mini, Embeddings, DALL-E',
    zh: '支持 GPT-4o、GPT-4o mini、Embeddings 与 DALL-E',
    ms: 'Menyokong GPT-4o, GPT-4o mini, Embeddings, DALL-E',
  },
  'Tanpa masa kadaluarsa (No Expiration)': {
    en: 'No Expiration Date',
    zh: '永不过期 (No Expiration)',
    ms: 'Tiada tarikh luput (No Expiration)',
  },
  '10,000 API Requests Saldo Penuh': {
    en: '10,000 API Requests Full Balance',
    zh: '10,000 次 API 请求全额余额',
    ms: '10,000 Permintaan API Baki Penuh',
  },
  'Akses GPT-5.5, GPT-4o, Whisper & TTS': {
    en: 'Access GPT-5.5, GPT-4o, Whisper & TTS',
    zh: '支持 GPT-5.5、GPT-4o、Whisper 语音与 TTS',
    ms: 'Akses GPT-5.5, GPT-4o, Whisper & TTS',
  },
  'Dapat langsung dicopy dan dipasang di Next.js, Python, n8n': {
    en: 'Ready to copy and use in Next.js, Python, n8n',
    zh: '可直接复制并集成至 Next.js、Python、n8n',
    ms: 'Boleh terus disalin dan dipasang di Next.js, Python, n8n',
  },
  'DeepSeek Reasoning Model super murah': {
    en: 'Super affordable DeepSeek Reasoning Model',
    zh: '超高性价比 DeepSeek 推理大模型',
    ms: 'Model Penaakulan DeepSeek sangat murah',
  },
  'Mendukung streaming response super cepat': {
    en: 'Supports ultra-fast streaming responses',
    zh: '支持超快流式输出响应',
    ms: 'Menyokong respons penstriman sangat pantas',
  },
  'Pilihan paling hemat untuk bot AI dan backend': {
    en: 'Most cost-effective choice for AI bots and backends',
    zh: 'AI 机器人与后端开发最省钱的选择',
    ms: 'Pilihan paling jimat untuk bot AI dan bahagian belakang',
  },
  '8,500 Fast Tokens per bulan': {
    en: '8,500 Fast Tokens per month',
    zh: '每月 8,500 快速生成 Token',
    ms: '8,500 Token Pantas sebulan',
  },
  'Hemat 20% biaya bulanan': {
    en: 'Save 20% on monthly cost',
    zh: '比按月付费立省 20%',
    ms: 'Jimat 20% kos bulanan',
  },
  '25,000 Fast Tokens per bulan': {
    en: '25,000 Fast Tokens per month',
    zh: '每月 25,000 快速生成 Token',
    ms: '25,000 Token Pantas sebulan',
  },
};

function translateEntry(
  map: Record<string, LocalizedEntry>,
  text: string,
  language: Language
): string {
  const entry = map[text];
  if (!entry) return text;
  if (language === 'id') return entry.id ?? text;
  return entry[language] ?? text;
}

export function translateCategoryLabel(category: string, language: Language): string {
  const entry = CATEGORY_LABELS[category];
  if (!entry) return category;
  return entry[language] ?? category;
}

export function localizeProduct(product: Product, language: Language): Product {
  const localizedSpecs: { [key: string]: string } = {};
  if (product.specs) {
    for (const [k, v] of Object.entries(product.specs)) {
      const newKey = translateEntry(SPEC_KEYS, k, language);
      const newVal = translateEntry(SPEC_VALUES, v, language);
      localizedSpecs[newKey] = newVal;
    }
  }

  return {
    ...product,
    name: translateEntry(PRODUCT_NAMES, product.name, language),
    durationBadge: translateEntry(DURATION_BADGES, product.durationBadge, language),
    description: translateEntry(PRODUCT_DESCRIPTIONS, product.description, language),
    warrantyText: translateEntry(WARRANTY_TEXTS, product.warrantyText, language),
    deliveryTime: translateEntry(DELIVERY_TIMES, product.deliveryTime, language),
    features: (product.features || []).map((f) => translateEntry(FEATURES_MAP, f, language)),
    specs: localizedSpecs,
  };
}
