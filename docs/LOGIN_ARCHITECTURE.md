# Архитектура страницы авторизации

## Обзор

Страница авторизации реализует классический паттерн **MVC/MVVM** с использованием MobX для state management и React для UI-слоя.

---

## 1. Архитектура компонентов

```mermaid
graph TB
    subgraph "UI Layer"
        Login[Login Component<br/>pages/Login.tsx]
        Input1[AppBaseInput<br/>Email]
        Input2[AppBaseInput<br/>Password]
        Button[AppButton<br/>Submit]
        Checkbox[Remember Checkbox]
    end

    subgraph "State Layer"
        FormState[Local Form State<br/>email, password, remember]
        ValidationState[Validation State<br/>errors, touched]
        AuthStore[AuthStore<br/>MobX Store]
    end

    subgraph "Service Layer"
        API[authSignIn<br/>sdk.gen.ts]
        OpenAPIConfig[OpenAPI Config<br/>Token & Headers]
    end

    subgraph "Backend"
        AuthAPI[POST /auth/login]
    end

    Login --> Input1
    Login --> Input2
    Login --> Button
    Login --> Checkbox
    
    Login --> FormState
    Login --> ValidationState
    Login --> AuthStore
    
    AuthStore --> API
    API --> OpenAPIConfig
    OpenAPIConfig --> AuthAPI
    
    AuthStore -.-> |observer| Login
    
    style Login fill:#e3f2fd
    style AuthStore fill:#fff3e0
    style API fill:#f3e5f5
    style AuthAPI fill:#e8f5e9
```

---

## 2. Поток данных при авторизации (Sequence Diagram)

```mermaid
sequenceDiagram
    actor User
    participant UI as Login Component
    participant Form as Form State
    participant Validation as Validation Logic
    participant Store as AuthStore
    participant API as authSignIn API
    participant Backend as /auth/login
    participant Storage as sessionStorage
    participant Navigator as React Router

    User->>UI: Вводит email/password
    UI->>Form: Обновление состояния формы
    Form->>Validation: Валидация в реальном времени
    Validation-->>UI: Показать ошибки (если есть)

    User->>UI: Нажимает "Войти"
    UI->>UI: onSubmit()
    UI->>Form: Установить touched = true
    UI->>Validation: Финальная валидация
    
    alt Есть ошибки валидации
        Validation-->>UI: Ошибки валидации
        UI->>UI: focusFirstError()
        UI-->>User: Показать ошибки + фокус
    else Валидация пройдена
        UI->>Store: authStore.login(email, password)
        Store->>Store: loading = true, resetError()
        
        Store->>API: authSignIn({ body: {email, password} })
        API->>Backend: POST /auth/login
        
        alt Успешная аутентификация
            Backend-->>API: 200 OK + accessToken + user + projectUuid
            API-->>Store: Response data
            Store->>Store: Сохранить user, token, isAuthenticated=true
            Store->>Store: OpenAPI.TOKEN = accessToken
            Store->>Store: OpenAPI.HEADERS['X-Project-UUID'] = projectUuid
            Store->>Storage: Сохранить в sessionStorage
            Store->>Store: loading = false
            Store-->>UI: Успех (observer обновит UI)
            UI->>Navigator: navigate('/dashboard')
            Navigator-->>User: Редирект на дашборд
        else Ошибка аутентификации
            Backend-->>API: 401 Unauthorized / другая ошибка
            API-->>Store: ApiError
            Store->>Store: Обработка ошибки (маппинг кодов)
            Store->>Store: error = errorMessage, lastErrorCode = code
            Store->>Store: loading = false
            Store-->>UI: Ошибка (observer обновит UI)
            
            alt Ошибка INVALID_CREDENTIALS
                UI->>Form: Очистить password
                UI->>UI: Фокус на поле password
            else Другая ошибка
                UI->>UI: focusFirstError()
            end
            
            UI-->>User: Показать сообщение об ошибке
        end
    end
```

---

## 3. State Management Architecture

