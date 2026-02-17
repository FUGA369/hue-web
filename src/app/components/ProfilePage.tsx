import { User, Post } from "../data/mockData";
import { useState } from "react";

interface ProfilePageProps {
  user: User;
  posts: Post[];
  bookmarkedPosts: Post[];
  onEditProfile: () => void;
  onPostClick: (post: Post, listType: 'posts' | 'saved') => void;
}

export function ProfilePage({ user, posts, bookmarkedPosts, onEditProfile, onPostClick }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<"posts" | "bookmarks">("posts");

  const displayPosts = activeTab === "posts" ? posts : bookmarkedPosts;

  return (
    <div className="pb-20 bg-white min-h-screen">
      {/* プロフィールヘッダー */}
      <div className="p-6 border-b border-gray-200">
        {/* アバター */}
        <div className="flex justify-center mb-4">
          <div className="size-24 rounded-full overflow-hidden border-2 border-gray-200">
            <img
              src={user.avatarUrl}
              alt={user.username}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* ユーザー名 */}
        <div className="text-center mb-4">
          <h1 className="text-xl mb-2">{user.username}</h1>
          <p className="text-gray-600 text-sm">{user.bio}</p>
        </div>

        {/* フォロワー・フォロー中 */}
        <div className="flex justify-center gap-8 mb-4">
          <div className="text-center">
            <div className="text-xl">{posts.length}</div>
            <div className="text-gray-500 text-sm">投稿</div>
          </div>
          <div className="text-center">
            <div className="text-xl">{user.followersCount}</div>
            <div className="text-gray-500 text-sm">フォロワー</div>
          </div>
          <div className="text-center">
            <div className="text-xl">{user.followingCount}</div>
            <div className="text-gray-500 text-sm">フォロー中</div>
          </div>
        </div>

        {/* プロフィール編集ボタン */}
        <button
          onClick={onEditProfile}
          className="w-full py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          プロフィールを編集
        </button>
      </div>

      {/* タブナビゲーション */}
      <div className="border-b border-gray-200">
        <div className="flex">
          <button
            onClick={() => setActiveTab("posts")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              activeTab === "posts"
                ? "text-black border-b-2 border-black"
                : "text-gray-500"
            }`}
          >
            投稿 ({posts.length})
          </button>
          <button
            onClick={() => setActiveTab("bookmarks")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              activeTab === "bookmarks"
                ? "text-black border-b-2 border-black"
                : "text-gray-500"
            }`}
          >
            保存済み ({bookmarkedPosts.length})
          </button>
        </div>
      </div>

      {/* 投稿グリッド */}
      <div className="grid grid-cols-3 gap-1 p-1">
        {displayPosts.map((post) => (
          <div 
            key={post.id} 
            className="aspect-square cursor-pointer" 
            onClick={() => onPostClick(post, activeTab === 'posts' ? 'posts' : 'saved')}
          >
            <img
              src={post.imageUrl}
              alt={post.caption}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {displayPosts.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          {activeTab === "posts" ? "まだ投稿がありません" : "保存した投稿がありません"}
        </div>
      )}
    </div>
  );
}