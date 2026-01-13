# Storybook

В проекте настроен Storybook для разработки и документирования UI компонентов.

## Запуск Storybook

Для запуска Storybook в режиме разработки выполните:

```bash
pnpm run storybook
```

Storybook будет доступен по адресу: http://localhost:6006/

## Сборка Storybook

Для сборки статической версии Storybook выполните:

```bash
pnpm run build-storybook
```

Результат сборки будет находиться в папке `storybook-static/`

## Структура

- `stories/` - директория с историями компонентов
- `.storybook/` - конфигурация Storybook
  - `main.ts` - основная конфигурация
  - `preview.ts` - настройки превью и глобальные декораторы

## Создание историй

Истории создаются в папке `stories/` и должны иметь расширение `.stories.tsx`. 

Пример структуры истории:

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MyComponent } from '../src/components/MyComponent';

const meta: Meta<typeof MyComponent> = {
  title: 'Components/MyComponent',
  component: MyComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MyComponent>;

export const Default: Story = {
  args: {
    // props здесь
  },
};
```

## Установленные аддоны

- `@chromatic-com/storybook` - интеграция с Chromatic для визуального тестирования
- `@storybook/addon-vitest` - интеграция с Vitest для тестирования
- `@storybook/addon-a11y` - проверка доступности (accessibility)
- `@storybook/addon-docs` - автоматическая генерация документации

## CSS переменные

Проект использует CSS переменные, определенные в `src/styles/variables.css`. Эти переменные автоматически доступны во всех историях благодаря импорту в `.storybook/preview.ts`.
