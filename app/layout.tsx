import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ella Joias — Joias que orbitam sentimentos",
  description:
    "Joias de prata 925 feitas para mulheres que carregam o universo dentro de si.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
