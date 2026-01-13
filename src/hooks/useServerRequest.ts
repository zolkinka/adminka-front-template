import { useState, useCallback } from 'react';

/**
 * Стандартный формат ошибки с сервера
 */
export interface ServerErrorResponse {
  errorMessage: string;
  errors?: Record<string, string>;
}

/**
 * Результат выполнения запроса
 */
interface RequestResult<T> {
  success: boolean;
  data?: T;
  error?: ServerErrorResponse;
}

/**
 * Опции для хука
 */
interface UseServerRequestOptions {
  onError?: (error: ServerErrorResponse) => void;
  onSuccess?: () => void;
}

/**
 * Хук для выполнения серверных запросов с обработкой ошибок
 * 
 * Автоматически обрабатывает:
 * - Ошибки валидации (400-499)
 * - Серверные ошибки (500-599)
 * - Сетевые ошибки
 * 
 * @param options - опции для обработки успеха/ошибки
 * @returns объект с функцией execute и состояниями loading/error
 * 
 * @example
 * const { execute, loading, serverErrors } = useServerRequest({
 *   onError: (error) => showAlert(error.errorMessage),
 * });
 * 
 * const handleSubmit = async () => {
 *   const result = await execute(() => apiClient.post('/operations', data));
 *   
 *   if (result.success) {
 *     // Успех
 *   }
 * };
 */
export function useServerRequest<T = any>(options: UseServerRequestOptions = {}) {
  const [loading, setLoading] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState<string>('');

  /**
   * Выполняет запрос к серверу с обработкой ошибок
   */
  const execute = useCallback(
    async (requestFn: () => Promise<T>): Promise<RequestResult<T>> => {
      setLoading(true);
      setServerErrors({});
      setErrorMessage('');

      try {
        const data = await requestFn();
        
        setLoading(false);
        
        if (options.onSuccess) {
          options.onSuccess();
        }

        return {
          success: true,
          data,
        };
      } catch (error: any) {
        setLoading(false);

        let errorResponse: ServerErrorResponse;

        // HTTP 400-499 - ошибки клиента (валидация, доступ и т.д.)
        if (error.status >= 400 && error.status < 500) {
          errorResponse = error.data || {
            errorMessage: 'Произошла ошибка при обработке запроса',
            errors: {},
          };
        }
        // HTTP 500-599 - ошибки сервера
        else if (error.status >= 500) {
          errorResponse = {
            errorMessage: 'Произошла ошибка на сервере. Пожалуйста, повторите попытку позже',
            errors: {},
          };
        }
        // Ошибки сети (нет интернета, таймаут и т.д.)
        else {
          errorResponse = {
            errorMessage: 'Ошибка соединения. Проверьте подключение к интернету',
            errors: {},
          };
        }

        setErrorMessage(errorResponse.errorMessage);
        
        if (errorResponse.errors) {
          setServerErrors(errorResponse.errors);
        }

        if (options.onError) {
          options.onError(errorResponse);
        }

        return {
          success: false,
          error: errorResponse,
        };
      }
    },
    [options]
  );

  /**
   * Очистка ошибок
   */
  const clearErrors = useCallback(() => {
    setServerErrors({});
    setErrorMessage('');
  }, []);

  return {
    execute,
    loading,
    serverErrors,
    errorMessage,
    clearErrors,
  };
}
