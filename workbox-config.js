// Service worker do PWA, gerado depois do `expo export` (ver script build:web no package.json).
// Guarda só os arquivos do próprio app; os dados do Supabase sempre vêm da internet.
module.exports = {
  globDirectory: 'dist/',
  globPatterns: ['**/*.{js,html,css,ttf,ico,png,json}'],
  maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
  swDest: 'dist/sw.js',
  navigateFallback: '/index.html',
  // versão nova entra em vigor logo, sem o usuário ficar preso numa versão antiga
  skipWaiting: true,
  clientsClaim: true,
};
