import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import ColorPalette from '../ColorPalette';
import editorReducer from '@/store/slices/editorSlice';

const createMockStore = () => {
  return configureStore({
    reducer: {
      editor: editorReducer,
    },
  });
};

describe('ColorPalette', () => {
  it('renders noble gases section', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <ColorPalette />
      </Provider>
    );

    expect(screen.getByText('Noble Gases')).toBeInTheDocument();
    expect(screen.getByText('Helium')).toBeInTheDocument();
    expect(screen.getByText('Neon')).toBeInTheDocument();
    expect(screen.getByText('Argon')).toBeInTheDocument();
    expect(screen.getByText('Krypton')).toBeInTheDocument();
    expect(screen.getByText('Xenon')).toBeInTheDocument();
    expect(screen.getByText('Radon')).toBeInTheDocument();
  });

  it('renders neon rainbow section', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <ColorPalette />
      </Provider>
    );

    expect(screen.getByText('Neon Rainbow')).toBeInTheDocument();
  });

  it('displays selected color', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <ColorPalette />
      </Provider>
    );

    expect(screen.getByText('#39FF14')).toBeInTheDocument();
  });

  it('updates selected color when clicking a color', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <ColorPalette />
      </Provider>
    );

    const heliumButton = screen.getByText('Helium').closest('button');
    fireEvent.click(heliumButton!);

    expect(screen.getByText('#FFF4E6')).toBeInTheDocument();
  });
});
