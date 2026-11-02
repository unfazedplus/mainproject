create or replace function public.get_platform_stats()
returns table (
  active_staff bigint,
  newsletter_views bigint,
  discussions bigint,
  engagement_rate integer,
  published_posts bigint
)
language sql
stable
security definer
set search_path = public
as $$
  with totals as (
    select
      coalesce(sum(views), 0)::bigint as view_count,
      coalesce(sum(likes), 0)::bigint as like_count,
      count(*) filter (where published)::bigint as post_count
    from public.newsletters
    where published
  ),
  activity as (
    select
      (select count(*)::bigint from public.comments) as comment_count,
      (select count(*)::bigint from public.bookmarks) as bookmark_count
  )
  select
    (select count(*)::bigint from public.profiles),
    totals.view_count,
    activity.comment_count,
    case
      when totals.view_count = 0 then 0
      else least(
        100,
        round(
          100.0 * (totals.like_count + activity.comment_count + activity.bookmark_count)
          / totals.view_count
        )::integer
      )
    end,
    totals.post_count
  from totals
  cross join activity;
$$;

create or replace function public.increment_newsletter_views(target_newsletter_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  updated_views integer;
begin
  update public.newsletters
  set views = views + 1
  where id = target_newsletter_id
    and (published or author_id = (select auth.uid()))
  returning views into updated_views;

  if updated_views is null then
    raise exception 'Newsletter not found or unavailable';
  end if;

  return updated_views;
end;
$$;

revoke all on function public.get_platform_stats() from public;
revoke all on function public.increment_newsletter_views(uuid) from public;

grant execute on function public.get_platform_stats() to anon, authenticated;
grant execute on function public.increment_newsletter_views(uuid) to authenticated;
