import { Flame } from "lucide-react";

interface RankBadgeProps {
  rank: number;
  size?: "sm" | "md" | "lg";
  showFlame?: boolean;
}

export function RankBadge({ rank, size = "md", showFlame = false }: RankBadgeProps) {
  const getBadgeStyles = () => {
    const baseStyles = "flex-shrink-0 rounded-full flex items-center justify-center font-bold relative";
    
    // サイズ設定
    const sizeStyles = {
      sm: "size-5 text-[10px]",
      md: "size-8 text-sm",
      lg: "size-12 text-lg"
    };
    
    // ランキング別のスタイル
    if (rank === 1) {
      return `${baseStyles} ${sizeStyles[size]} bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 text-white shadow-lg border-2 border-yellow-200`;
    } else if (rank === 2) {
      return `${baseStyles} ${sizeStyles[size]} bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 text-white shadow-lg border-2 border-gray-100`;
    } else if (rank === 3) {
      return `${baseStyles} ${sizeStyles[size]} bg-gradient-to-br from-orange-300 via-orange-400 to-orange-600 text-white shadow-lg border-2 border-orange-200`;
    } else {
      return `${baseStyles} ${sizeStyles[size]} bg-gray-100 text-gray-600 border-2 border-gray-200`;
    }
  };

  return (
    <div className="relative">
      <div className={getBadgeStyles()}>
        {rank}
        {/* 光沢効果 */}
        {rank <= 3 && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
        )}
      </div>
      {/* 炎のアイコン（トップ3のみ、showFlameがtrueの場合） */}
      {showFlame && rank <= 3 && (
        <div className="absolute -top-1 -right-1">
          <div className="relative">
            <Flame className="size-4 text-red-500 fill-red-500 animate-pulse" />
            {/* 炎の光沢 */}
            <div className="absolute inset-0 animate-ping">
              <Flame className="size-4 text-orange-400 fill-orange-400 opacity-50" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface TrendBadgeProps {
  className?: string;
}

export function TrendBadge({ className = "" }: TrendBadgeProps) {
  return (
    <div className={`relative ${className}`}>
      <Flame className="size-4 text-red-500 fill-red-500 animate-pulse" />
    </div>
  );
}
