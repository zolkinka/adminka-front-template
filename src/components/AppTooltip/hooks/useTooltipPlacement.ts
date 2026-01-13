import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { AppTooltipPlace } from '../types';

interface Params {
  open: boolean;
  place: AppTooltipPlace;
  title?: string;
  description?: string;
  contentNode?: any; // для пересчёта при изменении кастомного контента
  disabled?: boolean;
}

interface PositionStyle { top: number; left: number; }

const GAP = 8;

const PLACEMENT: Record<Exclude<AppTooltipPlace,'auto'>, (r: DOMRect, t: DOMRect, g:number)=>PositionStyle> = {
  top: (r,t,g)=>({ top: r.top - t.height - g, left: r.left + r.width/2 - t.width/2 }),
  'top-left': (r,t,g)=>({ top: r.top - t.height - g, left: r.left }),
  'top-right': (r,t,g)=>({ top: r.top - t.height - g, left: r.right - t.width }),
  bottom: (r,t,g)=>({ top: r.bottom + g, left: r.left + r.width/2 - t.width/2 }),
  'bottom-left': (r,_t,g)=>({ top: r.bottom + g, left: r.left }),
  'bottom-right': (r,t,g)=>({ top: r.bottom + g, left: r.right - t.width }),
  right: (r,t,g)=>({ top: r.top + r.height/2 - t.height/2, left: r.right + g }),
  'right-top': (r,_t,g)=>({ top: r.top, left: r.right + g }),
  'right-bottom': (r,t,g)=>({ top: r.bottom - t.height, left: r.right + g }),
  left: (r,t,g)=>({ top: r.top + r.height/2 - t.height/2, left: r.left - t.width - g }),
  'left-top': (r,t,g)=>({ top: r.top, left: r.left - t.width - g }),
  'left-bottom': (r,t,g)=>({ top: r.bottom - t.height, left: r.left - t.width - g }),
};

const candidatePriority: Exclude<AppTooltipPlace,'auto'>[] = [
  'top-left','top','top-right',
  'bottom-left','bottom','bottom-right',
  'right','left'
];

export function useTooltipPlacement({ open, place, title, description, contentNode }: Params) {
  const triggerRef = useRef<HTMLElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const [effectivePlace, setEffectivePlace] = useState<AppTooltipPlace>(place);
  const [style, setStyle] = useState<React.CSSProperties>({ visibility: 'hidden' });

  useEffect(() => { if (place !== 'auto') setEffectivePlace(place); }, [place]);

  const computeAuto = (triggerRect: DOMRect, tipRect: DOMRect): AppTooltipPlace => {
    const vw = window.innerWidth; const vh = window.innerHeight;
    interface Cand { place: Exclude<AppTooltipPlace,'auto'>; fits: boolean; area: number; }
    const candidates: Cand[] = [];
    for (const cand of candidatePriority) {
      const pos = PLACEMENT[cand](triggerRect, tipRect, GAP);
      const l = pos.left; const t = pos.top;
      const r = l + tipRect.width; const b = t + tipRect.height;
      const fits = l >= 4 && r <= vw - 4 && t >= 4 && b <= vh - 4;
      if (fits) return cand; // первый подходящий по приоритету
      // Иначе считаем видимую площадь
      const visibleW = Math.min(Math.max(r,0),vw) - Math.max(Math.min(l,vw),0);
      const visibleH = Math.min(Math.max(b,0),vh) - Math.max(Math.min(t,vh),0);
      const area = Math.max(0, visibleW) * Math.max(0, visibleH);
      candidates.push({ place: cand, fits, area });
    }
    candidates.sort((a,b)=> b.area - a.area);
    return candidates[0]?.place || 'top-left';
  };

  const updatePosition = useCallback(() => {
    if (!open) return;
    const trg = triggerRef.current; const tip = tooltipRef.current;
    if (!trg || !tip) return;
    const trgRect = trg.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();

    let used: AppTooltipPlace = place;
    if (place === 'auto') {
      used = computeAuto(trgRect, tipRect);
      if (used !== effectivePlace) setEffectivePlace(used);
    } else if (effectivePlace !== place) {
      used = place; setEffectivePlace(place);
    }

    const posFn = PLACEMENT[(used === 'auto' ? 'top-left' : used) as Exclude<AppTooltipPlace,'auto'>];
    const raw = posFn(trgRect, tipRect, GAP);
    const vw = window.innerWidth; const vh = window.innerHeight;
    const left = Math.min(Math.max(4, raw.left), vw - tipRect.width - 4);
    const top = Math.min(Math.max(4, raw.top), vh - tipRect.height - 4);
    setStyle(prev => ({ ...prev, left, top, visibility: 'visible' }));
  }, [open, place, effectivePlace]);

  // Пересчёт при открытии / изменении содержимого
  useLayoutEffect(() => { if (open) updatePosition(); }, [open, updatePosition, title, description, contentNode, place]);

  // Подписки scroll/resize + resizeObserver триггера
  useEffect(() => {
    if (!open) { setStyle(prev => prev.visibility === 'hidden' ? prev : { ...prev, visibility: 'hidden' }); return; }
    const handle = () => updatePosition();
    window.addEventListener('scroll', handle, true);
    window.addEventListener('resize', handle);
    const obs = new ResizeObserver(handle);
    if (triggerRef.current) obs.observe(triggerRef.current);
    return () => { window.removeEventListener('scroll', handle, true); window.removeEventListener('resize', handle); obs.disconnect(); };
  }, [open, updatePosition]);

  return { triggerRef, tooltipRef, style, effectivePlace } as const;
}