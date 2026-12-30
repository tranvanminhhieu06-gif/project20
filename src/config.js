// Cấu hình cửa hàng. Các giá trị TODO: bổ sung khi có thông tin chính thức.
// Có thể ghi đè bằng biến môi trường (xem .env.example).
const env = process.env;

module.exports = {
  siteName: 'Phinfit',
  siteUrl: env.SITE_URL || 'https://themeal.vn',
  company: {
    name: 'Công ty TNHH Martech M&T Group',
    taxCode: env.TAX_CODE || '',                       // TODO: Mã số thuế
    address: 'Số 4, ngách 25 ngõ 97 Khương Trung, Thanh Xuân, Hà Nội',
    hotline: '037 222 3054',
    hotlineRaw: '0372223054',
    email: 'phinfitapp@gmail.com',
    website: 'Phinfit.com',
    websiteUrl: 'https://phinfit.com/',
    facebook: 'https://facebook.com/phinfit',
    hours: 'Thứ 2 – Thứ 7',
    zalo: env.ZALO_URL || 'https://zalo.me/0338725103', // TODO: xác nhận số Zalo OA
    socials: [
      { icon: 'facebook', label: 'Fanpage Phinfit', url: 'https://facebook.com/phinfit' },
      { icon: 'facebook', label: 'Fanpage the Meal', url: 'https://www.facebook.com/themeal.vn' },
      { icon: 'facebook', label: 'The Meal - Giải pháp chăm sóc sức khoẻ', url: 'https://web.facebook.com/themealsolution' },
      { icon: 'youtube', label: 'YouTube the Meal', url: 'https://www.youtube.com/@theMealvn' },
      { icon: 'youtube', label: 'YouTube the Meal - Books', url: 'https://www.youtube.com/@theMeal-Books' },
      { icon: 'tiktok', label: 'TikTok the Meal', url: 'https://www.tiktok.com/@themeal.vn' },
      { icon: 'threads', label: 'Threads the Meal', url: 'https://www.threads.com/@themeal.vietnam' }
    ],
    communities: [
      { icon: 'users', label: 'Nhóm Facebook Phinfit', note: 'Nhóm Facebook', url: 'https://www.facebook.com/groups/phinfit', phinfit: true },
      { icon: 'users', label: 'Nhóm Zalo Phinfit', note: 'Nhóm Zalo', url: 'https://zalo.me/g/xbgvrzoosauyjgumkjsb', phinfit: true },
      { icon: 'users', label: 'Nhóm cộng sự Phinfit', note: 'Nhóm Zalo', url: 'https://zalo.me/g/jv0t7lhiedz9nujpyvef', phinfit: true },
      { icon: 'users', label: 'The Meal Wellness - Ăn Khỏe, Sống Đẹp', note: 'Nhóm Facebook', url: 'https://www.facebook.com/groups/themeal.vn' },
      { icon: 'users', label: 'SUY THẬN ĂN GÌ ?', note: 'Nhóm Facebook', url: 'https://www.facebook.com/groups/suythanangi' },
      { icon: 'tiktok', label: 'Ăn không nhầm', note: 'TikTok', url: 'https://www.tiktok.com/@ankhongnham' },
      { icon: 'tiktok', label: 'Ăn Ngon Giữ Dáng', note: 'TikTok', url: 'https://www.tiktok.com/@n.ngon.gi.dng' }
    ],
    mapEmbed: 'https://www.google.com/maps?q=Ngõ+97+Khương+Trung,+Thanh+Xuân,+Hà+Nội&output=embed'
  },
  // Phí vận chuyển: null = "Nhân viên xác nhận khi gọi chốt đơn". Đặt số (VND) để tính cố định.
  shippingFee: env.SHIPPING_FEE ? Number(env.SHIPPING_FEE) : null,
  freeShipFrom: env.FREESHIP_FROM ? Number(env.FREESHIP_FROM) : null,
  // Chuyển khoản (VietQR). Để trống => ẩn mã QR, hiển thị hướng dẫn liên hệ.
  bank: {
    bin: env.BANK_BIN || '',            // VD: 970436 (Vietcombank)
    name: env.BANK_NAME || '',          // VD: Vietcombank
    account: env.BANK_ACCOUNT || '',
    holder: env.BANK_HOLDER || ''
  },
  admin: { user: env.ADMIN_USER || '', pass: env.ADMIN_PASS || '' },
  telegram: { token: env.TELEGRAM_BOT_TOKEN || '', chatId: env.TELEGRAM_CHAT_ID || '' }
};
