import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { AccountSettings, NewPostData } from '../../types/newsletter';
import { PostEditorView } from './PostEditorView';

vi.mock('./ImageUpload', () => ({
  ImageUpload: () => <div>Image upload</div>,
}));

vi.mock('./ViewHeader', () => ({
  ViewHeader: () => null,
}));

const accountSettings: AccountSettings = {
  theme: 'light',
  notifications: { email: true, push: true, newsletter: true },
  privacy: { profileVisible: true, showActivity: true },
};

function EditorHarness({ onSubmit, isSubmitting = false }: { onSubmit: (event: React.FormEvent) => void; isSubmitting?: boolean }) {
  const [post, setPost] = useState<NewPostData>({
    title: '',
    category: 'Product Updates',
    excerpt: '',
    tags: '',
    images: [],
  });

  return (
    <PostEditorView
      mode="create"
      post={post}
      setPost={setPost}
      onSubmit={onSubmit}
      onCancel={() => undefined}
      isSubmitting={isSubmitting}
      accountSettings={accountSettings}
      setAccountSettings={() => undefined}
    />
  );
}

describe('PostEditorView', () => {
  it('requires a title and content before submitting', () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(<EditorHarness onSubmit={onSubmit} />);
    const submitButton = screen.getByRole('button', { name: 'Publish Post' });
    const form = submitButton.closest('form');

    expect(form).not.toBeNull();
    expect(form).not.toBeValid();
    fireEvent.click(submitButton);
    expect(onSubmit).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText('Title *'), { target: { value: 'Quarterly update' } });
    fireEvent.change(screen.getByLabelText('Content *'), { target: { value: 'A complete company update.' } });

    expect(form).toBeValid();
    fireEvent.submit(form as HTMLFormElement);

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('disables submission while publishing', () => {
    render(<EditorHarness onSubmit={() => undefined} isSubmitting />);

    expect(screen.getByRole('button', { name: 'Publishing...' })).toBeDisabled();
  });
});
