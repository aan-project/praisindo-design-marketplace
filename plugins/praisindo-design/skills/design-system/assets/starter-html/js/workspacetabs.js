// The pages a person keeps open (rules PT-01 to PT-03): a bar of links at the top of the main column, Home first, 8 at most, kept per person for the browser session.
// The pages of this starter keep no unsaved input, so no tab has the dot of PT-03: a product whose forms do must add the dot and ask before the tab of such a page closes.
import { NAV, ROUTE_META } from './nav.config.js';
import { session } from './session.js';
import { fill } from './i18n.js';
import { esc, icon, button } from './ui.js';

const MAX = 8, HOME = { key: 'home', href: '#/home', route: 'home', title: '' };
const storeKey = () => 'wstabs.' + String(session.email || session.name || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_');
const load = () => { try { const l = JSON.parse(sessionStorage.getItem(storeKey()) || '[]'); return Array.isArray(l) && l.length ? l : [HOME]; } catch { return [HOME]; } };
const save = (l) => { try { sessionStorage.setItem(storeKey(), JSON.stringify(l)); } catch { /* ignore */ } };
const flat = (l) => l.flatMap((i) => [i, ...flat(i.kids || [])]);
const entry = (route) => flat(NAV.flatMap((g) => g.items)).find((n) => n.k === route);

function open(list, tab) {
  const l = list.some((x) => x.key === 'home') ? [...list] : [HOME, ...list], i = l.findIndex((x) => x.key === tab.key);
  if (i >= 0) l[i] = tab; else l.push(tab);
  while (l.length > MAX) l.splice(l.findIndex((x) => x.key !== 'home' && x.key !== tab.key), 1);
  return l;
}

let ctx = null, menuOpen = false;
export function renderTabs(next) {
  ctx = next;
  const { mn, on, page, key: route, t } = ctx;
  let bar = mn.querySelector('.wst');
  if (!on) { bar?.remove(); return; }
  const key = route === 'design' || !page.arg ? page.route : page.route + '/' + page.arg;
  let list = load();
  if (ctx.allowed(route)) { list = open(list, { key, href: location.hash || '#/home', route, title: list.find((x) => x.key === key)?.title || '' }); save(list); }
  if (!bar) { bar = document.createElement('nav'); bar.className = 'wst'; bar.addEventListener('click', onClick); mn.querySelector('main').before(bar); }
  const items = list.filter((x) => ctx.allowed(x.route));
  const name = (x) => (x.key === x.route && x.route !== 'design' ? '' : x.title) || t(ROUTE_META[x.route]?.titleKey || entry(x.route)?.labelKey || 'nav.home');
  const ic = (x) => { const n = x.key === 'home' ? 'home' : entry(x.route)?.icon; return n ? icon(n) : ''; };
  const act = (a, label, ico, off) => `<button type="button" role="menuitem" class="btn b-transparent i-neutral s-md" data-wst="${a}"${off ? ' disabled' : ''}>${icon(ico)}${esc(label)}</button>`;
  bar.setAttribute('aria-label', t('pt.aria'));
  bar.innerHTML = `<ul class="wst-l">${items.map((x) => `<li class="wst-i${x.key === key ? ' on' : ''}${x.key === 'home' ? ' pin' : ''}"><a class="wst-a" href="${esc(x.href)}"${x.key === key ? ' aria-current="page"' : ''} title="${esc(name(x))}">${ic(x)}<span class="wst-t">${esc(name(x))}</span></a>${x.key === 'home' ? '' : button({ icon: 'close', type: 'transparent', intent: 'neutral', size: 'sm', aria: fill(t('pt.close'), { n: name(x) }), attrs: `data-wst="one" data-key="${esc(x.key)}"` })}</li>`).join('')}</ul>`
    + `<div class="wst-m">${button({ icon: 'more_horiz', type: 'transparent', intent: 'neutral', aria: t('pt.menu'), attrs: `data-wst="menu" aria-expanded="${menuOpen}"` })}${menuOpen ? `<div class="upop-scrim" aria-hidden="true" data-wst="menu"></div><div class="pop wst-pop" role="menu" aria-label="${esc(t('pt.menu'))}"><div class="wst-cap" role="presentation">${esc(fill(t('pt.open'), { n: items.length }))}</div>${items.map((x) => `<a role="menuitem" class="btn b-transparent i-${x.key === key ? 'brand' : 'neutral'} s-md" href="${esc(x.href)}" data-wst="go">${ic(x)}<span class="wst-t">${esc(name(x))}</span></a>`).join('')}<hr>${act('this', t('pt.closeThis'), 'close', key === 'home')}${act('others', t('pt.closeOthers'), 'tab_unselected', !items.some((x) => x.key !== 'home' && x.key !== key))}${act('all', t('pt.closeAll'), 'clear_all', items.every((x) => x.key === 'home'))}</div>` : ''}</div>`;
  const ul = bar.querySelector('ul'), cur = ul.querySelector('[aria-current="page"]')?.parentElement;
  if (cur) { const u = ul.getBoundingClientRect(), r = cur.getBoundingClientRect(); if (r.left < u.left) ul.scrollLeft -= u.left - r.left; else if (r.right > u.right) ul.scrollLeft += r.right - u.right; }
  if (ctx.page.arg) requestAnimationFrame(() => { const h = mn.querySelector('main h1')?.textContent?.trim(), l = load(), x = l.find((i) => i.key === key); if (h && x && x.title !== h) { x.title = h; save(l); renderTabs(ctx); } });
}

function onClick(e) {
  const el = e.target.closest('[data-wst]'); if (!el) return;
  const a = el.dataset.wst;
  if (a === 'menu') { menuOpen = !menuOpen; renderTabs(ctx); return; }
  menuOpen = false;
  if (a === 'go') { renderTabs(ctx); return; }
  const list = load(), cur = ctx.mn.querySelector('.wst [aria-current="page"]')?.getAttribute('href');
  const here = list.find((x) => x.href === cur), k = a === 'one' ? el.dataset.key : here?.key;
  let next = list, to = null;
  if (a === 'one' || a === 'this') { const i = list.findIndex((x) => x.key === k); next = list.filter((x) => x.key !== k); if (k === here?.key) to = list[i + 1] || list[i - 1] || HOME; }
  if (a === 'others') next = list.filter((x) => x.key === 'home' || x.key === here?.key);
  if (a === 'all') { next = list.filter((x) => x.key === 'home'); if (here && here.key !== 'home') to = HOME; }
  save(next);
  if (to) location.hash = to.href.replace(/^#/, ''); else renderTabs(ctx);
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) { menuOpen = false; renderTabs(ctx); } });
