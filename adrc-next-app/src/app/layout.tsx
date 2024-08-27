import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Titlebar from "@/components/ui/titlebar";
import { Toaster } from "sonner";
import { AuthContextProvider } from "@/contexts/AuthContext";
import { DataContextProvider } from '@/contexts/DataContext';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ADRC DBS",
  description: "Web interface front for the Shiley-Marcos Alzheimer's Disease Research Center Database System",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthContextProvider>
          <DataContextProvider>
            <Titlebar />
            <div className="!max-w-screen-3xl !px-0 4xl:container">{children}</div>
            <Toaster richColors visibleToasts={9} closeButton position="top-right" pauseWhenPageIsHidden />
          </DataContextProvider>
        </AuthContextProvider>
      </body>
    </html>
  );
}

