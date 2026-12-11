const app = require('./src/app');
const config = require('./src/config/config');
const redisClient = require('./src/config/redis');

const server = app.listen(config.PORT, () => {
  console.log(`[SERVER] Server berjalan di port ${config.PORT}`);
});

const gracefulShutdown = async (signal) => {
  console.log(`\n[SHUTDOWN] Menerima sinyal ${signal}. Memulai graceful shutdown...`);

  // 1. Hentikan penerimaan request baru & tunggu request aktif selesai
  server.close(async () => {
    console.log('[SERVER] Server HTTP berhasil ditutup.');
    try {
      // 2. Tutup koneksi Redis dengan aman
      if (redisClient.isOpen) {
        await redisClient.quit();
        console.log('[REDIS] Koneksi Redis berhasil ditutup.');
      }
      process.exit(0);
    } catch (error) {
      console.error('[SHUTDOWN ERROR] Gagal menutup koneksi Redis:', error.message);
      process.exit(1);
    }
  });

  // Pengaman: paksa berhenti jika proses shutdown lebih dari 10 detik
  setTimeout(() => {
    console.error('[SHUTDOWN] Batas waktu habis, memaksa keluar...');
    process.exit(1);
  }, 10000);
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));