export interface User {
  id: string;
  username: string;
  avatarUrl: string;
  bio: string;
  followersCount: number;
  followingCount: number;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  imageUrl: string;
  caption: string;
  likes: number;
  hashtags: string[];
  category: string;
  createdAt: Date;
}

// モックユーザーデータ
export const currentUser: User = {
  id: "user1",
  username: "cosplayer_hana",
  avatarUrl: "https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfHx8fDE3NzA0MzU2MTh8MA&ixlib=rb-4.1.0&q=80&w=400",
  bio: "アニメとゲームのコスプレが大好き！🎮✨",
  followersCount: 1234,
  followingCount: 567,
};

// モック投稿データ
export const mockPosts: Post[] = [
  {
    id: "1",
    userId: "user1",
    username: "cosplayer_hana",
    userAvatar: "https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfHx8fDE3NzA0MzU2MTh8MA&ixlib=rb-4.1.0&q=80&w=400",
    imageUrl: "https://images.unsplash.com/photo-1673047234576-76748e7cc74f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNvc3BsYXklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA0NjUxODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "新しいアニメコスプレ完成しました！",
    likes: 234,
    hashtags: ["アニメコスプレ", "コスプレ", "アニメ"],
    category: "アニメコスプレ",
    createdAt: new Date("2026-02-06"),
  },
  {
    id: "2",
    userId: "user2",
    username: "game_cosplay_mei",
    userAvatar: "https://images.unsplash.com/photo-1689910651250-89c8334c9f30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBwb3J0cmFpdCUyMHBlcnNvbnxlbnwxfHx8fDE3NzA0NjUxOTB8MA&ixlib=rb-4.1.0&q=80&w=400",
    imageUrl: "https://images.unsplash.com/photo-1759701547646-acb29362adf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NwbGF5JTIwZ2FtZSUyMGNoYXJhY3RlcnxlbnwxfHx8fDE3NzA0NjUxODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "お気に入りのゲームキャラ🎮",
    likes: 567,
    hashtags: ["ゲームコスプレ", "ゲーム", "コスプレイヤー"],
    category: "ゲームキャラコスプレ",
    createdAt: new Date("2026-02-05"),
  },
  {
    id: "3",
    userId: "user3",
    username: "maid_cafe_rin",
    userAvatar: "https://images.unsplash.com/photo-1717674798266-e2f700bdafec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcG9ydHJhaXQlMjBzdHlsZXxlbnwxfHx8fDE3NzAzNTU0NTF8MA&ixlib=rb-4.1.0&q=80&w=400",
    imageUrl: "https://images.unsplash.com/photo-1759802339352-3ae7fedc2c8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWlkJTIwY29zcGxheSUyMG91dGZpdHxlbnwxfHx8fDE3NzA0NjUxODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "メイド服コーデ💕",
    likes: 890,
    hashtags: ["メイドコスプレ", "メイド服", "かわいい"],
    category: "メイド型コスプレ",
    createdAt: new Date("2026-02-04"),
  },
  {
    id: "4",
    userId: "user4",
    username: "fantasy_world",
    userAvatar: "https://images.unsplash.com/photo-1593382067395-ace3045a1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBvcnRyYWl0JTIwYXJ0aXN0aWN8ZW58MXx8fHwxNzcwNDAzOTg3fDA&ixlib=rb-4.1.0&q=80&w=400",
    imageUrl: "https://images.unsplash.com/photo-1735720518631-60257e2fde92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwY29zcGxheSUyMGNvc3R1bWV8ZW58MXx8fHwxNzcwNDY1MTg3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "ファンタジーの世界へ✨",
    likes: 445,
    hashtags: ["ファンタジー", "コスプレ", "衣装"],
    category: "アニメコスプレ",
    createdAt: new Date("2026-02-03"),
  },
  {
    id: "5",
    userId: "user1",
    username: "cosplayer_hana",
    userAvatar: "https://images.unsplash.com/photo-1594318223885-20dc4b889f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfHx8fDE3NzA0MzU2MTh8MA&ixlib=rb-4.1.0&q=80&w=400",
    imageUrl: "https://images.unsplash.com/photo-1673047234576-76748e7cc74f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNvc3BsYXklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA0NjUxODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "撮影会での一枚📸",
    likes: 678,
    hashtags: ["撮影会", "コスプレ", "アニメ"],
    category: "アニメコスプレ",
    createdAt: new Date("2026-02-02"),
  },
  {
    id: "6",
    userId: "user2",
    username: "game_cosplay_mei",
    userAvatar: "https://images.unsplash.com/photo-1689910651250-89c8334c9f30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBwb3J0cmFpdCUyMHBlcnNvbnxlbnwxfHx8fDE3NzA0NjUxOTB8MA&ixlib=rb-4.1.0&q=80&w=400",
    imageUrl: "https://images.unsplash.com/photo-1759701547646-acb29362adf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NwbGF5JTIwZ2FtZSUyMGNoYXJhY3RlcnxlbnwxfHx8fDE3NzA0NjUxODd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    caption: "新作ゲームのコスプレ🎯",
    likes: 912,
    hashtags: ["ゲーム", "新作", "コスプレイヤー"],
    category: "ゲームキャラコスプレ",
    createdAt: new Date("2026-02-01"),
  },
];

// ユーザー自身の投稿（Myページ用）
export const myPosts: Post[] = mockPosts.filter(post => post.userId === "user1");
