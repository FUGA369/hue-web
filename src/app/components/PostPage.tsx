import { useState } from "react";
import { ImagePlus, X } from "lucide-react";

interface PostPageProps {
  onPost: (caption: string, hashtags: string[], category: string) => void;
  onClose: () => void;
}

export function PostPage({ onPost, onClose }: PostPageProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [category, setCategory] = useState("アニメコスプレ");

  const handleImageSelect = () => {
    // 実際のアプリでは画像選択ダイアログを開く
    // デモ用にプレースホルダー画像を設定
    setSelectedImage("https://images.unsplash.com/photo-1673047234576-76748e7cc74f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNvc3BsYXklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA0NjUxODZ8MA&ixlib=rb-4.1.0&q=80&w=1080");
  };

  const handlePost = () => {
    if (selectedImage && caption) {
      const hashtagArray = hashtags
        .split(/[,\s]+/)
        .filter(tag => tag.trim())
        .map(tag => tag.replace(/^#/, ""));
      
      onPost(caption, hashtagArray, category);
      onClose();
    }
  };

  return (
    <div className="pb-20 min-h-screen bg-white">
      {/* ヘッダー */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <button onClick={onClose} className="p-2">
          <X className="size-6" />
        </button>
        <h1 className="text-lg">新規投稿</h1>
        <button
          onClick={handlePost}
          disabled={!selectedImage || !caption}
          className={`px-4 py-1 rounded-lg ${
            selectedImage && caption
              ? "bg-black text-white"
              : "bg-gray-200 text-gray-400"
          }`}
        >
          投稿
        </button>
      </div>

      <div className="p-4">
        {/* 画像選択エリア */}
        <div className="mb-6">
          {selectedImage ? (
            <div className="relative">
              <img
                src={selectedImage}
                alt="選択された画像"
                className="w-full aspect-[4/5] object-cover rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 p-2 bg-black/50 rounded-full"
              >
                <X className="size-5 text-white" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleImageSelect}
              className="w-full aspect-[4/5] border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-gray-400"
            >
              <ImagePlus className="size-12 text-gray-400" />
              <span className="text-gray-500">写真を選択</span>
            </button>
          )}
        </div>

        {/* キャプション入力 */}
        <div className="mb-4">
          <label className="block text-sm mb-2">説明文</label>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="この写真について..."
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:border-gray-500"
          />
        </div>

        {/* ハッシュタグ入力 */}
        <div className="mb-4">
          <label className="block text-sm mb-2">ハッシュタグ</label>
          <input
            type="text"
            value={hashtags}
            onChange={(e) => setHashtags(e.target.value)}
            placeholder="#コスプレ #アニメ #撮影会"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500"
          />
        </div>

        {/* カテゴリー選択 */}
        <div className="mb-4">
          <label className="block text-sm mb-2">カテゴリー</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500"
          >
            <option value="アニメコスプレ">アニメコスプレ</option>
            <option value="ゲームキャラコスプレ">ゲームキャラコスプレ</option>
            <option value="メイド型コスプレ">メイド型コスプレ</option>
            <option value="その他">その他</option>
          </select>
        </div>
      </div>
    </div>
  );
}
