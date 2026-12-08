// Prevodi boje u dist/styles.css u tokene --k-xxxxxx i generiše njihove vrednosti
// za svetli i tamni režim pomoću dist/theme.js. Može da se pokreće više puta:
// nove boje upisane direktno u CSS dobijaju token, a postojeći tokeni se osvežavaju.
// Pravila za zaglavlje i podnožje zadržavaju FON boje.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const dist = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../dist');
const ctx = {};
vm.runInNewContext(fs.readFileSync(path.join(dist, 'theme.js'), 'utf8'), ctx);
const {map} = ctx.ipTheme;

const file = path.join(dist, 'styles.css');
let css = fs.readFileSync(file, 'utf8');
css = css.replace(/\n\/\* tokeni boja: generisano[\s\S]*?\/\* kraj tokena \*\/\n/, '\n');

const FON = {'var(--dark)': '#032943', 'var(--mint)': '#7cc4eb', 'var(--navy-2)': '#0b3a5c'};
const fonRule = sel => sel.split(',').every(s => /^\s*(\.top(?![\w-])|\.top-link|\.site-header|\.site-footer|\.footer-|footer|\.skip)/.test(s));
const colorRe = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b(?![-\w])/g;
const used = new Set();

const fonts = s => s
  .replace(/"Crimson Pro",\s*"Minion Pro",\s*Georgia,\s*serif|"Crimson Pro",\s*Georgia,\s*serif|"Cambria Math",\s*Georgia,\s*serif|\bGeorgia,\s*serif/g, 'var(--serif)')
  .replace(/'Segoe Print','Bradley Hand',Georgia,serif/g, 'var(--serif)')
  .replace(/"Inter",\s*system-ui,\s*-apple-system,\s*"Segoe UI",\s*sans-serif|"Inter",\s*system-ui,\s*sans-serif|Inter,\s*system-ui,\s*sans-serif|system-ui,\s*-apple-system,\s*BlinkMacSystemFont,\s*"Segoe UI",\s*sans-serif|system-ui,\s*sans-serif|\bsystem-ui\b(?=[;}])/g, 'var(--sans)')
  .replace(/ui-monospace,\s*SFMono-Regular,\s*Menlo,\s*monospace|ui-monospace,\s*monospace/g, 'var(--mono)');

function decls(sel, body) {
  if (fonRule(sel)) {
    for (const [k, v] of Object.entries(FON)) body = body.split(k).join(v);
    return fonts(body);
  }
  body = body.replace(colorRe, c => {
    if (/^white$/i.test(c)) c = '#ffffff';
    const key = c.startsWith('#') ? c.slice(1).toLowerCase()
      : 'r' + c.replace(/^rgba?\(|\)$/g, '').split(/[\s,/]+/).filter(Boolean).map(n => n.replace('.', 'p')).join('_');
    used.add(JSON.stringify([key, c]));
    return `var(--k-${key})`;
  });
  return fonts(body);
}

// jednostavan prolaz kroz blokove sa praćenjem dubine
let out = '', i = 0;
function walk(stopAtClose) {
  while (i < css.length) {
    const open = css.indexOf('{', i), close = css.indexOf('}', i);
    if (close !== -1 && (open === -1 || close < open)) {
      out += css.slice(i, close + 1); i = close + 1;
      if (stopAtClose) return;
      continue;
    }
    if (open === -1) { out += css.slice(i); i = css.length; return; }
    const head = css.slice(i, open);
    const sel = head.replace(/\/\*[\s\S]*?\*\//g, '').trim();
    if (sel.startsWith('@media') || sel.startsWith('@supports') || sel.startsWith('@layer')) {
      out += head + '{'; i = open + 1; walk(true); continue;
    }
    const end = css.indexOf('}', open);
    out += head + '{' + (sel.startsWith('@font-face') || sel.startsWith('@keyframes') ? css.slice(open + 1, end) : decls(sel, css.slice(open + 1, end))) + '}';
    i = end + 1;
  }
}
walk(false);

// već postojeći tokeni iz ranijeg prolaza
for (const m of out.matchAll(/var\(--k-([0-9a-f]{3,8}|r[0-9_p]+)\)/g)) {
  const k = m[1];
  if (![...used].some(u => JSON.parse(u)[0] === k)) {
    const c = k.startsWith('r') ? `rgba(${k.slice(1).split('_').map(n => n.replace('p', '.')).join(',')})` : '#' + k;
    used.add(JSON.stringify([k, c]));
  }
}
const tokens = [...used].map(u => JSON.parse(u)).sort();
const block = mode => tokens.map(([k, c]) => `--k-${k}:${map(c, mode)}`).join(';');
const gen = `
/* tokeni boja: generisano iz tools/paleta.mjs, ne menjati ručno */
:root{${block('light')}}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${block('dark')}}}
:root[data-theme="dark"]{${block('dark')}}
/* kraj tokena */
`;
fs.writeFileSync(file, out.trimEnd() + '\n' + gen);
console.log('tokena', tokens.length);