```mermaid
graph LR
    subgraph "AuthStore State"
        User[user: User | null]
        Token[token: string | null]
        Loading[loading: boolean]
        Error[error: string | null]
        IsAuth[isAuthenticated: boolean]
        ErrorCode[lastErrorCode: string | null]
    end

    subgraph "AuthStore Actions"
        Login[login]
        Logout[logout]
        ResetError[resetError]
        HasPermission[hasPermission]
    end

    subgraph "Computed"
        ProjectUUID[currentProjectUuid]
    end

    subgraph "Persistence"
        Session[sessionStorage<br/>- auth.accessToken<br/>- auth.user<br/>- auth.projectUuid]
    end

    Login --> User
    Login --> Token
    Login --> IsAuth
    Login --> Error
    Login --> ErrorCode
    
    Logout --> User
    Logout --> Token
    Logout --> IsAuth
    
    User --> Session
    Token --> Session
    
    User --> ProjectUUID
    User --> HasPermission
    
    style Login fill:#4caf50
    style Logout fill:#f44336
    style Session fill:#ff9800
```

---

## 4. Валидация формы

```mermaid
graph TD
    Start[Пользователь вводит данные]
    Start --> UpdateForm[Обновление form state]
    UpdateForm --> RealtimeValidation[useEffect: validate form]
    
    RealtimeValidation --> CheckEmail{Email валиден?}
    CheckEmail -->|Нет| EmailError[errors.email = сообщение]
    CheckEmail -->|Да| CheckPassword{Password валиден?}
    
    CheckPassword -->|Нет| PasswordError[errors.password = сообщение]
    CheckPassword -->|Да| NoErrors[errors = {}]
    
    EmailError --> UpdateUI[Обновить UI]
    PasswordError --> UpdateUI
    NoErrors --> UpdateUI
    
    UpdateUI --> ShowErrors{touched[field]?}
    ShowErrors -->|Да| DisplayError[Показать ошибку]
    ShowErrors -->|Нет| HideError[Скрыть ошибку]
    
    DisplayError --> ButtonState{hasErrors?}
    HideError --> ButtonState
    
    ButtonState -->|Да| DisableButton[Button disabled]
    ButtonState -->|Нет| EnableButton[Button enabled]
    
    style EmailError fill:#ffcdd2
    style PasswordError fill:#ffcdd2
    style NoErrors fill:#c8e6c9
    style DisableButton fill:#ffcdd2
    style EnableButton fill:#c8e6c9
```

### Правила валидации:
- **Email**: обязательное поле, корректный формат `/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i`
- **Password**: обязательное поле, минимальная длина (по серверу)
- **Отображение ошибок**: только после `touched[field] = true`
- **Кнопка "Войти"**: disabled если `hasErrors || !isDirty || loading`

---

## 5. Обработка ошибок

```mermaid
graph TB
    APIError[API Error Response]
    
    APIError --> CheckType{Тип ошибки}
    
    CheckType -->|ApiError| ExtractBody[Извлечь body]
    CheckType -->|Error| UseMessage[Использовать e.message]
    CheckType -->|Unknown| GenericError[Generic error message]
    
    ExtractBody --> CheckCode{Есть error/code?}
    
    CheckCode -->|Да| MapCode{Код в ERROR_MAP?}
    CheckCode -->|Нет| CheckMessage{Есть message?}
    
    MapCode -->|Да| UseMappedError[Использовать ERROR_MAP[code]]
    MapCode -->|Нет| CheckMessage
    
    CheckMessage -->|Да| ParseMessage{Содержит 'invalid credentials'?}
    CheckMessage -->|Нет| GenericError
    
    ParseMessage -->|Да| InvalidCreds[INVALID_CREDENTIALS]
    ParseMessage -->|Нет| UseServerMessage[Использовать message]
    
    InvalidCreds --> CheckAccountLock{code === ACCOUNT_LOCKED?}
    UseMappedError --> CheckAccountLock
    
    CheckAccountLock -->|Да| CheckRetry{Есть retryAfterSec?}
    CheckAccountLock -->|Нет| SetError[Установить error & lastErrorCode]
    
    CheckRetry -->|Да| CalcMinutes[Вычислить минуты]
    CheckRetry -->|Нет| SetError
    
    CalcMinutes --> CustomMessage[Кастомное сообщение с таймером]
    CustomMessage --> SetError
    
    UseServerMessage --> SetError
    UseMessage --> SetError
    GenericError --> SetError
    
    SetError --> UpdateUI[AuthStore.error & lastErrorCode обновлены]
    UpdateUI --> ObserverNotify[MobX уведомляет observers]
    ObserverNotify --> UIRenders[Login компонент ре-рендерится]
    
    UIRenders --> ShowError[Показать ошибку пользователю]
    
    ShowError --> SpecialCase{lastErrorCode === INVALID_CREDENTIALS?}
    SpecialCase -->|Да| ClearPassword[Очистить поле password + focus]
    SpecialCase -->|Нет| FocusFirstError[focusFirstError]
    
    style InvalidCreds fill:#ffcdd2
    style UseMappedError fill:#fff9c4
    style SetError fill:#ff9800
    style ShowError fill:#e3f2fd
```

