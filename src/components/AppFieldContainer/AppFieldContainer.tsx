import React, { type ReactNode } from 'react';
import './AppFieldContainer.css';

export interface AppFieldContainerProps {
  label?: string;
  disabled?: boolean;
  errored?: boolean;
  focused?: boolean;
  filled?: boolean;
  errorMessage?: string;
  required?: boolean;
  children: ReactNode;
  onClick?: () => void;
}

export const AppFieldContainer: React.FC<AppFieldContainerProps> = ({
  label,
  disabled = false,
  errored = false,
  focused = false,
  filled = false,
  errorMessage,
  required = false,
  children,
  onClick,
}) => {
  const containerClasses = [
    'app-field-container',
    disabled && 'app-field-container--disabled',
    errored && 'app-field-container--errored',
    focused && 'app-field-container--focused',
    filled && 'app-field-container--filled',
  ]
    .filter(Boolean)
    .join(' ');

  const labelClasses = [
    'app-field-container__label',
    (focused || filled) && 'app-field-container__label--floating',
    required && 'app-field-container__label--required',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="app-field-container-wrapper">
      <div 
        className={containerClasses}
        onClick={!disabled ? onClick : undefined}
      >
        {label && (
          <label className={labelClasses}>
            {label}
            {required && <span className="app-field-container__required">*</span>}
          </label>
        )}
        <div className="app-field-container__content">
          {children}
        </div>
      </div>
      {errorMessage && errored && (
        <div className="app-field-container__error">
          {errorMessage}
        </div>
      )}
    </div>
  );
};