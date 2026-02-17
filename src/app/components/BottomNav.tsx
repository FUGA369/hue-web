import { Home, Search, PlusSquare, Bell, User } from "lucide-react";

interface BottomNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: "home", icon: Home, label: "ホーム" },
    { id: "search", icon: Search, label: "検索" },
    { id: "post", icon: PlusSquare, label: "投稿" },
    { id: "notifications", icon: Bell, label: "通知" },
    { id: "profile", icon: User, label: "My" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div className="flex justify-around items-center py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1 p-2"
            >
              <Icon 
                className={`size-6 ${isActive ? 'text-black' : 'text-gray-400'}`}
                strokeWidth={isActive ? 2.5 : 2}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
