/**
 * Типы для компонента AppIcon
 */

import { ICON_COMPONENT_MAP } from './iconMap';

export type IconName = keyof typeof ICON_COMPONENT_MAP;

// Реэкспорт для удобства
export { getAvailableIcons, isColorable, getIconComponent } from './iconMap';
