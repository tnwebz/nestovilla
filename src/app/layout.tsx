import type { Metadata } from "next";
import { Caveat, Cormorant_Garamond, Inter, Work_Sans } from "next/font/google";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { IntroLoadingScreen } from "@/components/ui/IntroLoadingScreen";
import { CmsProvider } from "@/context/CmsContext";
import { AdminOverlayUI } from "@/components/admin/AdminControls";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-handwritten",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif-luxury",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nestovilla | Private Coastal Sanctuary — ECR, Chennai",
  description:
    "An intimate architectural luxury villa on East Coast Road, Chennai. Quiet coastal sophistication overlooking the Bay of Bengal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${workSans.variable} ${inter.variable} ${caveat.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F2E8D8] text-[#352D25] selection:bg-[#E6D6BC] selection:text-[#42452C]">
        <CmsProvider>
          <IntroLoadingScreen />
          {children}
          <FloatingWhatsApp />
          <AdminOverlayUI />
        </CmsProvider>
      </body>
    </html>
  );
}
