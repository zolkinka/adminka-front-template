import React from 'react';
import './AppButton.css';

export interface AppButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button color variant */
  color?: 'primary' | 'secondary' | 'green' | 'red' | 'yellow';
  /** Button visual variant */
  variant?: 'filled' | 'outline' | 'text';
  /** Button size */
  size?: 'small' | 'medium' | 'large';
  /** Whether the button is disabled */
  disabled?: boolean;
  /** Button content */
  children: React.ReactNode;
  /** Custom CSS class for styling overrides */
  className?: string;
}

/** Primary UI component for user interaction */
export const AppButton = React.forwardRef<HTMLButtonElement, AppButtonProps>(({
  color = 'primary',
  variant = 'filled',
  size = 'medium',
  disabled = false,
  children,
  className = '',
  ...props
}, ref) => {
  const baseClass = 'app-button';
  const colorClass = `app-button_${color}`;
  const variantClass = `app-button_${variant}`;
  const sizeClass = `app-button_${size}`;
  const disabledClass = disabled ? 'app-button_disabled' : '';

  const classes = [
    baseClass,
    colorClass,
    variantClass,
    sizeClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
});

AppButton.displayName = 'AppButton';