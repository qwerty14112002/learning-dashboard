import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LearnOS',
  description: 'Student learning dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#09090e] text-[#ededf0] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
