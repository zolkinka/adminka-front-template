import React, { useMemo, useEffect } from 'react';
import './AppIcon.css';
import { getIconProviderConfig, ensureProviderStyles } from './providers';

export interface AppIconProps {
  /** Название иконки без префикса (например: "search", а не "mdi-search") */
  icon: string;
  /** Размер в пикселях */
  size?: number;
  /** Цвет иконки (css color) */
  color?: string;
  /** Дополнительный css класс */
  className?: string;
  /** Имя провайдера (на будущее). Сейчас поддерживается только 'mdi' */
  provider?: string;
  /** aria-label для доступности. Если не указано добавляется aria-hidden */
  ariaLabel?: string;
}

/**
 * Универсальный компонент иконки. Текущая реализация использует webfont Material Design Icons (MDI).
 * Реализация абстрагирована через слой провайдера для будущей замены/добавления паков.
 */
export const AppIcon: React.FC<AppIconProps> = ({
  icon,
  size,
  color,
  className = '',
  provider = 'mdi',
  ariaLabel,
}) => {
  const providerConfig = getIconProviderConfig(provider);

  useEffect(() => {
    ensureProviderStyles(provider);
  }, [provider]);

  const fullClassName = useMemo(() => {
    const base = ['app-icon', `app-icon--${provider}`, providerConfig.baseClass];
    if (icon) base.push(`${providerConfig.prefix}-${icon}`); // например mdi mdi-search
    if (className) base.push(className);
    return base.filter(Boolean).join(' ');
  }, [provider, providerConfig, icon, className]);

  const style: React.CSSProperties = {};
  if (size) style.fontSize = `${size}px`;
  if (color) style.color = color;

  return (
    <i
      className={fullClassName}
      style={style}
      data-icon={icon}
      data-provider={provider}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : 'true'}
    />
  );
};

export default AppIcon;