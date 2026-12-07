import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
export const metadata: Metadata = { title: 'Ifrah Naeem — Product Designer & AI Automation', description: 'Thoughtful digital products, human-centred interfaces and practical AI automation for hospitality.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><div className="ambient ambient-one"/><div className="ambient ambient-two"/><SiteHeader/>{children}</body></html>; }
