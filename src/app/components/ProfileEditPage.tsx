import { useState } from "react";
import { ChevronLeft, Camera } from "lucide-react";
import { User } from "../data/mockData";

interface ProfileEditPageProps {
  user: User;
  onSave: (updatedUser: Partial<User>, email: string, password: string) => void;
  onBack: () => void;
  onLogout: () => void;
}

export function ProfileEditPage({ user, onSave, onBack, onLogout }: ProfileEditPageProps) {
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);
  const [username, setUsername] = useState(user.username);
  const [bio, setBio] = useState(user.bio);
  const [email, setEmail] = useState("example@email.com");
  const [password, setPassword] = useState("");

  const handleAvatarChange = () => {
    // 実際のアプリでは画像選択ダイアログを開く
    // デモ用にプレースホルダー画像を設定
    setAvatarUrl("https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfHx8fDE3NzA0MzU2MTh8MA&ixlib=rb-4.1.0&q=80&w=400");
  };

  const handleSave = () => {
    onSave({ avatarUrl, username, bio }, email, password);
    onBack();
  };

  return (
    <div className="pb-20 bg-white min-h-screen">
      {/* ヘッダー */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <button onClick={onBack} className="p-2">
          <ChevronLeft className="size-6" />
        </button>
        <h1 className="text-lg">プロフィール編集</h1>
        <button
          onClick={handleSave}
          className="px-4 py-1 bg-black text-white rounded-lg text-sm"
        >
          保存
        </button>
      </div>

      <div className="p-6">
        {/* アイコン画像設定 */}
        <div className="mb-8">
          <h2 className="text-sm text-gray-600 mb-3">プロフィール画像</h2>
          <div className="flex justify-center">
            <button
              onClick={handleAvatarChange}
              className="relative size-24 rounded-full overflow-hidden border-2 border-gray-200 hover:opacity-80"
            >
              <img
                src={avatarUrl}
                alt="プロフィール"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <Camera className="size-8 text-white" />
              </div>
            </button>
          </div>
        </div>

        {/* アカウント名 */}
        <div className="mb-6">
          <label className="block text-sm text-gray-600 mb-2">アカウント名</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500"
          />
        </div>

        {/* 紹介文編集 */}
        <div className="mb-6">
          <label className="block text-sm text-gray-600 mb-2">自己紹介</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:border-gray-500"
            placeholder="自己紹介を入力してください..."
          />
        </div>

        {/* アカウント情報設定 */}
        <div className="mb-6">
          <h2 className="text-sm text-gray-600 mb-3">アカウント情報</h2>
          
          {/* メール */}
          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-2">メールアドレス</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500"
            />
          </div>

          {/* パスワード */}
          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-2">パスワード</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="新しいパスワード（変更する場合）"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500"
            />
          </div>
        </div>

        {/* ログアウトボタン */}
        <button
          onClick={onLogout}
          className="w-full py-3 border-2 border-red-500 text-red-500 rounded-lg hover:bg-red-50"
        >
          ログアウト
        </button>
      </div>
    </div>
  );
}