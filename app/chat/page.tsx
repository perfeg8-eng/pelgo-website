"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import ChatSidebar from "../components/ChatSidebar";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";

type Message = { id: string; role: "user" | "assistant"; content: string; feedback?: "like" | "dislike" | null };

const QUICK_PROMPTS = ["Асинхронный парсер", "LRU Cache", "REST API FastAPI", "Телеграм бот", "Парсер сайтов", "SQL оптимизация"];

export default function ChatPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [sidebarKey, setSidebarKey] = useState(0);
  const [requestsLeft, setRequestsLeft] = useState(1);
  const [requestsLimit, setRequestsLimit] = useState(1);
  const [checksLeft, setChecksLeft] = useState(0);
  const [checksLimit, setChecksLimit] = useState(0);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const loadProfile = () => {
    if (!user) return;
    supabase.from("profiles").select("requests_used, requests_limit, checks_used, checks_limit").eq("id", user.id).single()
      .then(({ data }) => {
        if (data) {
          setRequestsLeft(data.requests_limit - data.requests_used);
          setRequestsLimit(data.requests_limit);
          setChecksLeft(data.checks_limit - data.checks_used);
          setChecksLimit(data.checks_limit);
        }
      });
  };

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isLoading]);

  useEffect(() => {
    if (!currentChatId) { setMessages([]); return; }
    supabase.from("messages").select("id, role, content, feedback").eq("chat_id", currentChatId).order("created_at", { ascending: true })
      .then(({ data }) => { if (data) setMessages(data.map(m => ({ ...m, role: m.role as any, feedback: m.feedback as any }))); });
  }, [currentChatId]);

  useEffect(() => { loadProfile(); }, [user]);
  useEffect(() => { if (!loading && !user) router.push("/login"); }, [user, loading, router]);

  const handleNewChat = () => { setCurrentChatId(null); setMessages([]); };
  const handleSelectChat = (id: string) => { setCurrentChatId(id); };

  const handleSend = async (input: string) => {
    if (!user) return;

    const { data: useRes, error } = await supabase.rpc("try_use_request", { p_user_id: user.id });
    
    if (error) {
      console.error("Ошибка списания:", error);
      return;
    }

    const result = Array.isArray(useRes) ? useRes[0] : useRes;
    const ok = result?.success;
    const rem = result?.remaining;

    if (!ok) {
      setShowLimitModal(true);
      return;
    }
    
    setRequestsLeft(rem ?? 0);
    loadProfile();

    const userMsgId = crypto.randomUUID();
    setMessages(prev => [...prev, { id: userMsgId, role: "user", content: input }]);
    setIsLoading(true);

    let chatId = currentChatId;
    if (!chatId) {
      const { data: chatData, error } = await supabase.from("chats").insert([{ user_id: user.id, title: input.slice(0, 40) }]).select().single();
      if (error) { console.error("Ошибка создания чата:", JSON.stringify(error)); setIsLoading(false); return; }
      chatId = chatData.id;
      setCurrentChatId(chatId);
      setSidebarKey(k => k + 1);
    }

    await supabase.from("messages").insert([{ id: userMsgId, chat_id: chatId, role: "user", content: input }]);

    setTimeout(async () => {
      const aiMsgId = crypto.randomUUID();
      const content = `Вот решение для задачи: "${input}"\n\n\`\`\`python\n# Оптимизированный код\nimport asyncio\n\nasync def solve():\n    return "Success"\n\`\`\``;
      setMessages(prev => [...prev, { id: aiMsgId, role: "assistant", content }]);
      await supabase.from("messages").insert([{ id: aiMsgId, chat_id: chatId, role: "assistant", content }]);
      setIsLoading(false);
    }, 1000);
  };

  const handleFeedback = async (messageId: string, type: "like" | "dislike") => {
    setMessages(prev => prev.map(m => m.id === messageId ? { ...m, feedback: type } : m));
    await supabase.from("messages").update({ feedback: type }).eq("id", messageId);
  };

  if (loading) return <div className="h-screen bg-[#0a0a0a]" />;
  if (!user) return null;

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white">
      <ChatSidebar 
        key={sidebarKey} 
        user={user} 
        currentChatId={currentChatId} 
        onSelectChat={handleSelectChat} 
        onNewChat={handleNewChat} 
        requestsLeft={requestsLeft}
        requestsLimit={requestsLimit}
        checksLeft={checksLeft}
        checksLimit={checksLimit}
        onOpenShop={() => setShowShop(true)}
      />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between px-6 py-3 border-b border-white/5">
          <h2 className="text-base font-semibold text-white">Pelgo v1</h2>
          <a href="/" className="text-sm text-slate-500 hover:text-white">На сайт</a>
        </header>

        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 relative">
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-glow pointer-events-none" />
              <div className="w-24 h-24 mb-8 relative z-10 animate-fade-in">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="8" fill="#ffffff" />
                  <path d="M 50 30 A 20 20 0 1 1 30 50" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                  <path d="M 50 20 A 30 30 0 1 1 20 50" fill="none" stroke="#e5e7eb" strokeWidth="4" strokeLinecap="round" />
                  <path d="M 50 10 A 40 40 0 1 1 10 50" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 relative z-10 animate-fade-in">Чем помочь в Python?</h1>
              <p className="text-slate-400 mb-8 relative z-10 animate-fade-in">Напиши задачу или выбери из популярных</p>
              <div className="flex flex-wrap justify-center gap-3 max-w-2xl relative z-10">
                {QUICK_PROMPTS.map((p) => (
                  <button key={p} onClick={() => handleSend(p)} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300 hover:bg-white/10 hover:text-white hover:scale-105 active:scale-95 transition-all">{p}</button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto py-8 px-4 space-y-6">
              {messages.map(msg => (
                <ChatMessage key={msg.id} message={msg} onFeedback={msg.role === "assistant" ? (t) => handleFeedback(msg.id, t) : undefined} />
              ))}
              {isLoading && <div className="text-slate-400 text-sm animate-pulse">Pelgo думает...</div>}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
        <ChatInput onSend={handleSend} disabled={isLoading} />
        <div className="text-center py-2 text-xs text-slate-600">Содержимое, созданное ИИ, может быть неточным.</div>
      </main>

      {showLimitModal && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setShowLimitModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-white mb-3">Лимит исчерпан</h3>
              <p className="text-slate-400 text-sm mb-6">Извините, ваш дневной лимит запросов исчерпан. Купите дополнительные запросы или улучшите тариф, чтобы продолжить.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowLimitModal(false)} className="flex-1 py-3 bg-white/10 rounded-lg text-white hover:bg-white/20">Позже</button>
                <button onClick={() => { setShowLimitModal(false); setShowShop(true); }} className="flex-1 py-3 bg-white text-black rounded-lg font-semibold hover:bg-slate-200">Купить запросы</button>
              </div>
            </div>
          </div>
        </>
      )}

      {showShop && <ShopModalDirect userId={user.id} onClose={() => setShowShop(false)} onProfileUpdate={loadProfile} />}
    </div>
  );
}

function ShopModalDirect({ userId, onClose, onProfileUpdate }: any) {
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