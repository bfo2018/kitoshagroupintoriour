import { LazyChatWidget } from "@/components/assistant/lazy-chat-widget";
import { LazyCommandPalette } from "@/components/command-palette/lazy-command-palette";
import { ViewTransitions } from "@/components/effects/view-transitions";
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
      <ViewTransitions />
      <Navbar />
      <main id="main-content" className="relative min-h-dvh pt-16 md:pt-20">
        {children}
      </main>
      <Footer />
      <LazyChatWidget />
      <LazyCommandPalette />
    </AppProviders>
  );
}
