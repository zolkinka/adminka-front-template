import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppLeftSideMenu } from '../src/components/AppLeftSideMenu/AppLeftSideMenu';
import type { MenuNode } from '../src/components/AppLeftSideMenu/types';
import { AppHeader } from '../src/components/AppHeader/AppHeader';
import { AppButton } from '../src/components/AppButton';

const sampleMenu: MenuNode[] = [
  { label: 'Dashboard', icon: 'view-dashboard', to: '/dashboard' },
  { label: 'Reports', icon: 'file-chart', children: [
      { label: 'Sales', icon: 'currency-usd', to: '/reports/sales' },
      { label: 'Customers', icon: 'account-group', to: '/reports/customers' },
      { label: 'Inventory', icon: 'package-variant', to: '/reports/inventory' },
    ] },
  { label: 'Management', icon: 'cog', children: [
      { label: 'Users', icon: 'account-multiple', to: '/mgmt/users' },
      { label: 'Teams', icon: 'account-multiple-plus', to: '/mgmt/teams' },
      { label: 'Settings', icon: 'tune', to: '/mgmt/settings' },
    ] },
  { label: 'Docs', icon: 'book-open-page-variant', href: 'https://example.com/docs' },
  { label: 'Help', icon: 'help-circle', href: 'https://example.com/help' },
];

const meta: Meta<typeof AppLeftSideMenu> = {
  title: 'Components/AppLeftSideMenu',
  component: AppLeftSideMenu,
  parameters: { layout: 'fullscreen' },
  args: {
    menuItems: sampleMenu,
    width: 240,
    collapsedWidth: 64,
    fullHeight: true,
  },
  argTypes: {
    width: { control: { type: 'number', min: 160, max: 400, step: 8 } },
    collapsedWidth: { control: { type: 'number', min: 40, max: 120, step: 4 } },
    fullHeight: { control: 'boolean' },
  }
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: (args: any) => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <AppHeader center={<strong>App Layout</strong>} />
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <AppLeftSideMenu {...args} menuItems={args.menuItems} currentPath={'/reports/customers'} />
        <main style={{ padding: 24, flex: 1, overflow: 'auto' }}>
          <h2>Content Area</h2>
          <p>Use controls to adjust the menu.</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium, in.</p>
        </main>
      </div>
    </div>
  )
};

export const ControlledCollapse: Story = {
  render: (args: any) => {
    const [collapsed, setCollapsed] = useState(false);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <AppHeader center={<strong>Controlled Collapse</strong>} right={<AppButton size="small" onClick={() => setCollapsed(c => !c)}>{collapsed ? 'Expand' : 'Collapse'}</AppButton>} />
        <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
          <AppLeftSideMenu {...args} menuItems={args.menuItems} collapsed={collapsed} onCollapsedChange={setCollapsed} />
          <main style={{ padding: 24, flex: 1 }}>
            <p>Menu is {collapsed ? 'collapsed' : 'expanded'}.</p>
          </main>
        </div>
      </div>
    );
  }
};

export const RenderLinkIntegration: Story = {
  render: (args: any) => {
    const [path, setPath] = useState('/dashboard');
    const onSelect = (item: any) => { if (item.to) setPath(item.to); };
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <AppHeader center={<strong>Fake Router Integration</strong>} />
        <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
          <AppLeftSideMenu
            {...args}
            menuItems={args.menuItems}
            currentPath={path}
            onSelect={onSelect}
            renderLink={(item, content, def) => (
              <button {...def} style={{ all: 'unset', display: 'block', width: '100%' }} onClick={() => { def.onClick?.({} as any); setPath(item.to!); }}>
                {content}
              </button>
            )}
          />
          <main style={{ padding: 24, flex: 1 }}>
            <h3>Current path: {path}</h3>
            <p>This simulates navigation without a real router.</p>
          </main>
        </div>
      </div>
    );
  }
};