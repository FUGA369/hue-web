import { useState } from "react";
import { Search, TrendingUp, Info } from "lucide-react";
import { Post } from "../data/mockData";
import { RankBadge, TrendBadge } from "./RankBadge";

interface SearchPageProps {
  posts: Post[];
  onPostClick: (post: Post, currentList: Post[]) => void;
}

export function SearchPage({ posts, onPostClick }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  
  // ハッシュタグの使用頻度を集計してランキング作成
  const hashtagCount = new Map<string, number>();
  posts.forEach(post => {
    post.hashtags.forEach(tag => {
      hashtagCount.set(tag, (hashtagCount.get(tag) || 0) + 1);
    });
  });
  
  // ハッシュタグを使用頻度順にソート（トップ10）
  const trendingHashtags = Array.from(hashtagCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([tag, count]) => ({ tag, count }));
  
  const categories = Array.from(
    new Set(posts.map(post => post.category))
  );

  // 検索結果のフィルタリング
  const filteredPosts = posts.filter(post => {
    if (!searchQuery) return false;
    const query = searchQuery.toLowerCase();
    return (
      post.hashtags.some(tag => tag.toLowerCase().includes(query)) ||
      post.category.toLowerCase().includes(query) ||
      post.caption.toLowerCase().includes(query)
    );
  });

  return (
    <div className="pb-20">
      {/* 検索バー */}
      <div className="p-4 bg-white sticky top-[73px] z-10 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
          <input
            type="text"
            placeholder="ハッシュタグやカテゴリーで検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500"
          />
        </div>
      </div>

      {/* 検索結果 */}
      {searchQuery && filteredPosts.length > 0 ? (
        <div className="grid grid-cols-3 gap-1 px-1">
          {filteredPosts.map((post) => (
            <div 
              key={post.id} 
              className="aspect-square cursor-pointer"
              onClick={() => onPostClick(post, filteredPosts)}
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
      ) : searchQuery ? (
        <div className="text-center py-12 text-gray-500">
          検索結果が見つかりませんでした
        </div>
      ) : (
        <div className="px-4 py-4">
          {/* トレンドハッシュタグランキング */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="size-5 text-red-500" />
              <h2 className="text-lg font-semibold">トレンドハッシュタグ</h2>
            </div>
            
            {/* ランキングシステム説明 */}
            <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-start gap-2 mb-2">
                <Info className="size-4 text-gray-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-gray-700">
                  <div className="font-semibold mb-1">ランキング表示について</div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <RankBadge rank={1} size="sm" />
                      <span>1位：ゴールドバッジ</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <RankBadge rank={2} size="sm" />
                      <span>2位：シルバーバッジ</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <RankBadge rank={3} size="sm" />
                      <span>3位：ブロンズバッジ</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <RankBadge rank={4} size="sm" />
                      <span>4位以降：グレーバッジ</span>
                    </div>
                    <div className="flex items-center gap-2 pt-1 border-t border-gray-200 mt-2">
                      <TrendBadge />
                      <span>トップ3には炎のトレンドアイコンを表示</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              {trendingHashtags.map(({ tag, count }, index) => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="w-full flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {/* ランキングバッジ */}
                  <RankBadge rank={index + 1} size="md" showFlame={true} />
                  
                  {/* ハッシュタグ名 */}
                  <div className="flex-1 text-left">
                    <div className="font-medium text-gray-800">#{tag}</div>
                    <div className="text-xs text-gray-500">{count}件の投稿</div>
                  </div>
                  
                  {/* トレンドアイコン（トップ3のみ） */}
                  {index < 3 && (
                    <TrendBadge />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* カテゴリー */}
          <div>
            <h2 className="text-lg font-semibold mb-3">カテゴリー</h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSearchQuery(category)}
                  className="px-4 py-2 bg-gray-100 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}