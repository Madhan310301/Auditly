import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import InputBar from '../components/chat/InputBar';

describe('InputBar', () => {
  it('renders and sends message', () => {
    const setDraft = jest.fn();
    const onSend = jest.fn();

    render(<InputBar draft="hello" setDraft={setDraft} onSend={onSend} isSending={false} textareaRef={{ current: null }} />);

    expect(screen.getByPlaceholderText(/Ask FinPilot AI/i)).toBeInTheDocument();
    const button = screen.getByRole('button', { name: /send message|send/i });
    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    expect(onSend).toHaveBeenCalled();
  });
});
