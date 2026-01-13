import type { ReactNode } from 'react';

export interface MenuItem {
  id?: string;               // Явный id (если не указан — генерируется)
  icon?: string;             // Имя иконки (mdi без префикса)
  label: string;             // Текст
  to?: string;               // Для интеграции с React Router (consumer сам оборачивает Link через renderLink)
  href?: string;             // Прямая ссылка
  onClick?(): void;          // Обработчик
  children?: MenuItem[];     // Вложенные пункты (дерево)
  disabled?: boolean;
  meta?: Record<string, unknown>; // Доп. данные
}

export interface MenuGroup {
  id?: string;
  icon?: string;
  label: string;
  children?: MenuItem[];
  collapsedByDefault?: boolean; // Сворачивание группы по умолчанию
}

export type MenuNode = MenuItem | MenuGroup; // семантически разделяем, но структура схожа

export interface AppLeftSideMenuProps {
  menuItems: MenuNode[];
  /** Текущий активный id (подсветка) */
  activeId?: string;
  /** Автоопределение active: если не задан activeId, попробуем найти совпадение по to/href с currentPath */
  currentPath?: string;
  /** Коллбек выбора */
  onSelect?(item: MenuItem): void;
  /** Коллбек раскрытия/сворачивания групп/веток */
  onToggle?(id: string, expanded: boolean): void;
  /** Изначально раскрытые id (группы/ветви) */
  defaultExpandedIds?: string[];
  /** Управляемый набор раскрытых id */
  expandedIds?: string[];
  /** Ширина в раскрытом виде */
  width?: number;
  /** Ширина в свернутом (collapsed) состоянии */
  collapsedWidth?: number;
  /** Состояние свернутости извне */
  collapsed?: boolean;
  /** Начальное состояние свернутости (неконтролируемое) */
  defaultCollapsed?: boolean;
  /** Колбек изменения свернутости */
  onCollapsedChange?(c: boolean): void;
  /** Разрешить перетекание высоты (по умолчанию занимает всю высоту экрана ниже header) */
  fullHeight?: boolean;
  /** Класс/стили */
  className?: string;
  style?: React.CSSProperties;
  /** Рендер ссылки (для интеграции с router). Если не задан — используется <a> или button */
  renderLink?: (item: MenuItem, content: ReactNode, defaultProps: React.HTMLAttributes<HTMLElement>) => ReactNode;
  /** Показать/спрятать иконки стрелок */
  showExpandIcons?: boolean;
  /** aria-label для контейнера nav */
  ariaLabel?: string;
}

export function isMenuGroup(node: MenuNode): node is MenuGroup {
  return 'children' in node && !('to' in node || 'href' in node || 'onClick' in node);
}
