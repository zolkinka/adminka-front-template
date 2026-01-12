import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { AppHeader } from '../src/components/AppHeader/AppHeader';
import { AppButton } from '../src/components/AppButton';
import { AppIcon } from '../src/components/AppIcon';

const meta: Meta<typeof AppHeader> = {
  title: 'Components/AppHeader',
  component: AppHeader,
  args: {
    color: 'primary',
    type: 'filled',
  },
  argTypes: {
    color: { control: 'select', options: ['primary','secondary','green','red','yellow','black'] },
    type: { control: 'select', options: ['filled','outline'] },
    showMenuToggle: { control: 'boolean' },
    sticky: { control: 'boolean' },
    height: { control: { type: 'number', min: 40, max: 120, step: 2 } }
  },
  parameters: { layout: 'fullscreen' }
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    center: <span style={{ fontWeight: 600 }}>CRM Dashboard</span>,
    right: (
      <div style={{ display: 'flex', gap: 8 }}>
        <AppButton size="small" variant="outline">Login</AppButton>
        <AppButton size="small" variant="filled" color="green">Sign Up</AppButton>
      </div>
    )
  }
};

export const OutlineTheme: Story = {
  args: {
    type: 'outline',
    color: 'secondary',
    center: <span style={{ fontWeight: 600 }}>Outline Header</span>,
    right: <AppIcon icon="account" size={22} />
  }
};

export const CustomSlots: Story = {
  render: (args) => (
    <AppHeader
      {...args}
      left={<div style={{ display: 'flex', alignItems:'center', gap:6 }}><AppIcon icon="menu" /> <strong>Brand</strong></div>}
      center={<div style={{ fontSize:14 }}>Центральный контент (поиск / навигация)</div>}
      right={<div style={{ display:'flex', gap:10 }}><AppIcon icon="bell" /> <AppIcon icon="account" /></div>}
    />
  )
};

export const ControlledMenu: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <AppHeader
          color="primary"
          type="filled"
          openedMenu={undefined}
          center={<span style={{ fontWeight:600 }}>Controlled Menu: {open ? 'OPEN' : 'CLOSED'}</span>}
          menuOpen={open}
          onMenuToggle={setOpen}
        />
        <div style={{ padding: 16, fontSize: 14 }}>
          <p>Состояние меню контролируется снаружи. Нажимайте иконку чтобы менять state.</p>
          <AppButton onClick={() => setOpen(o => !o)}>{open ? 'Close' : 'Open'} menu programmatically</AppButton>
        </div>
      </>
    );
  }
};

export const DynamicHeight: Story = {
  args: {
    height: 72,
    center: <span style={{ fontWeight:600 }}>Tall Header (72px)</span>,
    right: <AppIcon icon="cog" size={22} />
  }
};
