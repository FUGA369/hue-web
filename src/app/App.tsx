import { useState, useEffect } from "react";
import { Logo } from "./components/Logo";
import { SplashScreen } from "./components/SplashScreen";
import { HomePage } from "./components/HomePage";
import { SearchPage } from "./components/SearchPage";
import { PostPage } from "./components/PostPage";
import { NotificationsPage } from "./components/NotificationsPage";
import { ProfilePage } from "./components/ProfilePage";
import { ProfileEditPage } from "./components/ProfileEditPage";
import { PostDetailPage } from "./components/PostDetailPage";
import { BottomNav } from "./components/BottomNav";
import { AuthPage } from "./components/AuthPage";
import { PostGuestPage } from "./components/PostGuestPage";
import { HamburgerMenu } from "./components/HamburgerMenu";
import { Menu } from "lucide-react";
import { mockPosts, currentUser, User, Post } from "./data/mockData";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState("home");
  const [posts, setPosts] = useState(mockPosts);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Set<string>>(new Set());
  const [user, setUser] = useState(currentUser);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [detailPosts, setDetailPosts] = useState<Post[]>([]);
  const [currentDetailIndex, setCurrentDetailIndex] = useState(0);
  const [previousPage, setPreviousPage] = useState("home");

  // LocalStorageからデータを読み込み（初回のみ）
  useEffect(() => {
    const savedLikedPosts = localStorage.getItem('hue_liked_posts');
    const savedBookmarkedPosts = localStorage.getItem('hue_bookmarked_posts');
    const savedPosts = localStorage.getItem('hue_posts');
    const savedIsLoggedIn = localStorage.getItem('hue_is_logged_in');

    if (savedLikedPosts) {
      setLikedPosts(new Set(JSON.parse(savedLikedPosts)));
    }

    if (savedBookmarkedPosts) {
      setBookmarkedPosts(new Set(JSON.parse(savedBookmarkedPosts)));
    }

    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }

    if (savedIsLoggedIn === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  // ログイン状態を保存
  useEffect(() => {
    localStorage.setItem('hue_is_logged_in', isLoggedIn.toString());
  }, [isLoggedIn]);

  // いいね情報をLocalStorageに保存
  useEffect(() => {
    localStorage.setItem('hue_liked_posts', JSON.stringify(Array.from(likedPosts)));
  }, [likedPosts]);

  // ブックマーク情報をLocalStorageに保存
  useEffect(() => {
    localStorage.setItem('hue_bookmarked_posts', JSON.stringify(Array.from(bookmarkedPosts)));
  }, [bookmarkedPosts]);

  // 投稿データをLocalStorageに保存
  useEffect(() => {
    localStorage.setItem('hue_posts', JSON.stringify(posts));
  }, [posts]);

  const handlePostLike = (postId: string) => {
    if (!isLoggedIn) {
      setShowAuth(true);
      return;
    }
    setLikedPosts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
        // いいね数を減らす
        setPosts(posts.map(post => 
          post.id === postId ? { ...post, likes: post.likes - 1 } : post
        ));
      } else {
        newSet.add(postId);
        // いいね数を増やす
        setPosts(posts.map(post => 
          post.id === postId ? { ...post, likes: post.likes + 1 } : post
        ));
      }
      return newSet;
    });
  };

  const handlePostBookmark = (postId: string) => {
    if (!isLoggedIn) {
      setShowAuth(true);
      return;
    }
    setBookmarkedPosts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const handleNewPost = (caption: string, hashtags: string[], category: string) => {
    const newPost = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      userAvatar: user.avatarUrl,
      imageUrl: "https://images.unsplash.com/photo-1673047234576-76748e7cc74f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNvc3BsYXklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA0NjUxODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      caption,
      likes: 0,
      hashtags,
      category,
      createdAt: new Date(),
    };
    setPosts([newPost, ...posts]);
  };

  const handleProfileUpdate = (updatedUser: Partial<User>, email: string, password: string) => {
    setUser({ ...user, ...updatedUser });
    // 実際のアプリではバックエンドにメール・パスワード情報を送信
    console.log("Updated email:", email);
    console.log("Updated password:", password ? "********" : "not changed");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage("home");
    alert("ログアウトしました");
  };

  const handleRegister = () => {
    setIsLoggedIn(true);
    setShowAuth(false);
    alert("アカウント登録が完了しました！");
  };

  // スプラッシュ画面表示中は何も表示しない
  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <HomePage 
            posts={posts} 
            onPostLike={handlePostLike}
            likedPosts={likedPosts}
            onPostClick={(post, currentList) => {
              const index = currentList.findIndex(p => p.id === post.id);
              setDetailPosts(currentList);
              setCurrentDetailIndex(index);
              setPreviousPage("home");
              setCurrentPage("post-detail");
            }}
          />
        );
      case "search":
        return (
          <SearchPage 
            posts={posts} 
            onPostClick={(post, currentList) => {
              const index = currentList.findIndex(p => p.id === post.id);
              setDetailPosts(currentList);
              setCurrentDetailIndex(index);
              setPreviousPage("search");
              setCurrentPage("post-detail");
            }}
          />
        );
      case "post":
        if (!isLoggedIn) {
          return (
            <PostGuestPage 
              onRegisterClick={() => setShowAuth(true)}
            />
          );
        }
        return (
          <PostPage
            onPost={handleNewPost}
            onClose={() => setCurrentPage("home")}
          />
        );
      case "notifications":
        if (!isLoggedIn) {
          return (
            <PostGuestPage 
              onRegisterClick={() => setShowAuth(true)}
              title="最新情報をチェック"
              description="いいねやコメント、フォローの通知を受け取るにはアカウント登録が必要です。"
            />
          );
        }
        return <NotificationsPage />;
      case "profile":
        if (!isLoggedIn) {
          return (
            <PostGuestPage 
              onRegisterClick={() => setShowAuth(true)}
              title="マイページへ"
              description="アカウントを作成すると、あなたのプロフィール管理や保存した投稿のチェックができるようになります。"
            />
          );
        }
        const userPosts = posts.filter(post => post.userId === user.id);
        const savedPosts = posts.filter(post => bookmarkedPosts.has(post.id));
        return (
          <ProfilePage 
            user={user} 
            posts={userPosts} 
            bookmarkedPosts={savedPosts}
            onEditProfile={() => setCurrentPage("profile-edit")}
            onPostClick={(post, listType) => {
              const list = listType === 'saved' ? savedPosts : userPosts;
              const index = list.findIndex(p => p.id === post.id);
              setDetailPosts(list);
              setCurrentDetailIndex(index);
              setPreviousPage("profile");
              setCurrentPage("post-detail");
            }}
          />
        );
      case "profile-edit":
        return (
          <ProfileEditPage
            user={user}
            onSave={handleProfileUpdate}
            onBack={() => setCurrentPage("profile")}
            onLogout={handleLogout}
          />
        );
      case "post-detail":
        if (detailPosts.length === 0) return null;
        const currentPost = detailPosts[currentDetailIndex];
        return (
          <PostDetailPage
            post={currentPost}
            isLiked={likedPosts.has(currentPost.id)}
            isBookmarked={bookmarkedPosts.has(currentPost.id)}
            isLoggedIn={isLoggedIn}
            onLike={() => handlePostLike(currentPost.id)}
            onBookmark={() => handlePostBookmark(currentPost.id)}
            onBack={() => setCurrentPage(previousPage)}
            onNext={() => {
              if (currentDetailIndex < detailPosts.length - 1) {
                setCurrentDetailIndex(currentDetailIndex + 1);
              }
            }}
            onPrev={() => {
              if (currentDetailIndex > 0) {
                setCurrentDetailIndex(currentDetailIndex - 1);
              }
            }}
            hasNext={currentDetailIndex < detailPosts.length - 1}
            hasPrev={currentDetailIndex > 0}
            onCommentClick={() => {
              if (!isLoggedIn) {
                setShowAuth(true);
              }
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ヘッダー */}
      {currentPage !== "profile-edit" && currentPage !== "post-detail" && (
        <div className="sticky top-0 z-40 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <div className="w-8" /> {/* スペーサー */}
          <div className="flex-1 flex justify-center">
            <Logo />
          </div>
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="size-6 text-gray-800" />
          </button>
        </div>
      )}

      {/* メインコンテンツ */}
      <div className="min-h-screen">
        {renderPage()}
      </div>

      {/* 下部ナビゲーション（プロフィール編集画面では非表示） */}
      {currentPage !== "profile-edit" && currentPage !== "post-detail" && (
        <BottomNav currentPage={currentPage} onNavigate={setCurrentPage} />
      )}

      {/* アカウント登録モーダル */}
      {showAuth && (
        <AuthPage 
          onRegister={handleRegister} 
          onCancel={() => setShowAuth(false)} 
        />
      )}

      {/* ハンバーガーメニュー */}
      <HamburgerMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)}
        isLoggedIn={isLoggedIn}
        onRegisterClick={() => setShowAuth(true)}
        onLogout={handleLogout}
        onNavigate={setCurrentPage}
      />
    </div>
  );
}
