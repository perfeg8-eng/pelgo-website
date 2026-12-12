const plans = [
  {
    name: "Free",
    price: "0",
    period: "навсегда",
    description: "Попробовать Pelgo",
    features: ["1 запрос в день", "Python + JS", "Базовые паттерны"],
    cta: "Начать бесплатно",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "999",
    period: "в месяц",
    description: "Для серьёзной работы",
    features: [
      "1000 запросов в месяц",
      "Все языки",
      "Приоритетная очередь",
      "API доступ",
    ],
    cta: "Выбрать Pro",
    highlighted: true,
  },
  {
    name: "Absolute",
    price: "2499",
    period: "в месяц",
    description: "Безлимит для команд",
    features: [
      "Безлимит запросов",
      "Все языки + 3D (bpy)",
      "Private deployment",
      "Дообучение под вас",
      "Поддержка 24/7",
    ],
    cta: "Связаться",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section className="py-32 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-20">
          <div className="inline-block glass px-4 py-2 rounded-full mb-6">
            <span className="text-sm text-slate-300">Тарифы</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Прозрачные <span className="text-gradient">цены</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Плати за качество, а не за галлюцинации. Дешевле Gemini в 10 раз, лучше — в 5.
          </p>
        </div>
        
        {/* Карточки тарифов */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 transition-all ${
                plan.highlighted
                  ? "glass glow-strong border-indigo-500/50 scale-105"
                  : "glass hover:glow"
              }`}
            >
              {plan.highlighted && (
                <div className="inline-block bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1 rounded-full text-xs font-semibold mb-4">
                  ПОПУЛЯРНЫЙ
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-slate-400 mb-6">{plan.description}</p>
              <div className="mb-8">
                <span className="text-5xl font-bold text-gradient">{plan.price}₽</span>
                <span className="text-slate-500 ml-2">/ {plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-slate-300">
                    <span className="text-green-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 hover:glow"
                    : "glass hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}