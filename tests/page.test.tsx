import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import Page from '../app/page';

afterEach(cleanup);

test('identifies the sandbox with a visible heading', () => {
  render(<Page />);
  expect(screen.getByRole('heading', { level: 1, name: 'Next.js sandbox' })).toBeVisible();
});
