import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Sparkles, Brain, Route as RouteIcon, ShieldCheck, BarChart3, Languages, Zap, MapPin, Users, FileCheck2, ArrowRight, CheckCircle2, Activity } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jan Sahayak AI — Smart Citizen Grievance Routing" },
      { name: "description", content: "AI-powered government grievance management. Auto-categorize, route and track citizen complaints with transparency." },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "12.4L+", label: "Complaints Routed" },
  { value: "94%", label: "AI Accuracy" },
  { value: "8", label: "Departments" },
  { value: "48 hrs", label: "Avg Resolution" },
];

const features = [
  { icon: Brain, title: "AI Classification", desc: "NLP-driven categorization of complaints with 94% accuracy across 8 departments." },
  { icon: RouteIcon, title: "Smart Routing Engine", desc: "Automatically forwards each grievance to the right officer with full audit trail." },
  { icon: ShieldCheck, title: "Transparent Tracking", desc: "Citizens see live status, assigned officer, ETA and escalation history." },
  { icon: BarChart3, title: "Real-time Analytics", desc: "Dashboards for officials with heatmaps, trends and performance metrics." },
  { icon: Languages, title: "Hindi + English", desc: "Multi-lingual interface and voice complaint support for inclusive access." },
  { icon: Zap, title: "Emergency Detection", desc: "Critical issues (gas leaks, live wires) auto-flagged in under 90 seconds." },
];

const steps = [
  { n: "01", title: "Citizen Files Complaint", desc: "Submit with photo, voice or text. Available in regional languages." },
  { n: "02", title: "AI Analyzes & Routes", desc: "SAHAYAK AI detects category, urgency, sentiment and assigns department." },
  { n: "03", title: "Officer Acts", desc: "The right officer receives, updates and resolves with timeline notes." },
  { n: "04", title: "Citizen Tracks & Rates", desc: "Live status, completion ETA and a satisfaction rating after resolution." },
];

const testimonials = [
  { name: "Smt. Kavita Joshi", role: "Citizen, Pune", text: "I reported a water leak at 8 PM. By morning a team had fixed it. Never thought a portal could be this fast." },
  { name: "IAS R. Mahapatra", role: "District Collector", text: "Jan Sahayak AI cut our routing errors by 76%. Heatmaps help us deploy field staff where it matters." },
  { name: "Arjun M.", role: "Citizen, Chennai", text: "The AI assistant explained the scheme I was eligible for. Felt like governance finally talked back." },
];

