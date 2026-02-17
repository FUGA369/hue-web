import { Heart, ArrowLeft, Bookmark, MessageCircle, Send, Sparkles } from "lucide-react";
import { Post } from "../data/mockData";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

interface PostDetailPageProps {
  post: Post;
  isLiked: boolean;
  isBookmarked: boolean;
  isLoggedIn?: boolean;
  onLike: () => void;
  onBookmark: () => void;
  onBack: () => void;
  onNext: () => void;
  onPrev: () => void;
  hasNext: boolean;
  hasPrev: boolean;
  onCommentClick?: () => void;
}

export function PostDetailPage({ 
  post, 
  isLiked, 
  isBookmarked, 
  isLoggedIn = false,
  onLike, 
  onBookmark, 
  onBack,
  onNext,
  onPrev,
  hasNext,
  hasPrev,
  onCommentClick
}: PostDetailPageProps) {
  const [isTranslated, setIsTranslated] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleTranslate = () => {
    if (isTranslated) {
      setIsTranslated(false);
      return;
    }
    
    setIsTranslating(true);
    // Simulate API delay
    setTimeout(() => {
      setIsTranslating(false);
      setIsTranslated(true);
    }, 800);
  };

  // Mock translation - in a real app, this would come from an API
  const translatedCaption = `[翻訳] これは${post.category || 'キャラクター'}の素晴らしいコスプレですね。衣装のディテールが本当に見事です！`;

  return (
    <div className="min-h-screen bg-white pb-32 overflow-hidden relative">
      {/* 戻るボタン */}
      <div className="sticky top-[73px] z-20 p-4">
        <button
          onClick={onBack}
          className="size-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-colors"
        >
          <ArrowLeft className="size-6 text-gray-800" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={post.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            const swipe = swipePower(info.offset.x, info.velocity.x);

            if (swipe < -swipeConfidenceThreshold && hasNext) {
              onNext();
              setIsTranslated(false);
            } else if (swipe > swipeConfidenceThreshold && hasPrev) {
              onPrev();
              setIsTranslated(false);
            }
          }}
          className="w-full"
        >
          {/* 投稿画像 */}
          <div className="px-4 -mt-14">
            <img
              src={post.imageUrl}
              alt={post.caption}
              loading="lazy"
              className="w-full aspect-[4/5] object-cover rounded-lg shadow-sm"
            />
          </div>

          {/* 投稿情報 */}
          <div className="p-4 pb-12">
            {/* ユーザー情報 */}
            <div className="flex items-center gap-3 mb-4">
              <img
                src={post.userAvatar}
                alt={post.username}
                loading="lazy"
                className="size-10 rounded-full object-cover"
              />
              <span className="font-semibold">{post.username}</span>
            </div>

            {/* アクションボタン */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={onLike}
                  className="flex items-center gap-2"
                >
                  <Heart
                    className={`size-7 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-800'}`}
                  />
                  <span className="text-lg font-semibold">{post.likes}</span>
                </button>
                
                <button
                  onClick={onCommentClick}
                  className="flex items-center gap-2 text-gray-800"
                >
                  <MessageCircle className="size-7" />
                </button>
              </div>
              
              <button
                onClick={onBookmark}
                className="flex items-center gap-2"
              >
                <Bookmark
                  className={`size-7 ${isBookmarked ? 'fill-black text-black' : 'text-gray-800'}`}
                />
              </button>
            </div>

            {/* 翻訳ボタン (Xスタイル) */}
            <div className="mb-2">
              <button 
                onClick={handleTranslate}
                disabled={isTranslating}
                className="flex items-center gap-1.5 text-[13px] text-gray-500 hover:text-black transition-colors"
              >
                <Sparkles className={`size-3.5 ${isTranslating ? 'animate-pulse text-blue-400' : ''}`} />
                <span className="font-medium">{isTranslating ? '翻訳中...' : isTranslated ? '原文を表示' : 'HUE AIによる翻訳'}</span>
              </button>
            </div>

            {/* 説明文 */}
            <div className="space-y-4">
              <div>
                <AnimatePresence mode="wait">
                  <motion.p 
                    key={isTranslated ? 'translated' : 'original'}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-gray-800 leading-relaxed"
                  >
                    {isTranslated ? translatedCaption : post.caption}
                  </motion.p>
                </AnimatePresence>
                
                {/* ハッシュタグ */}
                {post.hashtags && post.hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {post.hashtags.map((tag, index) => (
                      <span key={index} className="text-blue-600 text-sm">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* カテゴリー */}
                {post.category && (
                  <div className="pt-2">
                    <span className="inline-block bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                      {post.category}
                    </span>
                  </div>
                )}
              </div>

              {/* コメントセクションプレースホルダー */}
              <div className="pt-6 border-t border-gray-100">
                <h4 className="text-sm font-bold mb-4">コメント</h4>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="size-8 rounded-full bg-gray-200 flex-shrink-0" />
                    <div className="bg-gray-50 p-3 rounded-2xl flex-1">
                      <p className="text-xs font-bold mb-1">HUE_Fan</p>
                      <p className="text-xs text-gray-600">衣装のクオリティが凄すぎます！✨</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 固定コメント入力欄 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 pb-8 z-30">
        <div className="relative">
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="コメントを入力..."
                className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-black"
              />
              <button className="size-10 bg-black text-white rounded-full flex items-center justify-center">
                <Send className="size-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onCommentClick}
              className="w-full bg-gray-50 border border-gray-200 text-gray-400 py-2.5 rounded-full text-sm font-medium"
            >
              ログインしてコメントする
            </button>
          )}
        </div>
      </div>

      {/* スワイプガイド */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        <div className={`size-1.5 rounded-full ${hasPrev ? 'bg-gray-300' : 'bg-gray-100'}`} />
        <div className="size-1.5 rounded-full bg-black" />
        <div className={`size-1.5 rounded-full ${hasNext ? 'bg-gray-300' : 'bg-gray-100'}`} />
      </div>
    </div>
  );
}
