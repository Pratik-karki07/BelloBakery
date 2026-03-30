import { Pacifico, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pacifico",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${pacifico.variable} ${poppins.variable}`}
    >
      <body className="font-body">
        <Navbar />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