function Index() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 gradient-hero opacity-95" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(0,200,255,0.25),transparent_50%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div className="text-white animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
              <Sparkles className="h-3 w-3" /> Powered by SAHAYAK AI · Government of India initiative
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              AI-Powered Smart Citizen <span className="bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">Grievance Routing</span> System
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">
              Automatically categorize, route and monitor public complaints with AI-driven transparency and accountable governance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/complaint/new" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-primary shadow-elegant transition-transform hover:scale-105">
                Register Complaint <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/complaint/track" className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20">
                Track Complaint
              </Link>
              <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                <Activity className="h-4 w-4" /> AI Assistant
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur">
                  <div className="text-2xl font-bold">{s.value}</div>
                  <div className="text-xs text-white/75">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Visual */}
          <div className="relative animate-fade-up" style={{ animationDelay: "150ms" }}>
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-0 rounded-full bg-cyan-300/30 blur-3xl animate-float" />
              <div className="absolute inset-8 rounded-full border border-white/30" />
              <div className="absolute inset-16 rounded-full border border-white/20" />
              <div className="absolute inset-24 rounded-full border border-white/10" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl glass-dark p-6 text-center shadow-glow">
                <Sparkles className="mx-auto h-8 w-8 text-cyan-300 animate-pulse" />
                <div className="mt-2 text-sm font-semibold text-white">SAHAYAK AI</div>
                <div className="text-[10px] text-white/70">Routing engine · v2.4</div>
              </div>
              {[
                { icon: Users, label: "Citizens", style: "top-2 left-1/2 -translate-x-1/2" },
                { icon: FileCheck2, label: "Complaints", style: "right-2 top-1/2 -translate-y-1/2" },
                { icon: MapPin, label: "Departments", style: "bottom-2 left-1/2 -translate-x-1/2" },
                { icon: BarChart3, label: "Insights", style: "left-2 top-1/2 -translate-y-1/2" },
              ].map((b, i) => (
                <div key={i} className={`absolute ${b.style} flex flex-col items-center gap-1 rounded-xl glass-dark px-3 py-2 text-white animate-float`} style={{ animationDelay: `${i * 0.5}s` }}>
                  <b.icon className="h-4 w-4 text-cyan-300" />
                  <span className="text-[10px]">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">Capabilities</div>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">A complete grievance OS for modern governance</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">From intake to resolution, every step is intelligent, traceable and citizen-first.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div key={f.title} className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-elegant animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full gradient-primary opacity-10 blur-2xl transition-opacity group-hover:opacity-30" />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary text-white shadow-glow">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gradient-to-b from-secondary/40 to-transparent py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary">How it works</div>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">From complaint to resolution — in four steps</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.n} className="relative rounded-2xl border bg-card p-6 shadow-sm">
                <div className="text-5xl font-bold text-gradient">{s.n}</div>
                <h3 className="mt-3 text-base font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                {i < steps.length - 1 && <ArrowRight className="absolute -right-4 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-primary md:block" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SMART GOVERNANCE */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-primary">Smart governance</div>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Built for officials. Loved by citizens.</h2>
            <p className="mt-4 text-muted-foreground">Heatmaps, sentiment analysis and AI insights surface what matters — so leaders can act before issues escalate.</p>
            <ul className="mt-6 space-y-3">
              {["AI-based priority detection","Area-wise complaint heatmaps","Officer performance scoring","Citizen satisfaction meter","Automated escalation rules","Government scheme matchmaking"].map((x) => (
                <li key={x} className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-success" /> {x}</li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-3xl glass p-6 shadow-elegant">
            <div className="rounded-2xl gradient-hero p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-widest opacity-75">Live AI Insights</div>
                  <div className="mt-1 text-2xl font-bold">Resolution velocity ↑ 38%</div>
                </div>
                <Sparkles className="h-6 w-6 animate-pulse" />
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[{l:"Open",v:"1,284"},{l:"Critical",v:"42"},{l:"Resolved",v:"6,910"}].map(x => (
                  <div key={x.l} className="rounded-xl bg-white/10 p-3 backdrop-blur">
                    <div className="text-lg font-bold">{x.v}</div>
                    <div className="text-[10px] opacity-75">{x.l}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-2">
                {[{l:"Electricity",v:78},{l:"Water",v:62},{l:"Sanitation",v:91},{l:"Roads",v:45}].map(x => (
                  <div key={x.l}>
                    <div className="flex justify-between text-[11px]"><span>{x.l}</span><span>{x.v}%</span></div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/20">
                      <div className="h-full rounded-full bg-cyan-300" style={{ width: `${x.v}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">Voices</div>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Trusted across India</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border bg-card p-6 shadow-sm">
              <div className="text-sm text-muted-foreground">"{t.text}"</div>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary font-bold text-white">{t.name[0]}</div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-10">
        <div className="overflow-hidden rounded-3xl gradient-hero p-10 text-center text-white shadow-elegant">
          <h2 className="text-3xl font-bold sm:text-4xl">Make your voice count.</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">File a grievance in under 60 seconds. AI does the rest.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/complaint/new" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-primary shadow-elegant hover:scale-105 transition-transform">Register Complaint</Link>
            <Link to="/signup" className="rounded-lg border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold backdrop-blur hover:bg-white/20">Create Account</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
