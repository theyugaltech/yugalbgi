import { useState, useRef, useEffect } from "react";
import { MessageSquareText, X, Send, Sparkles, Mic } from "lucide-react";

type Msg = { role: "user" | "ai"; text: string };

const seedReply = (q: string): string => {
  const t = q.toLowerCase();
  if (t.includes("status") || t.includes("track")) return "Track any complaint on the Track page using your Complaint ID (e.g. JSA-2025-001234).";
  if (t.includes("water")) return "Water issues route to the Jal Board / Water Department. Average resolution: 48 hours.";
  if (t.includes("electric") || t.includes("power")) return "Electricity outages route to the State Electricity Board. Emergencies are flagged within 90 seconds.";
  if (t.includes("road") || t.includes("pothole")) return "Roads & potholes go to PWD / Municipal Roads. Adding a photo improves AI confidence by ~32%.";
  if (t.includes("scheme")) return "I can guide you through PM Awas, Ayushman Bharat, PMKSY and 40+ schemes. Which one interests you?";
  if (t.includes("hi") || t.includes("hello") || t.includes("namaste")) return "Namaste 🙏 I'm SAHAYAK AI. I can help register, track or escalate complaints.";
  return "Understood. SAHAYAK AI will analyze the right department and route this. Try 'register complaint', 'track status', or 'find scheme'.";
};

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "ai", text: "Namaste 🙏 I'm SAHAYAK AI — your smart governance assistant. Ask me anything about complaints, departments or schemes." },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);

  const send = () => {
    if (!input.trim()) return;
    const q = input.trim();
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { role: "ai", text: seedReply(q) }]);
      setTyping(false);
    }, 900);
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full gradient-primary text-white shadow-glow transition-transform hover:scale-110 animate-pulse-glow"
          aria-label="Open SAHAYAK AI"
        >
          <MessageSquareText className="h-6 w-6" />
        </button>
      )}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[560px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-2xl glass shadow-elegant animate-fade-up">
          <div className="flex items-center justify-between gradient-primary px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold">SAHAYAK AI</div>
                <div className="text-[10px] opacity-80 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-300 animate-pulse" /> Online · Hindi · English
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close"><X className="h-5 w-5" /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-background/60 p-4">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.role === "user" ? "gradient-primary text-white rounded-br-sm" : "bg-card text-card-foreground rounded-bl-sm border"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl border bg-card px-3 py-2 text-sm">
                  <span className="inline-flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "120ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: "240ms" }} />
                  </span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div className="flex items-center gap-2 border-t border-white/40 bg-background/80 p-3">
            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary hover:bg-secondary/70" aria-label="Voice"><Mic className="h-4 w-4" /></button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask SAHAYAK AI…"
              className="flex-1 rounded-full border bg-background px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/40"
            />
            <button onClick={send} className="flex h-9 w-9 items-center justify-center rounded-full gradient-primary text-white" aria-label="Send"><Send className="h-4 w-4" /></button>
          </div>
        </div>
      )}
    </>
  );
}