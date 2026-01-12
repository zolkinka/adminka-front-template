import React from 'react';
import './AppChip.css';

export interface AppChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Chip content */
  children?: React.ReactNode;
  /** Chip content - alternative to children */
  label?: string;
  /** Chip color variant */
  color?: 'primary' | 'secondary' | 'green' | 'red' | 'yellow';
  /** Chip visual variant */
  variant?: 'filled' | 'outlined';
  /** Whether the chip is clickable */
  clickable?: boolean;
  /** Whether the chip is disabled */
  disabled?: boolean;
  /** Custom CSS class for styling overrides */
  className?: string;
  /** Click handler - only applies when clickable is true */
  onClick?: (event: React.MouseEvent<HTMLSpanElement>) => void;
}

/** UI component for displaying small blocks of information */
export const AppChip = ({
  children,
  label,
  color = 'primary',
  variant = 'filled',
  clickable = false,
  disabled = false,
  className = '',
  onClick,
  ...props
}: AppChipProps) => {
  const baseClass = 'app-chip';
  const colorClass = `app-chip_${color}`;
  const variantClass = `app-chip_${variant}`;
  const clickableClass = clickable ? 'app-chip_clickable' : '';
  const disabledClass = disabled ? 'app-chip_disabled' : '';

  const classes = [
    baseClass,
    colorClass,
    variantClass,
    clickableClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const handleClick = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (disabled || !clickable) return;
    onClick?.(event);
  };

  const content = children || label;

  return (
    <span
      className={classes}
      onClick={clickable ? handleClick : undefined}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable && !disabled ? 0 : undefined}
      onKeyDown={clickable ? (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
          e.preventDefault();
          handleClick(e as any);
        }
      } : undefined}
      {...props}
    >
      {content}
    </span>
  );
};
