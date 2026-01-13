import { useCallback, useEffect, useRef } from 'react';

interface Params {
  open: boolean;
  setOpen: (v: boolean) => void;
  openDelay: number;
  closeDelay: number;
  disabled?: boolean;
  triggerRef: React.RefObject<HTMLElement | null>;
  tooltipRef: React.RefObject<HTMLDivElement | null>;
}

export function useTooltipInteractions({
  open,
  setOpen,
  openDelay,
  closeDelay,
  disabled,
  triggerRef,
  tooltipRef,
}: Params) {
  const openTimer = useRef<number>();
  const closeTimer = useRef<number>();

  const isNode = (v: any): v is Node => !!v && typeof v === 'object' && typeof v.nodeType === 'number';
  const inside = (target: EventTarget | null | undefined, el?: HTMLElement | null) => isNode(target) && !!el && (target === el || el.contains(target));

  const clearTimers = () => {
    if (openTimer.current) { clearTimeout(openTimer.current); openTimer.current = undefined; }
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = undefined; }
  };

  const requestOpen = useCallback(() => {
    clearTimers();
    if (disabled || open) return;
    openTimer.current = window.setTimeout(() => setOpen(true), openDelay);
  }, [disabled, open, openDelay, setOpen]);

  const requestClose = useCallback((nextTarget: EventTarget | null | undefined) => {
    if (disabled) return;
    // если курсор переходит между триггером и тултипом — игнорируем
    if (inside(nextTarget, triggerRef.current) || inside(nextTarget, tooltipRef.current)) return;
    clearTimers();
    closeTimer.current = window.setTimeout(() => setOpen(false), closeDelay);
  }, [disabled, closeDelay, setOpen]);

  const handleFocus = () => { clearTimers(); if (!disabled) setOpen(true); };
  const handleBlur = () => { clearTimers(); if (!disabled) setOpen(false); };
  const handleKeyDown = (e: React.KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };

  useEffect(() => () => clearTimers(), []);

  const getTriggerProps = (element: React.ReactElement, describedBy?: string) => ({
    ref: (node: HTMLElement) => {
      (triggerRef as any).current = node;
      const original = (element as any).ref;
      if (typeof original === 'function') original(node); else if (original) original.current = node;
    },
    onMouseEnter: (e: any) => { element.props.onMouseEnter?.(e); requestOpen(); },
    onMouseLeave: (e: any) => { element.props.onMouseLeave?.(e); requestClose(e.relatedTarget); },
    onFocus: (e: any) => { element.props.onFocus?.(e); handleFocus(); },
    onBlur: (e: any) => { element.props.onBlur?.(e); handleBlur(); },
    onKeyDown: (e: any) => { element.props.onKeyDown?.(e); handleKeyDown(e); },
    'aria-describedby': open && describedBy ? describedBy : undefined,
  });

  const getTooltipProps = () => ({
    onMouseEnter: () => requestOpen(), // мгновенно удерживаем (без доп. задержки)
    onMouseLeave: (e: any) => requestClose(e.relatedTarget),
  });

  return { getTriggerProps, getTooltipProps } as const;
}