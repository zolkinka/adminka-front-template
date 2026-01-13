import React from 'react';
import { AppIcon } from '../AppIcon';
import type { IconName } from '../AppIcon/icons/types';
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
  children?: React.ReactNode;
  /** Custom CSS class for styling overrides */
  className?: string;
  /** Icon name from AppIcon */
  icon?: IconName;
  /** Icon position relative to text */
  iconSide?: 'left' | 'right' | 'center';
}

/** Primary UI component for user interaction */
export const AppButton = React.forwardRef<HTMLButtonElement, AppButtonProps>(({
  color = 'primary',
  variant = 'filled',
  size = 'medium',
  disabled = false,
  children,
  className = '',
  icon,
  iconSide = 'center',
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

  // Determine icon size based on button size
  const getIconSize = () => {
    switch (size) {
      case 'small':
        return 20;
      case 'large':
        return 28;
      case 'medium':
      default:
        return 24;
    }
  };

  // Render button content with icon
  const renderContent = () => {
    if (!icon) {
      return children;
    }

    const iconElement = (
      <AppIcon 
        icon={icon} 
        size={getIconSize()}
        className={`app-button__icon app-button__icon_${iconSide}`}
      />
    );

    if (iconSide === 'center') {
      return iconElement;
    }

    return (
      <span className="app-button__content">
        {iconSide === 'left' && iconElement}
        {children}
        {iconSide === 'right' && iconElement}
      </span>
    );
  };

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      disabled={disabled}
      {...props}
    >
      {renderContent()}
    </button>
  );
});

AppButton.displayName = 'AppButton';