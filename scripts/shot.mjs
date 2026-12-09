import fs from 'node:fs';
import { spawn } from 'node:child_process';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const [, , url = 'http://localhost:4173/', widthArg = '1440', heightArg = '900', out = 'tmp-shots/page.png', fullArg = '0', scrollSel = ''] = process.argv;
const width = Number(widthArg);
const height = Number(heightArg);
const full = fullArg === '1';
const port = 9300 + Math.floor(Math.random() * 400);

const profile = `D:/logistics/tmp-shots/profile-${Date.now()}`;
const chrome = spawn(CHROME, [
  '--headless=new',
  '--hide-scrollbars',
  '--disable-gpu',
  '--force-device-scale-factor=1',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function version() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (r.ok) return r.json();
    } catch {}
    await sleep(250);
  }
  throw new Error('Chrome did not start');
}

const info = await version();
const ws = new WebSocket(info.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});

let id = 0;
const pending = new Map();
const events = [];
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(JSON.stringify(msg.error)));
    else resolve(msg.result);
  } else if (msg.method) {
    events.push(msg);
  }
});

function send(method, params = {}, sessionId) {
  id += 1;
  const message = { id, method, params };
  if (sessionId) message.sessionId = sessionId;
  ws.send(JSON.stringify(message));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

async function waitEvent(method, sessionId, timeout = 15000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    const idx = events.findIndex((e) => e.method === method && (!sessionId || e.sessionId === sessionId));
    if (idx >= 0) return events.splice(idx, 1)[0];
    await sleep(100);
  }
  return null;
}

const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
await send('Page.enable', {}, sessionId);
await send('Emulation.setDeviceMetricsOverride', {
  width,
  height,
  deviceScaleFactor: 1,
  mobile: width < 700,
  screenWidth: width,
  screenHeight: height,
}, sessionId);
await send('Page.navigate', { url }, sessionId);
await waitEvent('Page.loadEventFired', sessionId);
await sleep(2200);

if (scrollSel === '--hero') {
  const out = await send('Runtime.evaluate', {
    expression: `(() => {
      const pick = (sel) => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return { sel, top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height) }; };
      return { vh: window.innerHeight, innerW: window.innerWidth, docW: document.documentElement.scrollWidth, items: ['.hero', '.hero .wrap', '.hero__split', '.hero__copy', '.hero__kicker', '.hero__copy h1', '.hero__lead', '.hero__actions', '.hero__facts', '.hero__visual', '.hero__trust'].map(pick) };
    })()`,
    returnByValue: true,
  }, sessionId);
  console.log(JSON.stringify(out.result.value, null, 2));
} else if (scrollSel === '--metrics') {
  const out = await send('Runtime.evaluate', {
    expression: `(() => { const out = []; document.querySelectorAll('body *').forEach(el => { const r = el.getBoundingClientRect(); if (r.width > 420 || r.right > 400) { out.push(el.tagName + '.' + String(el.className).slice(0, 60) + ' w=' + Math.round(r.width) + ' x=' + Math.round(r.x) + ' right=' + Math.round(r.right) + ' scroll=' + el.scrollWidth); } }); return { docW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth, innerW: window.innerWidth, offenders: out.slice(0, 25) }; })()`,
    returnByValue: true,
  }, sessionId);
  console.log(JSON.stringify(out.result.value, null, 2));
} else if (scrollSel) {
  await send('Runtime.evaluate', {
    expression: `(() => { const el = document.querySelector(${JSON.stringify(scrollSel)}); if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' }); return el ? el.getBoundingClientRect().top : -1; })()`,
    returnByValue: true,
  }, sessionId);
  await sleep(700);
}

let clip;
if (full) {
  const metrics = await send('Page.getLayoutMetrics', {}, sessionId);
  const size = metrics.cssContentSize || metrics.contentSize;
  clip = { x: 0, y: 0, width: size.width, height: size.height, scale: 1 };
}
const shot = await send('Page.captureScreenshot', {
  format: 'png',
  captureBeyondViewport: full,
  ...(clip ? { clip } : {}),
}, sessionId);
fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
console.log(`wrote ${out}`);
ws.close();
chrome.kill();
process.exit(0);
