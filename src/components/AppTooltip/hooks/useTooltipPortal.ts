import { useEffect, useState } from 'react';

interface UseTooltipPortalParams {
  portalId: string;
  zIndex: number;
}

export function useTooltipPortal({ portalId, zIndex }: UseTooltipPortalParams) {
  const [portalElement, setPortalElement] = useState<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    let el = document.getElementById(portalId) as HTMLDivElement | null;
    if (!el) {
      el = document.createElement('div');
      el.id = portalId;
      el.style.position = 'fixed';
      el.style.inset = '0';
      el.style.pointerEvents = 'none';
      el.style.zIndex = String(zIndex);
      el.style.fontFamily = 'inherit';
      document.body.appendChild(el);
    }
    setPortalElement(el);
    setMounted(true);
  }, [portalId, zIndex]);

  return { mounted, portalElement } as const;
}
