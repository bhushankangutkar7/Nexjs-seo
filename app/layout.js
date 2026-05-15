import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: `Home | Best Local Experts`,
    template: `%s | Best Local Experts`,
  },
  description: "This is Best Local Experts, your go-to platform for finding top-notch local services. Whether you're looking for a plumber, electrician, or any other service provider, we've got you covered with reliable and affordable options near you.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <div className="p-10">
          {children}
        </div>
      </body>
    </html>
  );
}
