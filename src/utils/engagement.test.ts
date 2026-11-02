import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createComment, setPostBookmark } from './engagement';

const supabaseMock = vi.hoisted(() => ({
  auth: {
    getUser: vi.fn(),
  },
  from: vi.fn(),
}));

vi.mock('./supabase', () => ({
  supabase: supabaseMock,
}));

const user = {
  id: 'user-1',
  email: 'person@example.com',
  user_metadata: { full_name: 'Person Example' },
};

describe('engagement persistence', () => {
  beforeEach(() => {
    supabaseMock.auth.getUser.mockReset();
    supabaseMock.from.mockReset();
    supabaseMock.auth.getUser.mockResolvedValue({ data: { user }, error: null });
  });

  it('saves and removes bookmarks for the current user', async () => {
    const upsert = vi.fn().mockResolvedValue({ error: null });
    supabaseMock.from.mockReturnValueOnce({ upsert });

    await setPostBookmark('post-1', true);

    expect(upsert).toHaveBeenCalledWith(
      { user_id: 'user-1', newsletter_id: 'post-1' },
      { onConflict: 'user_id,newsletter_id', ignoreDuplicates: true },
    );

    const secondEq = vi.fn().mockResolvedValue({ error: null });
    const firstEq = vi.fn().mockReturnValue({ eq: secondEq });
    const deleteRecord = vi.fn().mockReturnValue({ eq: firstEq });
    supabaseMock.from.mockReturnValueOnce({ delete: deleteRecord });

    await setPostBookmark('post-1', false);

    expect(firstEq).toHaveBeenCalledWith('user_id', 'user-1');
    expect(secondEq).toHaveBeenCalledWith('newsletter_id', 'post-1');
  });

  it('creates a trimmed comment owned by the current user', async () => {
    const single = vi.fn().mockResolvedValue({
      data: {
        id: 'comment-1',
        newsletter_id: 'post-1',
        user_id: 'user-1',
        author_name: 'Preferred Name',
        content: 'Useful update',
        created_at: '2026-11-02T09:00:00.000Z',
      },
      error: null,
    });
    const select = vi.fn().mockReturnValue({ single });
    const insert = vi.fn().mockReturnValue({ select });
    supabaseMock.from.mockReturnValue({ insert });

    const comment = await createComment('post-1', '  Useful update  ', 'Preferred Name');

    expect(insert).toHaveBeenCalledWith({
      newsletter_id: 'post-1',
      user_id: 'user-1',
      author_name: 'Preferred Name',
      content: 'Useful update',
    });
    expect(comment).toMatchObject({
      id: 'comment-1',
      author: 'You',
      text: 'Useful update',
      isOwn: true,
    });
  });
});
