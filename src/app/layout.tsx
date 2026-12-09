import { ReactNode } from "react";
import "./globals.css";

interface RootLayoutProps {
  children: ReactNode;
}

// Since Next.js has a root `not-found.tsx`, a root layout is required.
// Language-specific layouts (HTML/body/providers) are handled in `[locale]/layout.tsx`.
export default function RootLayout({ children }: RootLayoutProps) {
  return children;
}

