"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Props = {
  type: "nickname" | "plan" | "settings";
  onClose: () => void;
  currentNickname?: string;
};

export default function ProfileModals({ type, onClose, currentNickname }: Props) {
  const [nickname, setNickname] = useState(currentNickname || "");
  const [loading, setLoading] = useState(false);

  const handleSaveNickname = async () => {
    setLoading(true);
    const { error } = await supabase
      .from("profiles")
      .update({ nickname })
      .eq("id", (await supabase.auth.getUser()).data.user!.id);
    
    if (!error) onClose();
    setLoading(false);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 max-w-md w-full">
          {type === "nickname" && (
            <>
              <h3 className="text-xl font-bold text-white mb-4">Сменить ник</h3>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white mb-4"
                placeholder="Новый ник"
              />
              <div className="flex gap-3">
                <button onClick={onClose} className="flex-1 py-3 bg-white/10 rounded-lg text-white hover:bg-white/20">
                  Отмена
                </button>
                <button 
                  onClick={handleSaveNickname} 
                  disabled={loading}
                  className="flex-1 py-3 bg-white text-black rounded-lg font-semibold hover:bg-slate-200 disabled:opacity-50"
                >
                  {loading ? "Сохранение..." : "Сохранить"}
                </button>
              </div>
            </>
          )}

          {type === "plan" && (
            <>
              <h3 className="text-xl font-bold text-white mb-4">Сменить тариф</h3>
              <div className="space-y-3">
                {[
                  { name: "Free", price: "0₽", features: "50 запросов/мес" },
                  { name: "Pro", price: "999₽", features: "1000 запросов/мес" },
                  { name: "Absolute", price: "2499₽", features: "Безлимит" },
                ].map((plan) => (
                  <button key={plan.name} className="w-full p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 text-left">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-white">{plan.name}</span>
                      <span className="text-slate-400">{plan.price}</span>
                    </div>
                    <div className="text-sm text-slate-500 mt-1">{plan.features}</div>
                  </button>
                ))}
              </div>
              <button onClick={onClose} className="w-full mt-4 py-3 bg-white/10 rounded-lg text-white hover:bg-white/20">
                Закрыть
              </button>
            </>
          )}

          {type === "settings" && (
            <>
              <h3 className="text-xl font-bold text-white mb-4">Настройки</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Язык интерфейса</label>
                  <select className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white">
                    <option>Русский</option>
                    <option>English</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Тема</label>
                  <select className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white">
                    <option>Тёмная</option>
                    <option>Светлая</option>
                  </select>
                </div>
              </div>
              <button onClick={onClose} className="w-full mt-4 py-3 bg-white/10 rounded-lg text-white hover:bg-white/20">
                Закрыть
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}