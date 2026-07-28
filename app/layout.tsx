import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'STOP Over World – Chrome Extension',
  description:
    'Never miss a cheap layover wherever you search. STOP watches flights on 100+ travel sites.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
