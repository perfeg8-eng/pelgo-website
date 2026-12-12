export default function WelcomeScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 relative">
      {/* Свечение за логотипом */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

      {/* Логотип */}
      <div className="w-24 h-24 mb-8 relative z-10">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="8" fill="#ffffff" />
          <path d="M 50 30 A 20 20 0 1 1 30 50" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <path d="M 50 20 A 30 30 0 1 1 20 50" fill="none" stroke="#e5e7eb" strokeWidth="4" strokeLinecap="round" />
          <path d="M 50 10 A 40 40 0 1 1 10 50" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>

      {/* Заголовок */}
      <h1 className="text-5xl font-bold text-white mb-4 relative z-10">
        Чем помочь в Python?
      </h1>

      {/* Подзаголовок */}
      <p className="text-slate-400 text-lg max-w-md relative z-10">
        Напиши задачу — я выдам чистый, оптимизированный код без воды.
      </p>

      {/* Подсказки */}
      <div className="flex flex-wrap justify-center gap-3 mt-10 max-w-2xl relative z-10">
        {[
          "Асинхронный парсер с retry",
          "LRU Cache с TTL",
          "REST API на FastAPI",
          "DAG-планировщик задач",
        ].map((suggestion) => (
          <button
            key={suggestion}
            className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-all"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}