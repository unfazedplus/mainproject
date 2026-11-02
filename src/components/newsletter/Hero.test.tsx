import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import type { Newsletter, PlatformStats } from '../../types/newsletter';
import { Hero } from './Hero';

const stats: PlatformStats = {
  activeStaff: 12,
  newsletterViews: 2450,
  discussions: 38,
  engagementRate: 72,
  publishedPosts: 14,
};

const latestNewsletter: Newsletter = {
  id: 'latest-post',
  title: 'Latest company update',
  author: 'Taylor Morgan',
  role: 'Operations',
  date: 'November 2, 2026',
  createdAt: '2026-11-02T09:00:00.000Z',
  category: 'Company News',
  excerpt: 'The newest update from the company newsroom.',
  likes: 4,
  comments: 2,
  views: 25,
  tags: ['Update', 'Team'],
  image: '/api/placeholder/400/200',
  images: ['https://example.com/update.jpg'],
  published: true,
};

function renderHero(isSignedIn: boolean, newsletter: Newsletter | null = latestNewsletter, isLoadingLatest = false) {
  render(
    <MemoryRouter initialEntries={['/landing']}>
      <Routes>
        <Route
          path="/landing"
          element={
            <Hero
              stats={stats}
              latestNewsletter={newsletter}
              isLoadingLatest={isLoadingLatest}
              isSignedIn={isSignedIn}
            />
          }
        />
        <Route path="/login" element={<div>Login destination</div>} />
        <Route path="/article/:id" element={<div>Article destination</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('Hero', () => {
  it('shows the latest published newsletter details', () => {
    renderHero(false);

    expect(screen.getByText('Latest company update')).toBeInTheDocument();
    expect(screen.getByText('Taylor Morgan')).toBeInTheDocument();
    expect(screen.getByText('2.5K')).toBeInTheDocument();
    expect(screen.getByRole('presentation')).toHaveAttribute('src', 'https://example.com/update.jpg');
  });

  it('sends guests to login when they select the latest newsletter', async () => {
    const user = userEvent.setup();
    renderHero(false);

    await user.click(screen.getByRole('button', { name: /open latest newsletter/i }));

    expect(screen.getByText('Login destination')).toBeInTheDocument();
  });

  it('opens the article for signed-in users', async () => {
    const user = userEvent.setup();
    renderHero(true);

    await user.click(screen.getByRole('button', { name: /open latest newsletter/i }));

    expect(screen.getByText('Article destination')).toBeInTheDocument();
  });

  it('renders loading and empty states', () => {
    const { rerender } = render(
      <MemoryRouter>
        <Hero stats={stats} latestNewsletter={null} isLoadingLatest isSignedIn={false} />
      </MemoryRouter>,
    );

    expect(screen.getByLabelText('Loading latest newsletter')).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <Hero stats={stats} latestNewsletter={null} isLoadingLatest={false} isSignedIn={false} />
      </MemoryRouter>,
    );

    expect(screen.getByText('No updates published yet')).toBeInTheDocument();
  });
});
