import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Modal from './Modal';
import Button from './Button';
import Text from './Text';
import Input from './Input';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  args: {
    isOpen: true,
    onClose: () => console.log('Modal closed'),
    title: 'Modal Title',
    children: (
      <Text variant="body">
        This is the content of the modal. You can put any content here.
      </Text>
    ),
  },
};

export const WithActions: Story = {
  args: {
    isOpen: true,
    onClose: () => console.log('Modal closed'),
    title: 'Confirm Action',
    children: (
      <Text variant="body">
        Are you sure you want to perform this action?
      </Text>
    ),
    actions: (
      <>
        <Button variant="secondary" onClick={() => console.log('Cancel clicked')}>
          Cancel
        </Button>
        <Button variant="primary" onClick={() => console.log('Confirm clicked')}>
          Confirm
        </Button>
      </>
    ),
  },
};

export const FormModal: Story = {
  args: {
    isOpen: true,
    onClose: () => console.log('Modal closed'),
    title: 'Create New Item',
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <Text variant="body">Name</Text>
          <Input placeholder="Enter item name" />
        </div>
        <div>
          <Text variant="body">Description</Text>
          <Input placeholder="Enter item description" />
        </div>
      </div>
    ),
    actions: (
      <>
        <Button variant="secondary" onClick={() => console.log('Cancel clicked')}>
          Cancel
        </Button>
        <Button variant="primary" onClick={() => console.log('Create clicked')}>
          Create
        </Button>
      </>
    ),
  },
};

// This story is for demonstration purposes only, as it requires state management
export const Interactive: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Interactive Modal"
        >
          <Text variant="body">
            This modal can be opened and closed interactively.
          </Text>
        </Modal>
      </div>
    );
  },
};
