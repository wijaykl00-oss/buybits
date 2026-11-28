import { Product, Review } from '../types';
import { Language } from '../i18n/translations';

interface LocalizedReview {
  id: string;
  userName: string;
  userCity: string;
  avatar: string;
  rating: number;
  date: Record<Language, string>;
  comment: Record<Language, string>;
  isVerified: boolean;
  categories: Array<Product['category'] | 'ALL'>;
  productVariant?: string;
}

const REALISTIC_REVIEWS_POOL: LocalizedReview[] = [
  {
    id: 'rev-1',
    userName: 'Rizky Pratama',
    userCity: 'Jakarta Selatan',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5,
    date: {
      id: '2 hari lalu',
      en: '2 days ago',
      zh: '2 天前',
      ms: '2 hari lalu',
    },
    comment: {
      id: 'Gokil sih, bayar langsung masuk email kurang dari 1 menit. Akun private beneran bukan sharing, stabil banget buat kerja tiap hari. Udah langganan 4 bulan di sini selalu amanah!',
      en: 'Awesome service! Paid and received the credentials in under 1 minute. Truly private account, not shared, super stable for daily work. Been subscribing for 4 months and always trustworthy!',
      zh: '太赞了！付款后不到1分钟就收到邮箱发货。真的是独享账号不是共享号，每天工作用非常稳定，已经在这里续费4个月了，非常靠谱！',
      ms: 'Mantap! Bayar terus masuk e-mel kurang dari 1 minit. Memang akaun peribadi bukan kongsi, sangat stabil untuk kerja harian. Dah langgan 4 bulan di sini sentiasa dipercayai!',
    },
    isVerified: true,
    categories: ['AI ASSISTANT', 'PROMO', 'ALL'],
  },
  {
    id: 'rev-2',
    userName: 'Siti Nurhaliza',
    userCity: 'Kuala Lumpur',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5,
    date: {
      id: '3 hari lalu',
      en: '3 days ago',
      zh: '3 天前',
      ms: '3 hari lalu',
    },
    comment: {
      id: 'Proses sangat pantas dan trusted seller! Awalnya sempat ragu tapi adminnya fast response banget di WhatsApp. Akun langsung aktif full fitur dan bergaransi.',
      en: 'Super fast process and very trusted seller! Was hesitant at first, but the admin was super responsive on WhatsApp. Account activated immediately with full features and warranty.',
      zh: '发货非常快，非常值得信赖的卖家！一开始还有点犹豫，但客服在 WhatsApp 回复超快。账号立即激活，功能齐全还有质保。',
      ms: 'Proses sangat pantas dan penjual yang dipercayai! Mula-mula ragu tapi admin sangat cepat balas di WhatsApp. Akaun terus aktif ciri penuh dan ada jaminan.',
    },
    isVerified: true,
    categories: ['AI ASSISTANT', 'PRODUK AKUN', 'ALL'],
  },
  {
    id: 'rev-3',
    userName: 'Budi Santoso',
    userCity: 'Surabaya',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    rating: 5,
    date: {
      id: '4 hari lalu',
      en: '4 days ago',
      zh: '4 天前',
      ms: '4 hari lalu',
    },
    comment: {
      id: 'Udah langganan ke-5 kalinya di Buybits. Harga jauh lebih hemat daripada langganan resmi langsung, tapi kualitas dan kecepatannya sama persis. Recommended banget!',
      en: 'My 5th renewal at Buybits! Way more affordable than subscribing directly, yet the quality and speed are identical. Highly recommended!',
      zh: '已经在 Buybits 续费第5次了！价格比官网直充便宜很多，但质量和速度完全一样。强烈推荐！',
      ms: 'Dah kali ke-5 langgan di Buybits. Harga jauh lebih jimat berbanding langganan rasmi terus, tetapi kualiti dan kelajuannya sama tepat. Sangat disyorkan!',
    },
    isVerified: true,
    categories: ['DEVELOPER', 'AI ASSISTANT', 'PROMO'],
  },
  {
    id: 'rev-4',
    userName: 'Kevin Wijaya',
    userCity: 'Bandung',
    avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    rating: 5,
    date: {
      id: '5 hari lalu',
      en: '5 days ago',
      zh: '5 天前',
      ms: '5 hari lalu',
    },
    comment: {
      id: 'Cursor & AI coding-nya ngebut parah, fast request lancar jaya tanpa kena limit tengah jalan. Mantap banget buat ngejar deadline project klien!',
      en: 'Cursor & AI coding runs blazingly fast, fast requests work smoothly without hitting mid-project limits. Lifesaver for tight client deadlines!',
      zh: 'Cursor 和 AI 编程速度飞快，快速请求非常流畅，完全不会中途被限流。赶客户项目进度太好用了！',
      ms: 'Cursor & pengekodan AI sangat laju, permintaan pantas lancar tanpa tersekat di tengah jalan. Sangat membantu untuk kejar tarikh akhir projek klien!',
    },
    isVerified: true,
    categories: ['DEVELOPER', 'PROMO'],
  },
  {
    id: 'rev-5',
    userName: 'Mei Lin Tan',
    userCity: 'Singapore',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 5,
    date: {
      id: '6 hari lalu',
      en: '6 days ago',
      zh: '6 天前',
      ms: '6 hari lalu',
    },
    comment: {
      id: 'Pengiriman instan beneran, baru selesai bayar langsung muncul kredensialnya. Sudah dipakai 3 minggu tidak pernah logout atau error. Seller paling terpercaya!',
      en: 'Truly instant delivery—credentials appeared right after payment. Used it for 3 weeks with zero logouts or errors. Most reliable seller!',
      zh: '真正做到秒发货，刚付完款就拿到账号密码了。用了三周从未掉线或报错，最靠谱的商家！',
      ms: 'Penghantaran memang segera, baru selesai bayar terus keluar kredensial. Dah guna 3 minggu tak pernah log keluar atau ralat. Penjual paling dipercayai!',
    },
    isVerified: true,
    categories: ['AI ASSISTANT', 'AI IMAGE', 'ALL'],
  },
  {
    id: 'rev-6',
    userName: 'Dimas Anggara',
    userCity: 'Yogyakarta',
    avatar: 'https://randomuser.me/api/portraits/men/54.jpg',
    rating: 5,
    date: {
      id: '1 minggu lalu',
      en: '1 week ago',
      zh: '1 周前',
      ms: '1 minggu lalu',
    },
    comment: {
      id: 'Netflix & Spotify-nya lancar jaya 4K UHD bening banget! Dikasih PIN profil pribadi jadi nggak ketukar sama orang lain. Auto langganan tiap bulan.',
      en: 'Netflix & Spotify run super smooth in crisp 4K UHD! Comes with a private profile PIN so nobody else messes with it. Definitely renewing monthly.',
      zh: 'Netflix 和 Spotify 非常流畅，4K 超清画质绝了！还带独立 PIN 码车位，完全不用担心被别人串号，每月必续。',
      ms: 'Netflix & Spotify lancar sangat 4K UHD jernih! Diberi PIN profil peribadi jadi tak bercampur dengan orang lain. Memang langgan tiap bulan.',
    },
    isVerified: true,
    categories: ['PRODUK AKUN'],
  },
  {
    id: 'rev-7',
    userName: 'Wei Jie Chen',
    userCity: 'Taipei',
    avatar: 'https://randomuser.me/api/portraits/men/76.jpg',
    rating: 5,
    date: {
      id: '1 minggu lalu',
      en: '1 week ago',
      zh: '1 周前',
      ms: '1 minggu lalu',
    },
    comment: {
      id: 'API Key langsung jalan di Next.js dan n8n saya tanpa kendala. Saldo penuh sesuai deskripsi, respon API cepat dan aman.',
      en: 'The API key worked right out of the box in my Next.js and n8n setup. Full balance as described, fast and reliable API response.',
      zh: 'API 密钥直接在我的 Next.js 和 n8n 项目里跑通了，毫无问题。额度足额如实，API 响应迅速又稳定。',
      ms: 'Kunci API terus berfungsi dalam Next.js dan n8n saya tanpa masalah. Baki penuh seperti diterangkan, respons API pantas dan selamat.',
    },
    isVerified: true,
    categories: ['API'],
  },
  {
    id: 'rev-8',
    userName: 'Nadia Putri',
    userCity: 'Medan',
    avatar: 'https://randomuser.me/api/portraits/women/29.jpg',
    rating: 5,
    date: {
      id: '1 minggu lalu',
      en: '1 week ago',
      zh: '1 周前',
      ms: '1 minggu lalu',
    },
    comment: {
      id: 'CapCut Pro & akun sosmednya mantap banget! Semua efek kebuka, export 4K tanpa watermark. Penjualnya ramah dan amanah.',
      en: 'CapCut Pro & social media accounts are awesome! All effects unlocked, 4K export with zero watermark. Friendly and trustworthy seller.',
      zh: 'CapCut Pro 和社媒账号太好用了！所有特效全解锁，4K 导出无水印。卖家态度好又诚信。',
      ms: 'CapCut Pro & akaun media sosial sangat mantap! Semua kesan terbuka, eksport 4K tanpa tera air. Penjual mesra dan amanah.',
    },
    isVerified: true,
    categories: ['PRODUK AKUN', 'AI IMAGE'],
  },
  {
    id: 'rev-9',
    userName: 'Fajar Ramadhan',
    userCity: 'Semarang',
    avatar: 'https://randomuser.me/api/portraits/men/61.jpg',
    rating: 5,
    date: {
      id: '2 minggu lalu',
      en: '2 weeks ago',
      zh: '2 周前',
      ms: '2 minggu lalu',
    },
    comment: {
      id: 'Pernah ada kendala kecil saat login pertama, langsung dibantu admin dan diganti akun baru dalam 2 menit. Garansinya beneran bukan gimik!',
      en: 'Had a minor issue on first login, admin helped immediately and replaced the account in 2 minutes. The warranty is 100% real, not a gimmick!',
      zh: '第一次登录遇到点小问题，联系客服后2分钟内就直接换了新号。质保绝对真实有效，不是噱头！',
      ms: 'Pernah ada masalah kecil masa log masuk pertama, terus dibantu admin dan diganti akaun baharu dalam 2 minit. Jaminannya betul-betul bukan gimik!',
    },
    isVerified: true,
    categories: ['AI ASSISTANT', 'DEVELOPER', 'PRODUK AKUN', 'ALL'],
  },
  {
    id: 'rev-10',
    userName: 'Aiman Hakim',
    userCity: 'Johor Bahru',
    avatar: 'https://randomuser.me/api/portraits/men/18.jpg',
    rating: 5,
    date: {
      id: '2 minggu lalu',
      en: '2 weeks ago',
      zh: '2 周前',
      ms: '2 minggu lalu',
    },
    comment: {
      id: 'Harga promo gila-gilaan tapi barang original & private. Sudah rekomen ke teman-teman kantor dan semuanya puas.',
      en: 'Insane promo price for an authentic private account. Already recommended it to my coworkers and everyone is super satisfied.',
      zh: '促销价格超划算，而且是正版独享账号。已经推荐给办公室同事了，大家都非常满意。',
      ms: 'Harga promosi sangat berbaloi tetapi produk asli & peribadi. Sudah syorkan kepada rakan-rakan pejabat dan semua berpuas hati.',
    },
    isVerified: true,
    categories: ['PROMO', 'AI ASSISTANT', 'DEVELOPER'],
  },
  {
    id: 'rev-11',
    userName: 'Clarissa Tan',
    userCity: 'Surabaya',
    avatar: 'https://randomuser.me/api/portraits/women/63.jpg',
    rating: 5,
    date: {
      id: '3 minggu lalu',
      en: '3 weeks ago',
      zh: '3 周前',
      ms: '3 minggu lalu',
    },
    comment: {
      id: 'Hasil render Leonardo AI Pro & Veo-nya tajam banget buat konten iklan brand kami. Token banyak dan nggak pernah error.',
      en: 'Leonardo AI Pro & Veo renders are razor-sharp for our brand ad creatives. Plenty of tokens and zero errors.',
      zh: 'Leonardo AI Pro 和 Veo 的渲染效果非常清晰，非常适合我们品牌的广告素材。Token 充足且从不报错。',
      ms: 'Hasil render Leonardo AI Pro & Veo sangat tajam untuk kandungan iklan jenama kami. Token banyak dan tak pernah ralat.',
    },
    isVerified: true,
    categories: ['AI IMAGE', 'AI ASSISTANT'],
  },
  {
    id: 'rev-12',
    userName: 'Hendro Kusuma',
    userCity: 'Bali',
    avatar: 'https://randomuser.me/api/portraits/men/83.jpg',
    rating: 5,
    date: {
      id: '3 minggu lalu',
      en: '3 weeks ago',
      zh: '3 周前',
      ms: '3 minggu lalu',
    },
    comment: {
      id: 'Toko langganan paling terpercaya! Sudah beli beberapa produk berbeda di sini, semuanya legal, cepat, dan customer service-nya top.',
      en: 'Most trusted digital store! Bought several different products here—all legal, fast, and top-notch customer service.',
      zh: '最值得信赖的宝藏店铺！在这里买过好几款不同产品，全部正版合法、发货快，客服服务也是一流。',
      ms: 'Kedai langganan paling dipercayai! Sudah beli beberapa produk berbeza di sini, semuanya sah, pantas dan khidmat pelanggan terbaik.',
    },
    isVerified: true,
    categories: ['ALL', 'API', 'PRODUK AKUN'],
  },
];

