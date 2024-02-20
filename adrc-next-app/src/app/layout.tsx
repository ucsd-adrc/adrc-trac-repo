import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ENUM_PLACEHOLDER } from "./constants";
import Titlebar from "@/components/ui/titlebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ADRC DBS",
  description:
    "Web interface front for the Shiley-Marcos Alzheimer's Disease Research Center Database System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}> 
        <Titlebar />
        {/* TODO: form separated from background + borders */}
        <div className="4xl:container !max-w-screen-3xl !px-0 bg-pearl min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
