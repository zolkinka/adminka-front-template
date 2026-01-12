import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppChip } from '../src/components/AppChip';

const meta: Meta<typeof AppChip> = {
  title: 'Components/AppChip',
  component: AppChip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'green', 'red', 'yellow'],
      description: 'AppChip color variant',
    },
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined'],
      description: 'AppChip visual variant',
    },
    clickable: {
      control: { type: 'boolean' },
      description: 'Whether the chip is clickable',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the chip is disabled',
    },
    children: {
      control: { type: 'text' },
      description: 'AppChip content (alternative to label)',
    },
    label: {
      control: { type: 'text' },
      description: 'AppChip content (alternative to children)',
    },
    onClick: {
      action: 'clicked',
      description: 'Click handler - only applies when clickable is true',
    },
  },
};

// eslint-disable-next-line import/no-default-export
export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    label: 'Default Chip',
  },
};

// Color variants
export const Primary: Story = {
  args: {
    color: 'primary',
    label: 'Primary Chip',
  },
};

export const Secondary: Story = {
  args: {
    color: 'secondary',
    label: 'Secondary Chip',
  },
};

export const Green: Story = {
  args: {
    color: 'green',
    label: 'Success Chip',
  },
};

export const Red: Story = {
  args: {
    color: 'red',
    label: 'Error Chip',
  },
};

export const Yellow: Story = {
  args: {
    color: 'yellow',
    label: 'Warning Chip',
  },
};

// Variant examples
export const Filled: Story = {
  args: {
    variant: 'filled',
    label: 'Filled Chip',
  },
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    label: 'Outlined Chip',
  },
};

// Interactive examples
export const Clickable: Story = {
  args: {
    clickable: true,
    label: 'Clickable Chip',
    onClick: () => alert('Chip clicked!'),
  },
};

export const ClickableOutlined: Story = {
  args: {
    clickable: true,
    variant: 'outlined',
    color: 'primary',
    label: 'Clickable Outlined',
    onClick: () => alert('Outlined chip clicked!'),
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    label: 'Disabled Chip',
  },
};

export const DisabledClickable: Story = {
  args: {
    clickable: true,
    disabled: true,
    label: 'Disabled Clickable',
    onClick: () => alert('This should not fire'),
  },
};

// Content examples
export const WithChildren: Story = {
  args: {
    children: 'Content via children',
    color: 'green',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Content via label',
    color: 'red',
    variant: 'outlined',
  },
};

// Showcase all colors in filled variant
export const AllColorsFilled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <AppChip color="primary" label="Primary" />
      <AppChip color="secondary" label="Secondary" />
      <AppChip color="green" label="Green" />
      <AppChip color="red" label="Red" />
      <AppChip color="yellow" label="Yellow" />
    </div>
  ),
};

// Showcase all colors in outlined variant
export const AllColorsOutlined: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <AppChip color="primary" variant="outlined" label="Primary" />
      <AppChip color="secondary" variant="outlined" label="Secondary" />
      <AppChip color="green" variant="outlined" label="Green" />
      <AppChip color="red" variant="outlined" label="Red" />
      <AppChip color="yellow" variant="outlined" label="Yellow" />
    </div>
  ),
};

// Interactive showcase
export const InteractiveShowcase: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <AppChip label="Static" />
      <AppChip clickable label="Clickable" onClick={() => alert('Clicked!')} />
      <AppChip clickable variant="outlined" label="Clickable Outlined" onClick={() => alert('Outlined clicked!')} />
      <AppChip disabled label="Disabled" />
      <AppChip clickable disabled label="Disabled Clickable" onClick={() => alert('Should not fire')} />
    </div>
  ),
};
