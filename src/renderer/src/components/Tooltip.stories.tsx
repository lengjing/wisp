import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Tooltip from './Tooltip';
import Button from './Button';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    position: {
      control: { type: 'radio' },
      options: ['top', 'bottom', 'left', 'right'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Top: Story = {
  args: {
    children: <Button variant="primary">Hover me</Button>,
    content: 'This is a tooltip',
    position: 'top',
  },
};

export const Bottom: Story = {
  args: {
    children: <Button variant="primary">Hover me</Button>,
    content: 'This is a tooltip',
    position: 'bottom',
  },
};

export const Left: Story = {
  args: {
    children: <Button variant="primary">Hover me</Button>,
    content: 'This is a tooltip',
    position: 'left',
  },
};

export const Right: Story = {
  args: {
    children: <Button variant="primary">Hover me</Button>,
    content: 'This is a tooltip',
    position: 'right',
  },
};

export const LongContent: Story = {
  args: {
    children: <Button variant="primary">Hover me</Button>,
    content: 'This is a tooltip with longer content that might wrap to multiple lines',
    position: 'top',
  },
};
