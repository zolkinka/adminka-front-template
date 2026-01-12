import type { Meta, StoryObj } from '@storybook/react';
import { AppMdView } from '../src/components/AppMdView';

const meta: Meta<typeof AppMdView> = {
  title: 'Example/AppMdView',
  component: AppMdView,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    data: { control: 'text', description: 'Markdown строка' },
    emptyText: { control: 'text', description: 'Текст при отсутствии данных' },
    maxHeight: { control: 'text', description: 'Максимальная высота контейнера' },
    scroll: { control: 'boolean', description: 'Включить вертикальный скролл' },
  },
};
export default meta;

type Story = StoryObj<typeof meta>;

const sample = `# Заголовок

Параграф с **жирным**, *курсивом* и ~~зачёркнутым~~ текстом.

## Список
- Один\n- Два\n- Три

### Код
\`inline code\`
\n\n\`\`\`ts
function sum(a: number, b: number) {\n  return a + b;\n}\n\nconsole.log(sum(2,3));
\`\`\`

> Цитата для примера

| A | B | C |
|---|---|---|
| 1 | 2 | 3 |
| 4 | 5 | 6 |
`;

export const Default: Story = { args: { data: sample } };
export const Empty: Story = { args: { data: '', emptyText: 'Пусто' } };
export const LimitedHeight: Story = { args: { data: sample.repeat(3), maxHeight: 300 } };
export const NoScroll: Story = { args: { data: sample, scroll: false, maxHeight: 300 } };
