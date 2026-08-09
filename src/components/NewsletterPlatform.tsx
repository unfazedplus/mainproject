import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import * as storage from "../utils/storage";
import { supabase } from "../utils/supabase";
import { fetchNewsletters, createNewsletter } from "../utils/newsletters";
import { ProtectedRoute } from "./ProtectedRoute";
import { auth } from "../utils/auth";
import { formatNewsletterDate, createNewsletterTimestamp } from "../utils/dateFormatter";
import { LandingView } from "./newsletter/LandingView";
import { LoginView } from "./newsletter/LoginView";
import { SignupView } from "./newsletter/SignupView";
import { CreatePostView } from "./newsletter/CreatePostView";
import { ArticleView } from "./newsletter/ArticleView";
import { HomeView } from "./newsletter/HomeView";
import { ProfileView } from "./newsletter/ProfileView";
import { EditProfileView } from "./newsletter/EditProfileView";
import { AccountSettingsView } from "./newsletter/AccountSettingsView";
import { FeedbackView } from "./newsletter/FeedbackView";
import { TaskManagerView } from "./newsletter/TaskManagerView";
import { SurveyView } from "./newsletter/SurveyView"
import { ResetPasswordView } from "./newsletter/ResetPasswordView";
import { InstallPrompt } from "./InstallPrompt";
import { OfflineIndicator } from "./OfflineIndicator";
import "../styles/tailwindcss.css";
import "../styles/pwa.css";

import type {
  Newsletter,
  StatItem,
  NewPostData,
  UserProfile,
  AccountSettings,
} from "../types/newsletter";
import { Users, Eye, MessageCircle, TrendingUp } from "lucide-react";

// Initial data with proper timestamps
const now = new Date();
const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString();
const fiveHoursAgo = new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString();
const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

