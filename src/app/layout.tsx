import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TechShow - Plateforme de mise en relation des techniciens du spectacle",
  description: "La première plateforme marocaine qui met en relation les techniciens du spectacle avec les agences de production, prestataires et organisateurs de festivals au Maroc.",
  keywords: ["TechShow", "spectacle", "Maroc", "technicien", "production", "festival", "événementiel", "son", "lumière", "vidéo", "régie"],
  authors: [{ name: "TechShow" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "TechShow",
    description: "Connectez les talents du spectacle au Maroc",
    type: "website",
    locale: "fr_MA",
  },
  twitter: {
    card: "summary_large_image",
    title: "TechShow",
    description: "La plateforme de mise en relation des techniciens du spectacle au Maroc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          forcedTheme="dark"
        >
          {children}
          <Toaster position="top-right" theme="dark" />
        </ThemeProvider>
      </body>
    </html>
  );
}
