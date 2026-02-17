import { Heart } from "lucide-react";
import { Post } from "../data/mockData";
import { useState } from "react";

interface HomePageProps {
  posts: Post[];
  onPostLike: (postId: string) => void;
  likedPosts: Set<string>;
  onPostClick: (post: Post, currentList: Post[]) => void;
}

const categories = [
  { id: "all", label: "すべて" },
  { id: "アニメコスプレ", label: "アニメ" },
  { id: "ゲームキャラコスプレ", label: "ゲーム" },
  { id: "メイド型コスプレ", label: "メイド" },
];

export function HomePage({ posts, onPostLike, likedPosts, onPostClick }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  // カテゴリーでフィルタリング
  const filteredPosts = selectedCategory === "all" 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="pb-20">
      {/* コンセプトセクション */}
      <div className="px-6 py-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center space-y-2">
          <p className="text-gray-800 text-sm tracking-wider">
            世界とつながる、コスプレコミュニティ
          </p>
          <p className="text-gray-500 text-xs tracking-wide">
            Share Cosplay Culture, Connect the World
          </p>
        </div>
      </div>

      {/* カテゴリータブ */}
      <div className="sticky top-[73px] z-10 bg-white border-b border-gray-200">
        <div className="flex gap-2 px-3 py-3 overflow-x-auto scrollbar-hide">
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;
            const categoryPostCount = category.id === "all" 
              ? posts.length 
              : posts.filter(post => post.category === category.id).length;
            
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                  isSelected
                    ? "bg-black text-white font-medium"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.label}
                <span className="ml-1.5 text-xs opacity-75">
                  {categoryPostCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 投稿グリッド */}
      <div className="grid grid-cols-2 gap-4 p-3">
        {filteredPosts.map((post) => (
          <div key={post.id} className="relative">
            <img 
              src={post.imageUrl} 
              alt={post.caption}
              loading="lazy"
              className="w-full aspect-square object-cover rounded-lg cursor-pointer"
              onClick={() => onPostClick(post, filteredPosts)}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-2.5 rounded-b-lg pointer-events-none">
              <div className="flex items-start gap-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onPostLike(post.id);
                  }}
                  className="flex items-center gap-1 flex-shrink-0 pointer-events-auto"
                >
                  <Heart 
                    className={`size-5 ${likedPosts.has(post.id) ? 'fill-red-500 text-red-500' : 'text-white'}`}
                  />
                  <span className="text-white text-sm">{post.likes}</span>
                </button>
                <p className="text-white text-sm line-clamp-1 flex-1">
                  {post.caption}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}