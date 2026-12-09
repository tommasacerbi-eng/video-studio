/*
 * SmartPet: carrito.
 * 1) Temporizador REAL de 5 minutos. Cuando se agrega el primer producto se guarda la hora (localStorage).
 *    En el carrito (cajón y página) se ve la cuenta regresiva. Al llegar a 0 el carrito se vacía DE VERDAD
 *    (POST /cart/clear.js) y se avisa. Si después se vuelve a agregar algo, arranca de nuevo desde 5:00.
 *    Nunca se reinicia solo sin borrar: la hora guardada solo se borra cuando el carrito queda vacío.
 * 2) Botón "Agregar" de la tarjeta del accesorio (upsell del carrito, nunca agregado solo).
 * 3) Casillas SIN tildar de los add-ons en el carrito (envío prioritario / protegido): se agregan solo si se tildan.
 * 4) Los add-ons van siempre de a 1: si alguno quedó con cantidad > 1 (ej. se agregó dos veces), se deja en 1.
 * 5) Página del carrito en el celular: la barra fija (total + botón de pago) se esconde cuando el botón real está a la vista.
 */
(function () {
  var KEY = 'copCartStart';
  var EXPIRED = 'copCartExpired';
  var cfg = window.copCart || {};
  var LIMIT = (cfg.minutes || 5) * 60 * 1000;
  var count = Number(cfg.count) || 0;
  var clearing = false;
  var fixed = (cfg.fixed || []).filter(Boolean);
  var fixing = false;
  var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';

  function store() {
    try { return window.localStorage; } catch (e) { return null; }
  }
  function getStart() {
    var s = store();
    var v = s ? Number(s.getItem(KEY)) : 0;
    return v > 0 ? v : 0;
  }
  function setStart(v) {
    var s = store();
    if (!s) return;
    if (v) s.setItem(KEY, String(v)); else s.removeItem(KEY);
  }

  // Lleva la hora guardada a la par del carrito real.
  function sync(n) {
    count = Number(n) || 0;
    if (count > 0) {
      if (!getStart()) setStart(Date.now()); // primer producto: arranca la cuenta
    } else {
      setStart(0); // carrito vacío: no hay cuenta
    }
    tick();
  }

  function refresh() {
    return fetch(root + 'cart.js', { headers: { Accept: 'application/json' }, cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (c) { sync(c.item_count); fixQty(c); })
      .catch(function () {});
  }

  function fmt(ms) {
    var t = Math.max(0, Math.ceil(ms / 1000));
    var m = Math.floor(t / 60);
    var s = t % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function expire() {
    if (clearing) return;
    clearing = true;
    fetch(root + 'cart/clear.js', { method: 'POST', headers: { Accept: 'application/json' } })
      .then(function () {
        setStart(0);
        try { sessionStorage.setItem(EXPIRED, '1'); } catch (e) {}
        window.location.reload();
      })
      .catch(function () { clearing = false; });
  }

  function tick() {
    var start = getStart();
    var left = start ? LIMIT - (Date.now() - start) : LIMIT;
    if (count > 0 && start && left <= 0) {
      expire();
      return;
    }
    var show = count > 0 && !!start;
    document.querySelectorAll('[data-cop-timer]').forEach(function (el) {
      el.hidden = !show;
      var t = el.querySelector('[data-cop-timer-time]');
      if (t && show) t.textContent = fmt(left);
      el.classList.toggle('cop-timer--low', show && left < 60000);
    });
  }

  function notice() {
    var flag = null;
    try { flag = sessionStorage.getItem(EXPIRED); sessionStorage.removeItem(EXPIRED); } catch (e) {}
    if (!flag) return;
    var box = document.createElement('div');
    box.className = 'cop-toast';
    box.setAttribute('role', 'status');
    box.innerHTML = '<span>⏰ Pasaron los 5 minutos y tu carrito se vació. Podés volver a agregarlo cuando quieras.</span>' +
      '<button type="button" aria-label="Cerrar">✕</button>';
    box.querySelector('button').addEventListener('click', function () { box.remove(); });
    document.body.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.remove(); }, 9000);
  }

  // Agrega 1 unidad de una variante y vuelve a dibujar el carrito (cajón) o recarga (página del carrito).
  function addOne(id, el) {
    var drawer = document.querySelector('cart-drawer');
    var onCartPage = !!document.querySelector('cart-items:not(cart-drawer-items)');
    return fetch(root + 'cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        items: [{ id: id, quantity: 1 }],
        sections: 'cart-drawer,cart-icon-bubble',
        sections_url: window.location.pathname
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (onCartPage || !drawer || !drawer.renderContents || !res || !res.sections) {
          window.location.reload();
          return;
        }
        drawer.renderContents({ id: id, sections: res.sections });
        if (typeof publish === 'function' && typeof PUB_SUB_EVENTS !== 'undefined') {
          publish(PUB_SUB_EVENTS.cartUpdate, { source: 'cop-upsell', productVariantId: id });
        } else {
          refresh();
        }
      });
  }

  // Upsell del carrito (accesorio): solo se agrega si la persona toca "Agregar".
  function onUpsell(e) {
    var btn = e.target.closest('[data-cop-upsell-add]');
    if (!btn) return;
    e.preventDefault();
    if (btn.disabled) return;
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    addOne(Number(btn.getAttribute('data-variant-id')), btn)
      .catch(function () { btn.disabled = false; btn.removeAttribute('aria-busy'); });
  }

  // Casillas de add-ons del carrito: vienen SIN tildar; solo al tildarlas se agrega 1.
  // (Va en captura y corta el evento para que el "change" no lo tome el selector de cantidades de Dawn.)
  function onAddon(e) {
    var cb = e.target;
    if (!cb || !cb.matches || !cb.matches('[data-cop-cart-addon]')) return;
    e.stopPropagation();
    if (!cb.checked) return;
    cb.disabled = true;
    addOne(Number(cb.value), cb).catch(function () { cb.disabled = false; cb.checked = false; });
  }

  // Los add-ons (envío prioritario / protegido) van siempre de a 1.
  function fixQty(c) {
    if (fixing || !c || !c.items || !fixed.length) return;
    var bad = c.items.filter(function (it) { return fixed.indexOf(it.handle) !== -1 && it.quantity > 1; })[0];
    if (!bad) return;
    fixing = true;
    fetch(root + 'cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ id: bad.key, quantity: 1, sections: 'cart-drawer,cart-icon-bubble', sections_url: window.location.pathname })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (document.querySelector('cart-items:not(cart-drawer-items)')) { window.location.reload(); return; }
        var inner = document.querySelector('#CartDrawer');
        if (inner && res && res.sections && res.sections['cart-drawer']) {
          var fresh = new DOMParser().parseFromString(res.sections['cart-drawer'], 'text/html').querySelector('#CartDrawer');
          if (fresh) inner.innerHTML = fresh.innerHTML;
        }
        fixing = false;
        refresh();
      })
      .catch(function () { fixing = false; });
  }

  // Página del carrito (celular): esconder la barra fija cuando el botón de pago real se ve.
  function watchCta() {
    var real = document.getElementById('checkout');
    if (!real || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) {
      document.body.classList.toggle('cop-cta-visible', entries[0].isIntersecting);
    }).observe(real);
  }

  function init() {
    notice();
    sync(count);
    setInterval(tick, 1000);
    document.addEventListener('click', onUpsell);
    document.addEventListener('change', onAddon, true);
    watchCta();
    if (count > 0 && fixed.length) refresh();
    if (typeof subscribe === 'function' && typeof PUB_SUB_EVENTS !== 'undefined') {
      subscribe(PUB_SUB_EVENTS.cartUpdate, function () { refresh(); });
    }
    // Otra pestaña cambió la hora guardada, o se volvió con el botón "atrás".
    window.addEventListener('storage', function (e) { if (e.key === KEY) tick(); });
    window.addEventListener('pageshow', function (e) { if (e.persisted) refresh(); });
  }

  if (document.readyState !== 'loading') init();
  else document.addEventListener('DOMContentLoaded', init);
})();
