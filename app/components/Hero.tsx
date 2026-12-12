import Link from "next/link";
import CodeBlock from "./CodeBlock";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Левая часть — текст */}
          <div className="space-y-8">
            {/* Бейдж */}
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full animate-slide-up">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-slate-300">v1.0 Lite — уже доступна</span>
            </div>

            {/* Заголовок */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight animate-slide-up animation-delay-200">
              <span className="text-gradient">Pelgo</span>
              <br />
              <span className="text-white">Code at</span>
              <br />
              <span className="text-slate-400">Senior Level</span>
            </h1>

            {/* Описание */}
            <p className="text-xl text-slate-400 max-w-xl animate-slide-up animation-delay-400">
              ИИ-ассистент, который пишет код с архитектурой уровня Staff Engineer.
              Без воды. Без мусорных комментариев. Только чистая инженерия.
            </p>

            {/* Кнопки */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up animation-delay-600">
              <Link
                href="/chat"
                className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl text-lg font-semibold overflow-hidden glow hover:glow-strong transition-all text-center"
              >
                <span className="relative z-10">Начать бесплатно</span>
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <button className="px-8 py-4 glass rounded-xl text-lg font-semibold hover:bg-white/10 transition-all">
                Смотреть демо →
              </button>
            </div>

            {/* Статистика */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 animate-slide-up animation-delay-600">
              <div>
                <div className="text-3xl font-bold text-gradient">100/100</div>
                <div className="text-sm text-slate-500 mt-1">Качество кода</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">O(n)</div>
                <div className="text-sm text-slate-500 mt-1">Оптимальная сложность</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">0%</div>
                <div className="text-sm text-slate-500 mt-1">Воды в ответе</div>
              </div>
            </div>
          </div>

          {/* Правая часть — код */}
          <div className="animate-slide-up animation-delay-400">
            <CodeBlock />
          </div>
        </div>
      </div>
    </section>
  );
}