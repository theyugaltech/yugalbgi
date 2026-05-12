import { Link } from "@tanstack/react-router";
import { Sparkles, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-sidebar text-sidebar-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary"><Sparkles className="h-5 w-5 text-white" /></div>
            <div>
              <div className="font-bold">JAN SAHAYAK AI</div>
              <div className="text-[10px] uppercase tracking-widest opacity-60">Smart Router</div>
            </div>
          </div>
          <p className="mt-4 text-sm opacity-70">AI-powered grievance routing for transparent and accountable governance.</p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Platform</div>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/complaint/new">Register Complaint</Link></li>
            <li><Link to="/complaint/track">Track Status</Link></li>
            <li><Link to="/dashboard">Admin Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Resources</div>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Citizen Charter</li>
            <li>RTI Information</li>
            <li>Government Schemes</li>
            <li>API Documentation</li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold">Contact</div>
          <ul className="space-y-2 text-sm opacity-80">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4"/> 1800-XXX-XXXX</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4"/> support@jansahayak.gov.in</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4"/> New Delhi, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-4 text-center text-xs opacity-60">
        © {new Date().getFullYear()} Jan Sahayak AI Smart Router · Government of India initiative
      </div>
    </footer>
  );
}