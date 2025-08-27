export const metadata = {
  title: "YourPCshop.in",
  description: "Build your dream pc",
};

import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans bg-[#1f1f1f] text-white">
        <Header />
        <main className="py-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