const initialNewsletters: Newsletter[] = [
  {
    id: "1",
    title: "Q1 Product Roadmap: What's Coming Next",
    author: "Sarah Chen",
    role: "Product Manager",
    date: formatNewsletterDate(twoHoursAgo),
    createdAt: twoHoursAgo,
    category: "Product Updates",
    excerpt:
      "Exciting new features planned for our marketplace platform, including AI-powered recommendations and enhanced vendor tools...",
    likes: 24,
    comments: 8,
    views: 156,
    tags: ["roadmap", "AI", "features"],
    image: "/api/placeholder/400/200",
    commentsList: [
      {
        id: 1,
        author: "John Doe",
        text: "Great roadmap! Looking forward to the AI features.",
        date: formatNewsletterDate(new Date(now.getTime() - 1 * 60 * 60 * 1000)),
        createdAt: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 2,
        author: "Jane Smith",
        text: "When will the vendor tools be available?",
        date: formatNewsletterDate(new Date(now.getTime() - 30 * 60 * 1000)),
        createdAt: new Date(now.getTime() - 30 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: "2",
    title: "Team Spotlight: Engineering Excellence Awards",
    author: "Mike Johnson",
    role: "Engineering Lead",
    date: formatNewsletterDate(fiveHoursAgo),
    createdAt: fiveHoursAgo,
    category: "Team News",
    excerpt:
      "Celebrating our incredible engineers who shipped the new search algorithm and improved platform performance by 40%...",
    likes: 31,
    comments: 12,
    views: 203,
    tags: ["awards", "engineering", "performance"],
    image: "/api/placeholder/400/200",
    commentsList: [
      {
        id: 1,
        author: "Alex Chen",
        text: "Congrats to the team!",
        date: formatNewsletterDate(new Date(now.getTime() - 4 * 60 * 60 * 1000)),
        createdAt: new Date(now.getTime() - 4 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 2,
        author: "Maria Garcia",
        text: "The new search is amazing!",
        date: formatNewsletterDate(new Date(now.getTime() - 2 * 60 * 60 * 1000)),
        createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    id: "3",
    title: "Customer Success Stories: Impact Beyond Numbers",
    author: "Emma Rodriguez",
    role: "Customer Success",
    date: formatNewsletterDate(oneDayAgo),
    createdAt: oneDayAgo,
    category: "Customer Stories",
    excerpt:
      "How Good helped small businesses increase their revenue by 300% - real stories from our verified vendors...",
    likes: 18,
    comments: 6,
    views: 89,
    tags: ["customers", "success", "impact"],
    image: "/api/placeholder/400/200",
    commentsList: [
      {
        id: 1,
        author: "Sam Wilson",
        text: "These stories are inspiring!",
        date: formatNewsletterDate(new Date(now.getTime() - 20 * 60 * 60 * 1000)),
        createdAt: new Date(now.getTime() - 20 * 60 * 60 * 1000).toISOString(),
      },
    ],
  },
];

export default function NewsletterPlatform() {
  const navigate = useNavigate();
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

    return new Set((data || []).map((row: any) => row.post_id));
  };

  // Load data from storage on mount
  useEffect(() => {
    const initializeData = async () => {
      try {
        // Load all data from storage
        const [liked, bookmarked, login, signup, newslettersData, profile, settings, search] = await Promise.all([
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
        ]);

        // Set all states with loaded data
        setLikedPosts(liked);
        setBookmarkedPosts(bookmarked);
        setLoginData(login);
        setSignupData(signup);
        setNewsletters(newslettersData);
        setUserProfile(profile);
        setAccountSettings(settings);
        setSearchQuery(search);
      } catch (error) {
        console.error("Failed to load data from storage:", error);
        alert("DEBUG - Load failed: " + (error instanceof Error ? error.message : String(error)));
        // Don't throw the error to prevent app crash
      }
    };
    initializeData().then(() => {
      setHasLoadedInitialData(true);
    });
  }, []);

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
    likedPosts,
    bookmarkedPosts,
    loginData,
    signupData,
    newsletters,
    userProfile,
    accountSettings,
    searchQuery,
  ]);

  const toggleLike = async (postId: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert('You must be logged in to like a post.');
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
        return;
      }

      const newLiked = new Set(likedPosts);
      newLiked.add(postId);
      setLikedPosts(newLiked);
      setNewsletters(newsletters.map(n => n.id === postId ? { ...n, likes: n.likes + 1 } : n));
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setLikedPosts(new Set());
    setBookmarkedPosts(new Set());
    setAccountSettings({
      theme: "light",
      notifications: { email: true, push: true, newsletter: true },
      privacy: { profileVisible: true, showActivity: true },
    });
    setUserProfile({
      name: "",
      email: "",
      location: "",
      profilePicture: "",
      department: "Product Team",
      joinedDate: "January 2024",
    });
    navigate('/login');
  };

  const toggleBookmark = (postId: string) => {
    const newBookmarked = new Set(bookmarkedPosts);
    if (newBookmarked.has(postId)) {
      newBookmarked.delete(postId);
    } else {
      newBookmarked.add(postId);
    }
    setBookmarkedPosts(newBookmarked);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = await auth.login(loginData);
    
    if (result.success && result.user) {
      const profileData = (result as any).profileData;
      
      // Always check localStorage for profile data
      const { fallbackAuth } = await import('../utils/fallback-auth');
      const fallbackProfile = fallbackAuth.getProfile(result.user.id);
      
      if (fallbackProfile) {
        console.log('✅ Using profile from localStorage');
        setUserProfile(fallbackProfile);
        setLikedPosts(await fetchLikedPostsForUser());
        setAccountSettings(await storage.getAccountSettings({
          theme: "light",
          notifications: { email: true, push: true, newsletter: true },
          privacy: { profileVisible: true, showActivity: true },
        }));
        navigate('/');
        return;
      }
      
      setUserProfile({
        name: result.user.name,
        email: result.user.email,
        location: profileData?.location || '',
        profilePicture: profileData?.avatar_url || '',
        department: result.user.department,
        joinedDate: profileData?.created_at ? new Date(profileData.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'January 2024'
      });
      setLikedPosts(await fetchLikedPostsForUser());
      setAccountSettings(await storage.getAccountSettings({
        theme: "light",
        notifications: { email: true, push: true, newsletter: true },
        privacy: { profileVisible: true, showActivity: true },
      }));
      navigate('/');
    } else {
      alert(result.message);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = await auth.signup(signupData);
    
    if (result.success && result.user) {
      setUserProfile({
        name: result.user.name,
        email: result.user.email,
        location: '',
        profilePicture: '',
        department: result.user.department,
        joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      });
      
      alert(result.message);
      
      if (result.message.includes('check your email')) {
        navigate('/login');
      } else {
        navigate('/');
      }
    } else {
      alert(result.message);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { supabase } = await import('../utils/supabase');
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        alert("You must be logged in to create a post.");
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

      const tagsArray = newPost.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);

      const created = await createNewsletter({
        title: newPost.title,
        content: newPost.excerpt,
        category: newPost.category,
        tags: tagsArray,
        images: newPost.images,
        authorId: user.id,
        authorName: authorName,
        authorRole: authorRole,
      });

      if (!created) {
        alert("Failed to create post. Please try again.");
        return;
      }

      setNewsletters([created, ...newsletters]);
      setNewPost({
        title: "",
        category: "Product Updates",
        excerpt: "",
        tags: "",
        images: [],
      });
      navigate("/");
    } catch (error) {
      console.error("Error creating post:", error);
      alert("Failed to create post. Images may be too large.");
    }
  };

  const handleAddComment = (postId: string) => {
    if (!newComment.trim()) return;

    const updatedNewsletters = newsletters.map((newsletter) => {
      if (newsletter.id === postId) {
        const comments = newsletter.commentsList || [];
        const commentTimestamp = createNewsletterTimestamp();
        const newCommentObj = {
          id: comments.length + 1,
          author: "You",
          text: newComment,
          date: formatNewsletterDate(commentTimestamp),
          createdAt: commentTimestamp,
        };

        return {
          ...newsletter,
          comments: newsletter.comments + 1,
          commentsList: [...comments, newCommentObj],
        };
      }
      return newsletter;
    });

    setNewsletters(updatedNewsletters);
    setNewComment("");
  };

  const handleDeleteComment = (postId: string, commentId: number) => {
    const updatedNewsletters = newsletters.map((newsletter) => {
      if (newsletter.id === postId && newsletter.commentsList) {
        const filteredComments = newsletter.commentsList.filter(
          (comment) => comment.id !== commentId
        );
        return {
          ...newsletter,
          comments: newsletter.comments - 1,
          commentsList: filteredComments,
        };
      }
      return newsletter;
    });

    setNewsletters(updatedNewsletters);
  };

  const viewArticle = (articleId:string) => {
    navigate(`/article/${articleId}`);
  };

  const handleShare = (newsletter: Newsletter) => {
    const shareData = {
      title: newsletter.title,
      text: newsletter.excerpt,
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(
        `${newsletter.title}\n${newsletter.excerpt}\n${window.location.href}`
      );
      alert("Link copied to clipboard!");
    }
  };

  const stats: StatItem[] = [
    { icon: Users, label: "Active Staff", value: "247", change: "+12%" },
    { icon: Eye, label: "Newsletter Views", value: "1.2K", change: "+8%" },
    { icon: MessageCircle, label: "Discussions", value: "89", change: "+23%" },
    { icon: TrendingUp, label: "Engagement", value: "94%", change: "+5%" },
  ];

  // Wrapper component for ArticleView to handle URL params
  const ArticleViewWrapper = ({
    newsletters,
    likedPosts,
    bookmarkedPosts,
    toggleLike,
    toggleBookmark,
    newComment,
    setNewComment,
    handleAddComment,
    handleDeleteComment,
    setCurrentView,
    accountSettings,
    setAccountSettings,
  }: any) => {
    const { id } = useParams<{ id: string }>();
    const article =
      newsletters.find((n: Newsletter) => n.id === id) || newsletters[0];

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
        setCurrentView={setCurrentView}
        accountSettings={accountSettings}
        setAccountSettings={setAccountSettings}
      />
    );
  };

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
    <>
      <InstallPrompt />
      <OfflineIndicator />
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
        element={<LandingView />}
      />
      <Route
        path="/login"
        element={
          <LoginView
            loginData={loginData}
            setLoginData={setLoginData}
            handleLogin={handleLogin}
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
          />
        }
      />
      <Route
        path="/create"
        element={
          <ProtectedRoute>
            <CreatePostView
              newPost={newPost}
              setNewPost={setNewPost}
              handleCreatePost={handleCreatePost}
              setCurrentView={handleViewChange}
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
          <EditProfileView
            setCurrentView={handleViewChange}
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            accountSettings={accountSettings}
            setAccountSettings={setAccountSettings}
          />
        }
      />
      <Route
        path="/settings"
        element={
          <AccountSettingsView
            setCurrentView={handleViewChange}
            accountSettings={accountSettings}
            setAccountSettings={setAccountSettings}
          />
        }
      />
      <Route
        path="/feedback"
        element={
          <FeedbackView
            setCurrentView={handleViewChange}
            accountSettings={accountSettings}
            setAccountSettings={setAccountSettings}
          />
        }
      />
      <Route
        path="/article/:id"
        element={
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
            setCurrentView={handleViewChange}
            accountSettings={accountSettings}
            setAccountSettings={setAccountSettings}
          />
        }
      />
      <Route
        path="/task-manager"
        element={
          <TaskManagerView
            setCurrentView={handleViewChange}
            accountSettings={accountSettings}
            setAccountSettings={setAccountSettings}
          />
        }
      />
      <Route
        path="/survey"
        element={
          <SurveyView
            setCurrentView={handleViewChange}
            accountSettings={accountSettings}
            setAccountSettings={setAccountSettings}
          />
        }
      />
      
      </Routes>
    </>
  );
}
