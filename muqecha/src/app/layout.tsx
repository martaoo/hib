import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import StayInLoop from "./components/StayInLoop";
import { montserrat, openSans, poppins } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muqecha Studios",
  description:
    "Muqecha Studios is a game development studio based in Ethiopia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${openSans.variable} ${poppins.variable}`}
    >
      <body className="font-body flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <StayInLoop />
        <Footer />
      </body>
    </html>
  );
}
