import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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
    default: "Ankur Choudhury — Frontend Developer",
    template: "%s | Ankur Choudhury",
  },
  description:
    "Frontend Developer with 5+ years of experience building fast, scalable React, Next.js, and TypeScript applications across E-commerce, Renewable Energy, and LegalTech.",
  keywords: [
    "Ankur Choudhury",
    "Frontend Developer",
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
    title: "Ankur Choudhury — Frontend Developer",
    description:
      "Frontend Developer building fast, scalable React & Next.js apps. 5+ years across E-commerce, Renewable Energy, and LegalTech.",
    siteName: "Ankur Choudhury",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ankur Choudhury — Frontend Developer",
    description:
      "Frontend Developer building fast, scalable React & Next.js apps.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var root = document.documentElement;
    if (stored === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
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
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