### Коды ошибок:
```typescript
const ERROR_MAP = {
  INVALID_CREDENTIALS: 'Неверный email или пароль',
  ACCOUNT_LOCKED: 'Аккаунт временно заблокирован',
  TOO_MANY_ATTEMPTS: 'Слишком много попыток. Подождите.',
}
```

---

## 6. Lifecycle & Side Effects

```mermaid
graph TB
    Mount[Component Mount]
    
    Mount --> InitStore[AuthStore constructor]
    InitStore --> InitAuth[initializeAuth]
    InitAuth --> Hydrate[hydrate from sessionStorage]
    
    Hydrate --> CheckStored{Есть сохраненные данные?}
    CheckStored -->|Да| RestoreSession[Восстановить user, token, isAuthenticated]
    CheckStored -->|Нет| EmptyState[Пустое состояние]
    
    RestoreSession --> ConfigureAPI[OpenAPI.TOKEN & HEADERS]
    
    Mount --> UseEffect1[useEffect: redirect if authenticated]
    UseEffect1 --> CheckAuth{isAuthenticated?}
    CheckAuth -->|Да| Navigate[navigate to redirect param или /dashboard]
    CheckAuth -->|Нет| Stay[Остаться на странице]
    
    Mount --> UseEffect2[useEffect: handle INVALID_CREDENTIALS]
    UseEffect2 --> CheckError{error && lastErrorCode?}
    CheckError -->|INVALID_CREDENTIALS| ClearPwd[Очистить password + focus]
    CheckError -->|Другой код| NoAction[Нет действий]
    
    Mount --> UseEffect3[useEffect: realtime validation]
    UseEffect3 --> ValidateForm[Валидировать форму при изменении]
    ValidateForm --> UpdateErrors[Обновить errors state]
    
    style Mount fill:#e1bee7
    style Navigate fill:#c8e6c9
    style ClearPwd fill:#ffcdd2
    style ValidateForm fill:#b3e5fc
```

---

## 7. Component Structure (Детальная схема UI)

