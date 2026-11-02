import { Loader2, Save, Upload, X } from 'lucide-react';
import type { AccountSettings, NewPostData } from '../../types/newsletter';
import ThemeWrapper from '../ThemeWrapper';
import { ImageUpload } from './ImageUpload';
import { ViewHeader } from './ViewHeader';

interface PostEditorViewProps {
  mode: 'create' | 'edit';
  post: NewPostData;
  setPost: (post: NewPostData) => void;
  onSubmit: (event: React.FormEvent) => void;
  onCancel: () => void;
  isSubmitting: boolean;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

export function PostEditorView({
  mode,
  post,
  setPost,
  onSubmit,
  onCancel,
  isSubmitting,
  accountSettings,
  setAccountSettings,
}: PostEditorViewProps) {
  const isEditing = mode === 'edit';

  return (
    <ThemeWrapper>
      <ViewHeader
        title={isEditing ? 'Edit Post' : 'Create Post'}
        onBack={onCancel}
        backLabel={isEditing ? 'Article' : 'Home'}
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
      />

      <main className="app-container-narrow app-page">
        <div className="mb-5 sm:mb-7">
          <h1 className="page-title">{isEditing ? 'Edit newsletter post' : 'Create a newsletter post'}</h1>
          <p className="page-description">
            {isEditing
              ? 'Update the article content, category, tags, or images.'
              : 'Share a concise update with the rest of the company.'}
          </p>
        </div>

        <div className="app-card p-4 sm:p-8">
          <form onSubmit={onSubmit} className="space-y-5 sm:space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-ink" htmlFor="post-title">
                Title *
              </label>
              <input
                id="post-title"
                type="text"
                value={post.title}
                onChange={(event) => setPost({ ...post, title: event.target.value })}
                className="app-input px-4 py-3"
                placeholder="Enter post title"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-ink" htmlFor="post-category">
                Category *
              </label>
              <select
                id="post-category"
                value={post.category}
                onChange={(event) => setPost({ ...post, category: event.target.value })}
                className="app-input px-4 py-3"
                required
              >
                <option value="Product Updates">Product Updates</option>
                <option value="Team News">Team News</option>
                <option value="Customer Stories">Customer Stories</option>
                <option value="Tech Updates">Tech Updates</option>
                <option value="Company News">Company News</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-ink" htmlFor="post-content">
                Content *
              </label>
              <textarea
                id="post-content"
                value={post.excerpt}
                onChange={(event) => setPost({ ...post, excerpt: event.target.value })}
                className="app-input px-4 py-3"
                placeholder="Write your post content here..."
                rows={10}
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-ink" htmlFor="post-tags">
                Tags
              </label>
              <input
                id="post-tags"
                type="text"
                value={post.tags}
                onChange={(event) => setPost({ ...post, tags: event.target.value })}
                className="app-input px-4 py-3"
                placeholder="news, update, feature (comma separated)"
              />
            </div>

            <div>
              <span className="mb-2 block text-sm font-medium text-ink">Images</span>
              <ImageUpload
                images={post.images}
                onImagesChange={(images) => setPost({ ...post, images })}
                maxImages={5}
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:gap-4">
              <button type="button" onClick={onCancel} className="btn-secondary px-6 py-3">
                <X className="h-4 w-4" />
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex-1 px-6 py-3 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : isEditing ? (
                  <Save className="h-4 w-4" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                {isSubmitting
                  ? isEditing ? 'Saving...' : 'Publishing...'
                  : isEditing ? 'Save Changes' : 'Publish Post'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </ThemeWrapper>
  );
}
