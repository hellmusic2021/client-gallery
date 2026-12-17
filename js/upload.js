/* upload.js — File API input plus drag/drop into the gallery area. */
'use strict';

const Upload = {
  init() {
    const input = document.getElementById('fileInput');
    input.addEventListener('change', () => {
      Store.addFiles(input.files);
      input.value = '';
    });
    const zone = document.getElementById('gallery');
    zone.addEventListener('dragover', ev => ev.preventDefault());
    zone.addEventListener('drop', ev => {
      ev.preventDefault();
      Store.addFiles(ev.dataTransfer.files);
    });
  },
};