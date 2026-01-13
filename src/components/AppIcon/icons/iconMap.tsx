import type { SVGProps } from 'react';

// Прямой импорт всех SVG как React компонентов
import IconSetting from '/src/assets/icons/Property 1=Setting.svg?react';
import IconDirectionLeft from '/src/assets/icons/Property 1=Direction-left 01.svg?react';
import IconNotification from '/src/assets/icons/Property 1=Notification 03.svg?react';
import IconUser from '/src/assets/icons/Property 1=User.svg?react';
import IconTooth from '/src/assets/icons/Property 1=Tooth.svg?react';
import IconPlus from '/src/assets/icons/Property 1=Plus.svg?react';
import IconTooth2 from '/src/assets/icons/Property 1=tooth 2.svg?react';
import IconFilter from '/src/assets/icons/Property 1=Filter.svg?react';
import IconTrash from '/src/assets/icons/Property 1=Trash 01.svg?react';
import IconSearch from '/src/assets/icons/Property 1=Search.svg?react';
import IconEdit from '/src/assets/icons/Property 1=Edit.svg?react';
import IconDirectionDown from '/src/assets/icons/Property 1=Direction-down 01.svg?react';
import IconDirectionUp from '/src/assets/icons/Property 1=Direction-up 01.svg?react';
import IconDirectionRight from '/src/assets/icons/Property 1=Direction-right 01.svg?react';
import IconCalendar from '/src/assets/icons/Property 1=Calendar 01.svg?react';
import IconAttachment from '/src/assets/icons/Property 1=Attachment.svg?react';
import IconCheck from '/src/assets/icons/Property 1=Check.svg?react';
import IconMinus from '/src/assets/icons/Property 1=Minus.svg?react';
import IconZoomOut from '/src/assets/icons/Property 1=Zoom out.svg?react';
import IconSent from '/src/assets/icons/Property 1=Sent.svg?react';
import IconUser2 from '/src/assets/icons/Property 1=User 2.svg?react';
import IconMail from '/src/assets/icons/Property 1=Mail.svg?react';
import IconCall from '/src/assets/icons/Property 1=Call.svg?react';
import IconBriefcase from '/src/assets/icons/Property 1=Briefcase 04.svg?react';
import IconImageAdd from '/src/assets/icons/Property 1=Image-add.svg?react';
import IconLogout from '/src/assets/icons/Property 1=Logout.svg?react';
import IconCall2 from '/src/assets/icons/Property 1=Call 2.svg?react';
import IconNotes from '/src/assets/icons/Property 1=Notes.svg?react';
import IconWarning from '/src/assets/icons/Property 1=Warning.svg?react';
import IconClose from '/src/assets/icons/Property 1=Close.svg?react';
import IconComponent from '/src/assets/icons/Property 1=Component 1.svg?react';
import IconChat from '/src/assets/icons/Property 1=Chat 01.svg?react';
import IconUsers from '/src/assets/icons/Property 1=Users 01.svg?react';
import IconConnection from '/src/assets/icons/Property 1=Connection.svg?react';
import IconUsersGroup from '/src/assets/icons/Property 1=Users 0101.svg?react';
import IconCommunity from '/src/assets/icons/Property 1=Community1.svg?react';
import IconBriefcase2 from '/src/assets/icons/Property 1=Briefcase 0404.svg?react';
import IconArrowSort from '/src/assets/icons/Property 1=Arrow-sort.svg?react';
import IconPrinter from '/src/assets/icons/Property 1=Printer.svg?react';
import IconTaskAdd from '/src/assets/icons/Property 1=Task-add.svg?react';
import IconTaskAdd2 from '/src/assets/icons/Property 1=Task add1.svg?react';
import IconFileAdd from '/src/assets/icons/Property 1=File-add.svg?react';
import IconFileAdd2 from '/src/assets/icons/Property 1=File-add1.svg?react';
import IconNotes2 from '/src/assets/icons/Property 1=Notes1.svg?react';
import IconMenuVertical from '/src/assets/icons/Property 1=Menu-circle-vertical 01.svg?react';
import IconZoomIn from '/src/assets/icons/Property 1=Zoom in.svg?react';
import IconLogin from '/src/assets/icons/Property 1=Login.svg?react';
import IconNotification2 from '/src/assets/icons/Property 1=Notification 04.svg?react';
import IconInformation from '/src/assets/icons/Property 1=Information.svg?react';
import IconGoogle from '/src/assets/icons/Property 1=Google_Favicon_2025 1.svg?react';
import IconYandex from '/src/assets/icons/Property 1=Yandex_icon 1.svg?react';
import IconApple from '/src/assets/icons/Property 1=Apple_logo_black 1.svg?react';
import IconMaximize from '/src/assets/icons/Property 1=Maximize.svg?react';
import IconDotsVertical from '/src/assets/icons/Property 1=DotsSixVertical.svg?react';

