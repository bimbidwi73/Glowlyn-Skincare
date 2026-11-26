/**
 * Titik masuk aplikasi — menjalankan semua modul setelah DOM siap.
 * Urutan penting: modal dan whatsapp dulu, lalu konten, lalu transaksi.
 */
(function (G) {
  'use strict';

  var order = [
    'modal',
    'heroSlider',
    'promo',
    'catalog',
    'cart',
    'orders',
    'reviews',
    'help',
    'whatsapp', // terakhir: mengisi tautan wa.me ke elemen yang dibuat modul lain
    'router'
  ];

  function start() {
    order.forEach(function (name) {
      var mod = G.modules[name];
      if (mod && typeof mod.init === 'function') mod.init();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})(window.Glowlyn = window.Glowlyn || {});
