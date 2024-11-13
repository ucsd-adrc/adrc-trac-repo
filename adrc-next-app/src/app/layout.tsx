import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Titlebar from "@/components/ui/titlebar";
import { Toaster } from "sonner";
import { DataContextProvider } from "@/contexts/DataContext";
import { AuthProvider } from "./contexts";
import { ModalProvider } from "@/contexts/ModalContext";
import { CommunicationsLogModal } from "./(pages)/subjects/CommunicationsLogModal";
import { ContactProvider } from "@/contexts/ContactContext";
import { ParticipantProvider } from "@/contexts/ParticipantContext";
import { ProtocolProvider } from "@/contexts/ProtocolContext";
import { PopupProvider } from "@/contexts/PopupContext";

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
          <DataContextProvider>
            <ContactProvider>
              <PopupProvider>
                <ProtocolProvider>
                  <ParticipantProvider>
                    <ModalProvider>
                      <Titlebar />
                      <div className="!max-w-screen-3xl !px-0 4xl:container">{children}</div>
                      <CommunicationsLogModal />
                    </ModalProvider>
                  </ParticipantProvider>
                </ProtocolProvider>
              </PopupProvider>
            </ContactProvider>
          </DataContextProvider>
        </AuthProvider>
        <Toaster richColors visibleToasts={9} closeButton position="top-right" pauseWhenPageIsHidden />
      </body>
    </html>
  );
}
