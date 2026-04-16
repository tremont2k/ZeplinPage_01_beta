import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SignalStack | Phase 1 MVP',
  description: 'Phase 1 scaffold for a transparent news comparison app.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
