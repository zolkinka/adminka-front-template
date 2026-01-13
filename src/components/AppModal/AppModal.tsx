import React, { useEffect, useRef, useCallback, type ReactNode } from 'react';
import './AppModal.css';

export interface AppModalProps {
  /** Открыто ли модальное окно */
  opened: boolean;
  
  /** Заголовок модального окна */
  title?: string;
  
  /** Показывать ли крестик закрытия */
  showCloseButton?: boolean;
  
  /** Callback при закрытии модального окна */
  onClose?: () => void;
  
  /** Закрывать ли по клику на backdrop */
  closeOnBackdropClick?: boolean;
  
  /** Закрывать ли по нажатию Escape */
  closeOnEscape?: boolean;
  
  /** Слот для кастомной шапки (заменяет title и closeButton) */
  header?: ReactNode;
  
  /** Контент модального окна */
  children?: ReactNode;
  
  /** Слот для футера */
  footer?: ReactNode;
  
  /** Дополнительный CSS класс */
  className?: string;
  
  /** Ширина модального окна */
  width?: string | number;
  
  /** Максимальная высота контента (для скролла) */
  maxHeight?: string | number;
}

export const AppModal: React.FC<AppModalProps> = ({
  opened,
  title,
  showCloseButton = false,
  onClose,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  header,
  children,
  footer,
  className = '',
  width = '375px',
  maxHeight,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Focus trap
  const trapFocus = useCallback((e: KeyboardEvent) => {
    if (!opened || !modalRef.current) return;

    const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    }
  }, [opened]);

  // Закрытие по Escape
  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (closeOnEscape && e.key === 'Escape' && opened) {
      onClose?.();
    }
  }, [closeOnEscape, opened, onClose]);

  // Клик по backdrop
  const handleBackdropClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnBackdropClick && e.target === backdropRef.current) {
      onClose?.();
    }
  }, [closeOnBackdropClick, onClose]);

  // Управление фокусом
  useEffect(() => {
    if (opened) {
      // Сохраняем текущий активный элемент
      previousActiveElement.current = document.activeElement as HTMLElement;
      
      // Блокируем скролл body
      document.body.style.overflow = 'hidden';
      
      // Фокусируем первый элемент в модалке
      setTimeout(() => {
        const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements && focusableElements.length > 0) {
          focusableElements[0]?.focus();
        }
      }, 0);
    } else {
      // Восстанавливаем скролл
      document.body.style.overflow = '';
      
      // Возвращаем фокус
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [opened]);

  // Обработчики клавиатуры
  useEffect(() => {
    if (opened) {
      document.addEventListener('keydown', trapFocus);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', trapFocus);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [opened, trapFocus, handleEscape]);

  if (!opened) return null;

  const modalStyle: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
  };

  const contentStyle: React.CSSProperties = maxHeight
    ? {
        maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight,
      }
    : {};

  return (
    <div
      ref={backdropRef}
      className="app-modal-backdrop"
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className={`app-modal ${className}`}
        style={modalStyle}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        {/* Шапка */}
        {header ? (
          <div className="app-modal__header app-modal__header--custom">
            {header}
          </div>
        ) : (
          <div className="app-modal__header">
            {title && (
              <h2 id="modal-title" className="app-modal__title">
                {title}
              </h2>
            )}
            {showCloseButton && (
              <button
                type="button"
                className="app-modal__close-button"
                onClick={onClose}
                aria-label="Закрыть"
              >
                ×
              </button>
            )}
          </div>
        )}

        {/* Контент */}
        <div className="app-modal__content" style={contentStyle}>
          {children}
        </div>

        {/* Футер */}
        {footer && <div className="app-modal__footer">{footer}</div>}
      </div>
    </div>
  );
};

AppModal.displayName = 'AppModal';
