# ТЗ: Страница Login и система авторизации

## 1. Цель
Реализовать унифицированную систему аутентификации для многоарендного (multi-tenant) приложения. Обеспечить безопасный вход пользователя в контекст `Project`, выдачу токенов, доступ к разрешениям (permissions), восстановление пароля и выход. ТЗ ориентировано на нейросеть-генератор фронтенда и подготовку e2e автотестов.

## 2. Термины
- Project: арендная область. Контекст обязателен.
- User: сущность с полями email, name, password (хэш), role.
- Role: содержит permissions: string[].
- Access Token: короткоживущий JWT (например, 15 мин).
- Refresh Token: долгоживущий, только httpOnly cookie.
- Session: пара access + refresh валидных токенов.
- Lockout: временная блокировка после серии неудачных попыток входа.

## 3. Объем (Scope)
Входит:
- UI: /login
- Обработка: вход, выход, автообновление токена, отображение ошибок
- Восстановление пароля (2 шага)
- Смена пароля авторизованным пользователем
- Загрузка текущего пользователя /auth/me
- Отображение ограничений по permissions (после логина)

Не входит:
- Регистрация пользователей
- UI управления ролями

## 4. Пользовательские сценарии
1. Успешный вход (email + password) → получение access token в памяти и refresh в cookie → редирект на /dashboard.
2. Ошибка: неверные креды → показ сообщения.
3. Много неудач → временная блокировка (например 5 попыток за 10 минут → 15 минут блок).
4. Истечение access token → фоновый refresh (silent), если refresh валиден.
5. Истечение refresh → форсированный logout.
6. Прямой переход на защищённую страницу без токенов → редирект на /login (preserve redirect URL).
7. Запрос восстановления пароля: ввод email → письмо (симуляция: в dev возвращаем код в response).
8. Сброс пароля по токену (resetToken) → новый пароль.
9. Смена пароля из профиля (старый + новый).
10. Logout → удаление refresh cookie, очистка state.
11. Пользователь без нужного permission видит скрытый или заблокированный UI (e2e проверяет отсутствие элементов).

## 5. UI: Страница /login
Компоненты:
- Логотип / название
- Поле Email (type=email)
- Поле Password (type=password, toggle visibility)
- (Опционально) Project selector: показывать ТОЛЬКО если бэкенд требует явного выбора (если user принадлежит нескольким). Иначе скрыто.
- Checkbox "Запомнить меня" (включает стратегию обновления: prolong refresh)
- Кнопка "Войти" (disabled при невалидной форме / загрузке)
- Ссылка "Забыли пароль?"
- Зона ошибок (inline над формой)
- Loader состояние

Состояния:
- pristine
- dirty + valid/invalid
- submitting
- success (быстрый редирект)
- locked (информировать о времени до разблокировки)
- rate-limited (другое сообщение)

Адаптив:
- Mobile < 480px: одна колонка
- Desktop: центрирование

Accessibility:
- ARIA labels
- keyboard nav (Tab order)
- Focus management (ошибка → фокус на первый проблемный input)

## 6. Валидация (фронт)
Email:
- required
- формат RFC-приближённый
  Password (вход):
- required
  Password (создание/смена):
