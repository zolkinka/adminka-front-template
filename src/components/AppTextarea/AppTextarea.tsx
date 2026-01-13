import React, { useRef, useEffect, useState, type ReactNode } from 'react';
import { AppFieldContainer, type AppFieldContainerProps } from '../AppFieldContainer';
import './AppTextarea.css';

export interface AppTextareaProps extends Omit<AppFieldContainerProps, 'children' | 'errorMessage' | 'errored'> {
  value: string;
  error?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  rows?: number;
  cols?: number;
  minRows?: number;
  maxRows?: number;
  autoResize?: boolean;
  maxLength?: number;
  rightIcon?: ReactNode;
  readOnly?: boolean;
  resize?: 'none' | 'both' | 'horizontal' | 'vertical';
}

export const AppTextarea: React.FC<AppTextareaProps> = ({
  value,
  error,
  placeholder,
  onChange,
  onFocus,
  onBlur,
  rows = 4,
  cols,
  minRows = 1,
  maxRows,
  autoResize = false,
  maxLength,
  rightIcon,
  readOnly = false,
  resize = 'vertical',
  ...fieldContainerProps
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [internalFocused, setInternalFocused] = useState(false);

  // Автоматическое изменение высоты
  const adjustHeight = () => {
    if (!autoResize || !textareaRef.current) return;

    const textarea = textareaRef.current;
    textarea.style.height = 'auto';
    
    const scrollHeight = textarea.scrollHeight;
    const lineHeight = parseInt(getComputedStyle(textarea).lineHeight, 10);
    const padding = parseInt(getComputedStyle(textarea).paddingTop, 10) + 
                   parseInt(getComputedStyle(textarea).paddingBottom, 10);
    
    let newHeight = scrollHeight;
    
    if (minRows && lineHeight) {
      const minHeight = minRows * lineHeight + padding;
      newHeight = Math.max(newHeight, minHeight);
    }
    
    if (maxRows && lineHeight) {
      const maxHeight = maxRows * lineHeight + padding;
      newHeight = Math.min(newHeight, maxHeight);
    }
    
    textarea.style.height = `${newHeight}px`;
  };

  // Эффект для автоматического изменения высоты при изменении value
  useEffect(() => {
    if (autoResize) {
      adjustHeight();
    }
  }, [value, autoResize]);

  // Эффект для установки начальной высоты
  useEffect(() => {
    if (autoResize && textareaRef.current) {
      setTimeout(() => adjustHeight(), 0);
    }
  }, [autoResize]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    
    // Проверка на максимальную длину
    if (maxLength && newValue.length > maxLength) {
      return;
    }
    
    if (onChange) {
      onChange(newValue);
    }
    
    if (autoResize) {
      setTimeout(() => adjustHeight(), 0);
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
      <div className="app-textarea__wrapper">
        <textarea
          ref={textareaRef}
          value={String(value || '')}
          placeholder={placeholder}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          rows={autoResize ? undefined : rows}
          cols={cols}
          maxLength={maxLength}
          readOnly={readOnly}
          disabled={fieldContainerProps.disabled}
          className={`app-textarea ${autoResize ? 'app-textarea--auto-resize' : ''}`}
          style={{
            resize: autoResize ? 'none' : resize,
          }}
        />
        {rightIcon && (
          <div className="app-textarea__right-icon">
            {rightIcon}
          </div>
        )}
        {maxLength && (
          <div className="app-textarea__counter">
            {value.length}/{maxLength}
          </div>
        )}
      </div>
    </AppFieldContainer>
  );
};