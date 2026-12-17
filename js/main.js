/* main.js — composition root: seed demo photos, start modules, pick bar. */
'use strict';

const DEMO_PHOTOS = Array.from({ length: 12 }, (_, i) => {
  const nn = String(i + 1).padStart(2, '0');
  return { name: 'demo-' + nn + '.svg', url: 'assets/demo/demo-' + nn + '.svg' };
});

/* Pick bar: picked count plus visibility. Glue between Store state and DOM. */
const Pickbar = {
  bar: null,
  count: null,

  init() {
    this.bar = document.getElementById('pickbar');
    this.count = document.getElementById('pickCount');
    Store.subscribe(() => this.sync());
    this.sync();
  },

  sync() {
    const n = Store.picked().length;
    this.bar.hidden = n === 0;
    this.count.textContent = n + ' picked / 揀咗 ' + n + ' 張';
  },
};

Store.seed(DEMO_PHOTOS);
Gallery.init();
Upload.init();
Deliver.init();
Pickbar.init();