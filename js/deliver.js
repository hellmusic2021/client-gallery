/* deliver.js — hand over the selection: copy the list to the clipboard,
   or download it as a .txt file. Both paths share buildText(). */
'use strict';

const Deliver = {
  _copyLabel: 'Copy list',
  _copyTimer: null,

  init() {
    document.getElementById('deliverBtn').addEventListener('click', () => this.export());
    const copyBtn = document.getElementById('copyBtn');
    this._copyLabel = copyBtn.textContent;
    copyBtn.addEventListener('click', ev => this.copy(ev.currentTarget));
  },

  buildText() {
    const picked = Store.picked();
    /* Local date — toISOString() is UTC and rolls over a day at HKT night. */
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const date = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    const lines = [
      'Client Gallery — Selection List / 選相清單',
      'Date: ' + date,
      'Picked: ' + picked.length + ' / ' + Store.photos.length,
      '',
    ];
    picked.forEach((p, i) => lines.push(String(i + 1).padStart(2, '0') + '  ' + p.name));
    return lines.join('\n') + '\n';
  },

  /* Clipboard: navigator.clipboard on secure contexts; textarea plus
     execCommand as fallback for non-secure contexts (plain-http hosts). */
  async copy(btn) {
    const text = this.buildText();
    let ok = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch (err) {
        ok = false;
      }
    }
    if (!ok) ok = this.fallbackCopy(text);
    this.feedback(btn, ok);
  },

  fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.readOnly = true;
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    ta.remove();
    return ok;
  },

  feedback(btn, ok) {
    btn.textContent = ok ? '✓ Copied' : 'Copy failed';
    btn.disabled = true;
    clearTimeout(this._copyTimer);
    this._copyTimer = setTimeout(() => {
      btn.textContent = this._copyLabel;
      btn.disabled = false;
    }, 1400);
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