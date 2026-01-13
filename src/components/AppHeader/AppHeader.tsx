import React, { useCallback, useState } from 'react';
import './AppHeader.css';
import { AppIcon } from '../AppIcon';

export type AppHeaderColor = 'primary' | 'secondary' | 'green' | 'red' | 'yellow' | 'black';
export type AppHeaderType = 'filled' | 'outline';

export interface AppHeaderProps {
  color?: AppHeaderColor;
  type?: AppHeaderType;
  left?: React.ReactNode;
  center?: React.ReactNode;
  right?: React.ReactNode;
  /** Показывать ли кнопку меню (по умолчанию true) */
  showMenuToggle?: boolean;
  /** Контролируемое состояние открытия меню */
  menuOpen?: boolean;
  /** Начальное состояние (если не контролируется) */
  defaultMenuOpen?: boolean;
  /** Колбек при переключении */
  onMenuToggle?(open: boolean): void;
  /** Делает header закрепленным сверху */
  sticky?: boolean;
  className?: string;
  style?: React.CSSProperties;
  /** Высота в px (по умолчанию 56) */
  height?: number;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  color = 'primary',
  type = 'filled',
  left,
  center,
  right,
  showMenuToggle = true,
  menuOpen,
  defaultMenuOpen = false,
  onMenuToggle,
  sticky = true,
  className = '',
  style,
  height = 56,
}) => {
  const isControlled = menuOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultMenuOpen);
  const open = isControlled ? !!menuOpen : internalOpen;

  const toggle = useCallback(() => {
    const next = !open;
    if (!isControlled) setInternalOpen(next);
    onMenuToggle?.(next);
  }, [open, isControlled, onMenuToggle]);

  const classes = [
    'app-header',
    `app-header--${type}`,
    `app-header--color-${color}`,
    sticky && 'app-header--sticky',
    open && 'app-header--menu-open',
    className,
  ].filter(Boolean).join(' ');

  const renderLeft = () => {
    if (left) return left;
    if (!showMenuToggle) return null;
    return (
      <button
        type="button"
        className="app-header__menu-btn"
        aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        onClick={toggle}
      >
        <AppIcon icon={open ? 'close' : 'menu'} size={22} />
      </button>
    );
  };

  return (
    <header
      className={classes}
      style={{ '--app-header-height': `${height}px`, ...style } as React.CSSProperties}
    >
      <div className="app-header__section app-header__section--left">{renderLeft()}</div>
      <div className="app-header__section app-header__section--center">{center}</div>
      <div className="app-header__section app-header__section--right">{right}</div>
    </header>
  );
};

export default AppHeader;
