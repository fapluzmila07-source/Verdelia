import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';

export function InformationPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return <main className="page-content"><span className="eyebrow">VERDELIA · DE NUESTRA TIERRA A TU MESA</span><h1>{title}</h1><p>{intro}</p><div className="legal-copy">{children}</div><Link to="/productos" className="text-link">Descubre nuestros productos →</Link></main>;
}