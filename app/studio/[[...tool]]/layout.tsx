import type { Metadata, Viewport } from "next";

/**
 * Studio uses a bare shell — no marketing navbar/footer/cursor chrome.
 */
export const metadata: Metadata = {
  title: "Sanity Studio · Kitosha",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101112",
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[100] h-screen w-screen overflow-hidden bg-white">
      {children}
    </div>
  );
}
