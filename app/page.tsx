import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Hero со свечением */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-violet-500/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="w-20 h-20 mx-auto mb-8 animate-fade-in">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="8" fill="#e5e7eb" />
              <path d="M 50 30 A 20 20 0 1 1 30 50" fill="none" stroke="#9ca3af" strokeWidth="4" strokeLinecap="round" />
              <path d="M 50 20 A 30 30 0 1 1 20 50" fill="none" stroke="#f3f4f6" strokeWidth="4" strokeLinecap="round" />
              <path d="M 50 10 A 40 40 0 1 1 10 50" fill="none" stroke="#9ca3af" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-fade-in">
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">Pelgo</span>
          </h1>
          <p className="text-2xl text-slate-300 mb-4 animate-fade-in">ИИ-ассистент для Python-разработчиков</p>
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto animate-fade-in">Чистая архитектура, оптимальные алгоритмы, нулевая вода. Код уровня Senior с первого запроса.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Link href="/chat" className="px-8 py-4 bg-white text-black rounded-xl text-lg font-semibold hover:bg-slate-200 hover:scale-105 active:scale-95 transition-all">Начать бесплатно</Link>
            <Link href="/login" className="px-8 py-4 border border-white/20 rounded-xl text-lg font-semibold hover:bg-white/5 transition-all">Войти</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <h2 className="text-4xl font-bold text-center mb-16">Почему Pelgo?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Блочная архитектура", desc: "Код разбит на логические блоки с чёткими разделителями" },
              { title: "O-нотация в ответе", desc: "Модель анализирует сложность алгоритма до написания кода" },
              { title: "Type Hints везде", desc: "Полная типизация Python. IDE понимает код, рефакторинг безопасен" },
            ].map((f, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] transition-all">
                <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
                <p className="text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Тарифы */}
      <section className="py-32 px-4 border-t border-white/10 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <h2 className="text-4xl font-bold text-center mb-16">Тарифы</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Free", price: "0 ₽", features: ["1 запрос/день", "1 файл", "Без проверок"] },
              { name: "Pro", price: "499 ₽/мес", features: ["555 запросов/мес", "2–4 файла", "3 проверки/день"], popular: true },
              { name: "ABSOLUTE", price: "2499 ₽/мес", features: ["3000 запросов/мес", "50 проверок/день", "Бета-версии", "Поддержка 24/7"], vip: true },
            ].map((p, i) => (
              <div key={i} className={`rounded-2xl p-8 border relative ${p.vip ? "bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/30" : p.popular ? "bg-white/10 border-white/30" : "bg-white/5 border-white/10"}`}>
                {p.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-500 text-white px-3 py-1 rounded-full text-xs font-semibold">ХИТ</div>}
                {p.vip && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">VIP</div>}
                <h3 className="text-2xl font-bold mb-2">{p.name}</h3>
                <div className="mb-6"><span className="text-4xl font-bold">{p.price}</span></div>
                <ul className="space-y-3 mb-8">{p.features.map((f, j) => (<li key={j} className="flex items-center gap-3 text-slate-300"><span className="text-green-400">✓</span>{f}</li>))}</ul>
                <Link href="/login" className={`block w-full py-3 rounded-xl font-semibold text-center transition-all hover:scale-105 active:scale-95 ${p.vip ? "bg-yellow-500 text-black" : p.popular ? "bg-white text-black" : "bg-white/10"}`}>Выбрать</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Контакты */}
      <section className="py-20 px-4 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Следи за обновлениями</h2>
          <p className="text-slate-400 mb-8">Подписывайся на наши соцсети, чтобы не пропустить новые функции</p>
          <div className="flex justify-center gap-6">
            {/* Telegram */}
            <a
              href="https://t.me/ТВОЙ_КАНАЛ" // ← вставь свою ссылку
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 hover:scale-105 transition-all"
            >
              <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              <span className="text-sm font-medium text-slate-300">Telegram</span>
            </a>

            {/* TikTok */}
            <a
              href="https://tiktok.com/@ТВОЙ_АККАУНТ" // ← вставь свою ссылку
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 hover:scale-105 transition-all"
            >
              <svg className="w-6 h-6 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
              <span className="text-sm font-medium text-slate-300">TikTok</span>
            </a>

            {/* YouTube */}
            <a
              href="https://youtube.com/@ТВОЙ_КАНАЛ" // ← вставь свою ссылку
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 hover:scale-105 transition-all"
            >
              <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span className="text-sm font-medium text-slate-300">YouTube</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-12 px-4 text-center text-slate-500 text-sm">
        © 2026 Pelgo. Все права защищены.
      </footer>
    </main>
  );
}