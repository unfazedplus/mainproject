# Good Staff Newsletter

A responsive internal newsletter application for publishing company updates, discussing posts, saving articles, collecting feedback, and managing personal tasks.

## Main Features

- Supabase email/password authentication and protected application routes
- Newsletter publishing with image uploads, categories, tags, and author-only editing or deletion
- Persistent likes, bookmarks, and comments
- Live platform statistics and persistent per-session article view counts
- User profiles, account preferences, feedback, surveys, and task management
- Responsive light/dark interface with PWA installation and offline support
- Toast notifications, loading states, and accessible confirmation dialogs

## Technology

- React 19 and TypeScript
- Vite 7 and Tailwind CSS 4
- React Router
- Supabase Auth, Postgres, Storage, and Row Level Security
- Vite PWA

## Local Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create the local environment file:

   ```sh
   cp .env.example .env
   ```

3. Add the Supabase project URL and anon or publishable key to `.env`.

4. Apply the database migrations before testing synchronized engagement and statistics:

   ```sh
   supabase db push
   ```

   If the Supabase CLI is not configured, open the Supabase SQL editor and run these files in order:

   ```text
   supabase/migrations/20261102090000_engagement_persistence_and_rls.sql
   supabase/migrations/20261102130000_platform_statistics_and_views.sql
   ```

5. Start the development server:

   ```sh
   npm run dev
   ```

The application uses port `3001` by default.

## Available Commands

```sh
npm run dev             # Start Vite development mode
npm run build           # Type-check and create a production build
npm run lint            # Run ESLint
npm test                # Run the automated test suite once
npm run test:watch      # Run tests in watch mode
npm run preview         # Preview the production build
npm run check:supabase  # Verify that the configured Supabase project responds
```

## Database and Security

The consolidated migration creates or configures:

- `profiles`
- `newsletters`
- `likes`
- `bookmarks`
- `comments`
- `tasks`
- `feedback`

Row Level Security restricts private records to their owner. Published newsletters are readable publicly, while authenticated users can manage their own posts, reactions, bookmarks, comments, tasks, feedback, and profile.

The migrations also add useful indexes, `updated_at` triggers, automatic profile creation, newsletter like-count synchronization, aggregate platform statistics, and atomic article view counting.

Until the migration is applied, bookmarks fall back to local device storage and comments remain unavailable. Apply the migration before deploying the updated frontend.

## Validation

Before deployment, run:

```sh
npm run lint
npm run build
npm run check:supabase
```

Then verify login, publishing, bookmarks, comments, profile editing, feedback, and tasks with at least two test accounts to confirm the RLS boundaries.

## Legacy SQL Files

The root-level SQL files are retained for historical reference. New database changes should be added under `supabase/migrations/`.

`confirm-users.sql` manually confirms every unconfirmed account and must not be run in production.

## PWA Notes

See `PWA-README.md` for installation, caching, and service-worker details.
