import React from 'react';
import { render, screen } from '@testing-library/react';
import ConversationList from '../components/chat/ConversationList';

const messages = [
  { id: '1', role: 'user', content: 'Hello' },
  { id: '2', role: 'assistant', content: 'Hi there' }
];

describe('ConversationList', () => {
  it('renders messages', () => {
    render(<ConversationList messages={messages} isSending={false} />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText('Hi there')).toBeInTheDocument();
  });
});
