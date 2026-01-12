import type { Meta, StoryObj } from '@storybook/react';
import { AppButton } from '../src/components/AppButton';

const meta: Meta<typeof AppButton> = {
  title: 'Components/AppButton',
  component: AppButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'green', 'red', 'yellow'],
      description: 'AppButton color variant',
    },
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outline', 'text'],
      description: 'AppButton visual variant',
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: 'AppButton size',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the button is disabled',
    },
    children: {
      control: { type: 'text' },
      description: 'AppButton content',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    children: 'AppButton',
  },
};

// Color variants
export const Primary: Story = {
  args: {
    color: 'primary',
    children: 'Primary AppButton',
  },
};

export const Secondary: Story = {
  args: {
    color: 'secondary',
    children: 'Secondary AppButton',
  },
};

export const Green: Story = {
  args: {
    color: 'green',
    children: 'Success AppButton',
  },
};

export const Red: Story = {
  args: {
    color: 'red',
    children: 'Danger AppButton',
  },
};

export const Yellow: Story = {
  args: {
    color: 'yellow',
    children: 'Warning AppButton',
  },
};

// Variant examples
export const Filled: Story = {
  args: {
    variant: 'filled',
    children: 'Filled AppButton',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline AppButton',
  },
};

export const Text: Story = {
  args: {
    variant: 'text',
    children: 'Text AppButton',
  },
};

// Size variants
export const Small: Story = {
  args: {
    size: 'small',
    children: 'Small AppButton',
  },
};

export const Medium: Story = {
  args: {
    size: 'medium',
    children: 'Medium AppButton',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    children: 'Large AppButton',
  },
};

// Disabled state
export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled AppButton',
  },
};

// Combination examples
export const OutlineSecondary: Story = {
  args: {
    color: 'secondary',
    variant: 'outline',
    children: 'Outline Secondary',
  },
};

export const TextGreen: Story = {
  args: {
    color: 'green',
    variant: 'text',
    size: 'large',
    children: 'Large Text Green',
  },
};