export const INDONESIAN_REVIEWS_POOL: Review[] = REALISTIC_REVIEWS_POOL.map((r) => ({
  id: r.id,
  userName: r.userName,
  userCity: r.userCity,
  avatar: r.avatar,
  rating: r.rating,
  date: r.date.id,
  comment: r.comment.id,
  isVerified: r.isVerified,
  productVariant: r.productVariant,
}));

/**
 * Returns localized, realistic reviews for any product so every product
 * displays 3-4 trustworthy reviews with random profile photos, plus any
 * user-submitted reviews.
 */
export function getReviewsForProduct(product: Product, language: Language): Review[] {
  // Keep any user-submitted custom reviews (not from the default pool)
  const poolIds = new Set(REALISTIC_REVIEWS_POOL.map((r) => r.id));
  const customReviews = (product.reviews || []).filter((r) => !poolIds.has(r.id));

  // Filter pool by matching category or 'ALL'
  const matching = REALISTIC_REVIEWS_POOL.filter(
    (r) => r.categories.includes(product.category) || r.categories.includes('ALL')
  );

  // Deterministic rotation based on product.id hash so each product gets varied reviewers
  let hash = 0;
  for (let i = 0; i < product.id.length; i++) {
    hash = (hash * 31 + product.id.charCodeAt(i)) >>> 0;
  }

  const picked: Review[] = [];
  const count = Math.min(4, matching.length);
  for (let i = 0; i < count; i++) {
    const item = matching[(hash + i * 3) % matching.length];
    picked.push({
      id: `${product.id}-${item.id}`,
      userName: item.userName,
      userCity: item.userCity,
      avatar: item.avatar,
      rating: item.rating,
      date: item.date[language] ?? item.date.id,
      comment: item.comment[language] ?? item.comment.id,
      isVerified: item.isVerified,
      productVariant: product.durationBadge,
    });
  }

  return [...customReviews, ...picked];
}

export const getProductReviews = getReviewsForProduct;

