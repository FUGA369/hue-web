import { Menu, X, UserPlus, LogOut, Settings, Info, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isLoggedIn: boolean;
  onRegisterClick: () => void;
  onLogout: () => void;
  onNavigate: (page: string) => void;
}

export function HamburgerMenu({ 
  isOpen, 
  onClose, 
  isLoggedIn, 
  onRegisterClick, 
  onLogout,
  onNavigate
}: HamburgerMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-[2px]"
          />

          {/* Menu Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-[280px] bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 flex justify-end">
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="size-6 text-gray-800" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-2">
              <div className="space-y-6">
                {!isLoggedIn && (
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-sm font-bold mb-3">HUEへようこそ！</p>
                    <button
                      onClick={() => {
                        onClose();
                        onRegisterClick();
                      }}
                      className="w-full py-3 bg-black text-white rounded-xl font-bold flex items-center justify-center gap-2 text-sm shadow-md"
                    >
                      <UserPlus className="size-4" />
                      アカウント登録
                    </button>
                  </div>
                )}

                <nav className="space-y-1">
                  <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 mb-2">メニュー</h3>
                  
                  {isLoggedIn && (
                    <button
                      onClick={() => {
                        onNavigate("profile");
                        onClose();
                      }}
                      className="w-full flex items-center gap-3 p-3 text-gray-800 hover:bg-gray-50 rounded-xl transition-colors font-medium"
                    >
                      <Settings className="size-5" />
                      プロフィール設定
                    </button>
                  )}

                  <button
                    className="w-full flex items-center gap-3 p-3 text-gray-800 hover:bg-gray-50 rounded-xl transition-colors font-medium"
                  >
                    <ShieldCheck className="size-5" />
                    利用規約
                  </button>

                  <button
                    className="w-full flex items-center gap-3 p-3 text-gray-800 hover:bg-gray-50 rounded-xl transition-colors font-medium"
                  >
                    <Info className="size-5" />
                    ヘルプセンター
                  </button>

                  {isLoggedIn && (
                    <button
                      onClick={() => {
                        onLogout();
                        onClose();
                      }}
                      className="w-full flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium"
                    >
                      <LogOut className="size-5" />
                      ログアウト
                    </button>
                  )}
                </nav>
              </div>
            </div>

            <div className="p-8 border-t border-gray-100">
              <div className="flex justify-center">
                <div className="bg-black text-white px-4 py-1.5 text-xs font-black tracking-tighter rounded">
                  HUE
                </div>
              </div>
              <p className="text-center text-[10px] text-gray-400 mt-4">
                © 2026 HUE. All rights reserved.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
