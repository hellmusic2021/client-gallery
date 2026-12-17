#!/usr/bin/env node
// shot.js — deterministic listing screenshots via CDP.
//
// Toolchain (same as the sibling lanes, portfolio-templates and
// ai-workflow-packs): headless Edge with remote debugging + CDP
// Emulation.setDeviceMetricsOverride. Plain --window-size headless shots
// can disagree with the page's measured width on some hosts
// (layout-viewport quirk); an explicit metrics override is deterministic.
//
// Usage:
//   node docs\shot.js <src.html> <out.png> <width> <height>
//
// Needs: Edge (msedge.exe), Node >= 22 (global WebSocket + fetch).

'use strict';

const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = 9377;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const [src, out, wArg, hArg] = process.argv.slice(2);
  if (!src || !out || !wArg || !hArg) {
    console.error('usage: node docs\\shot.js <src.html> <out.png> <width> <height>');
    process.exit(2);
  }
  const width = parseInt(wArg, 10);
  const height = parseInt(hArg, 10);

  // 1. Headless Edge with remote debugging.
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'cg-edge-'));
  const edge = spawn(EDGE, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--user-data-dir=' + userData,
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--disable-gpu',
    'about:blank',
  ], { stdio: 'ignore' });

  try {
    // 2. Wait for the debug endpoint, grab the page target.
    let target = null;
    for (let i = 0; i < 60 && !target; i++) {
      await sleep(500);
      try {
        const list = await (await fetch('http://127.0.0.1:' + PORT + '/json')).json();
        target = list.find((t) => t.type === 'page');
      } catch { /* endpoint not up yet */ }
    }
    if (!target) throw new Error('Edge debug endpoint did not come up');

    // 3. Minimal CDP client over WebSocket (Node >= 22 globals).
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('ws error')); });
    let nextId = 0;
    const pending = new Map();
    const eventWaiters = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message)); else res(msg.result);
      } else if (msg.method) {
        for (const w of eventWaiters) {
          if (w.method === msg.method) { w.resolve(msg.params); }
        }
      }
    };
    const send = (method, params) => new Promise((res, rej) => {
      const id = ++nextId;
      pending.set(id, { res, rej });
      ws.send(JSON.stringify({ id, method, params: params || {} }));
    });
    const waitEvent = (method) => new Promise((resolve) => {
      eventWaiters.push({ method, resolve });
    });

    // 4. Deterministic viewport BEFORE navigation (layout-viewport quirk fix).
    await send('Emulation.setDeviceMetricsOverride', {
      width, height, deviceScaleFactor: 1, mobile: false,
    });
    await send('Page.enable');
    const loaded = waitEvent('Page.loadEventFired');
    await send('Page.navigate', { url: pathToFileURL(path.resolve(src)).href });
    await loaded;
    await sleep(300); // let fonts settle

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.resolve(out), Buffer.from(shot.data, 'base64'));
    console.log('wrote ' + out + ' (' + width + 'x' + height + ')');
    ws.close();
  } finally {
    edge.kill();
  }
}

main().catch((err) => { console.error(err.message); process.exit(1); });