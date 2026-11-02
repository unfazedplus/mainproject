import { lazy, Suspense, useCallback, useState, useEffect } from "react";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import * as storage from "../utils/storage";
import { supabase } from "../utils/supabase";
import {
  createNewsletter,
  deleteNewsletter,
  fetchNewsletters,
  incrementNewsletterViews,
  updateNewsletter,
} from "../utils/newsletters";
import { EMPTY_PLATFORM_STATS, fetchPlatformStats, formatMetric } from "../utils/statistics";
import { ProtectedRoute } from "./ProtectedRoute";
import { auth } from "../utils/auth";
import {
  applyCommentsToNewsletters,
  createComment,
  deleteComment,
  fetchBookmarkedPostsForUser,
  fetchCommentsForNewsletters,
  setPostBookmark,
} from "../utils/engagement";
import { useToast } from "../hooks/useToast";
import "../styles/tailwindcss.css";
import "../styles/pwa.css";

import type {
  Newsletter,
  StatItem,
  NewPostData,
  UserProfile,
  AccountSettings,
  PlatformStats,
} from "../types/newsletter";
import { Users, Eye, Loader2, MessageCircle, TrendingUp } from "lucide-react";

const LandingView = lazy(() => import("./newsletter/LandingView").then((module) => ({ default: module.LandingView })));
const LoginView = lazy(() => import("./newsletter/LoginView").then((module) => ({ default: module.LoginView })));
const SignupView = lazy(() => import("./newsletter/SignupView").then((module) => ({ default: module.SignupView })));
const PostEditorView = lazy(() => import("./newsletter/PostEditorView").then((module) => ({ default: module.PostEditorView })));
const ArticleView = lazy(() => import("./newsletter/ArticleView").then((module) => ({ default: module.ArticleView })));
const HomeView = lazy(() => import("./newsletter/HomeView").then((module) => ({ default: module.HomeView })));
const ProfileView = lazy(() => import("./newsletter/ProfileView").then((module) => ({ default: module.ProfileView })));
const EditProfileView = lazy(() => import("./newsletter/EditProfileView").then((module) => ({ default: module.EditProfileView })));
const AccountSettingsView = lazy(() => import("./newsletter/AccountSettingsView").then((module) => ({ default: module.AccountSettingsView })));
const FeedbackView = lazy(() => import("./newsletter/FeedbackView").then((module) => ({ default: module.FeedbackView })));
const TaskManagerView = lazy(() => import("./newsletter/TaskManagerView").then((module) => ({ default: module.TaskManagerView })));
const SurveyView = lazy(() => import("./newsletter/SurveyView").then((module) => ({ default: module.SurveyView })));
const ResetPasswordView = lazy(() => import("./newsletter/ResetPasswordView").then((module) => ({ default: module.ResetPasswordView })));

function RouteLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-secondary p-4" role="status">
      <div className="app-card flex items-center gap-3 px-5 py-4 text-sm font-medium text-ink-secondary">
        <Loader2 className="h-5 w-5 animate-spin text-orange-500" />
        Loading view...
      </div>
    </div>
  );
}

