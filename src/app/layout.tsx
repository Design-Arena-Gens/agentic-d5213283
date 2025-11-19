import "./globals.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import { SessionProvider } from "@/components/providers/SessionProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Finora",
  description: "Finora - Personal finance dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-full`}> 
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
