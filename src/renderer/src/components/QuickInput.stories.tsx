import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import QuickInput from './QuickInput';
import type { QuickInputItem } from './QuickInput';

const meta: Meta<typeof QuickInput> = {
  title: 'Components/QuickInput',
  component: QuickInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof QuickInput>;

const items: QuickInputItem[] = [
  {
    id: '1',
    label: 'New File',
    description: 'Create a new file',
    detail: 'Ctrl+N'
  },
  {
    id: '2',
    label: 'Open File',
    description: 'Open an existing file',
    detail: 'Ctrl+O'
  },
  {
    id: '3',
    label: 'Save File',
    description: 'Save the current file',
    detail: 'Ctrl+S'
  },
  {
    id: 'separator1',
    label: '',
    separator: true
  },
  {
    id: '4',
    label: 'Settings',
    description: 'Configure application settings'
  },
  {
    id: '5',
    label: 'Extensions',
    description: 'Manage extensions'
  },
  {
    id: '6',
    label: 'Themes',
    description: 'Change the color theme'
  },
  {
    id: 'separator2',
    label: '',
    separator: true
  },
  {
    id: '7',
    label: 'Exit',
    description: 'Close the application'
  }
];

export const Default: Story = {
  args: {
    isOpen: true,
    onClose: () => console.log('Close clicked'),
    title: 'Command Palette',
    placeholder: 'Type to filter commands...',
    items: items,
    onDidAccept: (item) => console.log('Selected item:', item),
  },
};

export const WithProgress: Story = {
  args: {
    isOpen: true,
    onClose: () => console.log('Close clicked'),
    title: 'Loading Commands...',
    placeholder: 'Type to filter commands...',
    items: items,
    onDidAccept: (item) => console.log('Selected item:', item),
    progress: 65,
  },
};

export const WithBackButton: Story = {
  args: {
    isOpen: true,
    onClose: () => console.log('Close clicked'),
    title: 'Command Palette',
    placeholder: 'Type to filter commands...',
    items: items,
    onDidAccept: (item) => console.log('Selected item:', item),
    showBackButton: true,
    onBackButtonClick: () => console.log('Back button clicked'),
  },
};

export const WithButtons: Story = {
  args: {
    isOpen: true,
    onClose: () => console.log('Close clicked'),
    title: 'Command Palette',
    placeholder: 'Type to filter commands...',
    items: items,
    onDidAccept: (item) => console.log('Selected item:', item),
    buttons: [
      {
        label: 'Cancel',
        onClick: () => console.log('Cancel clicked')
      },
      {
        label: 'OK',
        onClick: () => console.log('OK clicked')
      }
    ],
  },
};
