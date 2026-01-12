import React, { useRef, useEffect, useState, type ReactNode } from 'react';
import IMask, { type InputMask } from 'imask';
import { AppFieldContainer, type AppFieldContainerProps } from '../AppFieldContainer';
import './AppBaseInput.css';

export interface AppBaseInputProps extends Omit<AppFieldContainerProps, 'children' | 'errorMessage' | 'errored'> {
  value: string | number;
  mask?: string | object | RegExp;
  error?: string;
  placeholder?: string;
  onChange?: (value: string | number) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  type?: 'text' | 'email' | 'tel' | 'number' | 'password';
  rightIcon?: ReactNode;
  readOnly?: boolean;
}

export const AppBaseInput: React.FC<AppBaseInputProps> = ({
  value,
  mask,
  error,
  placeholder,
  onChange,
  onFocus,
  onBlur,
  type = 'text',
  rightIcon,
  readOnly = false,
  ...fieldContainerProps
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const maskRef = useRef<InputMask<any> | null>(null);
  const [internalFocused, setInternalFocused] = useState(false);

  // Инициализация маски
  useEffect(() => {
    if (inputRef.current && mask) {
      const instance = IMask(inputRef.current, mask as any) as unknown as InputMask<any>;

      // Обработчик изменения значения через маску
      instance.on('accept', () => {
        if (onChange) {
          onChange(instance.value);
        }
      });

      // Установка начального значения
      if (value !== undefined) {
        instance.value = String(value);
      }

      maskRef.current = instance;

      return () => {
        instance.destroy();
        if (maskRef.current === instance) {
          maskRef.current = null;
        }
      };
    }
  }, [mask]);

  // Обновление значения маски при изменении value
  useEffect(() => {
    if (maskRef.current && value !== undefined) {
      const currentValue = maskRef.current.value;
      const newValue = String(value);
      if (currentValue !== newValue) {
        maskRef.current.value = newValue;
      }
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!mask && onChange) {
      const newValue = type === 'number' ? Number(e.target.value) : e.target.value;
      onChange(newValue);
    }
  };

  const handleFocus = () => {
    setInternalFocused(true);
    if (onFocus) {
      onFocus();
    }
  };

  const handleBlur = () => {
    setInternalFocused(false);
    if (onBlur) {
      onBlur();
    }
  };

  const isFilled = value !== undefined && value !== null && String(value).length > 0;
  const isErrored = !!error;

  return (
    <AppFieldContainer
      {...fieldContainerProps}
      errorMessage={error}
      errored={isErrored}
      focused={fieldContainerProps.focused ?? internalFocused}
      filled={fieldContainerProps.filled ?? isFilled}
    >
      <div className="app-base-input__wrapper">
        <input
          ref={inputRef}
          type={type}
          value={mask ? undefined : String(value || '')}
          placeholder={placeholder}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="app-base-input"
          disabled={fieldContainerProps.disabled}
          readOnly={readOnly}
        />
        {rightIcon && (
          <div className="app-base-input__right-icon">
            {rightIcon}
          </div>
        )}
      </div>
    </AppFieldContainer>
  );
};