interface ArticleViewWrapperProps {
  newsletters: Newsletter[];
  likedPosts: Set<string>;
  bookmarkedPosts: Set<string>;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => Promise<void>;
  newComment: string;
  setNewComment: (comment: string) => void;
  handleAddComment: (postId: string) => Promise<void>;
  handleDeleteComment: (postId: string, commentId: string) => Promise<void>;
  bookmarkingPosts: Set<string>;
  isSubmittingComment: boolean;
  deletingCommentId: string | null;
  isDataLoaded: boolean;
  currentUserId: string | null;
  handleDeletePost: (postId: string) => Promise<boolean>;
  isDeletingPost: boolean;
  handleShare: (newsletter: Newsletter) => Promise<void>;
  recordArticleView: (postId: string) => Promise<void>;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

interface EditPostRouteProps {
  newsletters: Newsletter[];
  currentUserId: string | null;
  isDataLoaded: boolean;
  isSubmitting: boolean;
  onUpdate: (postId: string, post: NewPostData) => Promise<void>;
  accountSettings: AccountSettings;
  setAccountSettings: (settings: AccountSettings) => void;
}

function newsletterToPostData(newsletter: Newsletter): NewPostData {
  return {
    title: newsletter.title,
    category: newsletter.category,
    excerpt: newsletter.excerpt,
    tags: newsletter.tags.join(', '),
    images: newsletter.images && newsletter.images.length > 0
      ? newsletter.images
      : newsletter.image && !newsletter.image.includes('/api/placeholder')
        ? [newsletter.image]
        : [],
  };
}

function parseTags(tags: string): string[] {
  return tags
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

async function loadEngagementForNewsletters(
  newsletters: Newsletter[],
  fallbackBookmarks: Set<string>,
) {
  const [bookmarksResult, commentsResult] = await Promise.allSettled([
    fetchBookmarkedPostsForUser(),
    fetchCommentsForNewsletters(newsletters.map((newsletter) => newsletter.id)),
  ]);

  if (bookmarksResult.status === 'rejected') {
    console.warn('Using locally cached bookmarks:', bookmarksResult.reason);
  }

  if (commentsResult.status === 'rejected') {
    console.warn('Comments could not be loaded:', commentsResult.reason);
  }

  return {
    bookmarkedPosts: bookmarksResult.status === 'fulfilled'
      ? bookmarksResult.value
      : fallbackBookmarks,
    newsletters: commentsResult.status === 'fulfilled'
      ? applyCommentsToNewsletters(newsletters, commentsResult.value)
      : newsletters,
  };
}

function ArticleViewWrapper({
  newsletters,
  likedPosts,
  bookmarkedPosts,
  toggleLike,
  toggleBookmark,
  newComment,
  setNewComment,
  handleAddComment,
  handleDeleteComment,
  bookmarkingPosts,
  isSubmittingComment,
  deletingCommentId,
  isDataLoaded,
  currentUserId,
  handleDeletePost,
  isDeletingPost,
  handleShare,
  recordArticleView,
  accountSettings,
  setAccountSettings,
}: ArticleViewWrapperProps) {
  const { id } = useParams<{ id: string }>();
  const article = newsletters.find((newsletter) => newsletter.id === id);

  useEffect(() => {
    if (!isDataLoaded || !article) return;
    void recordArticleView(article.id);
  }, [article, isDataLoaded, recordArticleView]);

  if (!isDataLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-ink-secondary">Loading article...</div>;
  }

  if (!article) {
    return <div className="min-h-screen flex items-center justify-center">Article not found.</div>;
  }

  return (
    <ArticleView
      article={article}
      likedPosts={likedPosts}
      bookmarkedPosts={bookmarkedPosts}
      toggleLike={toggleLike}
      toggleBookmark={toggleBookmark}
      newComment={newComment}
      setNewComment={setNewComment}
      handleAddComment={handleAddComment}
      handleDeleteComment={handleDeleteComment}
      isBookmarkSaving={bookmarkingPosts.has(article.id)}
      isSubmittingComment={isSubmittingComment}
      deletingCommentId={deletingCommentId}
      canManageArticle={currentUserId === article.authorId}
      onDeleteArticle={handleDeletePost}
      isDeletingArticle={isDeletingPost}
      onShare={handleShare}
      accountSettings={accountSettings}
      setAccountSettings={setAccountSettings}
    />
  );
}

function EditPostRoute({
  newsletters,
  currentUserId,
  isDataLoaded,
  isSubmitting,
  onUpdate,
  accountSettings,
  setAccountSettings,
}: EditPostRouteProps) {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const article = newsletters.find((newsletter) => newsletter.id === id);
  const [post, setPost] = useState<NewPostData>({
    title: '',
    category: 'Product Updates',
    excerpt: '',
    tags: '',
    images: [],
  });

  useEffect(() => {
    if (article) setPost(newsletterToPostData(article));
  }, [article]);

  if (!isDataLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-ink-secondary">Loading post...</div>;
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="app-card max-w-md p-6 text-center">
          <h1 className="text-xl font-semibold text-ink">Post not found</h1>
          <button type="button" className="btn-primary mt-5 px-5" onClick={() => navigate('/')}>
            Return Home
          </button>
        </div>
      </div>
    );
  }

  if (article.authorId !== currentUserId) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="app-card max-w-md p-6 text-center">
          <h1 className="text-xl font-semibold text-ink">You cannot edit this post</h1>
          <p className="mt-2 text-sm text-ink-secondary">Only the original author can make changes.</p>
          <button
            type="button"
            className="btn-primary mt-5 px-5"
            onClick={() => navigate(`/article/${article.id}`)}
          >
            Return to Article
          </button>
        </div>
      </div>
    );
  }

  return (
    <PostEditorView
      mode="edit"
      post={post}
      setPost={setPost}
      onSubmit={(event) => {
        event.preventDefault();
        void onUpdate(article.id, post);
      }}
      onCancel={() => navigate(`/article/${article.id}`)}
      isSubmitting={isSubmitting}
      accountSettings={accountSettings}
      setAccountSettings={setAccountSettings}
    />
  );
}

