/* main.js — composition root: load the photo list, start modules, pick bar. */
'use strict';

/* Built-in demo set. Fallback for when photos.json cannot be fetched
   (Chrome blocks fetch on file://) or is missing/invalid, so that
   double-clicking index.html still shows the demo gallery. */
const DEMO_PHOTOS = Array.from({ length: 12 }, (_, i) => {
  const nn = String(i + 1).padStart(2, '0');
  return { name: 'demo-' + nn + '.svg', url: 'assets/demo/demo-' + nn + '.svg' };
});

/* Display name for a photos.json entry: caption > alt > file name. */
function displayName(entry) {
  return (entry.caption || entry.alt || entry.src.split('/').pop()).trim();
}

/* photos.json is the primary data source: the photographer hosts photos +
   json on a static host and shares the link with the client. On fetch failure
   or an invalid file, fall back to the embedded demo set so file:// keeps
   working with zero setup. */
async function loadPhotos() {
  let entries = null;
  try {
    const res = await fetch('photos.json');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    /* Strip a leading BOM in case an editor saved one. */
    const data = JSON.parse((await res.text()).replace(/^\uFEFF/, ''));
    if (!Array.isArray(data)) throw new Error('photos.json must be a JSON array');
    entries = data
      .filter(e => e && typeof e.src === 'string' && e.src.trim() !== '')
      .map(e => ({
        name: displayName(e),
        url: e.src.trim(),
        alt: typeof e.alt === 'string' ? e.alt.trim() : '',
      }));
    if (entries.length === 0) throw new Error('no valid entries in photos.json');
    console.info('[client-gallery] loaded ' + entries.length + ' photos from photos.json');
  } catch (err) {
    console.info('[client-gallery] photos.json unavailable (' + err.message + '); using the built-in demo set');
    entries = null;
  }
  Store.seed(entries || DEMO_PHOTOS);
}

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

Gallery.init();
Lightbox.init();
Upload.init();
Deliver.init();
Pickbar.init();
loadPhotos();