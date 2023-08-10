import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { PLACEHOLDER_LIST } from "./constants";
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
        <div className="2xl:container !px-0 bg-pearl min-h-screen">
          {children}
        </div>
        <datalist id={"placeholder"}>
          {PLACEHOLDER_LIST.map((option) => (
            <option key={option} value={option} />
          ))}
        </datalist>
      </body>
    </html>
  );
}
