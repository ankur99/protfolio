import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ankur Choudhury — Frontend & UI Developer",
    template: "%s | Ankur Choudhury",
  },
  description:
    "Frontend & UI Developer with 5+ years of experience building fast, scalable React, Next.js, and TypeScript applications across E-commerce, Renewable Energy, and LegalTech.",
  keywords: [
    "Ankur Choudhury",
    "Frontend Developer",
    "UI Developer",
    "Senior Software Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "New Delhi",
    "Portfolio",
  ],
  authors: [{ name: "Ankur Choudhury", url: "https://github.com/ankur99" }],
  creator: "Ankur Choudhury",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Ankur Choudhury — Frontend & UI Developer",
    description:
      "Frontend & UI Developer building fast, scalable React & Next.js apps. 5+ years across E-commerce, Renewable Energy, and LegalTech.",
    siteName: "Ankur Choudhury",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ankur Choudhury — Frontend & UI Developer",
    description:
      "Frontend & UI Developer building fast, scalable React & Next.js apps.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f0e8dd" },
    { media: "(prefers-color-scheme: dark)", color: "#161410" },
  ],
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var root = document.documentElement;
    if (stored === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.remove('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
        <div aria-hidden="true" className="paper-grain" />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
