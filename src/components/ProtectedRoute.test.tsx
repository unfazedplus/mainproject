import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { ProtectedRoute } from './ProtectedRoute';

const isAuthenticatedMock = vi.hoisted(() => vi.fn());

vi.mock('../utils/auth', () => ({
  auth: {
    isAuthenticated: isAuthenticatedMock,
  },
}));

function renderProtectedRoute() {
  render(
    <MemoryRouter initialEntries={['/private']}>
      <Routes>
        <Route
          path="/private"
          element={
            <ProtectedRoute>
              <div>Private content</div>
            </ProtectedRoute>
          }
        />
        <Route path="/landing" element={<div>Landing page</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ProtectedRoute', () => {
  it('redirects unauthenticated visitors to the landing page', async () => {
    isAuthenticatedMock.mockResolvedValue(false);

    renderProtectedRoute();

    expect(await screen.findByText('Landing page')).toBeInTheDocument();
    expect(screen.queryByText('Private content')).not.toBeInTheDocument();
  });

  it('renders protected content for authenticated users', async () => {
    isAuthenticatedMock.mockResolvedValue(true);

    renderProtectedRoute();

    expect(await screen.findByText('Private content')).toBeInTheDocument();
  });
});
