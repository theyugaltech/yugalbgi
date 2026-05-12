import { createFileRoute, Link } from "@tanstack/react-router";
import { ChatAssistant } from "@/components/site/ChatAssistant";
import { useState } from "react";
import { SAMPLE_COMPLAINTS } from "@/lib/demo-data";
import { LayoutDashboard, Inbox, AlertTriangle, BarChart3, Users, Settings, LogOut, Sparkles, Search, Bell, Moon, Sun, ChevronRight, TrendingUp, MapPin } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell, AreaChart, Area, CartesianGrid } from "recharts";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Officer Dashboard — Jan Sahayak AI" }, { name: "description", content: "Premium analytics dashboard for government officials." }] }),
  component: DashboardPage,
});

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Inbox, label: "Complaints", href: "/dashboard" },
  { icon: AlertTriangle, label: "Emergency", href: "/dashboard" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard" },
  { icon: Users, label: "Officers", href: "/dashboard" },
  { icon: Settings, label: "Settings", href: "/dashboard" },
];

const trend = [
  { day: "Mon", filed: 124, resolved: 98 },
  { day: "Tue", filed: 168, resolved: 142 },
  { day: "Wed", filed: 142, resolved: 130 },
  { day: "Thu", filed: 196, resolved: 170 },
  { day: "Fri", filed: 220, resolved: 180 },
  { day: "Sat", filed: 178, resolved: 162 },
  { day: "Sun", filed: 90, resolved: 85 },
];

const deptData = [
  { name: "Electricity", value: 312 },
  { name: "Water", value: 264 },
  { name: "Sanitation", value: 198 },
  { name: "Roads", value: 174 },
  { name: "Health", value: 96 },
  { name: "Police", value: 72 },
  { name: "Education", value: 54 },
  { name: "Municipal", value: 142 },
];

const pieColors = ["#3b82f6", "#06b6d4", "#8b5cf6", "#f59e0b", "#10b981", "#ef4444", "#ec4899", "#14b8a6"];

