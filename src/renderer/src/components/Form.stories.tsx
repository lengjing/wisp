import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Form from './Form';
import Input from './Input';
import Button from './Button';
import Text from './Text';

const meta: Meta<typeof Form> = {
  title: 'Components/Form',
  component: Form,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Form>;

export const Default: Story = {
  args: {
    children: (
      <>
        <Form.Item label="Name">
          <Input placeholder="Enter your name" />
        </Form.Item>
        <Form.Item label="Email">
          <Input type="email" placeholder="Enter your email" />
        </Form.Item>
        <Form.Actions>
          <Button variant="primary">Submit</Button>
          <Button variant="secondary">Cancel</Button>
        </Form.Actions>
      </>
    ),
  },
};

export const VerticalForm: Story = {
  args: {
    children: (
      <div style={{ width: '300px' }}>
        <Text variant="heading">Login Form</Text>
        <Form.Item label="Username">
          <Input placeholder="Enter your username" />
        </Form.Item>
        <Form.Item label="Password">
          <Input type="password" placeholder="Enter your password" />
        </Form.Item>
        <Form.Actions>
          <Button variant="primary">Login</Button>
        </Form.Actions>
      </div>
    ),
  },
};