```mermaid
graph TD
    Root[Login Component]
    
    Root --> Container[Container Div<br/>Centered layout]
    Container --> Form[Form Element]
    
    Form --> Title[H1: 'Вход в систему']
    Form --> ErrorAlert[Error Alert<br/>conditionally rendered]
    Form --> EmailInput[AppBaseInput: Email]
    Form --> PasswordInput[AppBaseInput: Password]
    Form --> RememberBox[Remember Me Checkbox]
    Form --> SubmitButton[AppButton: Submit]
    Form --> ForgotLink[Forgot Password Link]
    
    EmailInput --> EmailProps[Props:<br/>- value<br/>- onChange<br/>- onBlur<br/>- error<br/>- type='email']
    
    PasswordInput --> PasswordProps[Props:<br/>- value<br/>- onChange<br/>- onBlur<br/>- error<br/>- type='password']
    
    SubmitButton --> ButtonProps[Props:<br/>- disabled=loading||hasErrors||!isDirty<br/>- type='submit'<br/>- color='primary']
    
    RememberBox --> CheckboxProps[Props:<br/>- checked=form.remember<br/>- onChange=handleCheckboxChange]
    
    ErrorAlert --> ErrorCondition{authStore.error?}
    ErrorCondition -->|Да| ShowError[Показать authStore.error]
    ErrorCondition -->|Нет| HideError[Скрыто]
    
    Form --> OnSubmit[onSubmit Handler]
    OnSubmit --> Prevent[preventDefault]
    Prevent --> TouchAll[setTouched all fields]
    TouchAll --> FinalValidate[Validate form]
    FinalValidate --> CheckErrors{Есть ошибки?}
    CheckErrors -->|Да| FocusError[focusFirstError]
    CheckErrors -->|Нет| CallLogin[authStore.login]
    
    style Root fill:#e3f2fd
    style Form fill:#fff3e0
    style ErrorAlert fill:#ffcdd2
    style SubmitButton fill:#c8e6c9
```

---

## 8. API Integration

```mermaid
graph LR
    subgraph "Frontend"
        Store[AuthStore]
        SDK[authSignIn<br/>sdk.gen.ts]
        Config[OpenAPI Config]
    end
    
    subgraph "Request"
        Method[POST]
        URL[/auth/login]
        Body[AuthLoginDto<br/>email: string<br/>password: string]
    end
    
    subgraph "Response Success 200"
        AccessToken[accessToken: string]
        User[user: UserResponseDto]
        ProjectUUID[projectUuid: string]
    end
    
    subgraph "Response Error 401"
        ErrorDTO[ErrorResponseDto<br/>code?: string<br/>message?: string<br/>details?: object]
    end
    
    Store -->|Вызывает| SDK
    SDK -->|Использует| Config
    Config -->|Формирует| Method
    Method --> URL
    URL --> Body
    
    Body -.->|Success| AccessToken
    Body -.->|Success| User
    Body -.->|Success| ProjectUUID
    
    Body -.->|Error| ErrorDTO
    
    AccessToken -->|Сохраняется в| Store
    User -->|Сохраняется в| Store
    ProjectUUID -->|Сохраняется в| Store
    ProjectUUID -->|Устанавливается в| Config
    
    ErrorDTO -->|Обрабатывается в| Store
    
    style SDK fill:#f3e5f5
    style AccessToken fill:#c8e6c9
    style ErrorDTO fill:#ffcdd2
```

### API Types:
```typescript
// Request
export type AuthLoginDto = {
    email: string;
    password: string;
};

// Response (Success)
export type AuthSignInResponses = {
    200: {
        accessToken: string;
        user: UserResponseDto;
        projectUuid: string;
    };
};

// Response (Error)
export type AuthSignInErrors = {
    401: ErrorResponseDto; // Неверные учетные данные
};
```

---

## 9. Интернационализация (i18n)

```mermaid
graph TD
    Dict[dict Object]
    
    Dict --> RU[ru: объект переводов]
    Dict --> EN[en: объект переводов]
    
    RU --> Keys[Ключи:<br/>- title<br/>- email<br/>- password<br/>- remember<br/>- submit<br/>- forgot<br/>- requiredEmail<br/>- invalidEmail<br/>- requiredPassword]
    
    EN --> Keys
    
    TFunc[t function]
    TFunc --> CurrentLang{Текущий язык}
    CurrentLang -->|ru| RU
    CurrentLang -->|en| EN
    
    Component[Login Component]
    Component -->|Использует| TFunc
    TFunc -->|Возвращает| Translation[Переведенная строка]
    
    style Dict fill:#fff3e0
    style TFunc fill:#e1bee7
    style Translation fill:#c8e6c9
```

**Текущая реализация**: хардкод `ru` в `t()` функции. 
**TODO**: Вынести в глобальный state (контекст или store) для динамического переключения языка.

---

## 10. Security & Best Practices

