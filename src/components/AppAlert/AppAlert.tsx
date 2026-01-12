import React from 'react';
import './AppAlert.css';
import { AppIcon } from '../AppIcon/AppIcon';

export type AppAlertColor = 'primary' | 'secondary' | 'red' | 'yellow' | 'green';

export interface AppAlertProps {
  color: AppAlertColor;
  title: string;
  description: string;
  icon?: string; // имя иконки без префикса
  className?: string;
  /** role=alert автоматически для red|yellow (ошибка/предупреждение). Можно отключить вручную */
  disableAriaAlert?: boolean;
  clearable?: boolean;
  onClose?: () => void;
}

const NEED_ALERT_ROLE: AppAlertColor[] = ['red', 'yellow'];

export const AppAlert: React.FC<AppAlertProps> = ({
  color,
  title,
  description,
  icon,
  className = '',
  disableAriaAlert = false,
  clearable = false,
  onClose,
}) => {
  const classes = [
    'app-alert',
    `app-alert--${color}`,
    className,
    clearable && 'app-alert--clearable'
  ].filter(Boolean).join(' ');

  const role = !disableAriaAlert && NEED_ALERT_ROLE.includes(color) ? 'alert' : undefined;

  return (
    <div className={classes} role={role} data-color={color}>
      <div className="app-alert__header">
        {icon && (
          <span className="app-alert__icon-wrapper">
            <AppIcon icon={icon} size={20} />
          </span>
        )}
        <h4 className="app-alert__title">{title}</h4>
        {clearable && (
          <button
            type="button"
            className="app-alert__close"
            aria-label="Закрыть уведомление"
            onClick={onClose}
          >
            <AppIcon icon="close" size={16} />
          </button>
        )}
      </div>
      <div className="app-alert__description">{description}</div>
    </div>
  );
};

export default AppAlert;