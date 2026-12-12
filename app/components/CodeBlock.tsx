export default function CodeBlock() {
  const code = `# === АНАЛИЗ ЗАДАЧИ ===
# Rate Limiter + Circuit Breaker
# Сложность: O(N) время, O(1) память

import asyncio
from dataclasses import dataclass

@dataclass(frozen=True)
class Request:
    request_id: int
    payload: str

class RateLimiter:
    def __init__(self, rate: float):
        self._rate = rate
        self._tokens = 0.0
        
    async def acquire(self) -> None:
        async with self._cond:
            while self._tokens < 1.0:
                await self._cond.wait()
            self._tokens -= 1.0`;

  return (
    <div className="glass rounded-2xl p-6 glow-strong">
      {/* Заголовок окна */}
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/10">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-4 text-sm text-slate-400 font-mono">pelgo_output.py</span>
      </div>
      
      {/* Код */}
      <pre className="font-mono text-sm text-slate-300 overflow-x-auto">
        <code>
          {code.split('\n').map((line, i) => (
            <div key={i} className="flex">
              <span className="text-slate-600 select-none w-8 text-right mr-4">{i + 1}</span>
              <span className={
                line.startsWith('#') ? 'text-slate-500 italic' :
                line.includes('class ') || line.includes('def ') ? 'text-violet-400' :
                line.includes('import ') || line.includes('from ') ? 'text-indigo-400' :
                line.includes('@') ? 'text-yellow-400' :
                'text-slate-300'
              }>
                {line}
              </span>
            </div>
          ))}
        </code>
      </pre>
      
      {/* Статус-бар */}
      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
        <span className="text-green-400">✓ 100/100 quality score</span>
        <span className="text-slate-500">Generated in 0.8s</span>
      </div>
    </div>
  );
}