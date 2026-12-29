// The pages a person keeps open (rules PT-02, PT-03): which tabs there are, their names and what a close does. Kept per person for the browser session.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { WorkspaceTabsProps } from '../../design-system/components/WorkspaceTabs';
import { closeAll, closeOthers, closeTab, HOME_TAB, openTab, type WsTab } from '../../domain/workspaceTabs';
import { fill } from '../../i18n/fill';
import { usePageDirty } from '../../lib/pageDirty';
import { readJSON, writeJSON } from '../../lib/reactStorage';
import { navGroups, type NavItem } from '../nav.config';
import { prefsKeyOf, usePrefs } from '../providers/PrefsProvider';
import { ROUTES, routeKeyOf } from '../routes';
import type { PageInfo } from '../routing';

const storeKey = () => 'wstabs.' + (prefsKeyOf() ?? 'prefs').replace(/^prefs\.?/, '');
const flat = (l: readonly NavItem[]): NavItem[] => l.flatMap((i) => [i, ...flat(i.kids ?? [])]);

export function useWorkspaceTabs(page: PageInfo, admin: boolean, on: boolean) {
  const { t } = usePrefs(), dirty = usePageDirty();
  const [list, setList] = useState<WsTab[]>(() => readJSON<WsTab[]>(storeKey(), [HOME_TAB], 'session'));
  const [ask, setAsk] = useState<{ run: () => void } | null>(null);
  // one tab for a record, whatever view of it is open; the Design System is one tab for all its pages
  const key = page.route === 'design' || !page.arg ? page.route : page.route + '/' + page.arg;
  const may = (route: string) => { const d = ROUTES[route]; return !d?.admin || admin; };
  const nav = flat(navGroups().flatMap((g) => g.items));
  const name = (route: string) => { const d = ROUTES[routeKeyOf({ route } as PageInfo)]; return t(d?.titleKey ?? nav.find((n) => n.k === route)?.labelKey ?? 'nav.home'); };
  const pending = useRef<{ drop: (l: WsTab[]) => WsTab[]; from: string; to: string } | null>(null);
  useEffect(() => { if (on) writeJSON(storeKey(), list, 'session'); }, [list, on]);
  useLayoutEffect(() => {
    if (!on || !may(page.route)) return;
    if (pending.current && pending.current.from !== key && pending.current.to !== key) pending.current = null;
    const tab: WsTab = { key, href: location.hash || '#/home', route: page.route, title: '' };
    setList((l) => openTab(l, { ...tab, title: l.find((x) => x.key === key)?.title ?? '' }));
  }, [on, admin, key, page.route, page.sub]);
  // the tab of a closed page goes only when the page it led to STAYS on screen (a page that asks before it is left takes the person back)
  useEffect(() => {
    const p = pending.current;
    if (!p || p.to !== key) return undefined;
    const id = setTimeout(() => { pending.current = null; setList(p.drop); }, 200);
    return () => clearTimeout(id);
  }, [key]);
  // the name of a record page is its title (the h1), read once it is drawn
  useEffect(() => {
    if (!on || !page.arg || page.route === 'design') return undefined;
    const main = document.querySelector('.mn main'); if (!main) return undefined;
    const read = () => { const h = main.querySelector('h1')?.textContent?.trim(); if (h) setList((l) => (l.some((x) => x.key === key && x.title !== h) ? l.map((x) => (x.key === key ? { ...x, title: h } : x)) : l)); };
    read(); const o = new MutationObserver(read); o.observe(main, { childList: true, subtree: true, characterData: true });
    return () => o.disconnect();
  }, [on, key, page.route, page.arg, list.length]);
  /** `to` is the tab to go to when the current page is being closed; `drop` takes the tabs out. */
  const close = (drop: (l: WsTab[]) => WsTab[], to: WsTab | null) => {
    if (!to || to.key === key) { setList(drop); return; }
    const run = () => { pending.current = { drop, from: key, to: to.key }; window.location.hash = to.href.replace(/^#/, ''); };
    if (dirty.dirty && !dirty.guarded) setAsk({ run }); else run();
  };
  const shown = list.filter((x) => may(x.route));
  const props: WorkspaceTabsProps = {
    active: key,
    items: shown.map((x) => ({
      key: x.key, href: x.href, pinned: x.key === 'home', dirty: x.key === key && dirty.dirty,
      icon: x.key === 'home' ? 'home' : nav.find((n) => n.k === x.route)?.icon,
      label: x.key === x.route && x.route !== 'design' ? name(x.route) : x.title || name(x.route),
    })),
    text: {
      aria: t('pt.aria'), close: (n) => fill(t('pt.close'), { n }), menu: t('pt.menu'), open: fill(t('pt.open'), { n: String(shown.length) }),
      closeThis: t('pt.closeThis'), closeOthers: t('pt.closeOthers'), closeAll: t('pt.closeAll'), unsaved: t('pt.unsaved'),
    },
    onClose: (k) => { const r = closeTab(shown, k); close((l) => closeTab(l, k).list, k === key ? r.next : null); },
    onCloseOthers: () => close((l) => closeOthers(l, key), null),
    onCloseAll: () => close(closeAll, key === 'home' ? null : HOME_TAB),
  };
  return { props, ask: ask ? { ok: () => { const r = ask.run; setAsk(null); r(); }, cancel: () => setAsk(null) } : null };
}