export default function NewsletterPlatform() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [showProfile, setShowProfile] = useState(false);

  // Initialize state with data from storage
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const [bookmarkedPosts, setBookmarkedPosts] = useState<Set<string>>(new Set());

  const [loginData, setLoginData] = useState<{
    email: string;
    password: string;
  }>({ email: "", password: "" });

  const [signupData, setSignupData] = useState<{
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    department: string;
  }>({ name: "", email: "", password: "", confirmPassword: "", department: "" });

  const [newComment, setNewComment] = useState<string>("");

  const [newsletters, setNewsletters] = useState<Newsletter[]>([]);

  const [newPost, setNewPost] = useState<NewPostData>({
    title: "",
    category: "Product Updates",
    excerpt: "",
    tags: "",
    images: [],
  });

  // New state for user profile and account settings
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: "",
    email: "",
    location: "",
    profilePicture: "",
    department: "Product Team",
    joinedDate: "January 2024",
  });

  const [accountSettings, setAccountSettings] = useState<AccountSettings>({
    theme: "light",
    notifications: {
      email: true,
      push: true,
      newsletter: true,
    },
    privacy: {
      profileVisible: true,
      showActivity: true,
    },
  });

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [hasLoadedInitialData, setHasLoadedInitialData] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [bookmarkingPosts, setBookmarkingPosts] = useState<Set<string>>(new Set());
  const [deletingCommentId, setDeletingCommentId] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isUpdatingPost, setIsUpdatingPost] = useState(false);
  const [isDeletingPost, setIsDeletingPost] = useState(false);
  const [platformStats, setPlatformStats] = useState<PlatformStats>(EMPTY_PLATFORM_STATS);

  const refreshPlatformStats = useCallback(async () => {
    const updatedStats = await fetchPlatformStats();
    if (updatedStats) setPlatformStats(updatedStats);
  }, []);

  const recordArticleView = useCallback(async (postId: string) => {
    try {
      const updatedViews = await incrementNewsletterViews(postId);
      if (updatedViews === null) return;

      setNewsletters((current) => current.map((newsletter) => (
        newsletter.id === postId ? { ...newsletter, views: updatedViews } : newsletter
      )));
      await refreshPlatformStats();
    } catch (error) {
      console.warn('Article view was not recorded:', error);
    }
  }, [refreshPlatformStats]);

  const handleViewChange = (view: string) => {
    navigate(`/${view === "home" ? "" : view}`);
  };

