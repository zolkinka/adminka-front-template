import React, { useId, ReactNode, ReactElement } from 'react';
import { createPortal } from 'react-dom';
import './AppTooltip.css';
import { useTooltipPortal } from './hooks/useTooltipPortal';
import { useTooltipState } from './hooks/useTooltipState';
import { useTooltipPlacement } from './hooks/useTooltipPlacement';
import { useTooltipInteractions } from './hooks/useTooltipInteractions';
import type { AppTooltipPlace, AppTooltipColor } from './types';
export type { AppTooltipPlace, AppTooltipColor } from './types';

export interface AppTooltipProps {
  title: string;
  description?: string;
  arrow?: boolean;
  place?: AppTooltipPlace;
  tooltip?: ReactNode; // полный кастомный контент
  color?: AppTooltipColor;
  children: ReactNode; // триггер
  openDelay?: number;
  closeDelay?: number;
  disabled?: boolean;
  className?: string;
  opened?: boolean; // controlled
  onOpenChange?: (opened: boolean) => void;
  portalId?: string;
  zIndex?: number;
}

export const AppTooltip: React.FC<AppTooltipProps> = ({
  title,
  description,
  arrow = true,
  place = 'top',
  tooltip,
  color = 'black',
  children,
  openDelay = 150,
  closeDelay = 120,
  disabled = false,
  className,
  opened,
  onOpenChange,
  portalId = 'app-tooltips-root',
  zIndex = 2147483600,
}) => {
  const id = useId();

  // 1. Портал
  const { mounted, portalElement } = useTooltipPortal({ portalId, zIndex });

  // 2. Состояние (controlled / uncontrolled)
  const { open, setOpen } = useTooltipState({ opened, onOpenChange, disabled });

  // 3. References + вычисление позиции (auto + clamp + пересчет)
  const {
    triggerRef,
    tooltipRef,
    style,
    effectivePlace,
  } = useTooltipPlacement({ open, place, title, description, contentNode: tooltip, disabled });

  // 4. Взаимодействия (hover/focus/escape + задержки + мост между триггером и тултипом)
  const { getTriggerProps, getTooltipProps } = useTooltipInteractions({
    open,
    setOpen,
    openDelay,
    closeDelay,
    disabled,
    triggerRef,
    tooltipRef,
  });

  const content = tooltip ? tooltip : (
    <div className="app-tooltip__inner">
      <div className="app-tooltip__title">{title}</div>
      {description && <div className="app-tooltip__desc">{description}</div>}
    </div>
  );

  // Клонируем триггер чтобы добавить события и ref
  const trigger = React.isValidElement(children)
    ? React.cloneElement(children as ReactElement, {
        ...getTriggerProps(children as ReactElement, open ? `tooltip-${id}` : undefined),
      })
    : children;

  const arrowEl = arrow ? <span className="app-tooltip__arrow" data-place={effectivePlace} /> : null;

  return (
    <>
      {trigger}
      {mounted && portalElement && createPortal(
        <div
          id={`tooltip-${id}`}
          role="tooltip"
          ref={tooltipRef}
          {...getTooltipProps()}
          className={[
            'app-tooltip',
            `app-tooltip--${color}`,
            arrow && 'app-tooltip--arrow',
            `app-tooltip-place-${effectivePlace}`,
            className,
          ].filter(Boolean).join(' ')}
          style={style}
        >
          {content}
          {arrowEl}
        </div>,
        portalElement
      )}
    </>
  );
};

export default AppTooltip;