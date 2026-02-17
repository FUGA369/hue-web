import { useState, useRef, useEffect } from "react";
import { ChevronRight, Mail, Apple, Github, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AuthPageProps {
  onRegister: () => void;
  onCancel: () => void;
}

export function AuthPage({ onRegister, onCancel }: AuthPageProps) {
  const [step, setStep] = useState<"tos" | "methods">("tos");
  const [hasReadToBottom, setHasReadToBottom] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      // 95% scrolled is considered as read
      if (scrollTop + clientHeight >= scrollHeight - 20) {
        setHasReadToBottom(true);
      }
    }
  };

  const tosContent = (
    <div className="space-y-6 text-sm text-gray-700 leading-relaxed">
      <section>
        <h3 className="font-bold text-base mb-2">第 1 条（適用）</h3>
        <ol className="list-decimal ml-5 space-y-1">
          <li>本利用規約（以下「本規約」）は、当社（HUE 運営事務局、以下「当社」）が提供するサービス「HUE」（以下「本サービス」）の利用条件を定めるものです。</li>
          <li>ユーザーは、本規約および当社が別途定めるガイドライン（コミュニティガイドライン等）に同意のうえ、本サービスを利用します。</li>
          <li>本規約とガイドライン等の内容が矛盾する場合、ガイドライン等に特段の定めがあるときを除き、本規約が優先します。</li>
        </ol>
      </section>

      <section>
        <h3 className="font-bold text-base mb-2">第 2 条（定義）</h3>
        <p className="mb-2">本規約において、以下の用語は各号の意味を有します。</p>
        <ol className="list-decimal ml-5 space-y-1">
          <li>「ユーザー」：本規約に同意し、本サービスを利用する者</li>
          <li>「投稿」：画像・動画・文章・コメント等を本サービスに掲載・送信する行為</li>
          <li>「投稿コンテンツ」：ユーザーが投稿した一切のコンテンツ</li>
          <li>「反社会的勢力」：暴力団等（準ずる者を含む）</li>
        </ol>
      </section>

      <section>
        <h3 className="font-bold text-base mb-2">第 3 条（登録）</h3>
        <ol className="list-decimal ml-5 space-y-1">
          <li>本サービスの利用にあたり、当社所定の方法でアカウント登録を行う場合があります。</li>
          <li>ユーザーは、登録情報が真実かつ正確であることを保証します。</li>
          <li>ユーザーが未成年の場合、法定代理人（保護者等）の同意を得たうえで利用するものとします。</li>
          <li>当社は、登録申請者が以下に該当すると判断した場合、登録を拒否・停止できるものとします。
            <ul className="list-disc ml-5 mt-1">
              <li>虚偽の情報を申告した場合</li>
              <li>過去に規約違反等で停止等の措置を受けた場合</li>
              <li>反社会的勢力に該当する場合</li>
              <li>その他当社が不適切と判断した場合</li>
            </ul>
          </li>
        </ol>
      </section>

      <section>
        <h3 className="font-bold text-base mb-2">第 4 条（アカウント管理）</h3>
        <ol className="list-decimal ml-5 space-y-1">
          <li>ユーザーは、自己の責任においてアカウントを管理するものとします。</li>
          <li>アカウントを第三者に利用させ、または貸与、譲渡、売買等をしてはならないものとします。</li>
        </ol>
      </section>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-black text-white">
          <h2 className="text-xl font-bold tracking-tighter">HUE</h2>
          <button onClick={onCancel} className="text-white/70 hover:text-white">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {step === "tos" ? (
              <motion.div
                key="tos"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h3 className="text-lg font-bold mb-1">利用規約への同意</h3>
                  <p className="text-sm text-gray-500">登録前に必ず内容をご確認ください</p>
                </div>

                {/* TOS Scroll Area: 1/3 height roughly */}
                <div 
                  ref={scrollRef}
                  onScroll={handleScroll}
                  className="h-48 overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50 text-xs"
                >
                  {tosContent}
                </div>

                <div className="space-y-4">
                  <label className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${agreed ? 'border-black bg-gray-50' : 'border-gray-100 opacity-50'}`}>
                    <input 
                      type="checkbox" 
                      disabled={!hasReadToBottom}
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-1 size-5 rounded border-gray-300 text-black focus:ring-black"
                    />
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${agreed ? 'text-black' : 'text-gray-400'}`}>
                        利用規約に同意します
                      </p>
                      {!hasReadToBottom && (
                        <p className="text-[10px] text-red-500 mt-1">※一番下までスクロールして確認してください</p>
                      )}
                    </div>
                  </label>

                  <button
                    disabled={!agreed}
                    onClick={() => setStep("methods")}
                    className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${
                      agreed ? 'bg-black active:scale-95' : 'bg-gray-300 cursor-not-allowed'
                    }`}
                  >
                    次へ進む
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="methods"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h3 className="text-lg font-bold mb-1">アカウント作成</h3>
                  <p className="text-sm text-gray-500">登録方法を選択してください</p>
                </div>

                <div className="space-y-3">
                  <button onClick={onRegister} className="w-full py-3.5 px-4 rounded-xl border border-gray-200 flex items-center gap-3 font-medium hover:bg-gray-50 transition-colors">
                    <Apple className="size-5" />
                    <span className="flex-1 text-left">Appleでサインアップ</span>
                  </button>
                  <button onClick={onRegister} className="w-full py-3.5 px-4 rounded-xl border border-gray-200 flex items-center gap-3 font-medium hover:bg-gray-50 transition-colors">
                    <svg className="size-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span className="flex-1 text-left">Googleでサインアップ</span>
                  </button>
                  <button onClick={onRegister} className="w-full py-3.5 px-4 rounded-xl border border-gray-200 flex items-center gap-3 font-medium hover:bg-gray-50 transition-colors">
                    <Mail className="size-5" />
                    <span className="flex-1 text-left">メールアドレスでサインアップ</span>
                  </button>
                </div>

                <p className="text-[10px] text-gray-400 text-center px-4 leading-relaxed">
                  登録することで、プライバシーポリシーおよびコミュニティガイドラインに同意したものとみなされます。
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
