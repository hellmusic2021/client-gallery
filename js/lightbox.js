/* lightbox.js — lightweight overlay viewer. Open: click a card's number
   badge. Close: click the backdrop, the × button, or Esc. No dependencies. */
'use strict';

const Lightbox = {
  root: null,
  img: null,
  caption: null,
  closeBtn: null,
  _trigger: null,

  init() {
    this.root = document.getElementById('lightbox');
    this.img = document.getElementById('lightboxImg');
    this.caption = document.getElementById('lightboxCaption');
    this.closeBtn = document.getElementById('lightboxClose');
    this.closeBtn.addEventListener('click', () => this.close());
    /* Backdrop click closes; clicks on the photo or caption do not. */
    this.root.addEventListener('click', ev => {
      if (ev.target === this.root) this.close();
    });
    document.addEventListener('keydown', ev => {
      if (ev.key === 'Escape' && !this.root.hidden) this.close();
    });
  },

  open(photo, trigger) {
    this._trigger = trigger || null;
    this.img.src = photo.url;
    this.img.alt = photo.alt || photo.name;
    this.caption.textContent = photo.name;
    this.root.hidden = false;
    document.body.classList.add('lightbox-open');
    this.closeBtn.focus();
  },

  close() {
    this.root.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (this._trigger && typeof this._trigger.focus === 'function') this._trigger.focus();
    this._trigger = null;
  },
};