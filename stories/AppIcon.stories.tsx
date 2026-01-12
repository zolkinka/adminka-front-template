import type { Meta, StoryObj } from '@storybook/react';
import { AppIcon } from '../src/components/AppIcon/AppIcon';

const meta: Meta<typeof AppIcon> = {
  title: 'Components/AppIcon',
  component: AppIcon,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    icon: { control: 'text' },
    size: { control: { type: 'number', min: 8, max: 128, step: 1 } },
    color: { control: 'color' },
    provider: { control: 'text' },
  },
  args: {
    icon: 'magnify',
    size: 32,
  },
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <AppIcon icon="magnify" size={16} />
      <AppIcon icon="magnify" size={24} />
      <AppIcon icon="magnify" size={32} />
      <AppIcon icon="magnify" size={48} />
      <AppIcon icon="magnify" size={64} />
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <AppIcon icon="heart" size={32} color="#dc3545" />
      <AppIcon icon="star" size={32} color="#ffc107" />
      <AppIcon icon="check" size={32} color="#28a745" />
      <AppIcon icon="alert" size={32} color="#fd7e14" />
      <AppIcon icon="information" size={32} color="#0d6efd" />
    </div>
  ),
};

export const Accessibility: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div>
        <AppIcon icon="account" size={32} ariaLabel="Профиль пользователя" />
        <span style={{ marginLeft: 8 }}>Иконка с aria-label</span>
      </div>
      <div>
        <AppIcon icon="account" size={32} />
        <span style={{ marginLeft: 8 }}>Иконка без aria-label (aria-hidden)</span>
      </div>
    </div>
  ),
};

export const DynamicProvider: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Провайдер один (mdi), но prop provider оставлен для будущего расширения. ' +
          'Можно передать provider="mdi" явно для явности.'
      }
    }
  },
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <AppIcon icon="home" size={28} provider="mdi" />
      <AppIcon icon="cog" size={28} provider="mdi" />
      <AppIcon icon="email" size={28} provider="mdi" />
      <AppIcon icon="calendar" size={28} provider="mdi" />
    </div>
  )
};
