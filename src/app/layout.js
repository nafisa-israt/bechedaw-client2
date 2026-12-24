import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = { title: "Bechedaw.com", description: "Community buy and sell marketplace" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="bechedaw">
      <body>
        <Navbar />
        <main className="mx-auto min-h-screen max-w-6xl px-4">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}