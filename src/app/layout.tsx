import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Numiz — Your Digital Vault for Rare Currency",
  description:
    "Track, value, and identify your coin and banknote collection. The premium platform for numismatists.",
  keywords: ["numismatics", "coin collecting", "banknotes", "currency", "collector"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="color-scheme" content="dark" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-[#0a0a0f]`}>
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#1a1a22",
              border: "1px solid #1e1e2a",
              color: "#f0f0f5",
            },
          }}
        />
      </body>
    </html>
  );
}
