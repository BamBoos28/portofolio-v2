// app/layout.tsx
import type { Metadata } from "next";
import { IBM_Plex_Mono, Outfit } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { TransitionProvider } from "@/components/contexts/TransitionContext";
import ClientLayout from "@/components/ui/ClientLayout";
import ContainerProvider from "@/components/ui/ContainerProvider";

const geistSans = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: "700",
});

const geistMono = Outfit({
  variable: "--font-outfit",
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio | Wan Aziz",
    template: "%s | CV Aliansyah",
  },
  description:
    "Portofolio Full-Stack Web & Mobile Developer, UI/UX Designer, dan IT Developer di CV Aliansyah (berbasis di Pati, Jawa Tengah). Meliputi pengembangan sistem ERP, aplikasi web, dan solusi digital.",
  keywords: [
    "IT Developer",
    "Full-Stack Developer",
    "CV Aliansyah",
    "Next.js",
    "Laravel",
    "React",
    "UI/UX Designer",
    "Pati",
    "Jawa Tengah",
  ],
  authors: [{ name: "CV Aliansyah" }],
  creator: "CV Aliansyah",
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Portfolio & IT Developer – CV Aliansyah",
    description:
      "Pengembangan aplikasi web, sistem ERP, dan solusi digital untuk mendukung operasional bisnis.",
    siteName: "CV Aliansyah",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio & IT Developer – CV Aliansyah",
    description:
      "Pengembangan aplikasi web, sistem ERP, dan solusi digital untuk mendukung operasional bisnis.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <TransitionProvider>
          <ClientLayout>
            <Navbar />
            <ContainerProvider>{children}</ContainerProvider>
            <Footer />
          </ClientLayout>
        </TransitionProvider>
      </body>
    </html>
  );
}
