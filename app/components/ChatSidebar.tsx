"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import ProfileMenu from "./ProfileMenu";

type Profile = { nickname: string | null; plan: string; requests_used: number; requests_limit: number; checks_used: number; checks_limit: number; avatar_url?: string };
type Chat = { id: string; title: string; created_at: string };

export default function ChatSidebar({ 
  user, 
  currentChatId, 
  onSelectChat, 
  onNewChat, 
  requestsLeft,
  requestsLimit,
  checksLeft,
  checksLimit,
  onOpenShop
}: {
  user: User; 
  currentChatId: string | null; 
  onSelectChat: (id: string) => void; 
  onNewChat: () => void;
  requestsLeft: number;
  requestsLimit: number;
  checksLeft: number;
  checksLimit: number;
  onOpenShop: () => void;
}) {
  const router = useRouter();
  const [showProfile, setShowProfile] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [chats, setChats] = useState<Chat[]>([]);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(256);
  const [isResizing, setIsResizing] = useState(false);
  const resizeRef = useRef<HTMLDivElement>(null);

  const loadProfile = () => {
    supabase.from("profiles").select("*").eq("id", user.id).single().then(({ data }) => { if (data) setProfile(data); });
  };
  const loadChats = () => {
    supabase.from("chats").select("id, title, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).then(({ data }) => { if (data) setChats(data); });
  };

  useEffect(() => { loadProfile(); loadChats(); }, [user.id]);

  const handleLogout = async () => { await supabase.auth.signOut(); router.push("/login"); };

  // Resize logic — БЕЗ ВЫДЕЛЕНИЯ
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      e.preventDefault();
      const newWidth = Math.max(200, Math.min(400, e.clientX));
      setSidebarWidth(newWidth);
    };
    const handleMouseUp = () => {
      setIsResizing(false);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    if (isResizing) {
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing]);

  return (
    <>
      <aside 
        className={`bg-[#0f0f0f] border-r border-white/5 flex flex-col relative transition-all duration-300 ease-in-out ${isCollapsed ? "w-0 overflow-hidden" : ""}`}
        style={{ width: isCollapsed ? 0 : sidebarWidth }}
      >
        {/* Header */}
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="8" fill="#e5e7eb" />
                <path d="M 50 30 A 20 20 0 1 1 30 50" fill="none" stroke="#9ca3af" strokeWidth="4" strokeLinecap="round" />
                <path d="M 50 20 A 30 30 0 1 1 20 50" fill="none" stroke="#f3f4f6" strokeWidth="4" strokeLinecap="round" />
                <path d="M 50 10 A 40 40 0 1 1 10 50" fill="none" stroke="#9ca3af" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>
            <span className="font-semibold text-white text-lg">Pelgo</span>
          </div>
          <button 
            onClick={() => setIsCollapsed(true)}
            className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
            title="Скрыть сайдбар"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          </button>
        </div>

        <div className="px-2 mb-3">
          <button onClick={onNewChat} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-white font-medium transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Новый чат
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 space-y-1">
          {chats.length === 0 ? (
            <div className="text-xs text-slate-600 text-center py-4">История пуста</div>
          ) : chats.map((chat) => (
            <button key={chat.id} onClick={() => onSelectChat(chat.id)} className={`w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 text-sm truncate transition-all ${currentChatId === chat.id ? "bg-white/10 text-white" : "text-slate-400"}`}>
              {chat.title}
            </button>
          ))}
        </div>

        {/* Счётчики с X/day и кнопкой + → магазин */}
        <div className="px-4 pb-3 space-y-2">
          {/* Запросы */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
              <span className="text-sm font-bold text-white tabular-nums">{requestsLeft}</span>
              <span className="text-xs text-slate-500">/day</span>
            </div>
            <button
              onClick={onOpenShop}
              className="text-sm font-bold text-slate-400 hover:text-white transition-colors leading-none"
              title="Купить запросы"
            >
              +
            </button>
          </div>

          {/* Проверки */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-bold text-white tabular-nums">{checksLeft}</span>
              <span className="text-xs text-slate-500">/day</span>
            </div>
            <button
              onClick={onOpenShop}
              className="text-sm font-bold text-slate-400 hover:text-white transition-colors leading-none"
              title="Купить проверки"
            >
              +
            </button>
          </div>
        </div>

        <div className="px-3 py-3 border-t border-white/5">
          <button onClick={() => setShowProfile(!showProfile)} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-all">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center font-bold text-sm text-white overflow-hidden">
              {profile?.avatar_url ? <img src={profile.avatar_url} alt="avatar" className="w-full h-full object-cover" /> : (profile?.nickname || user.email || "U").charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="text-sm font-medium text-white truncate">{profile?.nickname || user.email}</div>
              <div className="text-xs text-slate-500">{profile?.plan || "free"} план</div>
            </div>
          </button>
        </div>

        {/* Resize handle */}
        <div
          ref={resizeRef}
          onMouseDown={() => setIsResizing(true)}
          className={`absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-indigo-500/50 transition-colors select-none ${isResizing ? "bg-indigo-500" : ""}`}
        />
      </aside>

      {/* Кнопка показать сайдбар */}
      {isCollapsed && (
        <button
          onClick={() => setIsCollapsed(false)}
          className="fixed left-4 top-4 z-30 p-2 bg-[#0f0f0f] border border-white/10 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all"
          title="Показать сайдбар"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      )}

      {showProfile && <ProfileMenu onClose={() => setShowProfile(false)} onLogout={handleLogout} currentNickname={profile?.nickname || undefined} currentPlan={profile?.plan || "free"} userId={user.id} onProfileUpdate={loadProfile} />}
    </>
  );
}