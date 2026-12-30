"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [language, setLanguage] = useState<"EN" | "BG">("EN");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const isBG = language === "BG";

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const question = input.trim();
    const updated = [...messages, { role: "user" as const, content: question }];

    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, history: messages, language }),
      });

      const data = await response.json();

      setMessages([
        ...updated,
        {
          role: "assistant",
          content: data.reply || (isBG ? "Възникна грешка." : "Something went wrong."),
        },
      ]);
    } catch {
      setMessages([
        ...updated,
        {
          role: "assistant",
          content: isBG ? "Няма връзка със сървъра." : "Server connection failed.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="main">
      <header className="header">
        <div className="logo">ADREX<span> AI</span></div>
        <button className="language" onClick={() => setLanguage(isBG ? "EN" : "BG")}>
          {language} ⇄ {isBG ? "EN" : "BG"}
        </button>
      </header>

      <section className="chat">
        <div className="intro">
          <div className="symbol">A</div>
          <h1>ADREX AI</h1>
          <p>
            {isBG
              ? "Интелигентност. Възможности. Бъдеще."
              : "Intelligence. Possibilities. Future."}
          </p>
        </div>

        <div className="messages">
          {messages.map((message, index) => (
            <div className={`message ${message.role}`} key={index}>
              {message.content}
            </div>
          ))}
          {loading && <div className="message assistant">Thinking...</div>}
        </div>

        <div className="input-area">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder={isBG ? "Попитай ADREX AI..." : "Ask ADREX AI anything..."}
          />
          <button onClick={sendMessage} disabled={loading || !input.trim()}>
            ↑
          </button>
        </div>

        <p className="disclaimer">
          {isBG ? "ADREX AI може да допуска грешки." : "ADREX AI can make mistakes."}
        </p>
      </section>

      <footer className="powered-by">
        Powered by <span>Adrian St.</span>
      </footer>
    </main>
  );
}