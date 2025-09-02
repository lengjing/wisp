import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import ContextMenu from './ContextMenu';
import Button from './Button';

const meta: Meta<typeof ContextMenu> = {
  title: 'Components/ContextMenu',
  component: ContextMenu,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ContextMenu>;

export const Default: Story = {
  args: {
    x: 100,
    y: 100,
    options: [
      {
        label: 'Copy',
        action: () => console.log('Copy clicked'),
      },
      {
        label: 'Cut',
        action: () => console.log('Cut clicked'),
      },
      {
        label: 'Paste',
        action: () => console.log('Paste clicked'),
      },
    ],
    onClose: () => console.log('Context menu closed'),
  },
};

export const WithSeparators: Story = {
  args: {
    x: 100,
    y: 100,
    options: [
      {
        label: 'New File',
        action: () => console.log('New File clicked'),
      },
      {
        label: 'New Folder',
        action: () => console.log('New Folder clicked'),
      },
      {
        separator: true,
      } as any,
      {
        label: 'Open',
        action: () => console.log('Open clicked'),
      },
      {
        label: 'Save',
        action: () => console.log('Save clicked'),
      },
      {
        separator: true,
      } as any,
      {
        label: 'Exit',
        action: () => console.log('Exit clicked'),
      },
    ],
    onClose: () => console.log('Context menu closed'),
  },
};

export const WithDisabledItems: Story = {
  args: {
    x: 100,
    y: 100,
    options: [
      {
        label: 'Cut',
        action: () => console.log('Cut clicked'),
      },
      {
        label: 'Copy',
        action: () => console.log('Copy clicked'),
      },
      {
        label: 'Paste',
        action: () => console.log('Paste clicked'),
        disabled: true,
      },
      {
        separator: true,
      } as any,
      {
        label: 'Select All',
        action: () => console.log('Select All clicked'),
      },
    ],
    onClose: () => console.log('Context menu closed'),
  },
};

// This story is for demonstration purposes only, as it requires state management
export const Interactive: Story = {
  render: () => {
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

    const handleContextMenu = (e: React.MouseEvent) => {
      e.preventDefault();
      setContextMenu({ x: e.clientX, y: e.clientY });
    };

    const options = [
      {
        label: 'Copy',
        action: () => console.log('Copy clicked'),
      },
      {
        label: 'Cut',
        action: () => console.log('Cut clicked'),
      },
      {
        label: 'Paste',
        action: () => console.log('Paste clicked'),
      },
    ];

    return (
      <div>
        <div
          style={{
            width: '300px',
            height: '200px',
            border: '1px solid #ccc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onContextMenu={handleContextMenu}
        >
          Right-click in this area to open context menu
        </div>
        {contextMenu && (
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            options={options}
            onClose={() => setContextMenu(null)}
          />
        )}
      </div>
    );
  },
};
