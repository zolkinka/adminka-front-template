import { useCallback, useEffect, useState } from 'react';

interface UseTooltipStateParams {
  opened?: boolean;
  onOpenChange?: (o: boolean) => void;
  disabled?: boolean;
}

export function useTooltipState({ opened, onOpenChange, disabled }: UseTooltipStateParams) {
  const isControlled = opened !== undefined;
  const [internalOpen, setInternalOpen] = useState(false);
  const open = isControlled ? !!opened : internalOpen;

  const setOpen = useCallback((next: boolean) => {
    if (disabled) return;
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  }, [disabled, isControlled, onOpenChange]);

  useEffect(() => {
    if (disabled && open) setOpen(false);
  }, [disabled, open, setOpen]);

  return { open, setOpen, isControlled } as const;
}
