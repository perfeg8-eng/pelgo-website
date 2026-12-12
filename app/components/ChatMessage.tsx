"use client";

import { useState } from "react";

type Message = { id?: string; role: "user" | "assistant"; content: string; feedback?: "like" | "dislike" | null };

type Props = {
  message: Message;
  onFeedback?: (type: "like" | "dislike") => void;
};

export default function ChatMessage({ message, onFeedback }: Props) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const parts = message.content.split(/(```[\s\S]*?```)/g);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} animate-message`}>
      <div className={`max-w-[90%] ${isUser ? "order-first" : ""}`}>
        <div className={`rounded-2xl px-6 py-4 ${isUser ? "bg-[#1a3a5c] text-white" : "text-slate-200"}`}>
          {parts.map((part, i) => {
            if (part.startsWith("```")) {
              const code = part.replace(/```\w*\n?/g, "").replace(/```$/g, "");
              return (
                <div key={i} className="my-4 first:mt-0 last:mb-0">
                  <div className="bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition-colors">
                    <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
                      <span className="text-xs text-slate-400 font-mono">python</span>
                      <button
                        onClick={() => handleCopy(code)}
                        className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 hover:scale-105 active:scale-95"
                      >
                        {copied ? (
                          <>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Скопировано
                          </>
                        ) : (
                          <>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            Скопировать
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-5 overflow-x-auto text-base font-mono text-slate-200 leading-relaxed">
                      <code>{code}</code>
                    </pre>
                  </div>
                </div>
              );
            }

            return (
              <div key={i} className="text-base leading-relaxed whitespace-pre-wrap">
                {part.split("\n").map((line, j) => {
                  const isComment = line.startsWith("#");
                  const isImport = line.startsWith("import ") || line.startsWith("from ");
                  const isDecorator = line.startsWith("@");
                  const isDef = line.startsWith("def ") || line.startsWith("class ");

                  let colorClass = "text-slate-200";
                  if (isComment) colorClass = "text-slate-500 italic";
                  else if (isImport) colorClass = "text-indigo-400";
                  else if (isDecorator) colorClass = "text-yellow-400";
                  else if (isDef) colorClass = "text-violet-400";

                  return (
                    <div key={j} className={colorClass}>
                      {line || "\u00A0"}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Лайк/дизлайк для ответов ИИ */}
        {!isUser && onFeedback && (
          <div className="flex items-center gap-2 mt-2 ml-1">
            <button
              onClick={() => onFeedback("like")}
              className={`p-1.5 rounded hover:bg-white/5 transition-colors hover:scale-110 active:scale-95 ${
                message.feedback === "like" ? "text-green-400" : "text-slate-500"
              }`}
              title="Полезно"
            >
              <svg className="w-4 h-4" fill={message.feedback === "like" ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
            </button>
            <button
              onClick={() => onFeedback("dislike")}
              className={`p-1.5 rounded hover:bg-white/5 transition-colors hover:scale-110 active:scale-95 ${
                message.feedback === "dislike" ? "text-red-400" : "text-slate-500"
              }`}
              title="Не полезно"
            >
              <svg className="w-4 h-4" fill={message.feedback === "dislike" ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.095c.5 0 .905-.405.905-.905 0-.714.211-1.412.608-2.006L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}