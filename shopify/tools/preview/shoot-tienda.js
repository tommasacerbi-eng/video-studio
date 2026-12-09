#!/usr/bin/env node
/*
 * Capturas de la tienda completa (después de `node render.js configs/tema-ejemplo.json`).
 *   node shoot-tienda.js <slug-de-out> <carpeta-destino>
 * Saca celular (390 px) y compu (1440 px) de: inicio, producto (arriba, beneficios, upsells, barra fija), carrito (cajón y
 * página) con el antifaz y el temporizador, y contacto. Simula el carrito de Shopify (/cart.js, /cart/add.js, /cart/clear.js)
 * para probar de verdad: casillas sin tildar, add-ons que se agregan solo si se tildan, y que a los 5 min el carrito se vacía.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');

const slug = process.argv[2] || 'tema-ejemplo';
const dest = path.resolve(process.argv[3] || path.join(__dirname, 'out', slug, 'capturas'));
const root = path.join(__dirname, 'out', slug);
fs.mkdirSync(dest, { recursive: true });

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

// Lo que se espera ver (precios, textos): sale de configs/<slug>.json → "expect". Sin "expect" = valores del tema de ejemplo.
const cfgFile = path.join(__dirname, 'configs', slug + '.json');
const E = Object.assign({
  compare_at: true,
  sticky: 'Antes \\$249\\.999 -20% \\$199\\.999',
  buy_note: 'Preventa: se procesa en 5 a 10 días hábiles',
  cart_small: 'tiempo estimado de entrega|5 a 10 días hábiles.*25 a 35 días hábiles',
  drawer_label: 'producto + antifaz',
  drawer_save: '🎉 Ahorrás $50.000', drawer_total: 'Total $229.998', drawer_upsell: false, solo_upsell: true,
  page_save: '🎉 Ahorrás $50.000', page_total: 'Total $232.498', page_total_note: '199.999 + 29.999 + 2.500',
  lleva2_save: '🎉 Ahorrás $160.000', lleva2_total: 'Total $339.998', lleva2_note: '2×50.000 de lista + 60.000 del 15 %',
}, fs.existsSync(cfgFile) ? (JSON.parse(fs.readFileSync(cfgFile, 'utf8')).expect || {}) : {});
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const log = [];
const ok = (cond, msg) => { log.push((cond ? 'OK  ' : 'FALLA ') + msg); };

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const shots = [];
  const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'es-AR' };
  const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, locale: 'es-AR' };

  async function open(ctxOpts, file, opts = {}) {
    const ctx = await browser.newContext(ctxOpts);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => console.warn(`JS (${file}):`, e.message.split('\n')[0]));
    const calls = [];
    let cleared = false;
    await page.route((u) => u.pathname === '/cart.js', (r) => r.fulfill({ json: { item_count: cleared ? 0 : opts.count || 0, items: [] } }));
    await page.route((u) => u.pathname === '/cart/clear.js', (r) => { cleared = true; calls.push({ url: '/cart/clear.js' }); r.fulfill({ json: { item_count: 0 } }); });
    await page.route((u) => u.pathname === '/cart/add.js', (r) => { calls.push({ url: '/cart/add.js', body: r.request().postDataJSON() }); r.fulfill({ json: { items: [], sections: {} } }); });
    await page.route((u) => u.pathname === '/cart/add', (r) => { calls.push({ url: '/cart/add', body: r.request().postData() }); r.fulfill({ json: { id: 4000, quantity: 1, sections: {} } }); });
    // después de vaciar, la página "real" vuelve con el carrito vacío
    await page.route((u) => u.pathname === '/' + file, async (r) => {
      let body = fs.readFileSync(path.join(root, file), 'utf8');
      if (cleared) body = body.replace(/window\.copCart = \{ count: \d+/, 'window.copCart = { count: 0');
      r.fulfill({ body, contentType: 'text/html; charset=utf-8' });
    });
    if (opts.startAgo != null) {
      await ctx.addInitScript((ago) => { if (!sessionStorage.getItem('__seeded')) { localStorage.setItem('copCartStart', String(Date.now() - ago)); sessionStorage.setItem('__seeded', '1'); } }, opts.startAgo);
    }
    await page.addInitScript(() => {
      // Fotos de nuestras secciones: cuenta las cargadas y lista las rotas o los huecos grises (placeholder).
      window.__copImgs = () => {
        const secs = [...document.querySelectorAll('.cop-story, .cop-parts, .cop-steps, .cop-ps, .cop-gift, .cop-hero--hero')];
        const imgs = secs.flatMap((s) => [...s.querySelectorAll('img')]);
        const bad = imgs.filter((i) => !i.complete || !i.naturalWidth).map((i) => i.getAttribute('src'));
        secs.forEach((s) => s.querySelectorAll('svg.placeholder-svg').forEach(() => bad.push('placeholder en .' + s.className.split(' ')[0])));
        return { total: imgs.length, bad, srcs: imgs.map((i) => i.getAttribute('src').split('/').pop()) };
      };
    });
    await page.goto(base + file, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    return { ctx, page, calls };
  }
  async function lazy(page) {
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += 600) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await page.waitForTimeout(50); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
  }
  async function shot(page, name, o = {}) {
    await page.screenshot(Object.assign({ path: path.join(dest, name), type: 'jpeg', quality: 78 }, o));
    shots.push(name);
  }
  async function scrollTo(page, sel, offset = 90) {
    await page.evaluate(([s, off]) => { const el = document.querySelector(s); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - off); }, [sel, offset]);
    await page.waitForTimeout(500);
  }
  const hideSticky = (page) => page.addStyleTag({ content: '[data-cop-sticky]{display:none!important}' });

  // ---------- INICIO ----------
  {
    const { ctx, page } = await open(PHONE, 'index.html');
    await lazy(page);
    await shot(page, '01-inicio-celular-arriba.jpg');
    await shot(page, '02-inicio-celular-entera.jpg', { fullPage: true, quality: 70 });
    const hi = await page.evaluate(() => ({ imgs: window.__copImgs(), btns: [...document.querySelectorAll('.cop-hero__btn')].map((b) => b.tagName + ':' + b.textContent.trim()), reservar: /Reserv/i.test(document.body.innerHTML) }));
    ok(hi.imgs.bad.length === 0 && hi.imgs.total >= 6, `inicio: ${hi.imgs.total} fotos de secciones cargadas (${hi.imgs.srcs.join(', ')}); rotas/vacías: ${JSON.stringify(hi.imgs.bad)}`);
    ok(hi.btns.length === 2 && hi.btns.every((t) => t === 'BUTTON:Agregar al carrito'), `inicio: botones ${JSON.stringify(hi.btns)}`);
    ok(!hi.reservar, 'inicio: no aparece "Reservá"');
    await ctx.close();
    const d = await open(DESK, 'index.html');
    await lazy(d.page);
    await shot(d.page, '03-inicio-compu-arriba.jpg');
    await shot(d.page, '04-inicio-compu-entera.jpg', { fullPage: true, quality: 65 });
    await d.ctx.close();
  }

  // ---------- PRODUCTO ----------
  {
    const { ctx, page, calls } = await open(PHONE, 'producto.html');
    await lazy(page);
    const sticky = await hideSticky(page);
    await shot(page, '05-producto-celular-arriba.jpg');
    await scrollTo(page, '#price-template--preview__main', 70);
    await shot(page, '06-producto-celular-precio-y-beneficios.jpg');
    await scrollTo(page, '.cop-of__opts', 60);
    await shot(page, '07-producto-celular-upsells-y-boton.jpg');
    await shot(page, '08-producto-celular-entera.jpg', { fullPage: true, quality: 65 });
    await sticky.evaluate((el) => el.remove());
    // la barra fija se prueba en una pestaña nueva (después de la captura de página entera el observador no se entera del scroll)
    const sp = await open(PHONE, 'producto.html');
    for (const f of [0.1, 0.2, 0.3, 0.4]) {
      await sp.page.evaluate((ff) => window.scrollTo({ top: Math.round(document.documentElement.scrollHeight * ff), behavior: 'instant' }), f);
      await sp.page.waitForTimeout(400);
    }
    await sp.page.waitForFunction(() => document.querySelector('[data-cop-sticky].is-visible'), null, { timeout: 4000 }).catch(() => console.warn('barra fija: no apareció', ''));
    await sp.page.waitForTimeout(500);
    await shot(sp.page, '09-producto-celular-barra-fija.jpg');
    const stk = await sp.page.evaluate(() => { const sb = document.querySelector('[data-cop-sticky]'); return { vis: sb.classList.contains('is-visible'), txt: sb.innerText.replace(/\s+/g, ' ').trim() }; });
    await sp.ctx.close();
    // precio más grande + "Antes $X" tachado (pedido 7/12)
    const pr = await page.evaluate(() => {
      const sale = document.querySelector('.product__info-container .price--large .price-item--sale');
      const reg = document.querySelector('.product__info-container .price--large .price__sale s');
      const was = reg && getComputedStyle(reg.parentElement, '::before').content;
      const sb = document.querySelector('[data-cop-sticky]');
      return { sale: sale && parseFloat(getComputedStyle(sale).fontSize), saleW: sale && getComputedStyle(sale).fontWeight, reg: reg && parseFloat(getComputedStyle(reg).fontSize), was, sticky: sb && sb.classList.contains('is-visible'), stickyTxt: sb && sb.innerText.replace(/\s+/g, ' ').trim() };
    });
    if (E.compare_at) {
      ok(pr.sale >= 24 && Number(pr.saleW) >= 700 && pr.reg >= 17 && /Antes/.test(pr.was || ''), `precio: ahora ${pr.sale}px peso ${pr.saleW}, antes tachado ${pr.reg}px con ${pr.was} (antes de v5: 16px y 13px)`);
    } else {
      const np = await page.evaluate(() => ({ onSale: !!document.querySelector('.product__info-container .price--on-sale'), strike: [...document.querySelectorAll('main s, [data-cop-sticky] s')].filter((x) => x.offsetParent !== null && /\$/.test(x.textContent)).map((x) => x.textContent.trim()), antes: /Antes \$/.test(document.body.innerText), price: (document.querySelector('.product__info-container .price--large .price-item--regular') || {}).textContent }));
      ok(!np.onSale && !np.antes && np.strike.length === 0, `sin precio tachado ni "Antes" (tienda nueva): precio ${String(np.price).trim()}, tachados visibles ${JSON.stringify(np.strike)}`);
    }
    ok(stk.vis && new RegExp(E.sticky).test(stk.txt), `barra fija visible: "${stk.txt}"`);
    // pruebas: casillas sin tildar, texto del botón, y que se agregan solo las tildadas
    const st = await page.evaluate(() => ({
      boxes: [...document.querySelectorAll('[data-cop-addon]')].map((c) => ({ v: c.value, checked: c.checked })),
      btn: (document.querySelector('.product-form__submit') || {}).textContent,
      eta: /(entrega|llega|llegada|despacho)[^.\n]{0,30}aprox|aprox[^.\n]{0,15}\d{1,2}\/\d{1,2}/i.test(document.body.innerText), // fechas "aprox." (una medida "aprox. 16 cm" sí vale)
      sticky: (document.querySelector('[data-cop-sticky-btn]') || {}).textContent,
      note: (document.querySelector('.cop-buy-note') || {}).textContent,
      reservar: /Reserv/i.test(document.body.innerHTML),
      imgs: window.__copImgs(),
      reviews: [...document.querySelectorAll('.cop-rev, .rating, .product__rating')].some((x) => x.offsetParent !== null),
    }));
    ok(st.boxes.length === 2 && st.boxes.every((b) => !b.checked), `2 casillas de add-on y ninguna tildada (${JSON.stringify(st.boxes)})`);
    ok(/^\s*Agregar al carrito\s*$/.test(st.btn || ''), `botón dice "${(st.btn || '').trim()}"`);
    ok(/^\s*Agregar al carrito\s*$/.test(st.sticky || ''), `barra fija dice "${(st.sticky || '').trim()}"`);
    ok(new RegExp(E.buy_note).test(st.note || ''), `texto chico debajo del botón: "${(st.note || '').trim()}"`);
    ok(!st.reviews, 'sin sección de reseñas visible (no hay reseñas reales)');
    ok(!st.reservar, 'no aparece "Reservá" en ningún lado');
    ok(st.imgs.bad.length === 0 && st.imgs.total > 0, `fotos de las secciones propias: ${st.imgs.total} cargadas, rotas/vacías: ${JSON.stringify(st.imgs.bad)}`);
    ok(!st.eta, 'no aparece ninguna fecha "aprox."');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('[data-cop-addon]').nth(1).check({ force: true });
    // Preventa: sin las 2 casillas no se agrega nada (ni con 1 sola tildada)
    const pvOn = await page.evaluate(() => !!document.querySelector('[data-cop-pv-inline]'));
    if (pvOn) {
      await page.evaluate(() => document.querySelector('product-form form').requestSubmit());
      await page.waitForTimeout(800);
      const blocked0 = !calls.some((c) => c.url.startsWith('/cart/add'));
      const err0 = await page.evaluate(() => { const e = document.querySelector('[data-cop-pv-inline] [data-cop-pv-error]'); return !!e && !e.hidden; });
      await page.locator('[data-cop-pv-inline] [data-cop-pv="1"]').check({ force: true });
      await page.evaluate(() => document.querySelector('product-form form').requestSubmit());
      await page.waitForTimeout(800);
      const blocked1 = !calls.some((c) => c.url.startsWith('/cart/add'));
      ok(blocked0 && err0 && blocked1, `preventa: sin tildar las 2 casillas no se agrega nada (0 tildadas: bloqueado=${blocked0}, aviso=${err0}; 1 tildada: bloqueado=${blocked1})`);
      // barra fija y portada también quedan frenadas: se prueba el click de la barra fija
      await page.locator('[data-cop-pv-inline] [data-cop-pv="2"]').check({ force: true });
      await page.waitForTimeout(300);
      const acc = await page.evaluate(() => localStorage.getItem('copPreventaOK'));
      ok(!!acc, 'preventa: con las 2 casillas tildadas se acepta (queda guardado y va a los atributos del pedido)');
      await shot(page, '07b-producto-celular-preventa-tildada.jpg');
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    await page.evaluate(() => document.querySelector('product-form form').requestSubmit());
    await page.waitForTimeout(1200);
    const addJs = calls.find((c) => c.url === '/cart/add.js');
    ok(!!addJs && addJs.body.items.length === 1 && String(addJs.body.items[0].id) === st.boxes[1].v, `con 1 casilla tildada se agrega solo ese add-on: ${JSON.stringify(addJs && addJs.body.items)}`);
    await ctx.close();
    const d = await open(DESK, 'producto.html');
    await lazy(d.page);
    await shot(d.page, '10-producto-compu-arriba.jpg');
    await d.ctx.close();
  }

  // ---------- CARRITO v5 (7/12): pie fijo, ahorro real, envío gratis, confianza, add-ons ----------
  // Lee lo que muestra el carrito (cajón o página) para chequear que todo sale de datos reales.
  const readCart = (page, scope) => page.evaluate((sc) => {
    const r = document.querySelector(sc);
    if (!r) return null;
    const txt = (sel) => { const el = r.querySelector(sel); return el ? el.innerText.replace(/\s+/g, ' ').trim() : null; };
    const btn = r.querySelector('.cart__checkout-button');
    const bb = btn && btn.getBoundingClientRect();
    return {
      save: txt('.cop-sum__save'), ship: txt('.cop-sum__free'), total: txt('.cop-sum__total'), small: txt('.cop-sum__small'),
      btn: btn ? btn.innerText.trim() : null, btnVisible: !!bb && bb.top >= 0 && bb.bottom <= window.innerHeight && bb.height > 0,
      secure: txt('.cop-trust__secure'), pay: r.querySelectorAll('.cop-trust__pay li').length, guar: txt('.cop-trust__line'),
      addons: [...r.querySelectorAll('[data-cop-cart-addon]')].map((c) => ({ v: c.value, checked: c.checked })),
      fixed: [...r.querySelectorAll('.cop-qty-fixed')].map((td) => ({ qtyShown: getComputedStyle(td.querySelector('quantity-input')).display !== 'none', label: (td.querySelector('.cop-qty-one') || {}).innerText })),
      qtyInputs: r.querySelectorAll('quantity-input').length,
      upsell: !!r.querySelector('[data-cop-upsell-add]'),
      fake: /mirando|personas viendo|quedan \d+|últimas? \d+ unidades|stock/i.test(r.innerText),
    };
  }, scope);
  const DRAWER = 'cart-drawer';

  // Cajón con producto + antifaz (tema de ejemplo) o con lo que diga el config
  {
    const { ctx, page } = await open(PHONE, 'producto-carrito.html', { count: 2, startAgo: 37000 });
    await page.evaluate(() => document.querySelector('cart-drawer').open());
    await page.waitForTimeout(1500);
    await shot(page, '11-carrito-cajon-celular-con-productos.jpg');
    const t = await page.evaluate(() => { const el = document.querySelector('cart-drawer [data-cop-timer]'); return el && !el.hidden ? el.innerText : null; });
    ok(!!t && /4:2\d/.test(t), `timer del cajón visible: "${t && t.replace(/\n/g, ' ')}"`);
    const c = await readCart(page, DRAWER);
    ok(c.btnVisible, `cajón: botón de pago a la vista sin scrollear ("${c.btn}")`);
    ok(c.btn === 'Finalizar compra 🔒', `cajón: el botón dice "${c.btn}"`);
    ok(c.save === E.drawer_save, `cajón (${E.drawer_label}): ahorro real "${c.save}" (esperado ${E.drawer_save})`);
    ok(c.ship === 'GRATIS', `cajón: envío "${c.ship}"`);
    ok(c.total === E.drawer_total, `cajón (${E.drawer_label}): "${c.total}" (esperado ${E.drawer_total})`);
    ok(new RegExp(E.cart_small).test(c.small || ''), `cajón: plazo en letra chica: "${c.small}"`);
    ok(c.pay === 4 && /Pago 100 % seguro/.test(c.secure || ''), `cajón: pago seguro + ${c.pay} medios de pago activos`);
    ok(/fallada, te la cambiamos/.test(c.guar || ''), `cajón: garantía = la de la política: "${c.guar}"`);
    ok(c.addons.length === 2 && c.addons.every((a) => !a.checked), `cajón: 2 add-ons ofrecidos SIN tildar ${JSON.stringify(c.addons)}`);
    ok(!!c.upsell === E.drawer_upsell, `cajón: tarjeta de accesorio ${c.upsell ? 'ofrecida' : 'no ofrecida'} (esperado: ${E.drawer_upsell ? 'sí' : 'no'})`);
    ok(!c.fake, 'cajón: sin "personas mirando", stock ni contadores falsos');
    // scrolleando la lista, el pie sigue fijo
    await page.evaluate(() => { const el = document.querySelector('cart-drawer-items'); el.scrollTop = el.scrollHeight; });
    await page.waitForTimeout(400);
    await shot(page, '12-carrito-cajon-celular-scrolleado-addons.jpg');
    const c2 = await readCart(page, DRAWER);
    ok(c2.btnVisible, 'cajón: con la lista scrolleada el botón de pago sigue a la vista');
    await ctx.close();
    const d = await open(DESK, 'producto-carrito.html', { count: 2, startAgo: 37000 });
    await d.page.evaluate(() => document.querySelector('cart-drawer').open());
    await d.page.waitForTimeout(1500);
    await shot(d.page, '13-carrito-cajon-compu.jpg');
    await d.ctx.close();
  }

  // Cajón solo con el producto: antifaz y add-ons ofrecidos; se agregan solo si se tocan
  {
    const { ctx, page, calls } = await open(PHONE, 'producto-carrito-solo.html', { count: 1, startAgo: 20000 });
    await page.evaluate(() => document.querySelector('cart-drawer').open());
    await page.waitForTimeout(1500);
    await shot(page, '14-carrito-cajon-celular-solo-producto.jpg');
    const c = await readCart(page, DRAWER);
    ok(c.btnVisible && !!c.upsell === E.solo_upsell && c.addons.length === 2 && c.addons.every((a) => !a.checked), `cajón solo producto: botón a la vista, accesorio ${c.upsell ? 'ofrecido' : 'no ofrecido'} (esperado ${E.solo_upsell ? 'sí' : 'no'}), ${c.addons.length} add-ons sin tildar`);
    ok(calls.length === 0, `al abrir el cajón no se agrega nada solo (${calls.length} llamadas)`);
    await page.locator('cart-drawer [data-cop-cart-addon]').nth(1).check({ force: true });
    await page.waitForTimeout(800);
    const add = calls.find((x) => x.url === '/cart/add.js');
    ok(!!add && add.body.items.length === 1 && String(add.body.items[0].id) === c.addons[1].v && add.body.items[0].quantity === 1, `tildar "envío protegido" en el cajón agrega 1 solo: ${JSON.stringify(add && add.body.items)}`);
    await ctx.close();
  }

  // Cajón vacío
  {
    const { ctx, page } = await open(PHONE, 'producto.html');
    await page.evaluate(() => document.querySelector('cart-drawer').open());
    await page.waitForTimeout(1200);
    await shot(page, '15-carrito-cajon-celular-vacio.jpg');
    const v = await page.evaluate(() => ({ timer: !!document.querySelector('cart-drawer [data-cop-timer]'), sum: !!document.querySelector('cart-drawer .cop-sum'), empty: !!document.querySelector('cart-drawer .drawer__inner-empty') }));
    ok(v.empty && !v.timer && !v.sum, `cajón vacío: mensaje de vacío, sin timer ni resumen ${JSON.stringify(v)}`);
    await ctx.close();
  }

  // Página del carrito: producto + antifaz + envío protegido (cantidad fija)
  {
    const { ctx, page, calls } = await open(PHONE, 'carrito.html', { count: 3, startAgo: 52000 });
    await page.waitForTimeout(1200);
    await shot(page, '16-carrito-pagina-celular-arriba.jpg');
    const c = await readCart(page, '#MainContent');
    ok(c.fixed.length === 1 && !c.fixed[0].qtyShown && c.fixed[0].label === 'Cant.: 1', `página: envío protegido sin selector de cantidad ${JSON.stringify(c.fixed)} (${c.qtyInputs} selectores en total, 2 visibles)`);
    ok(c.addons.length === 1 && !c.addons[0].checked, `página: solo se ofrece el add-on que falta (envío prioritario), sin tildar ${JSON.stringify(c.addons)}`);
    ok(c.save === E.page_save && c.total === E.page_total, `página: "${c.save}" · "${c.total}" (${E.page_total_note})`);
    const bar = await page.evaluate(() => { const b = document.querySelector('[data-cop-bar]'); if (!b) return null; const r = b.getBoundingClientRect(); return { text: b.innerText.replace(/\s+/g, ' ').trim(), visible: r.bottom <= window.innerHeight + 1 && r.top < window.innerHeight && getComputedStyle(b).display !== 'none' }; });
    ok(!!bar && bar.visible && new RegExp(esc(E.page_total) + ' Finalizar compra 🔒').test(bar.text), `página (celular): barra fija con total y botón: ${JSON.stringify(bar)}`);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(800);
    await shot(page, '17-carrito-pagina-celular-abajo.jpg');
    const hid = await page.evaluate(() => document.body.classList.contains('cop-cta-visible'));
    ok(hid, 'página (celular): con el botón real a la vista, la barra fija se esconde');
    await shot(page, '18-carrito-pagina-celular-entera.jpg', { fullPage: true, quality: 70 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('#main-cart-items [data-cop-cart-addon]').first().check({ force: true });
    await page.waitForTimeout(800);
    const add = calls.find((x) => x.url === '/cart/add.js');
    ok(!!add && add.body.items.length === 1 && add.body.items[0].quantity === 1, `página: tildar envío prioritario agrega 1: ${JSON.stringify(add && add.body.items)}`);
    await ctx.close();
    const d = await open(DESK, 'carrito.html', { count: 3, startAgo: 52000 });
    await d.page.waitForTimeout(1200);
    await shot(d.page, '19-carrito-pagina-compu.jpg');
    const bd = await d.page.evaluate(() => { const b = document.querySelector('[data-cop-bar]'); return b ? getComputedStyle(b).display : null; });
    ok(bd === 'none', 'compu: sin barra fija (solo celular)');
    await d.ctx.close();
  }

  // Página del carrito: Llevá 2 (descuento automático real → cart.total_discount)
  {
    const { ctx, page } = await open(PHONE, 'carrito-lleva2.html', { count: 2, startAgo: 30000 });
    await page.waitForTimeout(1000);
    await page.evaluate(() => { const el = document.querySelector('#main-cart-footer'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 120); });
    await page.waitForTimeout(800);
    await shot(page, '20-carrito-pagina-celular-lleva2.jpg');
    const c = await readCart(page, '#MainContent');
    ok(c.save === E.lleva2_save && c.total === E.lleva2_total, `Llevá 2 / pack: "${c.save}" (${E.lleva2_note}) · "${c.total}"`);
    await ctx.close();
  }

  // Página del carrito vacía
  {
    const { ctx, page } = await open(PHONE, 'carrito-vacio.html');
    await page.waitForTimeout(800);
    await shot(page, '21-carrito-pagina-celular-vacio.jpg');
    const v = await page.evaluate(() => ({ bar: !!document.querySelector('[data-cop-bar]'), timer: !!document.querySelector('[data-cop-timer]'), emptyMsg: getComputedStyle(document.querySelector('.cart__warnings')).display !== 'none' }));
    ok(v.emptyMsg && !v.bar && !v.timer, `carrito vacío: mensaje de vacío, sin barra ni timer ${JSON.stringify(v)}`);
    await ctx.close();
  }

  // A los 5 minutos: se vacía de verdad y avisa
  {
    const e = await open(PHONE, 'carrito.html', { count: 3, startAgo: 5 * 60 * 1000 + 2000 });
    await e.page.waitForTimeout(2500);
    ok(e.calls.some((c) => c.url === '/cart/clear.js'), 'al pasar los 5 minutos se llama a /cart/clear.js');
    const toast = await e.page.evaluate(() => (document.querySelector('.cop-toast') || {}).innerText || null);
    const start = await e.page.evaluate(() => localStorage.getItem('copCartStart'));
    ok(!!toast, `aviso después de vaciar: "${toast}"`);
    ok(start === null, 'sin carrito no queda ninguna cuenta guardada');
    await shot(e.page, '22-carrito-celular-se-vacio-a-los-5-min.jpg');
    await e.ctx.close();
  }

  // ---------- CONTACTO ----------
  {
    const { ctx, page } = await open(PHONE, 'contacto.html');
    await shot(page, '23-contacto-celular.jpg', { fullPage: true });
    await ctx.close();
    const d = await open(DESK, 'contacto.html');
    await shot(d.page, '24-contacto-compu.jpg');
    await d.ctx.close();
  }

  await browser.close();
  server.close();
  shots.forEach((s) => console.log(path.join(dest, s)));
  console.log('\nPruebas:\n' + log.join('\n'));
  fs.writeFileSync(path.join(dest, 'pruebas.txt'), log.join('\n') + '\n');
})().catch((e) => { console.error(e); server.close(); process.exit(1); });
