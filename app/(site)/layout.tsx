import { ChatWidget } from "@/components/assistant/chat-widget";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AppProviders } from "@/components/providers/app-providers";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppProviders>
      <Navbar />
      <main id="main-content" className="relative min-h-dvh pt-16 md:pt-20">
        {children}
      </main>
      <Footer />
      <ChatWidget />
    </AppProviders>
  );
}
