// The toolbar of a table is ONE row (rule DT-23, RSM-03, RSM-04): when it is narrower than `limit` px, or the Row summary is on, the actions after the search (Advanced filter, Export, Show / hide columns)
// are ONE "More actions" button that opens the menu of those actions. A hook, not a component: the page puts `ref` on its `.tb`, shows `narrow ? more : the buttons` and renders `menu(...)` once.
// Without ResizeObserver (a test, an old browser) the buttons stay.
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { menuPos, ActionMenu, type MenuItem, type MenuPos } from '../examples/parts/ActionMenu';

export const TB_MORE_LIMIT = 760;   // the wide column of a detail page is 724px at 1440px (DT-23)

export function useToolbarMore(limit: number = TB_MORE_LIMIT) {
  const ref = useRef<HTMLDivElement>(null), [narrow, setNarrow] = useState(false), [pos, setPos] = useState<MenuPos | null>(null);
  useEffect(() => {
    const el = ref.current; if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => setNarrow(el.clientWidth > 0 && el.clientWidth < limit)); ro.observe(el); setNarrow(el.clientWidth > 0 && el.clientWidth < limit);
    return () => ro.disconnect();
  }, [limit]);
  const open = (e: MouseEvent<HTMLButtonElement>, n: number) => { if (pos) { setPos(null); return; } setPos(menuPos('tb-more', e.currentTarget, n)); };
  /** items: the same `MenuItem` as the menu of a row (key, icon, label key of the dictionary) */
  const menu = (items: readonly MenuItem[], onPick: (key: string) => void): ReactNode => (pos ? <ActionMenu pos={pos} items={items} onPick={(k) => { setPos(null); onPick(k); }} onClose={() => setPos(null)} /> : null);
  return { ref, narrow, open, menu };
}
