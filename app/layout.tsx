import "./global.css";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "./components/nav";
import Footer from "./components/footer";
import { baseUrl } from "./sitemap";
import { RiAlertFill } from "@remixicon/react";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Vojtěch Janošík | Design Engineer",
    template: "%s | Vojtěch Janošík | Design Engineer",
  },
  description: "This is my portfolio.",
  openGraph: {
    title: "Vojtěch Janošík | Design Engineer",
    description: "This is my portfolio.",
    url: baseUrl,
    siteName: "Vojtěch Janošík",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const cx = (...classes) => classes.filter(Boolean).join(" ");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cx(
        "text-black bg-white dark:text-white dark:bg-black",
        GeistSans.variable,
        GeistMono.variable,
      )}
    >
      <body className="antialiased max-w-xl mx-4 lg:mx-auto">
        <div className="bg-black dark:bg-white text-white dark:text-black px-2 py-1 font-medium tracking-tight">
          <RiAlertFill
            className="inline-block -translate-y-0.5 mr-2"
            size={20}
          />
          Site currently under construction
        </div>
        <main className="flex-auto min-w-0 mt-10 flex flex-col px-2 md:px-0">
          <Navbar />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}
