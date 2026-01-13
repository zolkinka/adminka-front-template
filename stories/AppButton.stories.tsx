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
    icon: {
      control: { type: 'text' },
      description: 'Icon name from AppIcon',
    },
    iconSide: {
      control: { type: 'select' },
      options: ['left', 'right', 'center'],
      description: 'Icon position relative to text',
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

// Buttons with icons
export const ButtonWithIconLeft: Story = {
  args: {
    color: 'primary',
    icon: 'plus',
    iconSide: 'left',
    children: 'Add Item',
  },
};

export const ButtonWithIconRight: Story = {
  args: {
    color: 'secondary',
    icon: 'direction-right',
    iconSide: 'right',
    children: 'Next Step',
  },
};

export const IconOnlyButton: Story = {
  args: {
    color: 'primary',
    icon: 'search',
    iconSide: 'center',
    'aria-label': 'Search',
  },
};

// Icon buttons with different sizes
export const SmallIconButton: Story = {
  args: {
    size: 'small',
    icon: 'plus',
    iconSide: 'left',
    children: 'Add',
  },
};

export const MediumIconButton: Story = {
  args: {
    size: 'medium',
    icon: 'edit',
    iconSide: 'left',
    children: 'Edit',
  },
};

export const LargeIconButton: Story = {
  args: {
    size: 'large',
    icon: 'trash',
    iconSide: 'left',
    children: 'Delete',
  },
};

// Icon buttons with different variants
export const FilledWithIcon: Story = {
  args: {
    variant: 'filled',
    icon: 'check',
    iconSide: 'left',
    children: 'Confirm',
  },
};

export const OutlineWithIcon: Story = {
  args: {
    variant: 'outline',
    icon: 'close',
    iconSide: 'right',
    children: 'Cancel',
  },
};

export const TextWithIcon: Story = {
  args: {
    variant: 'text',
    icon: 'information',
    iconSide: 'left',
    children: 'Learn More',
  },
};

// Icon-only buttons with different colors
export const IconOnlyPrimary: Story = {
  args: {
    color: 'primary',
    icon: 'search',
    iconSide: 'center',
    'aria-label': 'Search',
  },
};

export const IconOnlySecondary: Story = {
  args: {
    color: 'secondary',
    icon: 'setting',
    iconSide: 'center',
    'aria-label': 'Settings',
  },
};

export const IconOnlyGreen: Story = {
  args: {
    color: 'green',
    icon: 'check',
    iconSide: 'center',
    'aria-label': 'Confirm',
  },
};

export const IconOnlyRed: Story = {
  args: {
    color: 'red',
    icon: 'trash',
    iconSide: 'center',
    'aria-label': 'Delete',
  },
};

// Disabled icon buttons
export const DisabledWithIcon: Story = {
  args: {
    disabled: true,
    icon: 'plus',
    iconSide: 'left',
    children: 'Disabled',
  },
};

export const DisabledIconOnly: Story = {
  args: {
    disabled: true,
    icon: 'search',
    iconSide: 'center',
    'aria-label': 'Search (disabled)',
  },
};

// Demo story with all button variants
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '2rem' }}>
      {/* Size variants */}
      <div>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 600 }}>Sizes</h3>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <AppButton size="small">Small Button</AppButton>
          <AppButton size="medium">Medium Button</AppButton>
          <AppButton size="large">Large Button</AppButton>
        </div>
      </div>

      {/* Color variants */}
      <div>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 600 }}>Colors</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <AppButton color="primary">Primary</AppButton>
          <AppButton color="secondary">Secondary</AppButton>
          <AppButton color="green">Green</AppButton>
          <AppButton color="red">Red</AppButton>
          <AppButton color="yellow">Yellow</AppButton>
        </div>
      </div>

      {/* Variant styles */}
      <div>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 600 }}>Variants</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <AppButton variant="filled">Filled</AppButton>
          <AppButton variant="outline">Outline</AppButton>
          <AppButton variant="text">Text</AppButton>
        </div>
      </div>

      {/* Buttons with icons */}
      <div>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 600 }}>With Icons</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <AppButton icon="plus" iconSide="left">Icon Left</AppButton>
          <AppButton icon="direction-right" iconSide="right">Icon Right</AppButton>
          <AppButton icon="search" iconSide="center" aria-label="Search" />
          <AppButton color="secondary" icon="edit" iconSide="left">Edit</AppButton>
          <AppButton color="green" icon="check" iconSide="center" aria-label="Confirm" />
          <AppButton color="red" icon="trash" iconSide="center" aria-label="Delete" />
        </div>
      </div>

      {/* Different sizes with icons */}
      <div>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 600 }}>Icon Sizes</h3>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <AppButton size="small" icon="plus" iconSide="left">Small</AppButton>
          <AppButton size="medium" icon="plus" iconSide="left">Medium</AppButton>
          <AppButton size="large" icon="plus" iconSide="left">Large</AppButton>
        </div>
      </div>

      {/* Disabled states */}
      <div>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 600 }}>Disabled</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <AppButton disabled>Disabled</AppButton>
          <AppButton disabled variant="outline">Disabled Outline</AppButton>
          <AppButton disabled icon="plus" iconSide="left">Disabled with Icon</AppButton>
          <AppButton disabled icon="search" iconSide="center" aria-label="Disabled search" />
        </div>
      </div>
    </div>
  ),
};
