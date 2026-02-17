import { motion } from "motion/react";

interface PostGuestPageProps {
  onRegisterClick: () => void;
  title?: string;
  description?: string;
}

export function PostGuestPage({ 
  onRegisterClick, 
  title = "作品を投稿する", 
  description = "あなたのコスプレ文化を世界に発信しましょう。投稿にはアカウント登録が必要です。" 
}: PostGuestPageProps) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 bg-white">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center"
      >
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          <p className="text-gray-500 text-sm leading-relaxed max-w-[280px] mx-auto">
            {description}
          </p>
        </div>

        <button
          onClick={onRegisterClick}
          className="w-full min-w-[260px] py-4.5 bg-black text-white text-sm font-bold rounded-full hover:opacity-90 active:scale-95 transition-all shadow-2xl shadow-black/10"
        >
          アカウント登録してはじめる
        </button>

        <div className="mt-8 flex flex-col items-center gap-2">
          <p className="text-[10px] text-gray-400 tracking-wider">
            Apple・Google・メールアドレスで登録可能
          </p>
        </div>
      </motion.div>
    </div>
  );
}
