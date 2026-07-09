import type { ReactNode } from "react";

export const metadata = { title: "Kenbun Next.js fixture" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
