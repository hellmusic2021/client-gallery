/* gallery.js — render the numbered grid from Store; tap toggles a pick,
   the number badge opens the lightbox. */
'use strict';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const Gallery = {
  grid: null,

  init() {
    this.grid = document.getElementById('grid');
    this.grid.addEventListener('click', ev => {
      /* Number badge opens the lightbox; the rest of the card toggles a pick. */
      const num = ev.target.closest('.num');
      if (num) {
        const card = num.closest('.card');
        const photo = card && Store.photos.find(p => p.id === card.dataset.id);
        if (photo) Lightbox.open(photo, num);
        return;
      }
      const card = ev.target.closest('.card');
      if (card) Store.toggle(card.dataset.id);
    });
    Store.subscribe((store, kind) => (kind === 'pick' ? this.sync() : this.render()));
    this.render();
  },

  render() {
    this.grid.innerHTML = Store.photos.map((p, i) => {
      const nn = String(i + 1).padStart(2, '0');
      const cls = p.picked ? ' picked' : '';
      const heart = p.picked ? '♥' : '♡';
      return '<li class="cell"><button class="card' + cls + '" type="button" data-id="' + p.id +
        '" aria-pressed="' + p.picked + '">' +
        '<img src="' + p.url + '" alt="' + esc(p.alt || p.name) + '" loading="lazy">' +
        '<span class="num">' + nn + '</span>' +
        '<span class="heart" aria-hidden="true">' + heart + '</span>' +
        '</button></li>';
    }).join('');
  },

  /* In-place pick sync; avoids a full re-render on every tap. */
  sync() {
    for (const card of this.grid.querySelectorAll('.card')) {
      const p = Store.photos.find(x => x.id === card.dataset.id);
      if (!p) continue;
      card.classList.toggle('picked', p.picked);
      card.setAttribute('aria-pressed', String(p.picked));
      card.querySelector('.heart').textContent = p.picked ? '♥' : '♡';
    }
  },
};