function DashboardPage() {
  const [dark, setDark] = useState(true);
  const [filter, setFilter] = useState<string>("All");

  const list = filter === "All" ? SAMPLE_COMPLAINTS : SAMPLE_COMPLAINTS.filter((c) => c.status === filter);

  return (
    <div className={`${dark ? "dark" : ""} min-h-screen bg-background text-foreground`}>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 flex-col bg-sidebar text-sidebar-foreground lg:flex">
          <div className="flex items-center gap-2 px-5 py-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary"><Sparkles className="h-5 w-5 text-white" /></div>
            <div>
              <div className="text-sm font-bold">JAN SAHAYAK AI</div>
              <div className="text-[10px] uppercase tracking-widest opacity-60">Officer Console</div>
            </div>
          </div>
          <nav className="mt-2 flex-1 space-y-1 px-3">
            {navItems.map((n, i) => (
              <a key={n.label} href={n.href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${i === 0 ? "bg-sidebar-accent text-white" : "opacity-80 hover:bg-sidebar-accent hover:opacity-100"}`}>
                <n.icon className="h-4 w-4" /> {n.label}
              </a>
            ))}
          </nav>
          <div className="border-t border-sidebar-border p-3">
            <div className="rounded-xl bg-sidebar-accent/60 p-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full gradient-primary text-xs font-bold">RM</div>
                <div>
                  <div className="text-xs font-semibold">R. Mahapatra</div>
                  <div className="text-[10px] opacity-70">District Collector</div>
                </div>
              </div>
            </div>
            <Link to="/login" className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-xs opacity-70 hover:bg-sidebar-accent"><LogOut className="h-3 w-3" /> Sign out</Link>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1">
          {/* Topbar */}
          <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b bg-background/80 px-6 py-3 backdrop-blur">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Search complaints, officers, departments…" className="w-full rounded-lg border bg-card py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setDark(!dark)} className="rounded-lg border p-2 hover:bg-secondary" aria-label="Toggle theme">
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button className="relative rounded-lg border p-2 hover:bg-secondary">
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
              </button>
              <Link to="/" className="rounded-lg border px-3 py-2 text-xs">Back to site</Link>
            </div>
          </header>

          <div className="space-y-6 p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold">Welcome back, Officer</h1>
                <p className="text-sm text-muted-foreground">Real-time grievance pulse · last sync just now</p>
              </div>
              <div className="inline-flex rounded-lg border bg-card p-1 text-xs">
                {["Today","Week","Month","Quarter"].map((t, i) => (
                  <button key={t} className={`rounded-md px-3 py-1.5 ${i === 1 ? "gradient-primary text-white" : ""}`}>{t}</button>
                ))}
              </div>
            </div>

            {/* KPI cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <KPI label="Total Complaints" value="12,482" trend="+8.2%" />
              <KPI label="Pending" value="1,284" trend="-3.4%" tone="warning" />
              <KPI label="Resolved" value="6,910" trend="+12.1%" tone="success" />
              <KPI label="Critical" value="42" trend="+2" tone="destructive" />
            </div>

            {/* Charts */}
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border bg-card p-5 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold">Filing & Resolution Trend</div>
                    <div className="text-xs text-muted-foreground">Past 7 days</div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[11px] text-success"><TrendingUp className="h-3 w-3" /> 38% faster</span>
                </div>
                <div className="mt-4 h-64">
                  <ResponsiveContainer>
                    <AreaChart data={trend}>
                      <defs>
                        <linearGradient id="filed" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.5} />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="resolved" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.5} />
                          <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,120,140,0.15)" />
                      <XAxis dataKey="day" fontSize={11} stroke="currentColor" />
                      <YAxis fontSize={11} stroke="currentColor" />
                      <Tooltip contentStyle={{ background: "rgba(20,20,40,0.9)", border: "none", borderRadius: 12, color: "white" }} />
                      <Area type="monotone" dataKey="filed" stroke="#3b82f6" fill="url(#filed)" strokeWidth={2} />
                      <Area type="monotone" dataKey="resolved" stroke="#06b6d4" fill="url(#resolved)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-5">
                <div className="text-sm font-semibold">Department Mix</div>
                <div className="text-xs text-muted-foreground">AI routing distribution</div>
                <div className="mt-2 h-64">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={deptData} dataKey="value" innerRadius={50} outerRadius={85} paddingAngle={2}>
                        {deptData.map((_, i) => <Cell key={i} fill={pieColors[i % pieColors.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: "rgba(20,20,40,0.9)", border: "none", borderRadius: 12, color: "white" }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Heatmap + bar */}
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border bg-card p-5 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">Department-wise Volume</div>
                  <span className="text-xs text-muted-foreground">last 30 days</span>
                </div>
                <div className="mt-4 h-56">
                  <ResponsiveContainer>
                    <BarChart data={deptData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(120,120,140,0.15)" />
                      <XAxis dataKey="name" fontSize={10} stroke="currentColor" />
                      <YAxis fontSize={10} stroke="currentColor" />
                      <Tooltip contentStyle={{ background: "rgba(20,20,40,0.9)", border: "none", borderRadius: 12, color: "white" }} />
                      <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-5">
                <div className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4 text-primary" /> Area Heatmap</div>
                <div className="text-xs text-muted-foreground">Complaint density</div>
                <div className="mt-4 grid grid-cols-8 gap-1">
                  {Array.from({ length: 64 }).map((_, i) => {
                    const intensity = Math.random();
                    return <div key={i} className="aspect-square rounded" style={{ backgroundColor: `rgba(59,130,246,${0.1 + intensity * 0.9})` }} title={`Sector ${i+1}: ${Math.round(intensity*200)}`} />;
                  })}
                </div>
                <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground">
                  <span>Low</span>
                  <div className="flex gap-0.5">{[0.1,0.3,0.5,0.7,0.9,1].map((v) => <div key={v} className="h-2 w-4 rounded" style={{ backgroundColor: `rgba(59,130,246,${v})` }} />)}</div>
                  <span>High</span>
                </div>
              </div>
            </div>

            {/* Emergency alerts */}
            <div className="rounded-2xl border-l-4 border-l-destructive bg-destructive/5 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-destructive"><AlertTriangle className="h-4 w-4" /> Priority Alerts · Action Required</div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Alert title="Live wire down — Sector 12, Noida" eta="12 min" />
                <Alert title="Contaminated water — Salt Lake, Kolkata" eta="34 min" />
              </div>
            </div>

            {/* Complaints table */}
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold">Recent Complaints</div>
                  <div className="text-xs text-muted-foreground">{list.length} matching records</div>
                </div>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  {["All","Submitted","Under Review","In Progress","Escalated","Resolved"].map((s) => (
                    <button key={s} onClick={() => setFilter(s)} className={`rounded-full border px-3 py-1 ${filter === s ? "gradient-primary text-white border-transparent" : "hover:bg-secondary"}`}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-[11px] uppercase tracking-widest text-muted-foreground">
                    <tr>
                      <th className="py-2 pr-4">ID</th>
                      <th className="py-2 pr-4">Title</th>
                      <th className="py-2 pr-4">Department</th>
                      <th className="py-2 pr-4">City</th>
                      <th className="py-2 pr-4">Priority</th>
                      <th className="py-2 pr-4">Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((c) => (
                      <tr key={c.id} className="border-t hover:bg-secondary/40">
                        <td className="py-3 pr-4 font-mono text-xs">{c.id}</td>
                        <td className="py-3 pr-4">{c.title}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{c.department}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{c.city}</td>
                        <td className="py-3 pr-4"><PriorityBadge p={c.priority} /></td>
                        <td className="py-3 pr-4"><StatusChip s={c.status} /></td>
                        <td className="py-3"><ChevronRight className="h-4 w-4 text-muted-foreground" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* AI insights */}
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl gradient-hero p-6 text-white shadow-elegant lg:col-span-2">
                <div className="flex items-center gap-2 text-sm"><Sparkles className="h-4 w-4" /> SAHAYAK AI Insights</div>
                <div className="mt-3 text-2xl font-bold">"Sanitation complaints in Hyderabad spiked 42% this week. Recommend deploying 3 additional ward officers."</div>
                <div className="mt-3 text-xs opacity-80">Confidence 91% · Auto-generated 2 minutes ago</div>
              </div>
              <div className="rounded-2xl border bg-card p-5">
                <div className="text-sm font-semibold">Citizen Satisfaction</div>
                <div className="mt-3 flex items-end gap-2">
                  <div className="text-4xl font-bold text-gradient">4.6</div>
                  <div className="text-xs text-muted-foreground">/ 5.0 · 12.4k ratings</div>
                </div>
                <div className="mt-3 space-y-1 text-xs">
                  {[5,4,3,2,1].map((r) => (
                    <div key={r} className="flex items-center gap-2">
                      <span className="w-3">{r}</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary"><div className="h-full gradient-primary" style={{ width: `${[78,15,4,2,1][5-r]}%` }} /></div>
                      <span className="w-8 text-right text-muted-foreground">{[78,15,4,2,1][5-r]}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ChatAssistant />
    </div>
  );
}

function KPI({ label, value, trend, tone }: { label: string; value: string; trend: string; tone?: "success"|"warning"|"destructive" }) {
  const t = tone === "success" ? "text-success" : tone === "warning" ? "text-warning" : tone === "destructive" ? "text-destructive" : "text-success";
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-elegant">
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-2 flex items-end justify-between">
        <div className="text-3xl font-bold">{value}</div>
        <div className={`text-xs font-semibold ${t}`}>{trend}</div>
      </div>
    </div>
  );
}
function Alert({ title, eta }: { title: string; eta: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-card p-3">
      <div className="text-sm font-medium">{title}</div>
      <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-[11px] font-semibold text-destructive">ETA {eta}</span>
    </div>
  );
}
function PriorityBadge({ p }: { p: string }) {
  const map: Record<string, string> = { Low: "bg-muted text-foreground/70", Medium: "bg-primary/10 text-primary", High: "bg-warning/25 text-foreground", Critical: "bg-destructive text-destructive-foreground" };
  return <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${map[p]}`}>{p}</span>;
}
function StatusChip({ s }: { s: string }) {
  const map: Record<string, string> = { "Submitted":"bg-muted","Under Review":"bg-primary/10 text-primary","Forwarded":"bg-accent/15","In Progress":"bg-warning/20","Escalated":"bg-destructive/15 text-destructive","Resolved":"bg-success/15 text-success" };
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${map[s] ?? "bg-muted"}`}>{s}</span>;
}