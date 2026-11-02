import type { User } from '@supabase/supabase-js';
import type { Comment, Newsletter } from '../types/newsletter';
import { formatNewsletterDate } from './dateFormatter';
import { supabase } from './supabase';

interface CommentRow {
  id: string;
  newsletter_id: string;
  user_id: string;
  author_name: string;
  content: string;
  created_at: string;
}

async function getCurrentUser(): Promise<User | null> {
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error) {
    throw new Error(`Could not verify the current user: ${error.message}`);
  }

  return user;
}

async function requireCurrentUser(): Promise<User> {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error('You must be signed in to perform this action.');
  }

  return user;
}

function mapCommentRow(row: CommentRow, currentUserId: string): Comment {
  const isOwn = row.user_id === currentUserId;

  return {
    id: row.id,
    userId: row.user_id,
    author: isOwn ? 'You' : row.author_name,
    text: row.content,
    date: formatNewsletterDate(row.created_at),
    createdAt: row.created_at,
    isOwn,
  };
}

export async function fetchBookmarkedPostsForUser(): Promise<Set<string>> {
  const user = await getCurrentUser();
  if (!user) return new Set();

  const { data, error } = await supabase
    .from('bookmarks')
    .select('newsletter_id')
    .eq('user_id', user.id);

  if (error) {
    throw new Error(`Could not load bookmarks: ${error.message}`);
  }

  return new Set((data || []).map((row: { newsletter_id: string }) => row.newsletter_id));
}

export async function setPostBookmark(postId: string, bookmarked: boolean): Promise<void> {
  const user = await requireCurrentUser();

  if (bookmarked) {
    const { error } = await supabase
      .from('bookmarks')
      .upsert(
        { user_id: user.id, newsletter_id: postId },
        { onConflict: 'user_id,newsletter_id', ignoreDuplicates: true },
      );

    if (error) {
      throw new Error(`Could not save the bookmark: ${error.message}`);
    }
    return;
  }

  const { error } = await supabase
    .from('bookmarks')
    .delete()
    .eq('user_id', user.id)
    .eq('newsletter_id', postId);

  if (error) {
    throw new Error(`Could not remove the bookmark: ${error.message}`);
  }
}

export async function fetchCommentsForNewsletters(
  newsletterIds: string[],
): Promise<Map<string, Comment[]>> {
  const commentsByNewsletter = new Map<string, Comment[]>();
  if (newsletterIds.length === 0) return commentsByNewsletter;

  const user = await getCurrentUser();
  if (!user) return commentsByNewsletter;

  const { data, error } = await supabase
    .from('comments')
    .select('id, newsletter_id, user_id, author_name, content, created_at')
    .in('newsletter_id', newsletterIds)
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(`Could not load comments: ${error.message}`);
  }

  for (const row of (data || []) as CommentRow[]) {
    const comments = commentsByNewsletter.get(row.newsletter_id) || [];
    comments.push(mapCommentRow(row, user.id));
    commentsByNewsletter.set(row.newsletter_id, comments);
  }

  return commentsByNewsletter;
}

export async function createComment(
  newsletterId: string,
  content: string,
  preferredAuthorName: string,
): Promise<Comment> {
  const user = await requireCurrentUser();
  const trimmedContent = content.trim();
  const authorName = preferredAuthorName.trim()
    || user.user_metadata?.full_name
    || user.email?.split('@')[0]
    || 'Staff member';

  const { data, error } = await supabase
    .from('comments')
    .insert({
      newsletter_id: newsletterId,
      user_id: user.id,
      author_name: authorName,
      content: trimmedContent,
    })
    .select('id, newsletter_id, user_id, author_name, content, created_at')
    .single();

  if (error) {
    throw new Error(`Could not post the comment: ${error.message}`);
  }

  return mapCommentRow(data as CommentRow, user.id);
}

export async function deleteComment(commentId: string): Promise<void> {
  const user = await requireCurrentUser();
  const { error } = await supabase
    .from('comments')
    .delete()
    .eq('id', commentId)
    .eq('user_id', user.id);

  if (error) {
    throw new Error(`Could not delete the comment: ${error.message}`);
  }
}

export function applyCommentsToNewsletters(
  newsletters: Newsletter[],
  commentsByNewsletter: Map<string, Comment[]>,
): Newsletter[] {
  return newsletters.map((newsletter) => {
    const commentsList = commentsByNewsletter.get(newsletter.id) || [];
    return {
      ...newsletter,
      comments: commentsList.length,
      commentsList,
    };
  });
}
