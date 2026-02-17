import { useEffect, useState } from "react";
import { Logo } from "./Logo";

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    // ロゴをフェードイン
    const fadeInTimer = setTimeout(() => {
      setFadeIn(true);
    }, 100);

    // スプラッシュ画面を終了
    const finishTimer = setTimeout(() => {
      onFinish();
    }, 2500);

    return () => {
      clearTimeout(fadeInTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">
      {/* ロゴ */}
      <div
        className={`transition-opacity duration-1000 ${
          fadeIn ? "opacity-100" : "opacity-0"
        }`}
      >
        <Logo />
      </div>

      {/* サブテキスト */}
      <div
        className={`mt-4 transition-opacity duration-1000 delay-500 ${
          fadeIn ? "opacity-100" : "opacity-0"
        }`}
      >
        <p className="text-white/90 text-[10px] md:text-xs tracking-[0.2em] font-medium text-center px-4">
          世界とつながる、コスプレコミュニティ
        </p>
      </div>
    </div>
  );
}
