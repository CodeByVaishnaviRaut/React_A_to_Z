// ============================================================================
// 04_Testing.jsx — Vitest + React Testing Library example
// ============================================================================
//
// package.json scripts:
//   "test": "vitest",
//   "test:ui": "vitest --ui"
//
// Install:
//   npm i -D vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom
//
// vite.config.js:
//   test: { environment: 'jsdom', setupFiles: ['./src/test-setup.ts'] }
//
// src/test-setup.ts:
//   import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import TodoApp from '../../../01_React_Fundamentals/examples/06_TodoApp';

describe('TodoApp', () => {
  it('adds a todo when the user submits the form', async () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText(/needs to be done/i);
    await userEvent.type(input, 'Buy milk{Enter}');
    expect(screen.getByText(/buy milk/i)).toBeInTheDocument();
  });

  it('shows empty state initially', () => {
    render(<TodoApp />);
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
  });

  it('toggles a todo as done', async () => {
    render(<TodoApp />);
    await userEvent.type(screen.getByPlaceholderText(/needs to be done/i), 'task{Enter}');
    const checkbox = screen.getByRole('checkbox');
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
  });
});
