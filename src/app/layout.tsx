import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "BuildForME — You bring the idea. We build the rest.",
  description:
    "Everyone can build a prototype. We engineer products for the real world. Software, scalable backends, AI systems, hardware, IoT, robotics, and custom engineering.",
  keywords: [
    "BuildForME",
    "product engineering studio",
    "software engineering",
    "AI systems",
    "hardware engineering",
    "IoT",
    "robotics",
    "prototype to production",
  ],
  openGraph: {
    title: "BuildForME — You bring the idea. We build the rest.",
    description:
      "Everyone can build a prototype. We engineer products for the real world.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#060608",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#060608] text-[#F4F4F6] font-sans antialiased selection:bg-[#3B82F6]/30 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
