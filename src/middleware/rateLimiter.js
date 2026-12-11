// File: src/middleware/rateLimiter.js
// Fungsi: Membatasi jumlah request per IP untuk mencegah abuse
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit (dalam milidetik)
  max: 100, // Maksimal 100 request per IP dalam rentang waktu tersebut
  standardHeaders: true, // Kirim info rate limit di header RateLimit-*
  legacyHeaders: false, // Matikan header X-RateLimit-* yang lama
  handler: (req, res) => {
    res.status(429).json({
      error: true,
      message: 'Terlalu banyak permintaan dari IP ini. Silakan coba lagi setelah 15 menit.'
    });
  }
});

module.exports = limiter;