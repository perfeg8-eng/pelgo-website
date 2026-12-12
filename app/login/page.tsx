"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
      }
      router.push("/chat");
    } catch (err: any) {
      setError(err.message || "Ошибка");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Логотип */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="8" fill="#e5e7eb" />
              <path d="M 50 30 A 20 20 0 1 1 30 50" fill="none" stroke="#9ca3af" strokeWidth="4" strokeLinecap="round" />
              <path d="M 50 20 A 30 30 0 1 1 20 50" fill="none" stroke="#f3f4f6" strokeWidth="4" strokeLinecap="round" />
              <path d="M 50 10 A 40 40 0 1 1 10 50" fill="none" stroke="#9ca3af" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-white mb-2 text-center">
          {isLogin ? "Вход в Pelgo" : "Регистрация"}
        </h1>
        <p className="text-slate-400 text-center mb-8">
          {isLogin ? "С возвращением" : "Создай аккаунт бесплатно"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-white/30 transition-colors"
          />
          <input
            type="password"
            placeholder="Пароль (мин. 6 символов)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-white/30 transition-colors"
          />

          {error && <div className="text-red-400 text-sm bg-red-500/10 p-3 rounded-lg">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-white text-black rounded-lg font-semibold hover:bg-slate-200 transition-colors disabled:opacity-50"
          >
            {loading ? "Загрузка..." : isLogin ? "Войти" : "Зарегистрироваться"}
          </button>
        </form>

        <button
          onClick={() => setIsLogin(!isLogin)}
          className="w-full text-center mt-6 text-sm text-slate-400 hover:text-white transition-colors"
        >
          {isLogin ? "Нет аккаунта? Зарегистрироваться" : "Уже есть аккаунт? Войти"}
        </button>
      </div>
    </div>
  );
}