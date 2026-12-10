import { Outfit } from "next/font/google";
import "./globals.css";
import ThemeProvider from "../components/ThemeProvider";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingSocialBar from "../components/FloatingSocialBar";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata = {
  title: "Wreck It Project — Jasa Perbaikan Dan Instalasi Listrik Semarang",
  description:
    "Wreck It Project: Jasa Perbaikan Dan Instalasi Listrik Di Kota Semarang Dan Jawa Tengah. Semua Jenis Instalasi Listrik: rumah tangga, pabrik, perkantoran, dan lainnya.",
  icons: {
    icon: "/wreck-it-logo.png",
    shortcut: "/wreck-it-logo.png",
    apple: "/wreck-it-logo.png",
  },
  verification: {
    google: "JJnPlHsHdheBoVTvxJTeBU25MPQPys9ZcSY-9_Lzt98",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={outfit.className}>
        <ThemeProvider attribute="class" defaultTheme="light">
          <Header />
          <FloatingSocialBar />
          <main className="overflow-x-clip">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