// Тип для React компонента SVG
export type SvgComponent = React.FC<SVGProps<SVGSVGElement>>;

// Маппинг удобных имен на компоненты
export const ICON_COMPONENT_MAP: Record<string, SvgComponent> = {
  'setting': IconSetting,
  'direction-left': IconDirectionLeft,
  'notification': IconNotification,
  'user': IconUser,
  'tooth': IconTooth,
  'plus': IconPlus,
  'tooth-2': IconTooth2,
  'filter': IconFilter,
  'trash': IconTrash,
  'search': IconSearch,
  'edit': IconEdit,
  'direction-down': IconDirectionDown,
  'direction-up': IconDirectionUp,
  'direction-right': IconDirectionRight,
  'calendar': IconCalendar,
  'attachment': IconAttachment,
  'check': IconCheck,
  'minus': IconMinus,
  'zoom-out': IconZoomOut,
  'sent': IconSent,
  'user-2': IconUser2,
  'mail': IconMail,
  'call': IconCall,
  'briefcase': IconBriefcase,
  'image-add': IconImageAdd,
  'logout': IconLogout,
  'call-2': IconCall2,
  'notes': IconNotes,
  'warning': IconWarning,
  'close': IconClose,
  'component': IconComponent,
  'chat': IconChat,
  'users': IconUsers,
  'connection': IconConnection,
  'users-group': IconUsersGroup,
  'community': IconCommunity,
  'briefcase-2': IconBriefcase2,
  'arrow-sort': IconArrowSort,
  'printer': IconPrinter,
  'task-add': IconTaskAdd,
  'task-add-2': IconTaskAdd2,
  'file-add': IconFileAdd,
  'file-add-2': IconFileAdd2,
  'notes-2': IconNotes2,
  'menu-vertical': IconMenuVertical,
  'zoom-in': IconZoomIn,
  'login': IconLogin,
  'notification-2': IconNotification2,
  'information': IconInformation,
  'google': IconGoogle,
  'yandex': IconYandex,
  'apple': IconApple,
  'maximize': IconMaximize,
  'dots-vertical': IconDotsVertical,
};

// Список иконок, которые нельзя перекрашивать (цветные логотипы)
export const NON_COLORABLE_ICONS = new Set(['google', 'yandex', 'apple']);

// Типы названий иконок
export type IconName = keyof typeof ICON_COMPONENT_MAP;

/**
 * Получает компонент иконки по имени
 */
export function getIconComponent(name: IconName): SvgComponent | null {
  return ICON_COMPONENT_MAP[name] || null;
}

/**
 * Проверяет, можно ли перекрашивать иконку
 */
export function isColorable(name: IconName): boolean {
  return !NON_COLORABLE_ICONS.has(name);
}

/**
 * Получает список всех доступных имен иконок
 */
export function getAvailableIcons(): IconName[] {
  return Object.keys(ICON_COMPONENT_MAP) as IconName[];
}