'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const links = [['Work', '/#work'], ['About', '/#about'], ['Services', '/#services'], ['Contact', '/#contact']];
  return <header className="site-header"><div className="nav-shell"><Link href="/" className="brand"><span className="brand-mark">i.</span><span>ifrah naeem<small>DESIGN × INTELLIGENCE</small></span></Link><nav className={open ? 'nav-links nav-open' : 'nav-links'}>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href="mailto:naeemifra67@gmail.com">Let&apos;s talk <ArrowUpRight size={14}/></a></nav><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button></div></header>;
}
