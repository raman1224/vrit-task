import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import MobileNav from '@/components/layout/MobileNav';
import DesktopNav from '@/components/layout/DesktopNav';
import { ThemeProvider } from './providers/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SkillsJourney - Interactive Learning Platform',
  description: 'Step In, Skill Up, Stand Out',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>

        <DesktopNav />
        <MobileNav />
<div className="pb-12 md:pb-0">    
        {children}
        </div>
                </ThemeProvider>

      </body>
    </html>
  );
}