```mermaid
mindmap
    root((Security))
        Token Management
            Access Token только в памяти
            sessionStorage для восстановления сессии
            Автоматическая очистка при logout
            OpenAPI.TOKEN для всех запросов
        Password Handling
            type="password" на input
            Очистка при INVALID_CREDENTIALS
            Не логируется
            Не сохраняется в localStorage
        Session Persistence
            sessionStorage вместо localStorage
            Очистка при закрытии вкладки
            Восстановление при hydrate
        Error Messages
            Маппинг кодов на user-friendly
            Не раскрывать детали системы
            Таймер для ACCOUNT_LOCKED
        Validation
            Client-side валидация
            Email regex
            Required fields
            Realtime + final validation
        UI/UX Security
            Disabled button при loading
            Защита от двойного клика
            Focus management
            aria-labels для accessibility
```

---

## 11. Улучшения архитектуры (Roadmap)

### Приоритет 1 (Критично):
1. **Refresh Token Flow**
   - Добавить `/auth/refresh` endpoint
   - Автоматическое обновление токена
   - Хранение refresh token в httpOnly cookie

2. **Remember Me функциональность**
   - Поддержка на бэкенде
   - Увеличенный срок жизни токена
   - Сохранение в secure storage

3. **Rate Limiting UI**
   - Визуальный таймер для ACCOUNT_LOCKED
   - Прогресс-бар ожидания
   - Кнопка "Повторить" после таймера

### Приоритет 2 (Важно):
4. **Многофакторная аутентификация**
   - 2FA/OTP поддержка
   - Отдельный flow для верификации
   - QR-код для настройки

5. **Social Auth**
   - OAuth2 провайдеры (Google, GitHub, etc.)
   - Unified login flow
   - Link/unlink accounts

6. **Восстановление пароля**
   - Реализовать forgot password flow
   - Email верификация
   - Reset password страница

### Приоритет 3 (Желательно):
7. **Централизованная i18n**
   - React Context для языка
   - Динамическое переключение
   - Lazy loading переводов

8. **Аналитика и мониторинг**
   - Логирование попыток входа
   - Метрики ошибок
   - User behavior tracking

9. **Progressive Enhancement**
   - Показ пароля (toggle)
   - Автозаполнение browser credentials
   - Биометрическая аутентификация (WebAuthn)

---

## 12. Testing Strategy

```mermaid
graph TB
    subgraph "Unit Tests"
        Validation[Валидация форм]
        StoreActions[AuthStore actions]
        ErrorMapping[Маппинг ошибок]
        Helpers[Вспомогательные функции]
    end
    
    subgraph "Integration Tests"
        LoginFlow[Полный flow авторизации]
        APIIntegration[Интеграция с API]
        StoragePersistence[Сохранение в sessionStorage]
    end
    
    subgraph "E2E Tests"
        SuccessPath[Успешный вход]
        ErrorHandling[Обработка ошибок]
        Redirect[Редиректы]
        FormValidation[Валидация формы]
    end
    
    Validation --> LoginFlow
    StoreActions --> LoginFlow
    ErrorMapping --> ErrorHandling
    
    LoginFlow --> SuccessPath
    APIIntegration --> SuccessPath
    APIIntegration --> ErrorHandling
    
    style Validation fill:#e1f5fe
    style LoginFlow fill:#f3e5f5
    style SuccessPath fill:#c8e6c9
```

---

## Заключение

Текущая архитектура страницы авторизации следует best practices:

✅ **Разделение ответственности**: UI, State, Services  
✅ **Reactive State Management**: MobX observer pattern  
✅ **Type Safety**: TypeScript + generated API types  
✅ **Validation**: Client-side + realtime feedback  
✅ **Error Handling**: Централизованная обработка с маппингом  
✅ **UX**: Focus management, loading states, accessibility  
✅ **Security**: Token management, session storage, валидация  

⚠️ **Требует доработки**:
- Refresh token flow
- Remember me функциональность  
- Password recovery
- Централизованная i18n
- Unit/E2E тесты
