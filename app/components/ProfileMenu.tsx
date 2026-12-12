"use client";

import { useState, useRef } from "react";
import { supabase } from "@/lib/supabase";

type Props = { onClose: () => void; onLogout: () => void; currentNickname?: string; currentPlan?: string; userId: string; onProfileUpdate: () => void; };

export default function ProfileMenu({ onClose, onLogout, currentNickname, currentPlan, userId, onProfileUpdate }: Props) {
  const [modal, setModal] = useState<"profile" | "tariff" | "shop" | "settings" | null>(null);
  const handleLogout = async () => { await supabase.auth.signOut(); onLogout(); };

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute bottom-20 left-3 w-64 z-50 bg-[#1a1a1a] border border-white/10 rounded-xl p-2 shadow-2xl">
        <div className="space-y-1">
          <button onClick={() => setModal("profile")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 text-sm text-slate-300 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            Профиль
          </button>
          <button onClick={() => setModal("tariff")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 text-sm text-slate-300 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            Тарифы
          </button>
          <button onClick={() => setModal("shop")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 text-sm text-slate-300 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            Магазин
          </button>
          <button onClick={() => setModal("settings")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 text-sm text-slate-300 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Настройки
          </button>
          <div className="border-t border-white/5 my-1" />
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-500/10 text-sm text-red-400 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Выйти из системы
          </button>
        </div>
      </div>
      {modal === "profile" && <ProfileModal userId={userId} currentNickname={currentNickname} onClose={() => setModal(null)} onSaved={onProfileUpdate} />}
      {modal === "tariff" && <TariffModal currentPlan={currentPlan} userId={userId} onClose={() => setModal(null)} onProfileUpdate={onProfileUpdate} />}
      {modal === "shop" && <ShopModal userId={userId} onClose={() => setModal(null)} onProfileUpdate={onProfileUpdate} />}
      {modal === "settings" && <SettingsModal userId={userId} onClose={() => setModal(null)} />}
    </>
  );
}

function ProfileModal({ userId, currentNickname, onClose, onSaved }: any) {
  const [nickname, setNickname] = useState(currentNickname || "");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 128; canvas.height = 128;
        canvas.getContext("2d")?.drawImage(img, 0, 0, 128, 128);
        setAvatarPreview(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setLoading(true); setError("");
    const updates: any = {};
    if (nickname.trim()) updates.nickname = nickname.trim();
    if (avatarPreview) updates.avatar_url = avatarPreview;
    const { error } = await supabase.from("profiles").update(updates).eq("id", userId);
    if (error) setError(error.message); else { onSaved(); onClose(); }
    setLoading(false);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-white/10 rounded-2xl p-6 max-w-md w-full shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white">Профиль</h3>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex justify-center mb-2">
            <div onClick={() => fileInputRef.current?.click()} className="w-20 h-20 rounded-full bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-2xl font-bold text-white cursor-pointer hover:scale-105 transition-transform overflow-hidden">
              {avatarPreview ? <img src={avatarPreview} alt="avatar" className="w-full h-full object-cover" /> : (nickname || "U").charAt(0).toUpperCase()}
            </div>
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          <p className="text-center text-xs text-slate-500 mb-4">Нажми на круг, чтобы загрузить фото</p>
          <div className="mb-4">
            <label className="block text-sm text-slate-400 mb-2">Никнейм</label>
            <input type="text" value={nickname} onChange={(e) => setNickname(e.target.value)} className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-white/30" placeholder="Твой ник" />
          </div>
          {error && <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-400">{error}</div>}
          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 py-3 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors">Отмена</button>
            <button onClick={handleSave} disabled={loading} className="flex-1 py-3 bg-white text-black rounded-lg font-semibold hover:bg-slate-200 disabled:opacity-50 transition-colors">{loading ? "..." : "Сохранить"}</button>
          </div>
        </div>
      </div>
    </>
  );
}

function TariffModal({ currentPlan, userId, onClose, onProfileUpdate }: any) {
  const [loading, setLoading] = useState(false);
  // ДНЕВНЫЕ ЛИМИТЫ
  const tariffs = [
    { name: "free", label: "Free", price: "0 ₽", daily: 1, checks: 0, features: ["1 запрос в день", "Генерация в 1 файл", "Без проверки кода"] },
    { name: "start", label: "Start", price: "299 ₽/мес", daily: 10, checks: 0, features: ["10 запросов в день", "Генерация в 1 файл", "Без проверки кода"] },
    { name: "pro", label: "Pro", price: "499 ₽/мес", daily: 18, checks: 3, popular: true, features: ["18 запросов в день", "Разбиение на 2–4 файла", "3 проверки кода в день"] },
    { name: "max", label: "Max", price: "999 ₽/мес", daily: 42, checks: 15, features: ["42 запроса в день", "Разбиение на файлы", "15 проверок кода/день", "Приоритетная очередь"] },
    { name: "absolute", label: "ABSOLUTE", price: "2499 ₽/мес", daily: 100, checks: 50, vip: true, features: ["100 запросов в день", "50 проверок в день", "Максимальный приоритет", "Бета-версии", "Поддержка 24/7"] },
  ];
  const handleSelect = async (t: any) => {
    setLoading(true);
    await supabase.rpc("set_plan", { p_user_id: userId, p_plan: t.name, p_daily_limit: t.daily, p_daily_checks: t.checks });
    onProfileUpdate(); setLoading(false); onClose();
  };
  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-white/10 rounded-2xl p-6 max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">Тарифы</h3>
              <p className="text-slate-400 text-sm">Текущий: <span className="text-white font-semibold">{currentPlan}</span> • демо-режим</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tariffs.map((t) => (
              <div key={t.name} className={`p-6 rounded-xl border relative transition-all hover:scale-[1.02] ${t.vip ? "bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/30" : t.popular ? "bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border-indigo-500/30" : "bg-white/5 border-white/10"} ${currentPlan === t.name ? "ring-2 ring-green-500" : ""}`}>
                {t.popular && <div className="absolute -top-2 right-4 text-xs bg-indigo-500 text-white px-3 py-1 rounded-full font-semibold shadow-lg">ХИТ</div>}
                {t.vip && <div className="absolute -top-2 right-4 text-xs bg-yellow-500 text-black px-3 py-1 rounded-full font-bold shadow-lg">VIP</div>}
                <div className="font-bold text-white text-xl mb-2">{t.label}</div>
                <div className="text-2xl font-bold text-white mb-4">{t.price}</div>
                <ul className="space-y-2 mb-6">
                  {t.features.map((f, i) => (<li key={i} className="text-sm text-slate-300 flex items-start gap-2"><span className="text-green-400 mt-0.5">✓</span> {f}</li>))}
                </ul>
                {currentPlan !== t.name && <button onClick={() => handleSelect(t)} disabled={loading} className={`w-full py-3 rounded-lg text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 ${t.vip ? "bg-gradient-to-r from-yellow-500 to-orange-500 text-black" : t.popular ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white" : "bg-white/10 text-white hover:bg-white/20"}`}>{loading ? "..." : "Выбрать"}</button>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function ShopModal({ userId, onClose, onProfileUpdate }: any) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const cats = [
    { category: "Пакеты запросов", icon: "⚡", items: [
      { name: "50 запросов", price: 99, amount: 50, type: "requests" },
      { name: "200 запросов", price: 299, amount: 200, type: "requests" },
      { name: "1000 запросов", price: 999, amount: 1000, type: "requests" },
    ]},
    { category: "Пакеты проверок", icon: "🔍", items: [
      { name: "5 проверок", price: 49, amount: 5, type: "checks" },
      { name: "20 проверок", price: 149, amount: 20, type: "checks" },
      { name: "50 проверок", price: 299, amount: 50, type: "checks" },
    ]},
    { category: "Разовые услуги", icon: "⚙️", items: [
      { name: "Тест-драйв Pro (24ч)", price: 49, amount: 1, type: "upgrade" },
      { name: "Экспресс-разбор кода", price: 99, amount: 1, type: "review" },
    ]},
    { category: "Донат", icon: "❤️", items: [
      { name: "Спасибо (малый)", price: 10, amount: 0, type: "donate" },
      { name: "Спасибо (средний)", price: 50, amount: 0, type: "donate" },
      { name: "Спасибо (большой)", price: 100, amount: 0, type: "donate" },
    ]},
  ];
  const handleBuy = async (item: any) => {
    setLoading(true); setMsg("");
    if (item.type === "requests") {
      await supabase.rpc("buy_requests", { p_user_id: userId, p_amount: item.amount, p_price: item.price });
      setMsg(`✅ Добавлено ${item.amount} запросов (демо)`);
      onProfileUpdate();
    } else if (item.type === "checks") {
      await supabase.from("profiles").update({ checks_limit: item.amount }).eq("id", userId);
      await supabase.from("purchases").insert([{ user_id: userId, type: "checks", amount: item.amount, price: item.price }]);
      setMsg(`✅ Добавлено ${item.amount} проверок (демо)`);
      onProfileUpdate();
    } else {
      await supabase.from("purchases").insert([{ user_id: userId, type: item.type, amount: item.amount, price: item.price }]);
      setMsg(item.type === "donate" ? "❤️ Спасибо за поддержку! (демо)" : `✅ ${item.name} активирован (демо)`);
    }
    setLoading(false);
  };
  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-white/10 rounded-2xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">Магазин</h3>
              <p className="text-slate-400 text-sm">Демо-режим • оплата через ЮKassa / Telegram Stars (в разработке)</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          {msg && <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-sm text-green-400">{msg}</div>}
          <div className="space-y-6">
            {cats.map((cat) => (
              <div key={cat.category}>
                <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                  <span>{cat.icon}</span> {cat.category}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {cat.items.map((item) => (
                    <button key={item.name} onClick={() => handleBuy(item)} disabled={loading} className="p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-left disabled:opacity-50">
                      <div className="text-sm font-semibold text-white mb-1">{item.name}</div>
                      <div className="text-lg font-bold text-white">{item.price} ₽</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function SettingsModal({ userId, onClose }: any) {
  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-white/10 rounded-2xl p-6 max-w-md w-full shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white">Настройки</h3>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="space-y-4">
            <div><label className="block text-sm text-slate-400 mb-2">Твой ID</label><div className="bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-slate-400 text-xs font-mono break-all">{userId}</div></div>
            <div><label className="block text-sm text-slate-400 mb-2">Язык</label><select className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white outline-none"><option>Русский</option><option>English</option></select></div>
          </div>
        </div>
      </div>
    </>
  );
}