import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useState } from "react";
import { SAMPLE_COMPLAINTS, STATUSES, COMPLAINT_TIMELINE, type Complaint } from "@/lib/demo-data";
import { Search, MapPin, User2, Clock, Sparkles, ShieldAlert, CheckCircle2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/complaint/track")({
  head: () => ({ meta: [{ title: "Track Complaint — Jan Sahayak AI" }, { name: "description", content: "Track your citizen grievance status and resolution timeline." }] }),
  component: TrackPage,
});

function TrackPage() {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Complaint | null>(SAMPLE_COMPLAINTS[0]);
  const filtered = SAMPLE_COMPLAINTS.filter((c) => (c.id + c.title + c.citizen).toLowerCase().includes(q.toLowerCase()));

  const idx = selected ? STATUSES.indexOf(selected.status) : 0;

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-6">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">Track</div>
          <h1 className="mt-1 text-3xl font-bold">Complaint tracking</h1>
          <p className="text-sm text-muted-foreground">Enter your Complaint ID or browse demo records.</p>
        </div>

        <div className="relative mb-6">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by ID, title or citizen…" className="w-full rounded-xl border bg-card py-3 pl-10 pr-4 text-sm shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
        </div>

        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <div className="space-y-2">
            {filtered.map((c) => (
              <button key={c.id} onClick={() => setSelected(c)} className={`w-full rounded-xl border p-3 text-left transition hover:border-primary ${selected?.id === c.id ? "border-primary bg-primary/5" : "bg-card"}`}>
                <div className="flex items-center justify-between">
                  <div className="text-xs font-mono text-muted-foreground">{c.id}</div>
                  <PriorityBadge p={c.priority} />
                </div>
                <div className="mt-1 text-sm font-semibold">{c.title}</div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {c.city}, {c.state}
                </div>
                <div className="mt-2"><StatusChip s={c.status} /></div>
              </button>
            ))}
            {filtered.length === 0 && <div className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">No complaints match that search.</div>}
          </div>

          {selected && (
            <div className="space-y-5">
              <div className="rounded-2xl glass p-6 shadow-elegant">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono text-muted-foreground">{selected.id}</div>
                    <h2 className="mt-1 text-xl font-bold">{selected.title}</h2>
                    <div className="mt-1 text-xs text-muted-foreground">{selected.department} · Filed by {selected.citizen}</div>
                  </div>
                  <PriorityBadge p={selected.priority} />
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-muted-foreground">
                    <span>Progress</span><span>{Math.round(((idx + 1) / STATUSES.length) * 100)}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full gradient-primary transition-all" style={{ width: `${((idx + 1) / STATUSES.length) * 100}%` }} />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {STATUSES.map((s, i) => (
                      <span key={s} className={`rounded-full px-2.5 py-1 text-[11px] ${i <= idx ? "gradient-primary text-white" : "border bg-card text-muted-foreground"}`}>{s}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <Stat icon={User2} label="Officer" value={selected.officer} />
                  <Stat icon={Clock} label="ETA" value="48 hours" />
                  <Stat icon={MapPin} label="Location" value={`${selected.city}`} />
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-6">
                <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-primary" /> AI Routing Trail</div>
                <ol className="mt-4 space-y-4">
                  {COMPLAINT_TIMELINE.map((t, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full gradient-primary text-white"><CheckCircle2 className="h-4 w-4" /></div>
                        {i < COMPLAINT_TIMELINE.length - 1 && <div className="mt-1 h-full w-px bg-border" />}
                      </div>
                      <div className="flex-1 pb-2">
                        <div className="flex items-center justify-between"><div className="text-sm font-semibold">{t.status}</div><div className="text-[11px] text-muted-foreground">{t.time}</div></div>
                        <div className="text-xs text-muted-foreground">{t.note}</div>
                      </div>
                    </li>
                  ))}
                </ol>

                {selected.status === "Escalated" && (
                  <div className="mt-4 flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-xs text-destructive"><ShieldAlert className="h-4 w-4" /> Auto-escalated to senior officer due to delay.</div>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-secondary">Add note</button>
                  <button className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-secondary">Request escalation</button>
                  <button className="inline-flex items-center gap-1 rounded-lg gradient-primary px-3 py-2 text-xs font-semibold text-white">Rate resolution <ArrowRight className="h-3 w-3" /></button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function StatusChip({ s }: { s: string }) {
  const map: Record<string, string> = {
    "Submitted": "bg-muted text-foreground/80",
    "Under Review": "bg-primary/10 text-primary",
    "Forwarded": "bg-accent/15 text-accent-foreground",
    "In Progress": "bg-warning/20 text-foreground",
    "Escalated": "bg-destructive/15 text-destructive",
    "Resolved": "bg-success/15 text-success",
  };
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${map[s] ?? "bg-muted"}`}>{s}</span>;
}
function PriorityBadge({ p }: { p: string }) {
  const map: Record<string, string> = {
    Low: "bg-muted text-foreground/70",
    Medium: "bg-primary/10 text-primary",
    High: "bg-warning/25 text-foreground",
    Critical: "bg-destructive text-destructive-foreground",
  };
  return <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${map[p]}`}>{p}</span>;
}
function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-card p-3">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground"><Icon className="h-3 w-3" /> {label}</div>
      <div className="mt-1 text-sm font-semibold">{value}</div>
    </div>
  );
}