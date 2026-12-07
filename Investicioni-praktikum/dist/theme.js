/* Paleta kursa. Stari CSS i grafikoni su pisani u FON plavoj, pa se svaka boja
   ovde preslikava u toplu paletu (svetli režim) ili u tamnu varijantu iste boje.
   Ista funkcija se koristi i pri generisanju styles.css i za platno u pregledaču,
   pa grafikoni i stranica uvek imaju iste nijanse. */
(function (root) {
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  function parse(str) {
    str = String(str).trim().toLowerCase();
    let m = str.match(/^#([0-9a-f]{3,8})$/);
    if (m) {
      let h = m[1];
      if (h.length === 3 || h.length === 4) h = h.split('').map(c => c + c).join('');
      const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), a];
    }
    m = str.match(/^rgba?\(([^)]+)\)$/);
    if (m) {
      const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
      return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
    }
    if (str === 'white') return [255, 255, 255, 1];
    if (str === 'black') return [0, 0, 0, 1];
    return null;
  }

  const toLin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const fromLin = c => 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

  function toOklch([r, g, b]) {
    r = toLin(r); g = toLin(g); b = toLin(b);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
    return [L, Math.hypot(A, B), (Math.atan2(B, A) * 180 / Math.PI + 360) % 360];
  }

  function fromOklch([L, C, h]) {
    // smanjujemo hromu dok boja ne stane u sRGB
    for (let i = 0; i < 30; i++) {
      const A = C * Math.cos(h * Math.PI / 180), B = C * Math.sin(h * Math.PI / 180);
      const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
      const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
      const s = (L - 0.0894841775 * A - 1.2914855480 * B) ** 3;
      const rgb = [
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
      ];
      if (rgb.every(c => c >= -0.0005 && c <= 1.0005) || C < 0.001) return rgb.map(c => clamp(Math.round(fromLin(clamp(c, 0, 1))), 0, 255));
      C *= 0.9;
    }
    return [0, 0, 0];
  }

  // linearna interpolacija kroz tačke [x, y]
  const curve = (pts, x) => {
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    }
    return pts[pts.length - 1][1];
  };

  const INK = 145, PAPER = 88, GREEN = 158, GOLD = 78;

  function mapLight([L, C, h]) {
    if (C < 0.025) {
      // neutralne sive postaju tople, a tamne prelaze u ton teksta #1A1D1A
      if (L > 0.985) return [0.993, 0.006, PAPER];
      if (L > 0.9) return [0.975 - (1 - L) * 0.3, 0.008, PAPER];
      if (L < 0.4) return [Math.max(L, 0.2), 0.008, INK];
      return [L, 0.01, PAPER];
    }
    if (h >= 185 && h <= 275) {
      // FON plava postaje tamnozelena, svetle plave postaju zelenkasti tonovi papira
      if (L > 0.88) return [L, Math.min(C, 0.03) * 0.8, 120];
      return [L * 0.95, C * 0.8, GREEN];
    }
    if (h > 150 && h < 185) {
      // mint akcenat postaje zagasito zlatna
      if (L > 0.88) return [L, Math.min(C, 0.04), GOLD + 10];
      return [Math.min(L, 0.62), Math.min(C, 0.11), GOLD];
    }
    return [L, C, h];
  }

  function mapDark(light) {
    const [L, C, h] = light;
    if (C < 0.03) {
      const D = curve([[0, 0.93], [0.3, 0.86], [0.55, 0.72], [0.75, 0.42], [0.9, 0.3], [0.96, 0.25], [1, 0.205]], L);
      return [D, Math.min(C, 0.012), h];
    }
    if (L > 0.85) return [curve([[0.85, 0.33], [1, 0.24]], L), C * 0.6, h];
    return [Math.max(0.74, 1.12 - L), C * 0.85, h];
  }

  const cache = {light: new Map(), dark: new Map()};
  const fmt = ([r, g, b], a) => a >= 1 ? '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')
    : `rgba(${r},${g},${b},${+a.toFixed(3)})`;

  // tačne vrednosti iz palete za boje koje nose osnovu stranice
  const EXACT = {
    'f5f7f9': 'faf8f3', 'f0f2f4': 'faf8f3', 'f6f4ec': 'faf8f3', 'ffffff': 'fffefb',
    '292929': '1a1d1a', '13222c': '1a1d1a', '12212b': '1a1d1a',
    '032943': '14452f', '10222f': '14452f', '0edbac': 'b68d40'
  };

  function map(color, mode = 'light') {
    const store = cache[mode];
    if (store.has(color)) return store.get(color);
    const rgba = parse(color);
    if (!rgba) { store.set(color, color); return color; }
    const hex = fmt(rgba.slice(0, 3), 1).slice(1);
    let lch = EXACT[hex] ? toOklch(parse('#' + EXACT[hex])) : mapLight(toOklch(rgba));
    if (mode === 'light' && EXACT[hex]) {
      const out = fmt(parse('#' + EXACT[hex]), rgba[3]);
      store.set(color, out);
      return out;
    }
    if (mode === 'dark') lch = mapDark(lch);
    const out = fmt(fromOklch(lch), rgba[3]);
    store.set(color, out);
    return out;
  }

  function luminance(color) {
    const [r, g, b] = parse(color);
    return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
  }
  function contrast(a, b) {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  root.ipTheme = {map, parse, contrast, toOklch, fromOklch, fmt};
})(typeof window !== 'undefined' ? window : globalThis);
