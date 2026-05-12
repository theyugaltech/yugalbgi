import { Link, useRouterState } from "@tanstack/react-router";
import { Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/complaint/new", label: "Register" },
  { to: "/complaint/track", label: "Track" },
  { to: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 glass border-b border-white/40">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary shadow-glow">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-tight">JAN SAHAYAK AI</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Smart Router</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                path === l.to ? "text-primary bg-primary/10" : "text-foreground/70 hover:text-foreground hover:bg-secondary"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link to="/login" className="rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary">Login</Link>
          <Link to="/signup" className="rounded-md gradient-primary px-4 py-2 text-sm font-semibold text-white shadow-elegant transition-transform hover:scale-105">Get Started</Link>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/40 bg-background/95 px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary">{l.label}</Link>
          ))}
          <div className="mt-2 flex gap-2">
            <Link to="/login" className="flex-1 rounded-md border px-3 py-2 text-center text-sm">Login</Link>
            <Link to="/signup" className="flex-1 rounded-md gradient-primary px-3 py-2 text-center text-sm font-semibold text-white">Sign Up</Link>
          </div>
        </div>
      )}
    </header>
  );
}