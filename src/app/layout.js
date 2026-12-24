import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata = { title: "Bechedaw.com", description: "Community buy and sell marketplace" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="bechedaw">
      <body>
        <main className="min-h-screen px-4">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}