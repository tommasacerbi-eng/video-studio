#!/usr/bin/env node
/*
 * Capturas de la vista previa (después de `node render.js`).
 *   node shoot.js <slug> <carpeta-destino> [pantallas-celular]
 * Saca: celular 390 px de ancho (la página entera partida en N pantallas, scrolleando como una persona, así se ve la barra fija)
 * + 1 de compu (1440 px, la parte de arriba). JPG, deviceScaleFactor 2.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');

const slug = process.argv[2] || 'tema-ejemplo';
const dest = path.resolve(process.argv[3] || path.join(__dirname, 'out', slug, 'capturas'));
const nScreens = Number(process.argv[4] || 0); // 0 = automático (una pantalla cada ~1,9 alturas de celular, entre 4 y 6)
const root = path.join(__dirname, 'out', slug);
fs.mkdirSync(dest, { recursive: true });

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const shots = [];

  // ---- celular ----
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'es-AR' });
  const page = await phone.newPage();
  page.on('pageerror', (e) => console.warn('JS:', e.message.split('\n')[0]));
  await page.goto(url, { waitUntil: 'networkidle' });
  // cargar todas las imágenes lazy
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 600) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(60); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  // en las capturas largas se esconde la barra fija (se tapa contenido); se muestra aparte en la pantalla real del final
  const hide = await page.addStyleTag({ content: '[data-cop-sticky]{display:none!important}' });
  // pantalla entera, de referencia (alta)
  await page.screenshot({ path: path.join(dest, '00-celular-pagina-entera.jpg'), fullPage: true, type: 'jpeg', quality: 70 });
  // partida en N pantallas "altas" (cada una = varias alturas de celular, para que sean pocas)
  const n = nScreens || Math.max(4, Math.min(6, Math.round(H / 1700)));
  const segH = Math.ceil(H / n);
  for (let i = 0; i < n; i++) {
    const y = i * segH;
    const h = Math.min(segH, H - y);
    const name = `${String(i + 1).padStart(2, '0')}-celular-parte-${i + 1}-de-${n}.jpg`;
    await page.screenshot({ path: path.join(dest, name), fullPage: true, clip: { x: 0, y, width: 390, height: h }, type: 'jpeg', quality: 80 });
    shots.push(name);
  }
  // una pantalla real de celular scrolleada a la mitad (muestra la barra fija de compra)
  await hide.evaluate((el) => el.remove());
  await page.evaluate(() => window.scrollTo(0, Math.round(document.documentElement.scrollHeight * 0.35)));
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(dest, `${String(n + 1).padStart(2, '0')}-celular-pantalla-con-barra-fija.jpg`), type: 'jpeg', quality: 80 });
  shots.push(`${String(n + 1).padStart(2, '0')}-celular-pantalla-con-barra-fija.jpg`);

  // ---- compu ----
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'es-AR' });
  const dp = await desk.newPage();
  await dp.goto(url, { waitUntil: 'networkidle' });
  await dp.waitForTimeout(500);
  const dname = `${String(n + 2).padStart(2, '0')}-compu-arriba.jpg`;
  await dp.screenshot({ path: path.join(dest, dname), type: 'jpeg', quality: 80 });
  shots.push(dname);

  await browser.close();
  server.close();
  console.log('Altura de la página en el celular:', H, 'px');
  shots.forEach((s) => console.log(path.join(dest, s)));
})().catch((e) => { console.error(e); server.close(); process.exit(1); });
