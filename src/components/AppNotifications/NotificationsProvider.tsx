import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AppAlert, type AppAlertProps } from '../AppAlert';
import './Notifications.css';

export type NotificationPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

export interface ShowNotificationOptions extends Omit<AppAlertProps, 'onClose'> {
  id?: string;
  position?: NotificationPosition;
  /** Таймаут в ms. null | 0 => не закрывать автоматически */
  timeout?: number | null;
  className?: string;
}

interface InternalNotification extends Omit<ShowNotificationOptions, 'id'> {
  id: string;
  createdAt: number;
  timeout?: number | null;
  position: NotificationPosition;
}

interface NotificationsContextValue {
  show: (options: ShowNotificationOptions) => { id: string; close: () => void };
  close: (id: string) => void;
  clearAll: () => void;
  clearPosition: (position: NotificationPosition) => void;
  notifications: InternalNotification[];
}

const NotificationsContext = createContext<NotificationsContextValue | undefined>(undefined);

export interface NotificationsProviderProps {
  children: React.ReactNode;
  maxPerPosition?: number; // 0 = без лимита
  defaultPosition?: NotificationPosition;
  defaultTimeout?: number | null;
  defaultClearable?: boolean;
  /** Рендерить через portal в document.body */
  usePortal?: boolean;
  /** Пользовательский класс для корневого контейнера portal */
  portalClassName?: string;
  /** Пользовательский id для корневого контейнера portal */
  portalId?: string;
  /** z-index корневого контейнера */
  zIndex?: number;
}

const POSITIONS: NotificationPosition[] = [
  'top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'
];

export const NotificationsProvider: React.FC<NotificationsProviderProps> = ({
  children,
  maxPerPosition = 0,
  defaultPosition = 'top-right',
  defaultTimeout = 5000,
  defaultClearable = true,
  usePortal = true,
  portalClassName = 'app-notifications-root',
  portalId = 'app-notifications-root',
  zIndex = 2147483647,
}) => {
  const [notifications, setNotifications] = useState<InternalNotification[]>([]);
  const timersRef = useRef<Record<string, number>>({});
  const portalElRef = useRef<HTMLDivElement | null>(null);

  const removeTimer = (id: string) => {
    const t = timersRef.current[id];
    if (t) {
      clearTimeout(t);
      delete timersRef.current[id];
    }
  };

  const close = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    removeTimer(id);
  }, []);

  const scheduleTimeout = useCallback((n: InternalNotification) => {
    if (n.timeout && n.timeout > 0) {
      timersRef.current[n.id] = window.setTimeout(() => close(n.id), n.timeout);
    }
  }, [close]);

  const show = useCallback((options: ShowNotificationOptions) => {
    const id = options.id || `${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    const position = options.position || defaultPosition;
    const timeout = options.timeout === undefined ? defaultTimeout : options.timeout;

    setNotifications(prev => {
      let next = [...prev];
      if (maxPerPosition > 0) {
        const samePos = next.filter(p => p.position === position);
        if (samePos.length >= maxPerPosition) {
          const oldest = samePos.reduce((acc, cur) => cur.createdAt < acc.createdAt ? cur : acc, samePos[0]);
          next = next.filter(p => p.id !== oldest.id);
          removeTimer(oldest.id);
        }
      }
      next.push({
        ...options,
        id,
        position,
        createdAt: Date.now(),
        timeout,
        clearable: options.clearable !== undefined ? options.clearable : defaultClearable,
      });
      return next;
    });

    return { id, close: () => close(id) };
  }, [close, defaultPosition, defaultTimeout, maxPerPosition, defaultClearable]);

  const clearAll = useCallback(() => {
    Object.keys(timersRef.current).forEach(removeTimer);
    setNotifications([]);
  }, []);

  const clearPosition = useCallback((position: NotificationPosition) => {
    setNotifications(prev => prev.filter(n => {
      if (n.position === position) {
        removeTimer(n.id);
        return false;
      }
      return true;
    }));
  }, []);

  useEffect(() => {
    notifications.forEach(n => {
      if (!timersRef.current[n.id]) scheduleTimeout(n);
    });
    return () => {
      Object.keys(timersRef.current).forEach(removeTimer);
    };
  }, [notifications, scheduleTimeout]);

  useEffect(() => {
    if (!usePortal) return;
    if (typeof document === 'undefined') return;
    let el = document.getElementById(portalId) as HTMLDivElement | null;
    if (!el) {
      el = document.createElement('div');
      el.id = portalId;
      el.className = portalClassName;
      el.style.position = 'fixed';
      el.style.inset = '0';
      el.style.pointerEvents = 'none';
      el.style.zIndex = String(zIndex);
      document.body.appendChild(el);
    }
    portalElRef.current = el;
    return () => {
      if (portalElRef.current && portalElRef.current.childElementCount === 0) {
        // Не удаляем если вдруг кто-то еще re-use тот же id – условно
        portalElRef.current.remove();
      }
    };
  }, [usePortal, portalId, portalClassName, zIndex]);

  const value: NotificationsContextValue = {
    show,
    close,
    clearAll,
    clearPosition,
    notifications,
  };

  const stacks = POSITIONS.map(pos => {
    const stack = notifications.filter(n => n.position === pos);
    if (!stack.length) return null;
    return (
      <div key={pos} className={`app-notifications-stack app-notifications-stack--${pos}`}> {
        stack
          .sort((a,b)=> a.createdAt - b.createdAt)
          .map(n => {
            const { id, color, title, description, icon, className, disableAriaAlert, clearable } = n;
            return (
              <div key={id} className="app-notifications-stack__item">
                <AppAlert
                  color={color}
                  title={title}
                  description={description}
                  icon={icon}
                  className={className}
                  disableAriaAlert={disableAriaAlert}
                  clearable={clearable}
                  onClose={() => close(id)}
                />
              </div>
            );
          }) }
      </div>
    );
  });

  return (
    <NotificationsContext.Provider value={value}>
      {children}
      {usePortal ? (portalElRef.current ? createPortal(stacks, portalElRef.current) : null) : stacks}
    </NotificationsContext.Provider>
  );
};

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationsProvider');
  return ctx;
}