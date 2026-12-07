'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ReactNode, useRef } from 'react';

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}
export function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0); const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 170, damping: 22 }); const sy = useSpring(ry, { stiffness: 170, damping: 22 });
  const rotateX = useTransform(sy, [-.5, .5], ['7deg', '-7deg']);
  const rotateY = useTransform(sx, [-.5, .5], ['-8deg', '8deg']);
  return <motion.div ref={ref} className={className} style={{ rotateX, rotateY, transformPerspective: 1000 }} onMouseMove={(e) => { const r = ref.current?.getBoundingClientRect(); if (!r) return; rx.set((e.clientX - r.left) / r.width - .5); ry.set((e.clientY - r.top) / r.height - .5); }} onMouseLeave={() => { rx.set(0); ry.set(0); }}>{children}</motion.div>;
}
export function Magnetic({ children, href, className = '' }: { children: ReactNode; href: string; className?: string }) {
  return <motion.a href={href} className={className} whileHover={{ y: -3 }} whileTap={{ scale: .97 }}>{children}</motion.a>;
}
