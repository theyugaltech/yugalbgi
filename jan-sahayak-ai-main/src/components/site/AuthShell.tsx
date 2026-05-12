import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden gradient-hero p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 backdrop-blur"><Sparkles className="h-5 w-5" /></div>
          <div>
            <div className="text-sm font-bold">JAN SAHAYAK AI</div>
            <div className="text-[10px] uppercase tracking-widest opacity-75">Smart Router</div>
          </div>
        </Link>
        <div>
          <h2 className="text-4xl font-bold leading-tight">Smart governance, delivered.</h2>
          <p className="mt-3 max-w-md text-white/80">Citizens, officers and AI — working together to resolve grievances faster than ever before.</p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[{l:"Citizens",v:"4.2M"},{l:"Departments",v:"8"},{l:"AI accuracy",v:"94%"}].map(x => (
              <div key={x.l} className="rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur">
                <div className="text-lg font-bold">{x.v}</div>
                <div className="text-[10px] opacity-80">{x.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-xs opacity-70">© {new Date().getFullYear()} Jan Sahayak AI</div>
      </div>
      <div className="flex items-center justify-center bg-background p-6 sm:p-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-6 inline-flex items-center gap-2 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary"><Sparkles className="h-4 w-4 text-white" /></div>
            <span className="text-sm font-bold">JAN SAHAYAK AI</span>
          </Link>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-6">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </div>
    </div>
  );
}

export function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-foreground/80">{label}</span>
      <input
        {...props}
        className={`w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 ${props.className ?? ""}`}
      />
    </label>
  );
}