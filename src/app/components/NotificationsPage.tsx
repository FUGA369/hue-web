import { Heart, UserPlus, MessageCircle } from "lucide-react";

interface Notification {
  id: string;
  type: "like" | "follow" | "comment";
  username: string;
  userAvatar: string;
  message: string;
  imageUrl?: string;
  timestamp: string;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "like",
    username: "game_cosplay_mei",
    userAvatar: "https://images.unsplash.com/photo-1689910651250-89c8334c9f30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBwb3J0cmFpdCUyMHBlcnNvbnxlbnwxfHx8fDE3NzA0NjUxOTB8MA&ixlib=rb-4.1.0&q=80&w=400",
    message: "があなたの投稿にいいねしました",
    imageUrl: "https://images.unsplash.com/photo-1673047234576-76748e7cc74f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNvc3BsYXklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA0NjUxODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    timestamp: "5分前",
  },
  {
    id: "2",
    type: "follow",
    username: "maid_cafe_rin",
    userAvatar: "https://images.unsplash.com/photo-1717674798266-e2f700bdafec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcG9ydHJhaXQlMjBzdHlsZXxlbnwxfHx8fDE3NzAzNTU0NTF8MA&ixlib=rb-4.1.0&q=80&w=400",
    message: "があなたをフォローしました",
    timestamp: "1時間前",
  },
  {
    id: "3",
    type: "like",
    username: "fantasy_world",
    userAvatar: "https://images.unsplash.com/photo-1593382067395-ace3045a1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBvcnRyYWl0JTIwYXJ0aXN0aWN8ZW58MXx8fHwxNzcwNDAzOTg3fDA&ixlib=rb-4.1.0&q=80&w=400",
    message: "があなたの投稿にいいねしました",
    imageUrl: "https://images.unsplash.com/photo-1673047234576-76748e7cc74f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNvc3BsYXklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA0NjUxODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    timestamp: "3時間前",
  },
];

export function NotificationsPage() {
  return (
    <div className="pb-20 bg-white min-h-screen">
      {/* ヘッダー */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4">
        <h1 className="text-lg">通知</h1>
      </div>

      {/* 通知リスト */}
      <div className="divide-y divide-gray-200">
        {mockNotifications.map((notification) => (
          <div key={notification.id} className="p-4 flex items-center gap-3">
            {/* アバター */}
            <div className="size-12 rounded-full overflow-hidden flex-shrink-0">
              <img
                src={notification.userAvatar}
                alt={notification.username}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* 通知内容 */}
            <div className="flex-1">
              <p className="text-sm">
                <span className="font-semibold">{notification.username}</span>
                {notification.message}
              </p>
              <p className="text-xs text-gray-500 mt-1">{notification.timestamp}</p>
            </div>

            {/* アイコンまたは画像 */}
            {notification.imageUrl ? (
              <div className="size-12 flex-shrink-0">
                <img
                  src={notification.imageUrl}
                  alt="投稿"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : notification.type === "follow" ? (
              <button className="px-4 py-1 bg-black text-white rounded-lg text-sm">
                フォロー
              </button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}