create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  department text,
  location text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.newsletters (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  author_id uuid not null references auth.users(id) on delete cascade,
  author_name text,
  author_role text,
  category text,
  tags text[] not null default '{}',
  image text,
  images text[] not null default '{}',
  likes integer not null default 0 check (likes >= 0),
  views integer not null default 0 check (views >= 0),
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.likes (
  user_id uuid not null references auth.users(id) on delete cascade,
  post_id uuid not null references public.newsletters(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

create table if not exists public.bookmarks (
  user_id uuid not null references auth.users(id) on delete cascade,
  newsletter_id uuid not null references public.newsletters(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, newsletter_id)
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  newsletter_id uuid not null references public.newsletters(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null,
  content text not null check (char_length(trim(content)) between 1 and 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text not null default '',
  completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  category text not null check (category in ('general', 'bug', 'feature', 'support')),
  created_at timestamptz not null default now()
);

create index if not exists newsletters_created_at_idx
  on public.newsletters (created_at desc);
create index if not exists likes_post_id_idx
  on public.likes (post_id);
create index if not exists bookmarks_newsletter_id_idx
  on public.bookmarks (newsletter_id);
create index if not exists comments_newsletter_created_at_idx
  on public.comments (newsletter_id, created_at);
create index if not exists comments_user_id_idx
  on public.comments (user_id);
create index if not exists tasks_user_created_at_idx
  on public.tasks (user_id, created_at desc);
create index if not exists feedback_user_created_at_idx
  on public.feedback (user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.newsletters enable row level security;
alter table public.likes enable row level security;
alter table public.bookmarks enable row level security;
alter table public.comments enable row level security;
alter table public.tasks enable row level security;
alter table public.feedback enable row level security;

drop policy if exists "Users can view their own profile" on public.profiles;
drop policy if exists "Users can update their own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Users can insert their own profile" on public.profiles;
drop policy if exists "profiles_select_own" on public.profiles;
drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;

create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "Anyone can view published newsletters" on public.newsletters;
drop policy if exists "Users can insert their own newsletters" on public.newsletters;
drop policy if exists "Users can update their own newsletters" on public.newsletters;
drop policy if exists "newsletters_select_published_or_own" on public.newsletters;
drop policy if exists "newsletters_insert_own" on public.newsletters;
drop policy if exists "newsletters_update_own" on public.newsletters;
drop policy if exists "newsletters_delete_own" on public.newsletters;

create policy "newsletters_select_published_or_own"
  on public.newsletters for select
  to anon, authenticated
  using (published or (select auth.uid()) = author_id);

create policy "newsletters_insert_own"
  on public.newsletters for insert
  to authenticated
  with check ((select auth.uid()) = author_id);

create policy "newsletters_update_own"
  on public.newsletters for update
  to authenticated
  using ((select auth.uid()) = author_id)
  with check ((select auth.uid()) = author_id);

create policy "newsletters_delete_own"
  on public.newsletters for delete
  to authenticated
  using ((select auth.uid()) = author_id);

drop policy if exists "likes_select_own" on public.likes;
drop policy if exists "likes_insert_own" on public.likes;
drop policy if exists "likes_delete_own" on public.likes;

create policy "likes_select_own"
  on public.likes for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "likes_insert_own"
  on public.likes for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "likes_delete_own"
  on public.likes for delete
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "bookmarks_select_own" on public.bookmarks;
drop policy if exists "bookmarks_insert_own" on public.bookmarks;
drop policy if exists "bookmarks_delete_own" on public.bookmarks;

create policy "bookmarks_select_own"
  on public.bookmarks for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "bookmarks_insert_own"
  on public.bookmarks for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "bookmarks_delete_own"
  on public.bookmarks for delete
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "comments_select_authenticated" on public.comments;
drop policy if exists "comments_insert_own" on public.comments;
drop policy if exists "comments_update_own" on public.comments;
drop policy if exists "comments_delete_own" on public.comments;

create policy "comments_select_authenticated"
  on public.comments for select
  to authenticated
  using (true);

create policy "comments_insert_own"
  on public.comments for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "comments_update_own"
  on public.comments for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "comments_delete_own"
  on public.comments for delete
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "tasks_select_own" on public.tasks;
drop policy if exists "tasks_insert_own" on public.tasks;
drop policy if exists "tasks_update_own" on public.tasks;
drop policy if exists "tasks_delete_own" on public.tasks;

create policy "tasks_select_own"
  on public.tasks for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "tasks_insert_own"
  on public.tasks for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "tasks_update_own"
  on public.tasks for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "tasks_delete_own"
  on public.tasks for delete
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "feedback_select_own" on public.feedback;
drop policy if exists "feedback_insert_own" on public.feedback;

create policy "feedback_select_own"
  on public.feedback for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "feedback_insert_own"
  on public.feedback for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

drop trigger if exists newsletters_touch_updated_at on public.newsletters;
create trigger newsletters_touch_updated_at
  before update on public.newsletters
  for each row execute function public.touch_updated_at();

drop trigger if exists comments_touch_updated_at on public.comments;
create trigger comments_touch_updated_at
  before update on public.comments
  for each row execute function public.touch_updated_at();

drop trigger if exists tasks_touch_updated_at on public.tasks;
create trigger tasks_touch_updated_at
  before update on public.tasks
  for each row execute function public.touch_updated_at();

create or replace function public.refresh_newsletter_like_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  affected_post_id uuid;
begin
  affected_post_id := case when tg_op = 'DELETE' then old.post_id else new.post_id end;

  update public.newsletters
  set likes = (
    select count(*)::integer
    from public.likes
    where post_id = affected_post_id
  )
  where id = affected_post_id;

  if tg_op = 'DELETE' then
    return old;
  end if;

  return new;
end;
$$;

drop trigger if exists likes_refresh_newsletter_count on public.likes;
create trigger likes_refresh_newsletter_count
  after insert or delete on public.likes
  for each row execute function public.refresh_newsletter_like_count();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, department)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'department', 'Product Team')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

grant select on public.newsletters to anon, authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant insert, update, delete on public.newsletters to authenticated;
grant select, insert, delete on public.likes to authenticated;
grant select, insert, delete on public.bookmarks to authenticated;
grant select, insert, update, delete on public.comments to authenticated;
grant select, insert, update, delete on public.tasks to authenticated;
grant select, insert on public.feedback to authenticated;
