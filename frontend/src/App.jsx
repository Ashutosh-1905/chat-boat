import { useEffect, useRef, useState } from "react";
import "@fontsource/roboto-mono"; // Robotic monospace font

export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "🤖 Greetings, human. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { role: "user", content: trimmed };
    setMessages((prev) => [
      ...prev,
      userMsg,
      { role: "assistant", content: "..." },
    ]);
    setInput("");

    try {
      const res = await fetch("http://localhost:5000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed }),
      });

      const data = await res.json();

      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = { role: "assistant", content: data.response };
        return copy;
      });
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Error connecting to AI core." },
      ]);
    }
  };

  return (
    <div className="bg-black text-green-400 font-['Roboto_Mono'] min-h-screen flex flex-col items-center py-6">
      <div className="w-full max-w-3xl border border-green-500 rounded-lg shadow-[0_0_15px_rgba(0,255,0,0.5)] flex flex-col flex-1">
        {/* Header */}
        <div className="px-4 py-3 border-b border-green-500 text-lg font-bold flex justify-between">
          <span>🤖 Future AI Terminal</span>
          <span className="text-sm opacity-70">Ollama - gemma3:270m</span>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`px-4 py-2 max-w-[80%] rounded-lg ${
                m.role === "user"
                  ? "bg-green-700 text-black ml-auto shadow-[0_0_10px_rgba(0,255,0,0.7)]"
                  : "bg-black border border-green-400 shadow-[0_0_10px_rgba(0,255,0,0.5)]"
              }`}
            >
              {m.content}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Box */}
        <form
          onSubmit={sendMessage}
          className="p-4 border-t border-green-500 flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-black border border-green-300 text-green-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 placeholder-green-600"
          />
          <button
            type="submit"
            className="bg-green-500 text-black px-6 py-2 rounded-lg font-bold hover:bg-blue-400 shadow-[0_0_10px_rgba(0,255,0,0.8)]"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
