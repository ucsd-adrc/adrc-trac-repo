"use client";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Titlebar from "@/components/ui/titlebar";
import { Toaster } from "sonner";
import { createContext, useState } from "react";

const inter = Inter({ subsets: ["latin"] });
export const EditContext = createContext({
  isEditting: false,
  setIsEditting: (_: boolean) => {},
});

export const metadata: Metadata = {
  title: "ADRC DBS",
  description: "Web interface front for the Shiley-Marcos Alzheimer's Disease Research Center Database System",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isEditting, setIsEditting] = useState(false);
  return (
    <html lang="en">
      <EditContext.Provider value={{ isEditting, setIsEditting }}>
        <body className={inter.className}>
          <Titlebar />
          {/* TODO: form separated from background + borders */}
          <div className="!max-w-screen-3xl !px-0 4xl:container"> {children} </div>
          <Toaster richColors visibleToasts={9} closeButton position="top-right" pauseWhenPageIsHidden />
        </body>
      </EditContext.Provider>
    </html>
  );
}
