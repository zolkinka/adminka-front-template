import type { Meta, StoryObj } from '@storybook/react';
import { useMemo, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import { AppBaseDropdown } from '../src/components/AppBaseDropdown';

const meta: Meta<typeof AppBaseDropdown> = {
  title: 'Components/AppBaseDropdown',
  component: AppBaseDropdown,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    opened: { control: 'boolean', description: 'Состояние открытия' },
    toggleWidth: { control: 'text', description: 'Ширина обёртки тоггла' },
    dropdownWidth: {
      control: 'select',
      options: ['min-toggle', 'equal-toggle', 'none', '240px', '50%'],
      description: 'Режим ширины дропдауна',
    },
    xDirection: {
      control: 'select',
      options: ['right', 'left', 'free-space', 'right-priority', 'left-priority'],
      description: 'Горизонтальное позиционирование',
    },
    yDirection: {
      control: 'select',
      options: ['bottom', 'top', 'free-space', 'bottom-priority', 'top-priority'],
      description: 'Вертикальное позиционирование',
    },
    maxDropdownHeight: { control: 'text', description: 'Макс. высота в px (например, 240 или "240px")' },
    noRestrictHeigth: { control: 'boolean', description: 'Не ограничивать высоту' },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

type AppBaseDropdownProps = ComponentProps<typeof AppBaseDropdown>;

export const Interactive: Story = {
  render: (args) => {
    const [opened, setOpened] = useState<boolean>(false);
    const containerRef = useRef<HTMLDivElement | null>(null);

    const container = useMemo(() => containerRef.current, [containerRef.current]);

    return (
      <div
        ref={containerRef}
        className="dropdown-container"
        style={{
          width: 600,
          height: 400,
          position: 'relative',
          outline: '1px dashed #ddd',
          overflow: 'auto',
          padding: 24,
        }}
      >
        <p style={{ marginBottom: 16 }}>Контейнер (ограничитель позиционирования)</p>

        <AppBaseDropdown
          {...args}
          opened={opened}
          onClose={() => setOpened(false)}
          container={container || undefined}
          toggle={
            <button type="button" onClick={() => setOpened((v) => !v)} style={{ width: '100%' }}>
              {opened ? 'Закрыть' : 'Открыть'} дропдаун
            </button>
          }
          dropdown={
            <div style={{ padding: 12 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Содержимое</div>
              <ul style={{ margin: 0, paddingLeft: 18, maxWidth: 280 }}>
                <li>Пункт 1</li>
                <li>Пункт 2</li>
                <li>Пункт 3</li>
                <li>Пункт 4</li>
                <li>Пункт 5</li>
                <li>Пункт 6</li>
                <li>Пункт 7</li>
                <li>Пункт 8</li>
              </ul>
            </div>
          }
        />
      </div>
    );
  },
  args: {
    toggleWidth: '260px',
    dropdownWidth: 'min-toggle',
    xDirection: 'free-space',
    yDirection: 'free-space',
    noRestrictHeigth: false,
    maxDropdownHeight: 240,
  },
};

export const Simple: Story = {
  render: (args) => {
    const [opened, setOpened] = useState<boolean>(false);

    return (
      <div style={{ height: 300 }}>
        <AppBaseDropdown
          {...args}
          opened={opened}
          onClose={() => setOpened(false)}
          toggle={
            <button type="button" onClick={() => setOpened((v) => !v)}>
              {opened ? 'Закрыть' : 'Открыть'}
            </button>
          }
          dropdown={<div style={{ padding: 12 }}>Простой дропдаун</div>}
        />
      </div>
    );
  },
  args: {
    dropdownWidth: 'equal-toggle',
  },
};

export const PositioningMatrix: Story = {
  render: (args: Partial<AppBaseDropdownProps>) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const container = useMemo(() => containerRef.current, [containerRef.current]);

    const ToggleAt = ({ label, style }: { label: string; style: React.CSSProperties }) => {
      const [opened, setOpened] = useState(false);
      return (
        <div style={{ position: 'absolute', ...style }}>
          <AppBaseDropdown
            {...args}
            opened={opened}
            onClose={() => setOpened(false)}
            container={container || undefined}
            toggle={
              <button type="button" onClick={() => setOpened((v) => !v)} style={{ width: args.toggleWidth || 140 }}>
                {label}
              </button>
            }
            dropdown={
              <div style={{ padding: 12, maxWidth: 260 }}>
                <div style={{ fontWeight: 600, marginBottom: 8 }}>Демо позиционирования</div>
                <p style={{ margin: 0 }}>Тоггл: {label}</p>
                <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
                  <li>Проверьте направление X/Y</li>
                  <li>Изменяйте xDirection/yDirection в контролах</li>
                  <li>Меняйте maxDropdownHeight</li>
                </ul>
              </div>
            }
          />
        </div>
      );
    };

    return (
      <div
        ref={containerRef}
        className="dropdown-container"
        style={{
          width: 800,
          height: 520,
          position: 'relative',
          outline: '1px dashed #ddd',
          overflow: 'hidden',
          background: 'repeating-linear-gradient(45deg, #fafafa, #fafafa 10px, #f5f5f5 10px, #f5f5f5 20px)',
        }}
      >
        {/* Углы */}
        <ToggleAt label="TL" style={{ top: 8, left: 8 }} />
        <ToggleAt label="TR" style={{ top: 8, right: 8 }} />
        <ToggleAt label="BL" style={{ bottom: 8, left: 8 }} />
        <ToggleAt label="BR" style={{ bottom: 8, right: 8 }} />

        {/* Центр и середины ст��рон */}
        <ToggleAt label="C" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
        <ToggleAt label="TC" style={{ top: 8, left: '50%', transform: 'translateX(-50%)' }} />
        <ToggleAt label="BC" style={{ bottom: 8, left: '50%', transform: 'translateX(-50%)' }} />
        <ToggleAt label="CL" style={{ left: 8, top: '50%', transform: 'translateY(-50%)' }} />
        <ToggleAt label="CR" style={{ right: 8, top: '50%', transform: 'translateY(-50%)' }} />

        {/* Близко к краям для проверки коррекции ширины/высоты */}
        <ToggleAt label="NearTop" style={{ top: 0, left: 200 }} />
        <ToggleAt label="NearBottom" style={{ bottom: 0, left: 300 }} />
        <ToggleAt label="NearLeft" style={{ left: 0, top: 200 }} />
        <ToggleAt label="NearRight" style={{ right: 0, top: 300 }} />
      </div>
    );
  },
  args: {
    toggleWidth: '140px',
    dropdownWidth: 'min-toggle',
    xDirection: 'free-space',
    yDirection: 'free-space',
    noRestrictHeigth: false,
    maxDropdownHeight: 220,
  },
};