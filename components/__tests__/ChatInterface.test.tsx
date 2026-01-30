import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ChatInterface from '../ChatInterface';

describe('ChatInterface', () => {
  it('renders chat interface with header', () => {
    render(<ChatInterface />);

    expect(screen.getByText('AI Assistant')).toBeInTheDocument();
    expect(screen.getByText('Ask for help with your vectors')).toBeInTheDocument();
  });

  it('displays empty state message', () => {
    render(<ChatInterface />);

    expect(screen.getByText('No messages yet.')).toBeInTheDocument();
    expect(screen.getByText('Ask me anything about vector editing!')).toBeInTheDocument();
  });

  it('allows user to type a message', () => {
    render(<ChatInterface />);

    const input = screen.getByPlaceholderText('Ask something...') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Hello' } });

    expect(input.value).toBe('Hello');
  });

  it('sends message when form is submitted', async () => {
    render(<ChatInterface />);

    const input = screen.getByPlaceholderText('Ask something...') as HTMLInputElement;
    const sendButton = screen.getByText('Send');

    fireEvent.change(input, { target: { value: 'Test message' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText('Test message')).toBeInTheDocument();
    });

    expect(input.value).toBe('');
  });

  it('shows loading state while processing', async () => {
    render(<ChatInterface />);

    const input = screen.getByPlaceholderText('Ask something...') as HTMLInputElement;
    const sendButton = screen.getByText('Send');

    fireEvent.change(input, { target: { value: 'Test' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText('Thinking...')).toBeInTheDocument();
    });
  });

  it('disables input while loading', async () => {
    render(<ChatInterface />);

    const input = screen.getByPlaceholderText('Ask something...') as HTMLInputElement;
    const sendButton = screen.getByText('Send');

    fireEvent.change(input, { target: { value: 'Test' } });
    fireEvent.click(sendButton);

    await waitFor(() => {
      expect(input).toBeDisabled();
    });
  });
});
