import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://secretotelsisli.com"),
  title: "SECRET HOTEL | Şişli İstanbul - Konfor, Huzur ve Güvenilir Konaklama",
  description: "Ergenekon, Dolapdere Cd. No:104 Şişli'de ferah odalar, zengin açık büfe kahvaltı, Türk hamamı ve bütçe dostu konforlu konaklama.",
  keywords: ["SECRET HOTEL", "Secret Otel", "Secret Otel Şişli", "İstanbul Şişli Otel", "Dolapdere Otel", "Ergenekon Otel", "Konaklama", "Sadık Misafir Programı", "Hamam Sauna"],
  authors: [{ name: "SECRET HOTEL" }],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png" }
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "SECRET HOTEL | Şişli İstanbul",
    description: "Ergenekon, Dolapdere Cd. No:104 Şişli'de ferah odalar ve konforlu konaklama.",
    images: ["/logo.jpg"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className="antialiased bg-slate-950 text-slate-100 selection:bg-amber-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}

