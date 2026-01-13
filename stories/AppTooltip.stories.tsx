import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { AppTooltip, type AppTooltipPlace, type AppTooltipColor } from '../src/components/AppTooltip/AppTooltip';
import { AppButton } from '../src/components/AppButton';

const meta: Meta<typeof AppTooltip> = {
  title: 'Components/AppTooltip',
  component: AppTooltip,
  args: {
    title: 'Заголовок',
    description: 'Описание подсказки',
    place: 'top',
    arrow: true,
    color: 'black'
  },
  argTypes: {
    place: { control: 'select', options: [
      'top','top-left','top-right','bottom','bottom-left','bottom-right','left','left-top','left-bottom','right','right-top','right-bottom'
    ] },
    color: { control: 'select', options: ['black','primary','secondary','green','red','yellow'] },
    arrow: { control: 'boolean' },
    title: { control: 'text' },
    description: { control: 'text' }
  },
  parameters: {
    layout: 'centered'
  }
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <AppTooltip {...args}>
      <AppButton variant="outlined" color="primary">Наведи</AppButton>
    </AppTooltip>
  )
};

export const Placements: Story = {
  render: () => {
    const places: AppTooltipPlace[] = ['top','right','bottom','left'];
    return (
      <div style={{ display:'flex', gap:40, flexWrap:'wrap', maxWidth:600, justifyContent:'center' }}>
        {places.map(p => (
          <AppTooltip key={p} title={`Позиция: ${p}`} description="Базовая подсказка" place={p}>
            <AppButton variant="filled" color="secondary" style={{ minWidth:120 }}>{p}</AppButton>
          </AppTooltip>
        ))}
      </div>
    );
  }
};

export const Colors: Story = {
  render: () => {
    const colors: AppTooltipColor[] = ['black','primary','secondary','green','red','yellow'];
    return (
      <div style={{ display:'flex', gap:24, flexWrap:'wrap', maxWidth:700 }}>
        {colors.map(c => (
          <AppTooltip key={c} title={`Цвет: ${c}`} description="Пример цветовой темы" color={c} place="top">
            <AppButton variant="filled" color="primary">{c}</AppButton>
          </AppTooltip>
        ))}
      </div>
    );
  }
};

export const LongText: Story = {
  render: () => (
    <AppTooltip
      title="Длинная подсказка"
      description={"Многострочное описание.\nЗдесь можно разместить подробный текст, который объясняет функциональность или даёт подсказку пользователю. Тултип автоматически ограничен по ширине и переносит строки."}
      place="right"
      color="secondary"
    >
      <AppButton variant="outlined" color="secondary">Наведи</AppButton>
    </AppTooltip>
  )
};

export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ display:'flex', flexDirection:'column', gap:16, alignItems:'center' }}>
        <AppTooltip title="Управляемый" description={open ? 'Открыто' : 'Закрыто'} opened={open} onOpenChange={setOpen} place="bottom">
          <AppButton variant="filled" color={open ? 'green':'primary'} onClick={() => setOpen(o=>!o)}>
            {open ? 'Закрыть' : 'Открыть'}
          </AppButton>
        </AppTooltip>
        <p style={{ maxWidth:400, fontSize:12, opacity:.7, textAlign:'center' }}>Этот пример показывает controlled режим: состояние открытости хранится во внешнем компоненте и синхронизируется через props opened / onOpenChange.</p>
      </div>
    );
  }
};

export const CustomContent: Story = {
  render: () => (
    <AppTooltip
      place="bottom-right"
      arrow
      tooltip={
        <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
          <strong style={{ fontSize:12 }}>Кастомный контент</strong>
          <div style={{ fontSize:11 }}>Вы можете передать полностью свой React-узел через prop <code>tooltip</code>.</div>
          <div style={{ fontSize:11, opacity:.8 }}>Например, добавить ссылки или кнопки.</div>
        </div>
      }
    >
      <AppButton variant="filled" color="yellow">Custom</AppButton>
    </AppTooltip>
  )
};
