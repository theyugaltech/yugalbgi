import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ChatAssistant } from "./ChatAssistant";

export function SiteLayout({ children, hideFooter = false }: { children: React.ReactNode; hideFooter?: boolean }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      {!hideFooter && <Footer />}
      <ChatAssistant />
    </div>
  );
}