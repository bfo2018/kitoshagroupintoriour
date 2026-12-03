import type { ReactNode } from "react";

type CategoryLayoutProps = {
  children: ReactNode;
  params: Promise<{ slug: string }>;
};

export default async function CategoryLayout({
  children,
}: CategoryLayoutProps) {
  return <>{children}</>;
}
