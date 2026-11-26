/**
 * Modul Router — menampilkan satu halaman (view) pada satu waktu,
 * berdasarkan #hash di URL. Menu aktif ikut ditandai.
 *
 * Alias: hash lama (mis. #katalog-produk) diarahkan ke view yang memuatnya.
 */
(function (G) {
  'use strict';
  G.modules = G.modules || {};

  var dom = G.utils.dom;
  var DEFAULT_VIEW = 'beranda';

  var ROUTES = {
    beranda: 'beranda',
    'new-arrivals': 'beranda',
    'best-sellers': 'beranda',
    filosofi: 'beranda',
    'katalog-produk': 'belanja',
    promo: 'promo',
    'ulasan-pelanggan': 'ulasan',
    faq: 'faq',
    kontak: 'kontak'
  };

  function show() {
    var id = window.location.hash.slice(1);
    var view = ROUTES[id] || DEFAULT_VIEW;

    dom.$$('.view').forEach(function (el) {
      el.classList.toggle('is-active', el.getAttribute('data-view') === view);
    });

    dom.$$('a.nav__link').forEach(function (link) {
      var target = ROUTES[link.getAttribute('href').slice(1)];
      link.classList.toggle('is-active', target === view);
    });

    // Anchor di dalam beranda (mis. #best-sellers) di-scroll; selain itu ke atas.
    var anchor = id && id !== view && document.getElementById(id);
    if (anchor && anchor.closest('.view.is-active')) {
      anchor.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }

  G.modules.router = {
    init: function () {
      window.addEventListener('hashchange', show);
      show();
    },
    go: function (id) { window.location.hash = '#' + id; }
  };
})(window.Glowlyn = window.Glowlyn || {});