- min 8
- ≥1 верхний регистр
- ≥1 цифра
- ≥1 спецсимвол (!@#$%^&* или аналог)
  Project (если отображён):
- required

Ошибки отображать человекочитаемо (e2e матч по data-testid).

## 7. API Контракты (примерные)
(Имена эндпоинтов согласовать с бэкендом, можно адаптировать.)

POST /auth/login
Body: { email: string, password: string, projectUuid?: string, remember?: boolean }
Response 200: {
accessToken: string,
expiresIn: number (сек),
user: {
uuid: string,
email: string,
name: string,
role: {
uuid: string,
name: string,
permissions: string[]
},
project: { uuid: string, name: string }
}
}
Set-Cookie: refreshToken=...; httpOnly; Secure; SameSite=Strict; Path=/auth/refresh
Errors:
- 400 VALIDATION_ERROR
- 401 INVALID_CREDENTIALS
- 423 ACCOUNT_LOCKED (payload: { retryAfterSec })
- 429 TOO_MANY_ATTEMPTS

GET /auth/me
Response 200: user + permissions (без токенов)
401 если нет access

POST /auth/refresh
Cookie: refreshToken
Response 200: { accessToken, expiresIn }
401 если refresh невалиден/просрочен

POST /auth/logout
Clears cookie
200 { success: true }

POST /auth/request-password-reset
Body: { email: string }
200 { success: true, debugCode?: string }
( debugCode только в dev )

POST /auth/reset-password
Body: { token: string, newPassword: string }
200 { success: true }

POST /auth/change-password
Auth required
Body: { currentPassword: string, newPassword: string }
200 { success: true }
401 INVALID_PASSWORD (текущий неверен)

Унифицированный формат ошибки:
{
statusCode: number,
error: string,            // MACHINE_CODE e.g. INVALID_CREDENTIALS
message: string,          // human readable
details?: Record<string, any>
}

## 8. Хранение токенов
- Access: в памяти (JS variable / state). НЕ в localStorage.
- Refresh: только httpOnly Secure cookie.
- При "remember = true" refresh TTL больше (напр. 30d vs 7d).
- Logout очищает access state и инициирует POST /auth/logout.

## 9. Автообновление токена
Механизм:
- Трекер времени истечения (expiresAt = now + expiresIn*1000)
- За 60 сек до истечения → попытка refresh (однократная синхронизация)
- При 401 на защищённый запрос → один silent refresh → повтор оригинального запроса; если вторично 401 → logout.

## 10. Обработка ролей и permissions
После login:
- Сохранить массив permissions.
- Предоставить helper `hasPermission(perm: string): boolean`.
- UI элементы с data-permission="users.edit" скрывать, если нет.
- E2E должен проверять, что при отсутствии permission элемент недоступен (отсутствует в DOM или disabled + aria-disabled=true).

## 11. Логирование (клиент)
Dev:
- console.debug для событий: LOGIN_SUCCESS, LOGIN_FAILURE, REFRESH, LOGOUT.
  Prod:
- минимально: только ошибки (провал refresh, unexpected 5xx).

## 12. Ошибки и отображение
Mapping:
- INVALID_CREDENTIALS → "Неверный email или пароль"
- ACCOUNT_LOCKED → "Аккаунт временно заблокирован. Повторите через X мин."
- TOO_MANY_ATTEMPTS → "Слишком много попыток. Подождите."
- INVALID_PASSWORD (смена) → "Текущий пароль неверен"
- TOKEN_EXPIRED (reset) → "Ссылка устарела"
- VALIDATION_ERROR → Inline подсветка полей

Область ошибок: над формой. Поля — с подписью красным.

## 13. Сброс пароля (UI)
Флоу:
1. /forgot-password — поле email, отправка → успех → экран "Проверьте почту".
2. /reset-password?token=... — форма: новый пароль + подтверждение.
3. После успеха → кнопка "Перейти ко входу".

Валидация подтверждения: newPassword === confirmPassword.

## 14. Смена пароля (авторизован)
Форма:
- currentPassword
- newPassword
- confirm
  Ошибки: INVALID_PASSWORD.

## 15. Нефункциональные требования
- Время отклика UI после submit login < 1.5s на средних сетях (эмуляция).
- Поддержка i18n (ru, en). Строки вынести в словарь (e2e может переключить локаль).
- Не показывать технические коды напрямую.
- Rate limit визуально не раскрывает существование email.

## 16. Безопасность (клиентская часть)
- Никаких паролей в логах.
- Не кэшировать страницу login в SPA history с паролем (очистка state on unmount).
- CSRF смягчается использованием httpOnly refresh + access в памяти.
- Защитить от повторных submit (кнопка disabled).
- Очистить поля пароля при ошибке INVALID_CREDENTIALS.

## 17. Data-testid (минимум)
- form: data-testid="login-form"
- email: data-testid="login-email"
- password: data-testid="login-password"
- submit: data-testid="login-submit"
- error: data-testid="login-error"
- forgot-link: data-testid="forgot-link"
- lockout: data-testid="login-lockout"
- permission-hidden sample элемент: data-testid="admin-only"

## 18. E2E Сценарии (ID → Описание)
- AUTH_001: Успешный вход валидным email/password → редирект /dashboard → запрос /auth/me.
- AUTH_002: Ошибка при неверном пароле → сообщение INVALID_CREDENTIALS, пароль очищен.
- AUTH_003: 5 неудачных попыток → ACCOUNT_LOCKED, дальнейший вход до таймера запрещён.
- AUTH_004: Авто refresh за 60 сек до истечения access (смоделировать короткий TTL).
- AUTH_005: Refresh истёк → при запросе 401 → logout → redirect /login.
- AUTH_006: Запрос восстановления пароля → страница подтверждения.
- AUTH_007: Сброс пароля валидным token → login с новым паролем успешен.
- AUTH_008: Сброс пароля с просроченным token → TOKEN_EXPIRED сообщение.
- AUTH_009: Смена пароля авторизованным пользователем → повторный вход старым паролем неуспешен.
- AUTH_010: Элемент, требующий permission (например users.edit) скрыт без нужного permission.
- AUTH_011: Перехват защищённого URL без токена → redirect /login с возвратом после успешного входа.
- AUTH_012: Logout очищает состояние и закрывает доступ к /auth/me.
- AUTH_013: Remember me увеличивает время жизни refresh (проверка cookie exp).
- AUTH_014: Валидация email (пусто/формат) и пароля (пусто) блокирует submit.
- AUTH_015: Фокус после ошибки на первом невалидном поле.

## 19. Edge Cases
- Email с верхним регистром → нормализовать в lower для запроса.
- Ввод пробелов в начале/конце → trim.
- Двойной клик по submit → один запрос.
- Потеря сети во время refresh → повтор через 5 сек (1 retry).
- Пользователь удалён/заблокирован между сессиями → следующий /auth/me → 401 → logout.

## 20. Состояние клиента (State Shape пример)
auth: {
user: { uuid, email, name, role: { permissions[] }, project },
accessToken: string,
accessExpiresAt: number (epoch ms),
isRefreshing: boolean,
permissions: string[]
}

## 21. Метрики (опционально)
- login_fail_count
- login_success_time_ms
- refresh_success/fail

## 22. Критерии готовности (DoD)
- Все e2e сценарии AUTH_001–AUTH_015 зелёные
- Локализация ru/en
- Никаких токенов в localStorage/sessionStorage
- Отсутствие открытых паролей в логах
- UI адаптивен
- Accessibility базовый (focus order, labels)

--- 
Конец ТЗ.