#!/usr/bin/env node
/*
 * Vista previa LOCAL de una página de producto Shopify (tema Dawn + nuestras secciones).
 * Renderiza el layout real de Dawn (theme.liquid, header, footer, main-product y sus snippets) y nuestras
 * secciones `shopify/<slug>/sections/*.liquid` con liquidjs, usando stubs de los objetos/filtros de Shopify.
 * No toca ninguna tienda. Uso: ver README.md de esta carpeta.
 *
 *   node render.js <config.json>      → escribe out/<slug>/index.html (+ assets, imágenes, fuentes)
 *
 * Con "theme_dir" en el config (ej. el tema completo shopify/tema-ejemplo) se usa ESE tema
 * (layout, secciones, snippets, assets, settings_data, grupos) en vez de Dawn + shopify/<slug>/sections, y con "pages"
 * se renderizan varias páginas (inicio, producto, carrito con productos, contacto). Ver README.md.
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { Liquid, Tag, Drop } = require('liquidjs');

const HERE = __dirname;
const REPO = path.resolve(HERE, '..', '..', '..');
const CACHE = path.join(HERE, '.cache');
const DAWN = path.join(CACHE, 'dawn');

// ---------- config ----------
const cfgPath = path.resolve(process.argv[2] || path.join(HERE, 'configs', 'tema-ejemplo.json'));
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const SLUG = cfg.slug;
const PDIR = path.join(REPO, 'shopify', SLUG);
const OUT = path.join(HERE, 'out', SLUG);
fs.mkdirSync(path.join(OUT, 'img'), { recursive: true });

// ---------- Dawn (se baja una vez a .cache/dawn) ----------
if (!fs.existsSync(path.join(DAWN, 'layout', 'theme.liquid'))) {
  fs.mkdirSync(CACHE, { recursive: true });
  console.log('Bajando Dawn (github.com/Shopify/dawn)…');
  execSync(`git clone --depth 1 https://github.com/Shopify/dawn.git "${DAWN}"`, { stdio: 'inherit' });
}
const dawnVersion = JSON.parse(fs.readFileSync(path.join(DAWN, 'config', 'settings_schema.json'), 'utf8'))[0].theme_version;
// assets de Dawn → out/<slug>/assets
const THEME = cfg.theme_dir ? path.join(REPO, cfg.theme_dir) : DAWN;
fs.cpSync(path.join(THEME, 'assets'), path.join(OUT, 'assets'), { recursive: true });

// ---------- fuentes (Google Fonts, se bajan a .cache/fonts) ----------
function ensureFonts(families) {
  const dir = path.join(OUT, 'fonts');
  fs.mkdirSync(dir, { recursive: true });
  const cssCache = path.join(CACHE, 'fonts-' + families.map((f) => f.family).join('-').replace(/\s/g, '') + '.css');
  let css;
  if (fs.existsSync(cssCache)) css = fs.readFileSync(cssCache, 'utf8');
  else {
    const q = families.map((f) => `family=${encodeURIComponent(f.family)}:ital,wght@0,400;0,700;1,400`).join('&');
    try {
      css = execSync(`curl -s -A "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36" "https://fonts.googleapis.com/css2?${q}&display=swap"`).toString();
      // bajar los woff2 (solo subsets latin y latin-ext)
      css = css.replace(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g, (m, u) => {
        const name = u.split('/').slice(-3).join('_');
        const dst = path.join(CACHE, 'fonts', name);
        fs.mkdirSync(path.dirname(dst), { recursive: true });
        if (!fs.existsSync(dst)) execSync(`curl -s -o "${dst}" "${u}"`);
        return `url(fonts/${name})`;
      });
      fs.writeFileSync(cssCache, css);
    } catch (e) {
      console.warn('No se pudieron bajar las fuentes; se usa la fuente del sistema.');
      return '';
    }
  }
  if (fs.existsSync(path.join(CACHE, 'fonts'))) fs.cpSync(path.join(CACHE, 'fonts'), dir, { recursive: true });
  return css;
}

// ---------- objetos tipo Shopify ----------
class Color extends Drop {
  constructor(hex) {
    super();
    hex = String(hex || '#000000').replace('#', '');
    if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
    this.red = parseInt(hex.slice(0, 2), 16);
    this.green = parseInt(hex.slice(2, 4), 16);
    this.blue = parseInt(hex.slice(4, 6), 16);
    this.alpha = 1;
    this.rgb = `${this.red} ${this.green} ${this.blue}`;
    this.rgba = `${this.red} ${this.green} ${this.blue} / 1.0`;
  }
  hex() { return '#' + [this.red, this.green, this.blue].map((v) => Math.round(v).toString(16).padStart(2, '0')).join(''); }
  valueOf() { return this.hex(); }
  toString() { return this.hex(); }
}
const toColor = (c) => (c instanceof Color ? c : new Color(c));
function hsl(c) {
  let r = c.red / 255, g = c.green / 255, b = c.blue / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h /= 6;
  }
  return [h, s, l];
}
function fromHsl(h, s, l) {
  const f = (p, q, t) => { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; };
  let r, g, b;
  if (s === 0) r = g = b = l;
  else { const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; r = f(p, q, h + 1 / 3); g = f(p, q, h); b = f(p, q, h - 1 / 3); }
  return new Color('#' + [r, g, b].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join(''));
}

class ColorScheme extends Drop {
  constructor(id, settings) {
    super();
    this.id = id;
    this.settings = {};
    for (const [k, v] of Object.entries(settings)) this.settings[k] = /^#/.test(v) ? new Color(v) : v;
  }
  valueOf() { return this.id; }
  toString() { return this.id; }
}

class Font extends Drop {
  constructor(handle) {
    super();
    const m = String(handle).match(/^(.*)_([ni])(\d)$/);
    const map = { montserrat: 'Montserrat', karla: 'Karla', assistant: 'Assistant', rubik: 'Rubik', nunito: 'Nunito', nunito_sans: 'Nunito Sans', archivo: 'Archivo', inter: 'Inter' };
    const fam = m ? m[1] : handle;
    this.family = map[fam] || fam.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    this.style = m && m[2] === 'i' ? 'italic' : 'normal';
    this.weight = m ? Number(m[3]) * 100 : 400;
    this.fallback_families = 'sans-serif';
    this['system?'] = false;
  }
  valueOf() { return this.family; }
}

// imágenes: registro url → objeto
const IMAGES = {};
function imageSize(file) {
  try {
    const out = execSync(`ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "${file}"`).toString().trim();
    const [w, h] = out.split(',').map(Number);
    if (w && h) return [w, h];
  } catch (e) {}
  return [1200, 1500];
}
function makeImage(spec, alt) {
  // spec: "repo:<ruta desde el repo>" | "falta:<texto>" (+ opcional "|ratio")
  if (!spec) return null;
  if (IMAGES[spec]) return IMAGES[spec];
  let src, w, h;
  if (spec.startsWith('falta:')) {
    const [txt, ratio = '4/5'] = spec.slice(6).split('|');
    const [rw, rh] = ratio.split('/').map(Number);
    w = 1200; h = Math.round((1200 * rh) / rw);
    const name = 'falta-' + Object.keys(IMAGES).length + '.svg';
    fs.writeFileSync(path.join(OUT, 'img', name), faltaSvg(txt.trim(), w, h));
    src = 'img/' + name;
  } else {
    const file = path.join(REPO, spec.replace(/^repo:/, ''));
    const name = path.basename(file);
    fs.copyFileSync(file, path.join(OUT, 'img', name));
    [w, h] = imageSize(file);
    src = 'img/' + name;
  }
  const img = { src, url: src, width: w, height: h, aspect_ratio: w / h, alt: alt || '', id: Object.keys(IMAGES).length + 1, media_type: 'image', toString() { return src; } };
  img.preview_image = img;
  IMAGES[spec] = img;
  IMAGES[src] = img;
  return img;
}
function wrap(text, n) {
  const words = text.split(/\s+/); const lines = []; let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > n) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }
  if (cur.trim()) lines.push(cur.trim());
  return lines;
}
function faltaSvg(text, w, h) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const lines = wrap(text, 26);
  const fs1 = 92, fs2 = 54;
  const total = fs1 + 30 + lines.length * (fs2 * 1.25);
  let y = h / 2 - total / 2 + fs1;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`;
  out += `<rect width="100%" height="100%" fill="#c9c9c9"/><rect x="24" y="24" width="${w - 48}" height="${h - 48}" fill="none" stroke="#8a8a8a" stroke-width="8" stroke-dasharray="40 24"/>`;
  out += `<text x="50%" y="${y}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${fs1}" fill="#b00020">FALTA:</text>`;
  y += 30;
  for (const l of lines) { y += fs2 * 1.25; out += `<text x="50%" y="${y}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${fs2}" fill="#222">${esc(l)}</text>`; }
  return out + '</svg>';
}

function imgSrc(x) {
  if (x == null || x === '') return '';
  if (typeof x === 'string') return x;
  if (x.preview_image && x.preview_image.src) return x.preview_image.src;
  if (x.src) return x.src;
  if (x.featured_image) return imgSrc(x.featured_image);
  return '';
}

// ---------- traducciones ----------
const loc = (f) => JSON.parse(fs.readFileSync(path.join(THEME, 'locales', f), 'utf8').replace(/^\uFEFF/, ''));
const LOC = loc(cfg.locale || 'es.json');
const LOC_EN = loc('en.default.json');
function tr(key, vars) {
  const get = (o) => key.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  let v = get(LOC);
  if (v == null) v = get(LOC_EN);
  if (v == null) return key;
  if (typeof v === 'object') {
    const c = vars && vars.count;
    v = c === 1 || c === '1' ? v.one || v.other : c === 0 && v.zero ? v.zero : v.other || v.one || '';
  }
  return String(v).replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : ''));
}

// ---------- dinero ----------
const fmtMoney = (cents) => {
  const n = Math.round(Number(cents || 0) / 100);
  return '$' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

// ---------- motor ----------
const engine = new Liquid({
  root: [path.join(THEME, 'snippets')],
  extname: '.liquid',
  strictFilters: false,
  strictVariables: false,
  jsTruthy: false,
  dynamicPartials: true,
  relativeReference: false,
});

// atrapar hashes "clave: valor" del tag (incluye claves con guion)
function parseArgs(argStr, ctx) {
  const res = {}; const re = /([\w-]+)\s*:\s*('[^']*'|"[^"]*"|[\w.\[\]'"-]+)/g; let m;
  while ((m = re.exec(argStr))) res[m[1]] = m[2];
  return res;
}

// tags que se tragan su contenido
for (const name of ['schema', 'javascript', 'stylesheet', 'doc']) {
  engine.registerTag(name, class extends Tag {
    constructor(token, remain, liquid) {
      super(token, remain, liquid);
      while (remain.length) { const t = remain.shift(); if (t.name === 'end' + name) return; }
      throw new Error(`${name} sin cerrar`);
    }
    *render() {}
  });
}
// tags de bloque que renderizan su contenido
function blockTag(name, before, after, setup) {
  engine.registerTag(name, class extends Tag {
    constructor(token, remain, liquid, parser) {
      super(token, remain, liquid);
      this.argStr = token.args; this.tpls = [];
      let closed = false;
      const stream = parser.parseStream(remain)
        .on('template', (tpl) => this.tpls.push(tpl))
        .on('tag:end' + name, () => { closed = true; stream.stop(); })
        .on('end', () => { if (!closed) throw new Error(`${name} sin cerrar`); });
      stream.start();
    }
    *render(ctx, emitter) {
      const extra = setup ? yield* setup.call(this, ctx) : {};
      emitter.write(typeof before === 'function' ? before(extra) : before);
      ctx.push(extra.scope || {});
      yield this.liquid.renderer.renderTemplates(this.tpls, ctx, emitter);
      ctx.pop();
      emitter.write(after);
    }
  });
}
blockTag('style', '<style data-shopify>', '</style>');
blockTag('paginate', '', '');
blockTag('form', (x) => `<form method="post" action="${x.action}" accept-charset="UTF-8"${x.attrs}>`, '</form>', function* (ctx) {
  const type = (this.argStr.match(/^\s*'([^']+)'/) || [])[1] || 'form';
  const args = parseArgs(this.argStr.replace(/^\s*'[^']+'\s*,?/, ''), ctx);
  let attrs = '';
  for (const [k, expr] of Object.entries(args)) {
    let v = yield this.liquid.evalValue(expr, ctx);
    if (v === undefined || v === null) continue;
    attrs += ` ${k}="${String(v).replace(/"/g, '&quot;')}"`;
  }
  const action = type === 'product' ? '/cart/add' : type === 'localization' ? '/localization' : '/contact';
  return { action, attrs, scope: { form: { errors: null, 'posted_successfully?': false } } };
});
// {% sections 'header-group' %}
engine.registerTag('sections', class extends Tag {
  constructor(token, remain, liquid) { super(token, remain, liquid); this.group = token.args.replace(/['"\s]/g, ''); }
  *render(ctx, emitter) { emitter.write(yield renderGroup(this.group)); }
});
// {% section 'x' %}
engine.registerTag('section', class extends Tag {
  constructor(token, remain, liquid) { super(token, remain, liquid); this.name = token.args.replace(/['"\s]/g, ''); }
  *render(ctx, emitter) { emitter.write(yield renderSection(this.name, this.name, {}, 'static')); }
});

// ---------- filtros ----------
const F = {
  t: (key, vars) => tr(key, vars || {}),
  asset_url: (f) => 'assets/' + f,
  asset_img_url: (f) => 'assets/' + f,
  file_url: (f) => 'assets/' + f,
  shopify_asset_url: (f) => 'assets/' + f,
  stylesheet_tag: (u) => `<link href="${u}" rel="stylesheet" type="text/css" media="all" />`,
  script_tag: (u) => `<script src="${u}" type="text/javascript"></script>`,
  inline_asset_content: (f) => { try { return fs.readFileSync(path.join(THEME, 'assets', f), 'utf8'); } catch (e) { return ''; } },
  image_url: (x) => imgSrc(x),
  img_url: (x) => imgSrc(x),
  image_tag: (u, opts = {}) => {
    const src = imgSrc(u); if (!src) return '';
    const img = IMAGES[src] || {};
    const a = { src, alt: opts.alt != null ? opts.alt : img.alt || '', width: opts.width || img.width, height: opts.height || img.height, loading: opts.loading, class: opts.class, sizes: opts.sizes, style: opts.style, id: opts.id };
    if (opts.width && img.width && !opts.height) a.height = Math.round(opts.width / (img.width / img.height));
    return '<img ' + Object.entries(a).filter(([, v]) => v != null && v !== '').map(([k, v]) => `${k}="${String(v).replace(/"/g, '&quot;')}"`).join(' ') + '>';
  },
  placeholder_svg_tag: (name, cls) => `<svg class="${cls || 'placeholder-svg'}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 525 525"><rect width="525" height="525" fill="#d4d4d4"/></svg>`,
  video_tag: () => '',
  media_tag: (m) => F.image_tag(m),
  external_video_tag: () => '', external_video_url: () => '',
  money: fmtMoney,
  money_with_currency: (c) => fmtMoney(c) + ' ARS',
  money_without_currency: (c) => fmtMoney(c).replace('$', ''),
  money_without_trailing_zeros: fmtMoney,
  money_amount: (c) => fmtMoney(c).replace('$', ''),
  json: (v) => { const seen = new WeakSet(); return JSON.stringify(v === undefined ? null : v, (k, val) => { if (val instanceof Drop) return String(val.valueOf()); if (val && typeof val === 'object') { if (seen.has(val)) return undefined; seen.add(val); } return val; }); },
  font_face: () => '',
  font_url: () => '',
  font_modify: (f, prop, val) => {
    if (!(f instanceof Font)) return f;
    const n = Object.assign(Object.create(Object.getPrototypeOf(f)), f);
    if (prop === 'weight') n.weight = val === 'bold' ? 700 : val === 'bolder' ? Math.min(900, f.weight + 300) : Number(val) || f.weight;
    if (prop === 'style') n.style = val;
    return n;
  },
  color_brightness: (c) => { c = toColor(c); return (c.red * 299 + c.green * 587 + c.blue * 114) / 1000; },
  color_lighten: (c, p) => { const [h, s, l] = hsl(toColor(c)); return fromHsl(h, s, Math.min(1, l + p / 100)); },
  color_darken: (c, p) => { const [h, s, l] = hsl(toColor(c)); return fromHsl(h, s, Math.max(0, l - p / 100)); },
  color_saturate: (c) => toColor(c), color_desaturate: (c) => toColor(c),
  color_mix: (a, b, p) => { a = toColor(a); b = toColor(b); const w = (p || 50) / 100; return new Color('#' + ['red', 'green', 'blue'].map((k) => Math.round(a[k] * w + b[k] * (1 - w)).toString(16).padStart(2, '0')).join('')); },
  color_modify: (c, prop, val) => { c = toColor(c); if (prop === 'alpha') return `rgba(${c.red}, ${c.green}, ${c.blue}, ${val})`; return c; },
  color_to_rgb: (c) => { c = toColor(c); return `rgb(${c.red}, ${c.green}, ${c.blue})`; },
  structured_data: () => '{}',
  payment_type_svg_tag: (t) => `<svg class="icon icon--full-color" viewBox="0 0 38 24" width="38" height="24" role="img" aria-label="${t}"><rect x=".5" y=".5" width="37" height="23" rx="3" fill="#fff" stroke="#bbb"/><text x="19" y="15" font-size="6.5" text-anchor="middle" font-family="Arial" fill="#333">${t}</text></svg>`,
  payment_button: () => '',
  payment_terms: () => '',
  login_button: () => '',
  standard_event_data: () => '{}',
  metafield_tag: () => '',
  link_to: (t, u) => `<a href="${u}">${t}</a>`,
  item_count_for_variant: () => 0,
  line_items_for: () => [],
  applicable_disclosures: () => [],
  unit_price_with_measurement: () => '',
  time_tag: (d) => String(d),
  format_address: () => '',
  default_errors: () => '',
  highlight: (s) => s,
  within: (u) => u,
  url_for_type: () => '#',
  url_for_vendor: () => '#',
  handleize: (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  handle: (s) => F.handleize(s),
  camelize: (s) => String(s),
  // en Shopify el HTML de image_tag sale "seguro" y escape no lo toca (Dawn lo hace en las miniaturas)
  escape: (s) => { if (s == null) return ''; s = String(s); if (/^<img /.test(s)) return s; return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&#34;').replace(/'/g, '&#39;'); },
};
for (const [k, fn] of Object.entries(F)) {
  engine.registerFilter(k, function (v, ...args) {
    // liquidjs pasa los argumentos "clave: valor" como arrays [clave, valor]
    const pos = []; const named = {};
    for (const a of args) if (Array.isArray(a) && isNamed(a)) named[a[0]] = a[1]; else pos.push(a);
    if (k === 't') return fn(v, named);
    if (['image_tag', 'image_url', 'img_url', 'placeholder_svg_tag', 'video_tag', 'media_tag'].includes(k)) return fn(v, Object.keys(named).length ? named : pos[0], ...pos.slice(1));
    return fn(v, ...pos, ...(Object.keys(named).length ? [named] : []));
  });
}
function isNamed(a) { return a.length === 2 && typeof a[0] === 'string' && /^[\w-]+$/.test(a[0]); }

// ---------- settings del tema ----------
function defaultsFromSchemaList(list) {
  const out = {};
  for (const s of list || []) if (s.id) out[s.id] = s.default;
  return out;
}
const SCHEMA = JSON.parse(fs.readFileSync(path.join(THEME, 'config', 'settings_schema.json'), 'utf8'));
const DATA = JSON.parse(fs.readFileSync(path.join(THEME, 'config', 'settings_data.json'), 'utf8'));
let themeSettings = {};
for (const group of SCHEMA) Object.assign(themeSettings, defaultsFromSchemaList(group.settings));
Object.assign(themeSettings, DATA.presets[DATA.current] || {});
const brand = cfg.theme_settings ? JSON.parse(fs.readFileSync(path.join(REPO, cfg.theme_settings), 'utf8')) : {};
Object.assign(themeSettings, brand, cfg.theme_overrides || {});
themeSettings.color_schemes = Object.entries(themeSettings.color_schemes || {}).map(([id, v]) => new ColorScheme(id, v.settings));
for (const k of ['type_header_font', 'type_body_font']) themeSettings[k] = new Font(themeSettings[k] || 'assistant_n4');

// ---------- producto ----------
const P = cfg.product;
const gallery = (P.gallery || []).map((g, i) => {
  const img = makeImage(g.src, g.alt);
  return Object.assign({}, img, { id: 1000 + i, position: i + 1, media_type: 'image', alt: g.alt, preview_image: img });
});
const optName = P.option_name || 'Title';
const variants = (P.variants || [{ title: 'Default Title', price: P.price }]).map((v, i) => ({
  id: 4000 + i, title: v.title, name: v.title, price: v.price, compare_at_price: v.compare_at_price || null, available: true,
  options: [v.title], option1: v.title, featured_media: gallery[0] || null, featured_image: gallery[0] || null, sku: '', barcode: null,
  inventory_management: null, inventory_policy: 'continue', inventory_quantity: 0, requires_selling_plan: false, selling_plan_allocations: [],
  quantity_rule: { min: 1, max: null, increment: 1 }, quantity_price_breaks: [], unit_price_measurement: null, 'matched?': true,
  url: '/products/' + P.handle + '?variant=' + (4000 + i), store_availabilities: [], metafields: {},
}));
const optionValues = variants.map((v, i) => ({ name: v.title, value: v.title, id: 7000 + i, selected: i === 0, available: true, variant: v, product_url: null, swatch: null, toString() { return v.title; } }));
const productBase = {
  id: 999, handle: P.handle, title: P.title, vendor: P.vendor || cfg.shop_name, type: '', url: '/products/' + P.handle,
  description: P.description || '', content: P.description || '',
  price: variants[0].price, price_min: variants[0].price, price_max: variants[0].price, compare_at_price: variants[0].compare_at_price,
  compare_at_price_max: variants[0].compare_at_price, compare_at_price_min: variants[0].compare_at_price, 'price_varies': false, 'compare_at_price_varies': false,
  available: true, media: gallery, images: gallery, featured_media: gallery[0] || null, featured_image: gallery[0] || null,
  variants, variants_count: variants.length, selected_variant: null, selected_or_first_available_variant: variants[0], first_available_variant: variants[0],
  has_only_default_variant: variants.length === 1 && variants[0].title === 'Default Title',
  options: [optName], options_by_name: { [optName.toLowerCase()]: { name: optName, values: optionValues } },
  options_with_values: [{ name: optName, position: 1, values: optionValues, selected_value: optionValues[0].value, toString() { return optName; } }],
  'quantity_price_breaks_configured?': false, requires_selling_plan: false, selling_plan_groups: [], tags: [], metafields: {}, gift_card: false, 'gift_card?': false,
  collections: [], template_suffix: cfg.template_suffix,
};
let addonProduct = null;
if (cfg.addon) {
  const img = makeImage(cfg.addon.image, cfg.addon.title);
  const av = { id: 5001, title: 'Default Title', price: cfg.addon.price, available: true, featured_image: img };
  addonProduct = { id: 5000, title: cfg.addon.title, handle: 'addon', url: '/products/addon', available: true, featured_image: img, featured_media: img, price: cfg.addon.price, variants: [av], selected_or_first_available_variant: av, first_available_variant: av, media: [img] };
}

// productos extra (add-ons por handle) → all_products
const ALL = { [P.handle]: productBase };
for (const a of cfg.addons || []) {
  const img = a.image ? makeImage(a.image, a.title) : null;
  const av = { id: a.id || 5000 + Object.keys(ALL).length * 10 + 1, title: 'Default Title', price: a.price, compare_at_price: null, available: true, featured_image: img, options: ['Default Title'] };
  ALL[a.handle] = { id: av.id - 1, title: a.title, handle: a.handle, url: '/products/' + a.handle, available: true, featured_image: img, featured_media: img, price: a.price, variants: [av], selected_or_first_available_variant: av, first_available_variant: av, media: img ? [img] : [], has_only_default_variant: true };
}
// En Shopify `cart == empty` es verdadero con el carrito vacío; en liquidjs un objeto con claves nunca es "empty".
// Se le agregan los métodos de comparación para que Dawn muestre el estado vacío igual que en la tienda.
function cmpCart(c) {
  const isEmptyDrop = (v) => !!v && v.constructor && /EmptyDrop|BlankDrop/.test(v.constructor.name);
  for (const [k, fn] of Object.entries({ equals(v) { return isEmptyDrop(v) ? this.item_count === 0 : v === this; }, gt() { return false; }, geq() { return false; }, lt() { return false; }, leq() { return false; } })) {
    Object.defineProperty(c, k, { value: fn, enumerable: false });
  }
  return c;
}
function makeCart(items, disc) { return cmpCart(makeCartRaw(items, disc)); }
function makeCartRaw(items, disc) {
  if (!items || !items.length) return { item_count: 0, items: [], items_subtotal_price: 0, total_price: 0, original_total_price: 0, total_discount: 0, cart_level_discount_applications: [], 'empty?': true, note: '', attributes: {}, requires_shipping: false, duties_included: false, taxes_included: true };
  let total = 0, count = 0;
  const its = items.map((it, i) => {
    const prod = ALL[it.handle];
    const v = prod.selected_or_first_available_variant || prod.variants[0];
    const line = v.price * it.quantity; total += line; count += it.quantity;
    return {
      index: i, key: 'k' + i, id: v.id, quantity: it.quantity, title: prod.title, url: prod.url, image: prod.featured_image || null,
      product: prod, variant: Object.assign({ quantity_rule: { min: 1, max: null, increment: 1 }, quantity_price_breaks: [] }, v),
      price: v.price, final_price: v.price, original_price: v.price, final_line_price: line, original_line_price: line,
      line_level_discount_allocations: [], properties: {}, selling_plan_allocation: null, unit_price_measurement: null,
      options_with_values: prod.has_only_default_variant ? [] : [{ name: 'Color', value: v.title }], instructions: { can_remove: true, can_update_quantity: true },
      url_to_remove: '/cart/change?line=' + (i + 1) + '&quantity=0', parent_relationship: null,
    };
  });
  // descuento del carrito simulado (ej. "Llevá 2: 15 % off"): { title, percent } sobre el subtotal, o { title, amount } fijo en centavos
  const apps = [];
  let off = 0;
  if (disc && disc.percent) {
    off = Math.round(total * disc.percent / 100);
    apps.push({ title: disc.title, total_allocated_amount: off, type: 'automatic' });
  } else if (disc && disc.amount) {
    // monto fijo en centavos (ej. pack x2 a precio fijo: 2 × precio − precio del pack)
    off = Math.min(disc.amount, total);
    apps.push({ title: disc.title, total_allocated_amount: off, type: 'automatic' });
  }
  return { item_count: count, items: its, items_subtotal_price: total, total_price: total - off, original_total_price: total, total_discount: off, cart_level_discount_applications: apps, 'empty?': false, note: '', attributes: {}, requires_shipping: true, duties_included: false, taxes_included: true };
}

// ---------- secciones ----------
function readSection(type) {
  const own = cfg.theme_dir ? path.join(THEME, 'sections', type + '.liquid') : path.join(PDIR, 'sections', type + '.liquid');
  const dawn = path.join(THEME, 'sections', type + '.liquid');
  const file = fs.existsSync(own) ? own : dawn;
  if (!fs.existsSync(file)) throw new Error('No existe la sección ' + type);
  const src = fs.readFileSync(file, 'utf8');
  const m = src.match(/\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema\s*-?%\}/);
  const schema = m ? JSON.parse(m[1]) : {};
  return { src, schema, file };
}
function convertSetting(def, v, overrideKey) {
  if (!def) return v;
  switch (def.type) {
    case 'image_picker': return v ? makeImage(v) : null;
    case 'product': return v === '__addon__' ? addonProduct : null;
    case 'link_list': return cfg.menus && cfg.menus[v] ? makeMenu(v) : null;
    case 'color': return v ? new Color(v) : v;
    case 'video': return null;
    default: return v;
  }
}
function makeMenu(handle) {
  const links = cfg.menus[handle].map((l) => ({ title: l.title, url: l.url, links: [], active: false, current: false, child_active: false, child_current: false, levels: 0, type: 'http_link' }));
  return { handle, title: handle, links, levels: 1 };
}
function buildSettings(schemaSettings, given, extra) {
  const out = {}; const defs = {};
  for (const s of schemaSettings || []) if (s.id) { defs[s.id] = s; out[s.id] = s.default; }
  Object.assign(out, given || {}, extra || {});
  for (const k of Object.keys(out)) out[k] = convertSetting(defs[k], out[k]);
  return out;
}
const tplCache = {};
let sectionIndex = 0;
async function renderSection(id, type, data, prefix) {
  const { src, schema } = readSection(type);
  const ov = (cfg.overrides && cfg.overrides[id]) || {};
  const settings = buildSettings(schema.settings, data.settings, ov.settings);
  const blockDefs = {}; for (const b of schema.blocks || []) blockDefs[b.type] = b;
  const order = data.block_order || Object.keys(data.blocks || {});
  const blocks = order.filter((k) => data.blocks[k] && !data.blocks[k].disabled).map((k) => {
    const b = data.blocks[k];
    const bov = (ov.blocks && ov.blocks[k]) || {};
    return { id: k, type: b.type, settings: buildSettings((blockDefs[b.type] || {}).settings, b.settings, bov), shopify_attributes: `data-block="${k}"` };
  });
  const sid = `${prefix}__${id}`;
  const section = { id: sid, settings, blocks, index: ++sectionIndex, location: prefix };
  const tpl = tplCache[type] || (tplCache[type] = engine.parse(src));
  let html;
  try {
    const g = Object.assign({}, GLOBALS, { section, settings: themeSettings });
    html = await engine.render(tpl, g, { globals: g });
  } catch (e) {
    console.error(`ERROR en la sección ${type}:`, e.message);
    html = `<div style="padding:20px;background:#fdd">Error renderizando ${type}: ${e.message}</div>`;
  }
  const cls = ['shopify-section', schema.class].filter(Boolean).join(' ');
  return `<div id="shopify-section-${sid}" class="${cls}">${html}</div>`;
}
async function renderGroup(name) {
  const data = JSON.parse(fs.readFileSync(path.join(THEME, 'sections', name + '.json'), 'utf8').replace(/\/\*[\s\S]*?\*\//, ''));
  const ov = (cfg.groups && cfg.groups[name]) || {};
  let out = '';
  for (const id of data.order) {
    const s = JSON.parse(JSON.stringify(data.sections[id]));
    if (ov[id]) {
      Object.assign(s.settings = s.settings || {}, ov[id].settings || {});
      if (ov[id].blocks) { s.blocks = ov[id].blocks; s.block_order = Object.keys(ov[id].blocks); }
    }
    if (s.disabled) continue;
    let html = await renderSection(id, s.type, s, `sections--${name}`);
    html = html.replace('class="shopify-section', `class="shopify-section shopify-section-group-${name}`);
    out += html;
  }
  return out;
}

// ---------- globales ----------
const GLOBALS = {
  shop: { enabled_payment_types: cfg.payment_types || [], name: cfg.shop_name, url: 'https://preview.local', domain: 'preview.local', currency: 'ARS', money_format: '${{amount_no_decimals_with_comma_separator}}', locale: 'es', enabled_currencies: [], published_locales: [], policies: [], brand: {}, metafields: {}, 'customer_accounts_enabled': false, taxes_included: true },
  request: { design_mode: false, visual_preview_mode: false, locale: { iso_code: 'es', primary: true }, page_type: 'product', path: '/products/' + P.handle, origin: 'https://preview.local', host: 'preview.local' },
  routes: { root_url: '/', cart_url: '/cart', cart_add_url: '/cart/add', cart_change_url: '/cart/change', cart_update_url: '/cart/update', search_url: '/search', predictive_search_url: '/search/suggest', account_url: '/account', account_login_url: '/account/login', collections_url: '/collections', all_products_collection_url: '/collections/all', product_recommendations_url: '/recommendations/products' },
  cart: { item_count: 0, items: [], total_price: 0, original_total_price: 0, total_discount: 0, cart_level_discount_applications: [], 'empty?': true, note: '', attributes: {}, requires_shipping: false, duties_included: false, taxes_included: true },
  localization: { available_countries: [], available_languages: [], country: { iso_code: 'AR', currency: { iso_code: 'ARS', symbol: '$' } }, language: { iso_code: 'es' } },
  template: { name: 'product', suffix: cfg.template_suffix, directory: null, toString() { return 'product.' + cfg.template_suffix; } },
  product: productBase,
  all_products: ALL,
  customer: null,
  linklists: {},
  canonical_url: 'https://preview.local/products/' + P.handle,
  page_title: P.title,
  page_description: '',
  content_for_header: '<script>window.Shopify = window.Shopify || {designMode:false, routes:{root:"/"}, currency:{active:"ARS", rate:"1.0"}, country:"AR", locale:"es"};</script>',
  powered_by_link: '',
  current_page: 1,
  'now': new Date(),
};

async function renderPage(pg) {
  const tplName = pg.template || `product.${cfg.template_suffix}`;
  const isProduct = tplName.startsWith('product');
  const ptype = pg.page_type || tplName.split('.')[0];
  GLOBALS.template = { name: ptype, suffix: tplName.split('.')[1] || null, directory: null, toString() { return tplName; } };
  GLOBALS.request = Object.assign({}, GLOBALS.request, { page_type: ptype, path: pg.path || '/' });
  GLOBALS.product = isProduct ? productBase : null;
  GLOBALS.page = pg.page || null;
  GLOBALS.page_title = pg.title || P.title;
  GLOBALS.cart = makeCart(pg.cart, pg.cart_discount);
  const dir = cfg.theme_dir ? path.join(THEME, 'templates') : path.join(PDIR, 'templates');
  const tplJson = JSON.parse(fs.readFileSync(path.join(dir, tplName + '.json'), 'utf8'));
  let main = '';
  for (const id of tplJson.order) {
    const s = tplJson.sections[id];
    if (s.disabled) continue;
    main += await renderSection(id, s.type, s, 'template--preview');
  }
  GLOBALS.content_for_layout = main;
  const layout = engine.parse(fs.readFileSync(path.join(THEME, 'layout', 'theme.liquid'), 'utf8'));
  const g = Object.assign({}, GLOBALS, { settings: themeSettings });
  let html = await engine.render(layout, g, { globals: g });
  const fontCss = ensureFonts([themeSettings.type_header_font, themeSettings.type_body_font]);
  html = html.replace('</head>', `<style>${fontCss}</style>\n<!-- Vista previa local: Dawn ${dawnVersion} + ${cfg.theme_dir || 'shopify/' + SLUG} (render.js) -->\n</head>`);
  // el módulo de eventos de Shopify viene del CDN: se cambia por un stub local (sin él, el carrito de Dawn 16 no arranca)
  html = html.replace(/<script type="module">[\s\S]*?standard-events[\s\S]*?<\/script>/, '<script>window.StandardEvents={createViewEventElement:function(B){B=B||HTMLElement;return class extends B{connectedCallback(){}disconnectedCallback(){}dispatchViewEvent(){}}}};customElements.define("collection-component",window.StandardEvents.createViewEventElement());customElements.define("product-component",window.StandardEvents.createViewEventElement());</script>');
  const file = pg.out || 'index.html';
  fs.writeFileSync(path.join(OUT, file), html);
  console.log('OK →', path.relative(REPO, path.join(OUT, file)), `(Dawn ${dawnVersion})`);
}

(async () => {
  const pages = cfg.pages || [{ out: 'index.html' }];
  for (const pg of pages) await renderPage(pg);
})().catch((e) => { console.error(e); process.exit(1); });
