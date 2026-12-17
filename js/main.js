/* main.js — composition root: seed demo photos, start the gallery. */
'use strict';

const DEMO_PHOTOS = Array.from({ length: 12 }, (_, i) => {
  const nn = String(i + 1).padStart(2, '0');
  return { name: 'demo-' + nn + '.svg', url: 'assets/demo/demo-' + nn + '.svg' };
});

Store.seed(DEMO_PHOTOS);
Gallery.init();