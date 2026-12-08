/* Tu Marca: avisos obligatorios de PREVENTA.
   Nadie puede agregar al carrito ni ir a pagar sin tildar las 2 casillas. Al aceptar:
   - se guarda en este navegador (si cambian los textos, se vuelve a pedir);
   - se guarda en el pedido como "atributos del carrito" (se ven en Shopify > Pedidos > el pedido), para tener constancia. */
(function () {
  var cfg = window.copPreventa;
  if (!cfg || !cfg.on) return;
  var KEY = 'copPreventaOK';
  var pendingRetry = null;

  function accepted() { try { return localStorage.getItem(KEY) === cfg.version; } catch (e) { return false; } }
  function boxes() { return document.querySelectorAll('[data-cop-pv]'); }
  function bothChecked(scope) {
    var a = scope.querySelector('[data-cop-pv="1"]'), b = scope.querySelector('[data-cop-pv="2"]');
    return !!(a && b && a.checked && b.checked);
  }
  function syncAll(n, val) { boxes().forEach(function (cb) { if (cb.getAttribute('data-cop-pv') === n) cb.checked = val; }); }
  function saveAttributes() {
    var attrs = {};
    attrs['Aviso preventa'] = 'Aceptado: ' + cfg.aviso1;
    attrs['Aviso plazo estimado'] = 'Aceptado: ' + cfg.aviso2;
    var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
    return fetch(root + 'cart/update.js', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ attributes: attrs })
    }).catch(function () {});
  }
  function accept() {
    try { localStorage.setItem(KEY, cfg.version); } catch (e) {}
    document.querySelectorAll('[data-cop-pv-error]').forEach(function (p) { p.hidden = true; });
    document.querySelectorAll('[data-cop-pv-inline]').forEach(function (b) { b.classList.remove('is-error'); });
    return saveAttributes();
  }
  function revoke() { try { localStorage.removeItem(KEY); } catch (e) {} }

  // ¿Este click/submit es "comprar"? (agregar al carrito o ir a pagar)
  var TRIGGER = 'product-form [type="submit"], button[name="add"], form[action$="/cart/add"] [type="submit"], ' +
    '[data-cop-sticky-btn], [name="checkout"], .cart__checkout-button, a[href*="/checkout"]';
  function isBuyForm(form, submitter) {
    if (!form || !form.getAttribute) return false;
    var act = form.getAttribute('action') || '';
    if (/\/cart\/add/.test(act)) return true;
    return !!(submitter && submitter.name === 'checkout');
  }

  function modal() { return document.querySelector('[data-cop-pv-modal]'); }
  function openModal(retry) {
    var m = modal();
    pendingRetry = retry;
    if (!m) { alert(cfg.aviso1 + '\n\n' + cfg.aviso2); return; }
    m.hidden = false;
    document.documentElement.classList.add('cop-pv-open');
    var first = m.querySelector('[data-cop-pv="1"]'); if (first) first.focus();
  }
  function closeModal() {
    var m = modal(); if (!m) return;
    m.hidden = true; document.documentElement.classList.remove('cop-pv-open');
  }
  function block(e, retry) {
    e.preventDefault(); e.stopImmediatePropagation();
    var inline = document.querySelector('[data-cop-pv-inline]');
    if (inline && inline.offsetParent !== null) {
      inline.classList.add('is-error');
      var err = inline.querySelector('[data-cop-pv-error]'); if (err) err.hidden = false;
      inline.scrollIntoView({ behavior: 'smooth', block: 'center' });
      pendingRetry = retry;
    } else {
      openModal(retry);
    }
  }

  // Capturamos en window (antes que los demás scripts del tema).
  window.addEventListener('click', function (e) {
    if (accepted()) return;
    var el = e.target.closest && e.target.closest(TRIGGER);
    if (!el || el.closest('[data-cop-pv-modal]')) return;
    block(e, function () { el.click(); });
  }, true);
  window.addEventListener('submit', function (e) {
    if (accepted()) return;
    var form = e.target, sub = e.submitter || null;
    if (!isBuyForm(form, sub)) return;
    block(e, function () { if (form.requestSubmit) form.requestSubmit(sub && sub.form === form ? sub : undefined); else form.submit(); });
  }, true);

  document.addEventListener('change', function (e) {
    var cb = e.target;
    if (!cb.matches || !cb.matches('[data-cop-pv]')) return;
    syncAll(cb.getAttribute('data-cop-pv'), cb.checked);
    if (bothChecked(document)) {
      accept();
    } else {
      revoke();
    }
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-cop-pv-close]')) { closeModal(); pendingRetry = null; return; }
    if (!e.target.closest('[data-cop-pv-continue]')) return;
    var m = modal();
    if (!m || !bothChecked(m)) {
      var err = m && m.querySelector('[data-cop-pv-error]'); if (err) err.hidden = false;
      return;
    }
    accept().then(function () {
      closeModal();
      var r = pendingRetry; pendingRetry = null;
      if (r) r();
    });
  });

  function init() {
    var ok = accepted();
    boxes().forEach(function (cb) { cb.checked = ok; });
    if (ok && window.copCart && window.copCart.count > 0) saveAttributes();
  }
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
})();
