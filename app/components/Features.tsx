const features = [
  {
    icon: "⚡",
    title: "Блочная архитектура",
    description: "Каждый код разбит на логические блоки с чёткими разделителями. Никакой каши.",
  },
  {
    icon: "🎯",
    title: "O-нотация в каждом ответе",
    description: "Модель анализирует сложность алгоритма до написания кода. Ты всегда знаешь производительность.",
  },
  {
    icon: "🔒",
    title: "Type Hints везде",
    description: "Полная типизация Python. IDE понимает код, рефакторинг безопасен, баги ловятся на лету.",
  },
  {
    icon: "🚀",
    title: "Async из коробки",
    description: "asyncio, Semaphore, Circuit Breaker — модель пишет продакшн-код, а не учебные примеры.",
  },
  {
    icon: "💎",
    title: "Ноль воды",
    description: "Никаких 'Конечно! Вот ваш код'. Только решение задачи. Экономим твоё время.",
  },
  {
    icon: "🧠",
    title: "Дообучена на эталонах",
    description: "500+ примеров кода уровня 100/100. Модель впитала стиль Senior-разработчика в веса.",
  },
];

export default function Features() {
  return (
    <section className="py-32 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Заголовок секции */}
        <div className="text-center mb-20">
          <div className="inline-block glass px-4 py-2 rounded-full mb-6">
            <span className="text-sm text-slate-300">Почему Pelgo?</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Не просто <span className="text-gradient">код</span>.
            <br />
            <span className="text-slate-400">Инженерное решение.</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Обычные ИИ пишут код как стажёры. Pelgo пишет как Staff Engineer с 10-летним опытом.
          </p>
        </div>
        
        {/* Сетка фич */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-8 hover:bg-white/10 transition-all group hover:glow"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">
                {feature.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}