const fetchLikedPostsForUser = async (): Promise<Set<string>> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return new Set();

    const { data, error } = await supabase
      .from('likes')
      .select('post_id')
      .eq('user_id', user.id);

    if (error) {
      console.error('Failed to fetch liked posts:', error);
      return new Set();
    }

    return new Set((data || []).map((row: { post_id: string }) => row.post_id));
  };

  // Load data from storage on mount
  useEffect(() => {
    const initializeData = async () => {
      try {
        // Load all data from storage
        const [liked, cachedBookmarks, login, signup, newslettersData, profile, settings, search, authResult, statsData] = await Promise.all([
          fetchLikedPostsForUser(),
          storage.getBookmarkedPosts(new Set()),
          storage.getLoginData({ email: "", password: "" }),
          storage.getSignupData({ name: "", email: "", password: "", confirmPassword: "", department: "" }),
          fetchNewsletters(),
          storage.getUserProfile({
            name: "",
            email: "",
            location: "",
            profilePicture: "",
            department: "Product Team",
            joinedDate: "January 2024",
          }),
          storage.getAccountSettings({
            theme: "light",
            notifications: {
              email: true,
              push: true,
              newsletter: true,
            },
            privacy: {
              profileVisible: true,
              showActivity: true,
            },
          }),
          storage.getSearchQuery(""),
          supabase.auth.getUser(),
          fetchPlatformStats(),
        ]);
        const engagement = await loadEngagementForNewsletters(newslettersData, cachedBookmarks);

        // Set all states with loaded data
        setLikedPosts(liked);
        setBookmarkedPosts(engagement.bookmarkedPosts);
        setLoginData(login);
        setSignupData(signup);
        setNewsletters(engagement.newsletters);
        setUserProfile(profile);
        setAccountSettings(settings);
        setSearchQuery(search);
        setCurrentUserId(authResult.data.user?.id || null);
        if (statsData) setPlatformStats(statsData);
      } catch (error) {
        console.error("Failed to load data from storage:", error);
        showToast('Some saved data could not be loaded. You can continue using the app.', 'warning');
        // Don't throw the error to prevent app crash
      }
    };
    initializeData().then(() => {
      setHasLoadedInitialData(true);
    });
  }, [showToast]);

  // Initialize theme on app start
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(accountSettings.theme);
  }, [accountSettings.theme]);

  // Update storage when state changes
  useEffect(() => {
    const saveData = async () => {
      try {
        await Promise.all([
        
          storage.setBookmarkedPosts(bookmarkedPosts),
          storage.setLoginData(loginData),
          storage.setSignupData(signupData),
          storage.setUserProfile(userProfile),
          storage.setAccountSettings(accountSettings),
          storage.setSearchQuery(searchQuery),
        ]);
      } catch (error) {
        console.error("Failed to save data to storage:", error);
        // Don't throw the error to prevent app crash
      }
    };

    if (hasLoadedInitialData) {
      saveData();}
    }, [
    hasLoadedInitialData,
    bookmarkedPosts,
    loginData,
    signupData,
    userProfile,
    accountSettings,
    searchQuery,
  ]);

  const toggleLike = async (postId: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      showToast('You must be signed in to like a post.', 'warning');
      return;
    }

    const isLiked = likedPosts.has(postId);

    if (isLiked) {
      const { error } = await supabase
        .from('likes')
        .delete()
        .eq('post_id', postId)
        .eq('user_id', user.id);

      if (error) {
        console.error('Failed to unlike post:', error);
        showToast('Could not update the post reaction.', 'error');
        return;
      }

      const newLiked = new Set(likedPosts);
      newLiked.delete(postId);
      setLikedPosts(newLiked);
      setNewsletters(newsletters.map(n => n.id === postId ? { ...n, likes: Math.max(0, n.likes - 1) } : n));
    } else {
      const { error } = await supabase
        .from('likes')
        .insert({ post_id: postId, user_id: user.id });

      if (error) {
        console.error('Failed to like post:', error);
        showToast('Could not update the post reaction.', 'error');
        return;
      }

      const newLiked = new Set(likedPosts);
      newLiked.add(postId);
      setLikedPosts(newLiked);
      setNewsletters(newsletters.map(n => n.id === postId ? { ...n, likes: n.likes + 1 } : n));
    }

    void refreshPlatformStats();
  };

  const handleLogout = async () => {
    await auth.logout();
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
    setLikedPosts(new Set());
    setBookmarkedPosts(new Set());
    setCurrentUserId(null);
    setUserProfile({
      name: "",
      email: "",
      location: "",
      profilePicture: "",
      department: "Product Team",
      joinedDate: "January 2024",
    });
    navigate('/login');
    showToast('You have been signed out.', 'success');
  };

  const toggleBookmark = async (postId: string) => {
    if (bookmarkingPosts.has(postId)) return;

    const shouldBookmark = !bookmarkedPosts.has(postId);
    setBookmarkingPosts((current) => new Set(current).add(postId));

    try {
      await setPostBookmark(postId, shouldBookmark);
      setBookmarkedPosts((current) => {
        const next = new Set(current);
        if (shouldBookmark) next.add(postId);
        else next.delete(postId);
        return next;
      });
      void refreshPlatformStats();
      showToast(shouldBookmark ? 'Post saved.' : 'Post removed from saved items.', 'success');
    } catch (error) {
      console.error('Failed to persist bookmark:', error);
      setBookmarkedPosts((current) => {
        const next = new Set(current);
        if (shouldBookmark) next.add(postId);
        else next.delete(postId);
        return next;
      });
      showToast('Bookmark saved on this device only. Apply the database migration to sync it.', 'warning', 6000);
    } finally {
      setBookmarkingPosts((current) => {
        const next = new Set(current);
        next.delete(postId);
        return next;
      });
    }
  };

  const refreshEngagementData = async () => {
    const [liked, cachedBookmarks, newslettersData] = await Promise.all([
      fetchLikedPostsForUser(),
      storage.getBookmarkedPosts(new Set()),
      fetchNewsletters(),
    ]);
    const engagement = await loadEngagementForNewsletters(newslettersData, cachedBookmarks);

    setLikedPosts(liked);
    setBookmarkedPosts(engagement.bookmarkedPosts);
    setNewsletters(engagement.newsletters);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoggingIn) return;

    setIsLoggingIn(true);
    try {
      const result = await auth.login(loginData);

      if (result.success && result.user) {
        setCurrentUserId(result.user.id);
        const profileData = result.profileData;
        const { profileCache } = await import('../utils/profileCache');
        const fallbackProfile = profileCache.getProfile(result.user.id);

        if (fallbackProfile) {
          setUserProfile(fallbackProfile);
        } else {
          setUserProfile({
            name: result.user.name,
            email: result.user.email,
            location: profileData?.location || '',
            profilePicture: profileData?.avatar_url || '',
            department: result.user.department,
            joinedDate: profileData?.created_at ? new Date(profileData.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'January 2024'
          });
        }

        const [, settings] = await Promise.all([
          refreshEngagementData(),
          storage.getAccountSettings({
            theme: "light",
            notifications: { email: true, push: true, newsletter: true },
            privacy: { profileVisible: true, showActivity: true },
          }),
        ]);
        setAccountSettings(settings);
        void refreshPlatformStats();
        navigate('/');
        showToast('Welcome back.', 'success');
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error('Login failed:', error);
      showToast('Unable to sign in right now. Please try again.', 'error');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSigningUp) return;

    setIsSigningUp(true);
    try {
      const result = await auth.signup(signupData);

      if (result.success && result.user) {
        setCurrentUserId(result.user.id);
        setUserProfile({
          name: result.user.name,
          email: result.user.email,
          location: '',
          profilePicture: '',
          department: result.user.department,
          joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        });

        showToast(result.message, 'success', 6000);
        void refreshPlatformStats();

        if (result.message.includes('check your email')) {
          navigate('/login');
        } else {
          await refreshEngagementData();
          navigate('/');
        }
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error('Signup failed:', error);
      showToast('Unable to create your account right now. Please try again.', 'error');
    } finally {
      setIsSigningUp(false);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isCreatingPost) return;

    const title = newPost.title.trim();
    const content = newPost.excerpt.trim();
    if (!title || !content) {
      showToast('Add a title and content before publishing.', 'warning');
      return;
    }

    setIsCreatingPost(true);
    try {
      const { supabase } = await import('../utils/supabase');
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        showToast('You must be signed in to create a post.', 'warning');
        return;
      }

      const authorName = userProfile.name || user.email || "You";
      const authorRole = userProfile.department || "Staff Member";

      const profileUpsertData = {
        id: user.id,
        email: user.email || userProfile.email,
        full_name: authorName,
        department: authorRole
      };

      const { error: profileError } = await supabase
        .from('profiles')
        .upsert(profileUpsertData);

      if (profileError) {
        console.error('Profile upsert failed:', profileError);
      }

      const tagsArray = parseTags(newPost.tags);

      const created = await createNewsletter({
        title,
        content,
        category: newPost.category,
        tags: tagsArray,
        images: newPost.images,
        authorId: user.id,
        authorName: authorName,
        authorRole: authorRole,
      });

      if (!created) {
        showToast('Failed to create the post. Please try again.', 'error');
        return;
      }

      setNewsletters((current) => [created, ...current]);
      setNewPost({
        title: "",
        category: "Product Updates",
        excerpt: "",
        tags: "",
        images: [],
      });
      navigate("/");
      void refreshPlatformStats();
      showToast('Post published successfully.', 'success');
    } catch (error) {
      console.error("Error creating post:", error);
      showToast('Failed to create the post. Check the images and try again.', 'error');
    } finally {
      setIsCreatingPost(false);
    }
  };

  const handleUpdatePost = async (postId: string, post: NewPostData) => {
    if (isUpdatingPost) return;

    const title = post.title.trim();
    const content = post.excerpt.trim();
    if (!title || !content) {
      showToast('Add a title and content before saving.', 'warning');
      return;
    }

    setIsUpdatingPost(true);
    try {
      const updated = await updateNewsletter(postId, {
        title,
        content,
        category: post.category,
        tags: parseTags(post.tags),
        images: post.images,
      });

      if (!updated) {
        showToast('The post could not be updated. Confirm that you are the author and try again.', 'error');
        return;
      }

      setNewsletters((current) => current.map((newsletter) => {
        if (newsletter.id !== postId) return newsletter;
        return {
          ...updated,
          comments: newsletter.comments,
          commentsList: newsletter.commentsList,
        };
      }));
      navigate(`/article/${postId}`);
      showToast('Post updated successfully.', 'success');
    } catch (error) {
      console.error('Error updating post:', error);
      showToast('The post could not be updated. Please try again.', 'error');
    } finally {
      setIsUpdatingPost(false);
    }
  };

  const handleDeletePost = async (postId: string): Promise<boolean> => {
    if (isDeletingPost) return false;

    const post = newsletters.find((newsletter) => newsletter.id === postId);
    if (!post || post.authorId !== currentUserId) {
      showToast('Only the original author can delete this post.', 'error');
      return false;
    }

    setIsDeletingPost(true);
    try {
      const deleted = await deleteNewsletter(postId);
      if (!deleted) {
        showToast('The post could not be deleted. Please try again.', 'error');
        return false;
      }

      setNewsletters((current) => current.filter((newsletter) => newsletter.id !== postId));
      setLikedPosts((current) => {
        const next = new Set(current);
        next.delete(postId);
        return next;
      });
      setBookmarkedPosts((current) => {
        const next = new Set(current);
        next.delete(postId);
        return next;
      });
      navigate('/');
      void refreshPlatformStats();
      showToast('Post deleted.', 'success');
      return true;
    } catch (error) {
      console.error('Error deleting post:', error);
      showToast('The post could not be deleted. Please try again.', 'error');
      return false;
    } finally {
      setIsDeletingPost(false);
    }
  };

  const handleAddComment = async (postId: string) => {
    if (!newComment.trim() || isSubmittingComment) return;

    setIsSubmittingComment(true);
    try {
      const comment = await createComment(postId, newComment, userProfile.name);
      setNewsletters((current) => current.map((newsletter) => {
        if (newsletter.id !== postId) return newsletter;
        const commentsList = [...(newsletter.commentsList || []), comment];
        return { ...newsletter, comments: commentsList.length, commentsList };
      }));
      setNewComment("");
      void refreshPlatformStats();
      showToast('Comment posted.', 'success');
    } catch (error) {
      console.error('Failed to post comment:', error);
      showToast(error instanceof Error ? error.message : 'Could not post the comment.', 'error');
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (postId: string, commentId: string) => {
    if (deletingCommentId) return;

    setDeletingCommentId(commentId);
    try {
      await deleteComment(commentId);
      setNewsletters((current) => current.map((newsletter) => {
        if (newsletter.id !== postId || !newsletter.commentsList) return newsletter;
        const commentsList = newsletter.commentsList.filter((comment) => comment.id !== commentId);
        return { ...newsletter, comments: commentsList.length, commentsList };
      }));
      void refreshPlatformStats();
      showToast('Comment deleted.', 'success');
    } catch (error) {
      console.error('Failed to delete comment:', error);
      showToast(error instanceof Error ? error.message : 'Could not delete the comment.', 'error');
    } finally {
      setDeletingCommentId(null);
    }
  };

  const viewArticle = (articleId:string) => {
    navigate(`/article/${articleId}`);
  };

  const handleShare = async (newsletter: Newsletter) => {
    const articleUrl = `${window.location.origin}/article/${newsletter.id}`;
    const shareData = {
      title: newsletter.title,
      text: newsletter.excerpt,
      url: articleUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          showToast('Could not open the share menu.', 'error');
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(
          `${newsletter.title}\n${newsletter.excerpt}\n${articleUrl}`
        );
        showToast('Post link copied to the clipboard.', 'success');
      } catch (error) {
        console.error('Failed to copy post link:', error);
        showToast('Could not copy the post link.', 'error');
      }
    }
  };

  const stats: StatItem[] = [
    { icon: Users, label: "Staff Members", value: formatMetric(platformStats.activeStaff), change: "Live" },
    { icon: Eye, label: "Newsletter Views", value: formatMetric(platformStats.newsletterViews), change: "Live" },
    { icon: MessageCircle, label: "Discussions", value: formatMetric(platformStats.discussions), change: "Live" },
    { icon: TrendingUp, label: "Engagement", value: `${platformStats.engagementRate}%`, change: "Live" },
  ];
  const latestPublishedNewsletter = newsletters.find((newsletter) => newsletter.published !== false) || null;

  const commonProps = {
    newsletters,
    likedPosts,
    bookmarkedPosts,
    toggleLike,
    toggleBookmark,
    viewArticle,
    setCurrentView: handleViewChange,
    stats,
    accountSettings,
    setAccountSettings,
    handleShare,
  };

  return (
    <Suspense fallback={<RouteLoading />}>
      <Routes>
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <HomeView
              {...commonProps}
              showProfile={showProfile}
              setShowProfile={setShowProfile}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/landing"
        element={
          <LandingView
            stats={platformStats}
            latestNewsletter={latestPublishedNewsletter}
            isLoadingLatest={!hasLoadedInitialData}
            isSignedIn={currentUserId !== null}
          />
        }
      />
      <Route
        path="/login"
        element={
          <LoginView
            loginData={loginData}
            setLoginData={setLoginData}
            handleLogin={handleLogin}
            isSubmitting={isLoggingIn}
            setCurrentView={handleViewChange}
          />
        }
      />
      <Route
        path="/reset-password"
        element={<ResetPasswordView />}
      />
      <Route
        path="/signup"
        element={
          <SignupView
            signupData={signupData}
            setSignupData={setSignupData}
            handleSignup={handleSignup}
            isSubmitting={isSigningUp}
          />
        }
      />
      <Route
        path="/create"
        element={
          <ProtectedRoute>
            <PostEditorView
              mode="create"
              post={newPost}
              setPost={setNewPost}
              onSubmit={handleCreatePost}
              onCancel={() => navigate('/')}
              isSubmitting={isCreatingPost}
              accountSettings={accountSettings}
              setAccountSettings={setAccountSettings}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfileView
              setCurrentView={handleViewChange}
              userProfile={userProfile}
              currentUserId={currentUserId}
              bookmarkedPosts={bookmarkedPosts}
              newsletters={newsletters}
              viewArticle={viewArticle}
              accountSettings={accountSettings}
              setAccountSettings={setAccountSettings}
              handleLogout={handleLogout}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-profile"
        element={
          <ProtectedRoute>
            <EditProfileView
              setCurrentView={handleViewChange}
              userProfile={userProfile}
              setUserProfile={setUserProfile}
              accountSettings={accountSettings}
              setAccountSettings={setAccountSettings}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <AccountSettingsView
              setCurrentView={handleViewChange}
              accountSettings={accountSettings}
              setAccountSettings={setAccountSettings}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/feedback"
        element={
          <ProtectedRoute>
            <FeedbackView
              setCurrentView={handleViewChange}
              accountSettings={accountSettings}
              setAccountSettings={setAccountSettings}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/article/:id/edit"
        element={
          <ProtectedRoute>
            <EditPostRoute
              newsletters={newsletters}
              currentUserId={currentUserId}
              isDataLoaded={hasLoadedInitialData}
              isSubmitting={isUpdatingPost}
              onUpdate={handleUpdatePost}
              accountSettings={accountSettings}
              setAccountSettings={setAccountSettings}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/article/:id"
        element={
          <ProtectedRoute>
            <ArticleViewWrapper
              newsletters={newsletters}
              likedPosts={likedPosts}
              bookmarkedPosts={bookmarkedPosts}
              toggleLike={toggleLike}
              toggleBookmark={toggleBookmark}
              newComment={newComment}
              setNewComment={setNewComment}
              handleAddComment={handleAddComment}
              handleDeleteComment={handleDeleteComment}
              bookmarkingPosts={bookmarkingPosts}
              isSubmittingComment={isSubmittingComment}
              deletingCommentId={deletingCommentId}
              isDataLoaded={hasLoadedInitialData}
              currentUserId={currentUserId}
              handleDeletePost={handleDeletePost}
              isDeletingPost={isDeletingPost}
              handleShare={handleShare}
              recordArticleView={recordArticleView}
              accountSettings={accountSettings}
              setAccountSettings={setAccountSettings}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/task-manager"
        element={
          <ProtectedRoute>
            <TaskManagerView
              setCurrentView={handleViewChange}
              accountSettings={accountSettings}
              setAccountSettings={setAccountSettings}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/survey"
        element={
          <ProtectedRoute>
            <SurveyView
              setCurrentView={handleViewChange}
              accountSettings={accountSettings}
              setAccountSettings={setAccountSettings}
            />
          </ProtectedRoute>
        }
      />
      
      </Routes>
    </Suspense>
  );
}
