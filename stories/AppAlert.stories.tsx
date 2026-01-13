import type { Meta, StoryObj } from '@storybook/react';
import { AppAlert } from '../src/components/AppAlert';

const meta: Meta<typeof AppAlert> = {
  title: 'Components/AppAlert',
  component: AppAlert,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    color: { control: 'select', options: ['primary','secondary','red','yellow','green'] },
    title: { control: 'text' },
    description: { control: 'text' },
    icon: { control: 'text' },
  },
  args: {
    color: 'primary',
    title: 'Информация',
    description: 'Это базовый информационный блок. Вы можете изменить пропсы для просмотра вариантов.',
    icon: 'information',
  }
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 520 }}>
      <AppAlert color="primary" title="Информация" description="Сообщение в стиле primary." icon="information" />
      <AppAlert color="secondary" title="Справка" description="Нейтральное вторичное уведомление." icon="help-circle" />
      <AppAlert color="green" title="Успешно" description="Операция завершилась успешно." icon="check-circle" />
      <AppAlert color="yellow" title="Предупреждение" description="Есть детали, на которые стоит обратить внимание." icon="alert" />
      <AppAlert color="red" title="Ошибка" description="Произошла критическая ошибка при выполнении операции." icon="close-circle" />
    </div>
  )
};

export const WithLongDescription: Story = {
  args: {
    color: 'secondary',
    title: 'Длинное описание',
    description: 'Здесь может быть много текста.\n\nВы можете использовать переносы строк для структурирования содержимого сообщения. Это удобно для отображения нескольких пунктов или пояснений, которые помогают пользователю понять контекст уведомления.\n\nДобавьте сюда инструкции, рекомендации или дополнительную справочную информацию.',
    icon: 'text-box'
  }
};

export const WithoutIcon: Story = {
  args: {
    color: 'green',
    title: 'Без иконки',
    description: 'Иногда иконка не нужна, если смысл сообщения очевиден из текста.',
    icon: undefined
  }
};

export const Accessibility: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 520 }}>
      <AppAlert color="red" title="Ошибка" description="Это alert с role=alert (по умолчанию для red/yellow)." icon="alert-circle" />
      <AppAlert color="yellow" title="Предупреждение" description="Также имеет role=alert автоматически." icon="alert" />
      <AppAlert color="primary" title="Информация" description="Не имеет role=alert, только презентационная информация." icon="information" />
      <AppAlert color="red" title="Ошибка без aria" description="Можно отключить role=alert." icon="close-circle" disableAriaAlert />
    </div>
  )
};
