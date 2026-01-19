import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PriceTracker - Supermercados Goiás',
  description: 'Sistema de rastreamento de preços de supermercados em Goiás. Compare ofertas e economize nas suas compras.',
};

export default function PriceTrackerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
