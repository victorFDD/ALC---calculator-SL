import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVRA Solutions | Onboarding Clinicas de Estetica",
  description:
    "Transformamos clinicas de estetica em maquinas de captacao previsivel. Metodo Fluxo Estetico.",
  keywords: [
    "marketing digital",
    "clinicas de estetica",
    "captacao de pacientes",
    "trafego pago",
    "NOVRA Solutions",
  ],
  authors: [{ name: "NOVRA Solutions" }],
  openGraph: {
    title: "NOVRA Solutions | Onboarding Clinicas de Estetica",
    description:
      "Transformamos clinicas de estetica em maquinas de captacao previsivel.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
