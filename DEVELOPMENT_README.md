# TMA Booking Admin - Development Template

## 🚀 Готовый шаблон для разработки

Этот проект представляет собой готовый шаблон для разработки админ-панели TMA Booking с базовой инфраструктурой.

## ✅ Что уже настроено

### Архитектура
- **MobX** - управление состоянием приложения
- **React Router** - маршрутизация
- **TypeScript** - типизация
- **class-validator** - валидация DTO
- **crm-ui** - UI библиотека

### Инфраструктура
- `AuthStore` - базовая структура для аутентификации
- `RootStore` - центральное управление stores
- `ProtectedRoute` - компонент для защищенных маршрутов
- `BaseDto` - базовый класс для валидации
- Context/Provider система для MobX

### Настройки
- TypeScript конфигурация с декораторами
- Vite конфигурация с алиасами (@/...)
- ESLint настройки
- API клиент структура

## 🛠 Быстрый старт

### 1. Установка зависимостей
```bash
yarn install
```

### 2. Запуск проекта
```bash
yarn dev
```

### 3. Генерация API клиента (опционально)
```bash
yarn generate:api-client
```

## 📁 Структура проекта

```
src/
├── components/          # React компоненты
│   └── ProtectedRoute.tsx
├── contexts/           # React contexts
│   └── StoreContext.ts
├── dto/               # DTO классы для валидации
│   └── BaseDto.ts
├── hooks/             # Кастомные хуки
│   └── useStores.ts
├── pages/             # Страницы приложения (добавить сюда)
├── providers/         # React providers
│   └── StoreProvider.tsx
├── services/          # API клиенты и сервисы
│   └── api-client/
├── stores/            # MobX stores
│   ├── AuthStore.ts
│   └── RootStore.ts
└── App.tsx           # Главный компонент
```

## 🔧 Следующие шаги

1. **Создать страницы** в папке `src/pages/`
2. **Добавить DTO классы** в папку `src/dto/`
3. **Создать новые stores** при необходимости
4. **Настроить API клиент** для работы с сервером
5. **Добавить маршруты** в `App.tsx`

## 📚 Документация

См. папку `docs/` для подробных инструкций:
- `FRONTEND_ADMIN_DEVELOPMENT.md` - общая документация
- `CRM_UI_USAGE_GUIDE.md` - использование UI библиотеки
- `MOBX_BEST_PRACTICES.md` - лучшие практики MobX
- `DTO_VALIDATION_GUIDE.md` - валидация и формы

## 🎯 Примеры использования

### Создание новой страницы
```typescript
// src/pages/ExamplePage.tsx
import { observer } from 'mobx-react-lite';
import { AppButton } from 'crm-ui';
import { useStores } from '@/hooks/useStores';

export const ExamplePage = observer(() => {
  const { authStore } = useStores();

  return (
    <div>
      <h1>Пример страницы</h1>
      <p>Пользователь: {authStore.user?.name}</p>
    </div>
  );
});
```

### Добавление маршрута
```typescript
// В App.tsx
<Route 
  path="/example" 
  element={
    <ProtectedRoute requiredPermission="example.view">
      <ExamplePage />
    </ProtectedRoute>
  } 
/>
```

### Создание DTO
```typescript
// src/dto/ExampleDto.ts
import { IsString, IsNotEmpty } from 'class-validator';
import { BaseDto } from './BaseDto';

export class ExampleDto extends BaseDto {
  @IsString({ message: 'Название должно быть строкой' })
  @IsNotEmpty({ message: 'Название обязательно' })
  name: string = '';

  constructor(dto: Partial<ExampleDto> = {}) {
    super();
    Object.assign(this, dto);
  }
}
```

## ⚠️ Важно помнить

- Всегда оборачивать компоненты в `observer()` при использовании MobX
- Использовать только существующие компоненты из `crm-ui`
- Инициализировать поля DTO значениями по умолчанию
- Использовать простые состояния React вместо DTO для форм
- Импортировать `reflect-metadata` первым в `main.tsx`