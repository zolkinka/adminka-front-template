/**
 * Типы названий иконок из дизайн-системы
 * Автогенерировано на основе Figma
 */

export const ICON_NAMES = [
  'setting',
  'direction-left',
  'notification',
  'user',
  'tooth',
  'plus',
  'tooth-2',
  'filter',
  'trash',
  'search',
  'edit',
  'direction-down',
  'direction-up',
  'direction-right',
  'calendar',
  'attachment',
  'check',
  'minus',
  'zoom-out',
  'sent',
  'user-2',
  'mail',
  'call',
  'briefcase',
  'image-add',
  'logout',
  'call-2',
  'notes',
  'warning',
  'close',
  'component',
  'chat',
  'users',
  'connection',
  'users-group',
  'community',
  'briefcase-2',
  'arrow-sort',
  'printer',
  'task-add',
  'task-add-2',
  'file-add',
  'file-add-2',
  'notes-2',
  'menu-vertical',
  'zoom-in',
  'login',
  'notification-2',
  'information',
  'google',
  'yandex',
  'apple',
  'maximize',
  'dots-vertical',
] as const;

export type IconName = typeof ICON_NAMES[number];

/**
 * Проверка, является ли строка валидным именем иконки
 */
export function isValidIconName(name: string): name is IconName {
  return ICON_NAMES.includes(name as IconName);
}
