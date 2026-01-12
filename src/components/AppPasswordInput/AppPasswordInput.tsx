import React, { useCallback, useMemo } from 'react';
import { AppBaseInput, type AppBaseInputProps } from '../AppBaseInput';
import './AppPasswordInput.css';

export interface AppPasswordInputProps extends Omit<AppBaseInputProps, 'type'> {
  /** Минимальная длина пароля */
  minLength?: number;
  /** Максимальная длина пароля */
  maxLength?: number;
  /** Показывать ли требования к паролю */
  showRequirements?: boolean;
  /** Кастомные правила валидации */
  customValidation?: {
    /** Требовать цифры */
    requireNumbers?: boolean;
    /** Требовать заглавные буквы */
    requireUppercase?: boolean;
    /** Требовать строчные буквы */
    requireLowercase?: boolean;
    /** Требовать специальные символы */
    requireSpecialChars?: boolean;
  };
}

interface ValidationError {
  type: 'minLength' | 'maxLength' | 'numbers' | 'uppercase' | 'lowercase' | 'specialChars';
  message: string;
}

export const AppPasswordInput: React.FC<AppPasswordInputProps> = ({
  value,
  minLength,
  maxLength,
  showRequirements = false,
  customValidation,
  onChange,
  error: externalError,
  ...baseInputProps
}) => {
  // Валидация пароля
  const validationErrors = useMemo((): ValidationError[] => {
    const errors: ValidationError[] = [];
    const password = String(value || '');

    // Проверка минимальной длины
    if (minLength && password.length > 0 && password.length < minLength) {
      errors.push({
        type: 'minLength',
        message: `Минимум ${minLength} символов`,
      });
    }

    // Проверка максимальной длины
    if (maxLength && password.length > maxLength) {
      errors.push({
        type: 'maxLength',
        message: `Максимум ${maxLength} символов`,
      });
    }

    // Кастомные правила валидации
    if (customValidation && password.length > 0) {
      if (customValidation.requireNumbers && !/\d/.test(password)) {
        errors.push({
          type: 'numbers',
          message: 'Должен содержать цифры',
        });
      }

      if (customValidation.requireUppercase && !/[A-Z]/.test(password)) {
        errors.push({
          type: 'uppercase',
          message: 'Должен содержать заглавные буквы',
        });
      }

      if (customValidation.requireLowercase && !/[a-z]/.test(password)) {
        errors.push({
          type: 'lowercase',
          message: 'Должен содержать строчные буквы',
        });
      }

      if (customValidation.requireSpecialChars && !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        errors.push({
          type: 'specialChars',
          message: 'Должен содержать специальные символы',
        });
      }
    }

    return errors;
  }, [value, minLength, maxLength, customValidation]);

  // Определяем финальную ошибку для отображения
  const finalError = useMemo(() => {
    if (externalError) return externalError;
    if (validationErrors.length > 0) {
      return validationErrors[0].message;
    }
    return undefined;
  }, [externalError, validationErrors]);

  // Определяем силу пароля для визуального отображения
  const passwordStrength = useMemo(() => {
    const password = String(value || '');
    if (password.length === 0) return null;

    let score = 0;
    let maxScore = 0;

    // Длина
    if (minLength) {
      maxScore += 1;
      if (password.length >= minLength) score += 1;
    }

    // Кастомные правила
    if (customValidation) {
      if (customValidation.requireNumbers) {
        maxScore += 1;
        if (/\d/.test(password)) score += 1;
      }
      if (customValidation.requireUppercase) {
        maxScore += 1;
        if (/[A-Z]/.test(password)) score += 1;
      }
      if (customValidation.requireLowercase) {
        maxScore += 1;
        if (/[a-z]/.test(password)) score += 1;
      }
      if (customValidation.requireSpecialChars) {
        maxScore += 1;
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) score += 1;
      }
    }

    if (maxScore === 0) return null;

    const percentage = (score / maxScore) * 100;
    
    if (percentage < 50) return 'weak';
    if (percentage < 80) return 'medium';
    return 'strong';
  }, [value, minLength, customValidation]);

  const handleChange = useCallback((newValue: string | number) => {
    onChange?.(newValue);
  }, [onChange]);

  return (
    <div className="app-password-input">
      <AppBaseInput
        {...baseInputProps}
        type="password"
        value={value}
        error={finalError}
        onChange={handleChange}
      />
      
      {/* Индикатор силы пароля */}
      {passwordStrength && (
        <div className="app-password-input__strength">
          <div className="app-password-input__strength-bar">
            <div 
              className={`app-password-input__strength-fill app-password-input__strength-fill--${passwordStrength}`}
            />
          </div>
          <span className={`app-password-input__strength-text app-password-input__strength-text--${passwordStrength}`}>
            {passwordStrength === 'weak' && 'Слабый'}
            {passwordStrength === 'medium' && 'Средний'}
            {passwordStrength === 'strong' && 'Сильный'}
          </span>
        </div>
      )}

      {/* Требования к паролю */}
      {showRequirements && (
        <div className="app-password-input__requirements">
          <div className="app-password-input__requirements-title">Требования к паролю:</div>
          <ul className="app-password-input__requirements-list">
            {minLength && (
              <li className={`app-password-input__requirement ${
                String(value || '').length >= minLength ? 'app-password-input__requirement--valid' : ''
              }`}>
                Минимум {minLength} символов
              </li>
            )}
            {customValidation?.requireNumbers && (
              <li className={`app-password-input__requirement ${
                /\d/.test(String(value || '')) ? 'app-password-input__requirement--valid' : ''
              }`}>
                Содержит цифры
              </li>
            )}
            {customValidation?.requireUppercase && (
              <li className={`app-password-input__requirement ${
                /[A-Z]/.test(String(value || '')) ? 'app-password-input__requirement--valid' : ''
              }`}>
                Содержит заглавные буквы
              </li>
            )}
            {customValidation?.requireLowercase && (
              <li className={`app-password-input__requirement ${
                /[a-z]/.test(String(value || '')) ? 'app-password-input__requirement--valid' : ''
              }`}>
                Содержит строчные буквы
              </li>
            )}
            {customValidation?.requireSpecialChars && (
              <li className={`app-password-input__requirement ${
                /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(String(value || '')) ? 'app-password-input__requirement--valid' : ''
              }`}>
                Содержит специальные символы
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};