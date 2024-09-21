import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Titlebar from "@/components/ui/titlebar";
import { Toaster } from "sonner";
import { AuthProvider } from "./contexts";
import { ModalProvider } from "@/contexts/ModalContext";
import { CommunicationsLogModal } from "./(pages)/subjects/CommunicationsLogModal";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ADRC DBS",
  description: "Web interface front for the Shiley-Marcos Alzheimer's Disease Research Center Database System",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <ModalProvider>
            <Titlebar />
            {/* TODO: form separated from background + borders */}
            <div className="!max-w-screen-3xl !px-0 4xl:container"> {children} </div>
            <CommunicationsLogModal />
          </ModalProvider>
        </AuthProvider>
        <Toaster richColors visibleToasts={9} closeButton position="top-right" pauseWhenPageIsHidden />
      </body>
    </html>
  );
}
