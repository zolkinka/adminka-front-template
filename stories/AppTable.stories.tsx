import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppTable } from '../src/components/AppTable';
import type { AppTableColumn } from '../src/components/AppTable/AppTable';

interface PersonRow {
  id: number;
  name: string;
  age: number;
  active: boolean;
  createdAt: string;
  stats: { visits: number; lastLogin: string };
}

const rows: PersonRow[] = [
  { id: 1, name: 'Иван Петров', age: 28, active: true, createdAt: '2024-03-01', stats: { visits: 123, lastLogin: '2024-08-01T12:34:00' } },
  { id: 2, name: 'Анна Смирнова', age: 34, active: false, createdAt: '2023-11-12', stats: { visits: 89, lastLogin: '2024-07-28T09:10:15' } },
  { id: 3, name: 'Павел Кузнецов', age: 41, active: true, createdAt: '2022-06-18', stats: { visits: 540, lastLogin: '2024-08-05T18:25:42' } },
  { id: 4, name: 'Мария Орлова', age: 22, active: true, createdAt: '2024-02-10', stats: { visits: 12, lastLogin: '2024-08-06T07:45:10' } },
];

const columns: AppTableColumn<PersonRow>[] = [
  { label: 'ID', field: 'id', type: 'number', width: 70, align: 'right' },
  { label: 'Имя', field: 'name', type: 'text' },
  { label: 'Возраст', field: 'age', type: 'number', width: 90, align: 'center' },
  { label: 'Активен', field: 'active', type: 'boolean', width: 90, align: 'center', render: (r) => r.active ? '✅' : '❌' },
  { label: 'Создан', field: 'createdAt', type: 'date', width: 120 },
  { label: 'Визиты', field: 'stats.visits', type: 'number', width: 100, align: 'right' },
  { label: 'Последний вход', field: 'stats.lastLogin', type: 'datetime', width: 200 },
];

const meta: Meta<typeof AppTable<PersonRow>> = {
  title: 'Components/AppTable',
  component: AppTable as any,
  args: {
    columns,
    rows,
    bordered: true,
    zebra: true,
    color: 'black'
  },
  argTypes: {
    bordered: { control: 'boolean' },
    zebra: { control: 'boolean' },
    compact: { control: 'boolean' },
    stickyHeader: { control: 'boolean' },
    color: { control: { type: 'select', options: ['black','primary','secondary','green','red','yellow'] } }
  }
};
export default meta;

 type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const ClickableRows: Story = {
  render: (args) => {
    const [clicked, setClicked] = useState<string>('—');
    return (
      <div>
        <AppTable {...args} onRowClick={(row) => setClicked(`${row.id}: ${row.name}`)} />
        <div style={{ marginTop: 12, fontSize: 14 }}>Последний клик: <strong>{clicked}</strong></div>
      </div>
    );
  }
};

export const Empty: Story = {
  args: { rows: [], columns }
};

export const CustomHeader: Story = {
  args: {
    columns: [
      { label: 'Пользователь', field: 'name', renderHeader: () => <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>👤 Имя</span> },
      { label: 'Активность', field: 'active', type: 'boolean', width: 110, align: 'center', renderHeader: () => <span>⚡ Статус</span> },
      { label: 'Дата создания', field: 'createdAt', type: 'date' },
    ],
    rows
  }
};

export const CompactSticky: Story = {
  args: {
    compact: true,
    stickyHeader: true,
    bordered: true,
    zebra: true,
    rows: [...rows, ...rows, ...rows, ...rows],
    columns
  }
};
