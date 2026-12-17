/* store.js — state only: the photo list and picks. No DOM access. */
'use strict';

const Store = {
  photos: [],   // { id, name, url, alt, picked }
  _seq: 0,
  _listeners: [],

  subscribe(fn) { this._listeners.push(fn); },

  /* kind: 'add' (list changed) | 'pick' (selection changed). */
  _emit(kind) {
    for (const fn of this._listeners) fn(this, kind);
  },

  /* entries: { name, url, alt? } — from photos.json or the demo set. */
  seed(entries) {
    for (const e of entries) this._add(e.name, e.url, e.alt);
    this._emit('add');
  },

  addFiles(fileList) {
    let added = 0;
    for (const file of fileList) {
      if (!file.type.startsWith('image/')) continue;
      this._add(file.name, URL.createObjectURL(file));
      added++;
    }
    if (added) this._emit('add');
    return added;
  },

  _add(name, url, alt) {
    this.photos.push({ id: 'p' + (++this._seq), name, url, alt: alt || '', picked: false });
  },

  toggle(id) {
    const photo = this.photos.find(p => p.id === id);
    if (!photo) return;
    photo.picked = !photo.picked;
    this._emit('pick');
  },

  picked() { return this.photos.filter(p => p.picked); },
};