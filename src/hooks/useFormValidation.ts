import { useState, useEffect, useCallback } from 'react';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

type DtoConstructor<T = any> = new () => T;

/**
 * Хук для валидации форм через class-validator
 * 
 * @param formData - данные формы для валидации
 * @param DtoClass - класс DTO с декораторами class-validator
 * @param enabled - включена ли валидация (по умолчанию false до первой попытки отправки)
 * @returns объект с ошибками валидации и функцией для запуска валидации
 * 
 * @example
 * const { errors, validateForm, setValidationEnabled } = useFormValidation(formData, CreateOperationDto);
 * 
 * const handleSubmit = async () => {
 *   setValidationEnabled(true); // Включаем валидацию
 *   const result = await validateForm();
 *   
 *   if (!result.isValid) {
 *     return; // Показываем ошибки
 *   }
 *   
 *   // Отправка на сервер
 * };
 */
export function useFormValidation<T extends object>(
  formData: T,
  DtoClass: DtoConstructor<T>,
  enabled: boolean = false
) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validationEnabled, setValidationEnabled] = useState(enabled);

  /**
   * Выполняет валидацию формы
   */
  const validateForm = useCallback(async (): Promise<ValidationResult> => {
    // Преобразуем plain object в instance класса
    const dto = plainToInstance(DtoClass, formData);

    // Валидация через class-validator
    const classValidatorErrors = await validate(dto);

    // Преобразуем в Record<string, string>
    const validationErrors: Record<string, string> = {};
    
    classValidatorErrors.forEach((error) => {
      if (error.constraints) {
        // Берем первое сообщение об ошибке
        validationErrors[error.property] = Object.values(error.constraints)[0];
      }
    });

    // Кастомная валидация (если есть статический метод validate)
    if (typeof (DtoClass as any).validate === 'function') {
      const customErrors = (DtoClass as any).validate(dto);
      Object.assign(validationErrors, customErrors);
    }

    setErrors(validationErrors);

    return {
      isValid: Object.keys(validationErrors).length === 0,
      errors: validationErrors,
    };
  }, [formData, DtoClass]);

  /**
   * Автоматическая валидация при изменении formData (если включена)
   */
  useEffect(() => {
    if (validationEnabled) {
      validateForm();
    }
  }, [formData, validationEnabled, validateForm]);

  /**
   * Очистка ошибок
   */
  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  /**
   * Очистка ошибки конкретного поля
   */
  const clearFieldError = useCallback((fieldName: string) => {
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[fieldName];
      return newErrors;
    });
  }, []);

  return {
    errors,
    validateForm,
    validationEnabled,
    setValidationEnabled,
    clearErrors,
    clearFieldError,
  };
}
