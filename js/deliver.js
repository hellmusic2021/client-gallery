/* deliver.js — export the picked photos as a selection list (.txt). */
'use strict';

const Deliver = {
  init() {
    document.getElementById('deliverBtn').addEventListener('click', () => this.export());
  },

  buildText() {
    const picked = Store.picked();
    const date = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const lines = [
      'Client Gallery — Selection List / 選相清單',
      'Date: ' + date,
      'Picked: ' + picked.length + ' / ' + Store.photos.length,
      '',
    ];
    picked.forEach((p, i) => lines.push(String(i + 1).padStart(2, '0') + '  ' + p.name));
    return lines.join('\n') + '\n';
  },

  export() {
    const blob = new Blob([this.buildText()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'selection-list.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
};