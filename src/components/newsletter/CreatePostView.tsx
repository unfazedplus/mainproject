import { Loader2, Upload, X } from "lucide-react";
import type { NewPostData, AccountSettings } from "../../types/newsletter";
import { ImageUpload } from "./ImageUpload";
import ThemeWrapper from "../ThemeWrapper";
import { ViewHeader } from "./ViewHeader";

interface CreatePostViewProps {
  newPost: NewPostData;
  setNewPost: (post: NewPostData) => void;
  handleCreatePost: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  setCurrentView: (view: "login" | "home" | "article" | "create") => void;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

export function CreatePostView({
  newPost,
  setNewPost,
  handleCreatePost,
  isSubmitting,
  setCurrentView,
  accountSettings,
  setAccountSettings
}: CreatePostViewProps) {
  return (
    <ThemeWrapper>
      <ViewHeader
        title="Create Post"
        onBack={() => setCurrentView("home")}
        backLabel="Home"
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
      />

      <main className="app-container-narrow app-page">
        <div className="mb-5 sm:mb-7">
          <h1 className="page-title">Create a newsletter post</h1>
          <p className="page-description">Share a concise update with the rest of the company.</p>
        </div>
        <div className="app-card p-4 sm:p-8">
          <form onSubmit={handleCreatePost} className="space-y-5 sm:space-y-6">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Title *
              </label>
              <input
                type="text"
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                className="app-input px-4 py-3"
                placeholder="Enter post title"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Category *
              </label>
              <select
                value={newPost.category}
                onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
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
              <label className="block text-sm font-medium text-ink mb-2">
                Content *
              </label>
              <textarea
                value={newPost.excerpt}
                onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                className="app-input px-4 py-3"
                placeholder="Write your post content here..."
                rows={6}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Tags
              </label>
              <input
                type="text"
                value={newPost.tags}
                onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                className="app-input px-4 py-3"
                placeholder="news, update, feature (comma separated)"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">
                Images
              </label>
              <ImageUpload
                images={newPost.images}
                onImagesChange={(images) => setNewPost({ ...newPost, images })}
                maxImages={5}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-line">
              <button
                type="button"
                onClick={() => setCurrentView("home")}
                className="btn-secondary px-6 py-3"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-primary flex-1 px-6 py-3 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                {isSubmitting ? 'Publishing...' : 'Publish Post'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </ThemeWrapper>
  );
}
