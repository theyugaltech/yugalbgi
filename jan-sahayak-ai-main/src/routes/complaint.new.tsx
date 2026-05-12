import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useMemo, useState } from "react";
import { analyzeComplaint, DEPARTMENTS, type AIAnalysis } from "@/lib/ai-router";
import { STATE_LIST } from "@/lib/demo-data";
import { Sparkles, Mic, Upload, Languages, AlertTriangle, CheckCircle2, Brain, ArrowRight, Copy } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/complaint/new")({
  head: () => ({ meta: [{ title: "Register Complaint — Jan Sahayak AI" }, { name: "description", content: "Register a citizen grievance and let AI route it to the right department." }] }),
  component: NewComplaint,
});

const CATEGORIES = ["Electricity","Water","Roads & Transport","Sanitation","Health","Police","Municipal","Education"];

function NewComplaint() {
  const [lang, setLang] = useState<"en"|"hi">("en");
  const [emergency, setEmergency] = useState(false);
  const [desc, setDesc] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [submitted, setSubmitted] = useState<AIAnalysis | null>(null);

  const liveAI = useMemo(() => (desc.length > 12 ? analyzeComplaint(desc, emergency) : null), [desc, emergency]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc) { toast.error("Please describe your complaint"); return; }
    const a = analyzeComplaint(desc, emergency);
    setSubmitted(a);
    toast.success("Complaint registered & routed by AI");
  };

  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);

  if (submitted) {
    return (
      <SiteLayout>
        <section className="mx-auto max-w-3xl px-6 py-16">
          <div className="rounded-3xl glass p-8 shadow-elegant animate-fade-up">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/15"><CheckCircle2 className="h-6 w-6 text-success" /></div>
              <div>
                <h1 className="text-2xl font-bold">Complaint registered successfully</h1>
                <p className="text-sm text-muted-foreground">SAHAYAK AI has analyzed and forwarded it to the right department.</p>
              </div>
            </div>
            <div className="mt-6 rounded-xl gradient-hero p-5 text-white">
              <div className="text-xs uppercase tracking-widest opacity-75">Your Complaint ID</div>
              <div className="mt-1 flex items-center gap-3">
                <div className="text-2xl font-bold tracking-wider">{submitted.complaintId}</div>
                <button onClick={() => { navigator.clipboard.writeText(submitted.complaintId); toast.success("Copied"); }} className="rounded-lg bg-white/15 p-2 hover:bg-white/25"><Copy className="h-4 w-4" /></button>
              </div>
            </div>
            <AIAnalysisPanel a={submitted} />
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`/complaint/track?id=${submitted.complaintId}`} className="inline-flex items-center gap-2 rounded-lg gradient-primary px-4 py-2.5 text-sm font-semibold text-white">Track this complaint <ArrowRight className="h-4 w-4" /></a>
              <button onClick={() => setSubmitted(null)} className="rounded-lg border px-4 py-2.5 text-sm font-semibold">File another</button>
            </div>
          </div>
        </section>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-primary">Register a complaint</div>
            <h1 className="mt-1 text-3xl font-bold">{t("Tell us what's wrong","आपकी शिकायत क्या है?")}</h1>
            <p className="text-sm text-muted-foreground">{t("AI will categorize and route it to the right department in seconds.","AI इसे सेकंडों में सही विभाग को भेज देगा.")}</p>
          </div>
          <div className="inline-flex items-center gap-1 rounded-full border bg-card p-1 text-xs">
            <button onClick={() => setLang("en")} className={`flex items-center gap-1 rounded-full px-3 py-1.5 ${lang==="en" ? "gradient-primary text-white" : ""}`}><Languages className="h-3 w-3" /> EN</button>
            <button onClick={() => setLang("hi")} className={`flex items-center gap-1 rounded-full px-3 py-1.5 ${lang==="hi" ? "gradient-primary text-white" : ""}`}>हिंदी</button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <form onSubmit={onSubmit} className="lg:col-span-2 space-y-5 rounded-2xl border bg-card p-6 shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label={t("Full Name","पूरा नाम")} placeholder="Aarav Sharma" required />
              <Input label={t("Mobile","मोबाइल")} placeholder="+91 98765 43210" required />
              <Input label="Email" type="email" placeholder="aarav@example.com" />
              <Input label={t("Address","पता")} placeholder="Sector 21" />
              <Select label={t("State","राज्य")} options={STATE_LIST} />
              <Input label={t("City","शहर")} placeholder="Noida" />
            </div>

            <Input label={t("Complaint Title","शिकायत का शीर्षक")} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Power outage since 3 days" required />

            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground/80">{t("Category","श्रेणी")}</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button type="button" key={c} onClick={() => setCategory(c)} className={`rounded-full border px-3 py-1.5 text-xs ${category===c ? "gradient-primary text-white border-transparent" : "hover:bg-secondary"}`}>{c}</button>
                ))}
              </div>
              {liveAI && !category && (
                <div className="mt-2 inline-flex items-center gap-1 text-[11px] text-primary">
                  <Sparkles className="h-3 w-3" /> AI suggests: <span className="font-semibold">{liveAI.department}</span>
                </div>
              )}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-medium text-foreground/80">{t("Description","विवरण")}</label>
                <button type="button" className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-[11px]"><Mic className="h-3 w-3" /> {t("Voice complaint","आवाज़ से बोलें")}</button>
              </div>
              <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={5} required placeholder={t("Describe in detail. Include landmarks, times and how it's affecting you…","विस्तार से बताएं…")} className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              {liveAI && (
                <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-primary">Dept: {liveAI.department}</span>
                  <span className="rounded-full bg-accent/10 px-2 py-0.5 text-accent-foreground">Confidence: {liveAI.confidence}%</span>
                  <span className="rounded-full bg-warning/15 px-2 py-0.5">Urgency: {liveAI.urgency}</span>
                </div>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <UploadBox icon="image" label={t("Upload Image","चित्र अपलोड")} hint="JPG/PNG up to 5MB" />
              <UploadBox icon="doc" label={t("Upload Documents","दस्तावेज़ अपलोड")} hint="PDF up to 10MB" />
            </div>

            <label className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition ${emergency ? "border-destructive/50 bg-destructive/5" : ""}`}>
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${emergency ? "bg-destructive text-destructive-foreground" : "bg-secondary"}`}><AlertTriangle className="h-5 w-5" /></div>
                <div>
                  <div className="text-sm font-semibold">{t("Mark as Emergency","आपातकाल के रूप में चिह्नित करें")}</div>
                  <div className="text-xs text-muted-foreground">{t("Use only for life-safety issues. Auto-escalates within 90 seconds.","केवल जीवन-सुरक्षा मुद्दों के लिए.")}</div>
                </div>
              </div>
              <input type="checkbox" checked={emergency} onChange={(e) => setEmergency(e.target.checked)} className="h-5 w-9 appearance-none rounded-full bg-secondary checked:bg-destructive transition-all relative before:content-[''] before:absolute before:top-0.5 before:left-0.5 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all checked:before:translate-x-4" />
            </label>

            <button className="inline-flex w-full items-center justify-center gap-2 rounded-lg gradient-primary py-3 text-sm font-semibold text-white shadow-elegant transition hover:scale-[1.01]">
              <Sparkles className="h-4 w-4" /> Submit & Route via SAHAYAK AI
            </button>
          </form>

          <aside className="space-y-4">
            <div className="rounded-2xl glass p-5 shadow-elegant">
              <div className="flex items-center gap-2 text-sm font-semibold"><Brain className="h-4 w-4 text-primary" /> AI Analysis Panel</div>
              <p className="mt-1 text-xs text-muted-foreground">Updates as you type. SAHAYAK AI v2.4.</p>
              {liveAI ? <AIAnalysisPanel a={liveAI} compact /> : (
                <div className="mt-4 rounded-xl border border-dashed p-4 text-xs text-muted-foreground">Start typing your complaint description to see real-time AI analysis.</div>
              )}
            </div>
            <div className="rounded-2xl border bg-card p-5">
              <div className="text-sm font-semibold">Departments we route to</div>
              <ul className="mt-3 space-y-2 text-xs">
                {DEPARTMENTS.map((d) => (
                  <li key={d} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full gradient-primary" /> {d}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-foreground/80">{label}</span>
      <input {...props} className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
    </label>
  );
}

function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-foreground/80">{label}</span>
      <select className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
        <option value="">Select…</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

function UploadBox({ label, hint }: { icon: string; label: string; hint: string }) {
  return (
    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed bg-secondary/40 p-5 text-center transition hover:bg-secondary">
      <Upload className="h-5 w-5 text-primary" />
      <div className="mt-2 text-sm font-medium">{label}</div>
      <div className="text-[10px] text-muted-foreground">{hint}</div>
      <input type="file" className="hidden" />
    </label>
  );
}

function AIAnalysisPanel({ a, compact }: { a: AIAnalysis; compact?: boolean }) {
  return (
    <div className={`mt-4 space-y-3 ${compact ? "" : ""}`}>
      <Row label="Department" value={a.department} highlight />
      <Row label="AI Confidence" value={`${a.confidence}%`} bar={a.confidence} />
      <Row label="Urgency" value={a.urgency} pill={a.urgency === "Critical" ? "destructive" : a.urgency === "High" ? "warning" : "info"} />
      <Row label="Sentiment" value={a.sentiment} />
      <Row label="Estimated Resolution" value={a.eta} />
      {a.keywords.length > 0 && (
        <div>
          <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Detected keywords</div>
          <div className="mt-1 flex flex-wrap gap-1">
            {a.keywords.map((k) => <span key={k} className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] text-primary">{k}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, highlight, bar, pill }: { label: string; value: string; highlight?: boolean; bar?: number; pill?: "destructive"|"warning"|"info" }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        {pill ? (
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${pill==="destructive" ? "bg-destructive/15 text-destructive" : pill==="warning" ? "bg-warning/20 text-foreground" : "bg-primary/10 text-primary"}`}>{value}</span>
        ) : (
          <span className={`font-semibold ${highlight ? "text-primary" : ""}`}>{value}</span>
        )}
      </div>
      {bar !== undefined && (
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
          <div className="h-full gradient-primary" style={{ width: `${bar}%` }} />
        </div>
      )}
    </div>
  );
}