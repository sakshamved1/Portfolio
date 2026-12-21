import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@components/navbar";
import Footer from "@components/footer";
import SocialFixedBar from "@components/SocialFixedBar";
import PremiumCursor from "@components/PremiumCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const title = "Saksham Ved | Full-Stack Developer";
const description =
  "Full-Stack Software Engineer specializing in MERN, Python, REST APIs, real-time systems, and generative AI integrations.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F0E8" },
    { media: "(prefers-color-scheme: dark)", color: "#171914" },
  ],
  width: "device-width, initial-scale=1.0",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://sakshamved.netlify.app/"),
  title: title,
  description: description,
  openGraph: {
    title: title,
    description: description,
    url: "https://sakshamved.netlify.app/",
    images: [
      {
        url: "/images/myimg.png",
        width: 800,
        height: 600,
        alt: "Saksham Ved Profile",
      },
    ],
    siteName: "Open Source Next.js Profile Portfolio",
    locale: "en_US", // Set to your locale (e.g., en_US)
    type: "website", // Type of content for Open Graph
  },
  twitter: {
    card: "summary_large_image", // Type of Twitter card (summary or summary_large_image)
    creator: "@sakshamved",
    title: title,
    description: description,
    images: [
      {
        url: "/images/myimg.png",
        width: 800,
        height: 600,
        alt: "Saksham Ved Profile",
      },
    ],
    // site: "@sakshamved",
  },
  // Basic meta tags for SEO
  robots: {
    index: true, // Allows search engines to index the page
    follow: true, // Allows search engines to follow links on the page
  },

  applicationName: "Portfolio using Next Js", // Name of your application
  creator: "Saksham Ved",
  publisher: "Saksham Ved",
  "authors": [{
    name: "Saksham Ved",
    "url": "https://sakshamved.netlify.app/",
  }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme");var d=t||(window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.classList.add(d+"-theme");document.documentElement.style.colorScheme=d;}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${ibmPlexMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <PremiumCursor />
        <Navbar />
        <SocialFixedBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
