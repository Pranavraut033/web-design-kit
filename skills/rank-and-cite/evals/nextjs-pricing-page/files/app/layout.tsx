import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brewlog",
  description: "Brewlog",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
