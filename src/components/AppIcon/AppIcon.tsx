import React, { CSSProperties } from 'react';
import { getIconComponent, isColorable, type IconName } from './icons/types';
import './AppIcon.css';

export interface AppIconProps {
  /** Название иконки из дизайн-системы */
  icon: IconName;
  /** Размер в пикселях (по умолчанию 24) */
  size?: number;
  /** Цвет иконки (работает только для монохромных иконок) */
  color?: string;
  /** Дополнительный CSS класс */
  className?: string;
  /** aria-label для доступности */
  ariaLabel?: string;
  /** onClick обработчик */
  onClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
}

/**
 * Компонент для отображения иконок из дизайн-системы.
 * 
 * Особенности:
 * - Использует SVG файлы из assets/icons
 * - Поддерживает перекрашивание монохромных иконок через prop `color`
 * - Цветные иконки (google, yandex, apple) не перекрашиваются
 * - Оптимизирован для использования в таблицах и больших списках
 * 
 * @example
 * ```tsx
 * <AppIcon icon="search" size={24} color="#FF0000" />
 * <AppIcon icon="google" size={32} /> // цветная иконка
 * ```
 */
export const AppIcon: React.FC<AppIconProps> = ({
  icon,
  size = 24,
  color,
  className = '',
  ariaLabel,
  onClick,
}) => {
  const IconComponent = getIconComponent(icon);
  const canBeColored = isColorable(icon);

  if (!IconComponent) {
    console.warn(`AppIcon: иконка "${icon}" не найдена`);
    return null;
  }

  const wrapperStyle: CSSProperties = {
    width: size,
    height: size,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  };

  const svgStyle: CSSProperties = {
    width: '100%',
    height: '100%',
  };

  // Применяем цвет только если иконка монохромная
  if (color && canBeColored) {
    svgStyle.color = color;
  }

  const wrapperClassName = `app-icon ${className}`.trim();

  return (
    <span
      className={wrapperClassName}
      style={wrapperStyle}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : 'true'}
      onClick={onClick}
      data-icon={icon}
    >
      <IconComponent style={svgStyle} />
    </span>
  );
};

export default AppIcon;
