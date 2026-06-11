import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ErrorBoundary from "@/components/ErrorBoundary";
import { NotificationProvider, NotificationContainer } from "@/components/NotificationSystem";
import { AccessibilityHelper, SkipLink } from "@/components/AccessibilityHelper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Palm Pay - Secure Biometric Payments",
  description: "Experience the future of payments with palm biometric authentication. Fast, secure, and contactless.",
  keywords: ["biometric payments", "palm scan", "secure payments", "contactless", "mobile payments"],
  authors: [{ name: "Palm Pay Team" }],
  creator: "Palm Pay",
  publisher: "Palm Pay",
  robots: "index, follow",
  openGraph: {
    title: "Palm Pay - Secure Biometric Payments",
    description: "Experience the future of payments with palm biometric authentication.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Palm Pay - Secure Biometric Payments",
    description: "Experience the future of payments with palm biometric authentication.",
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#06b6d4',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Palm Pay" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-full bg-gray-50`}
      >
        <ErrorBoundary>
          <NotificationProvider>
            <AccessibilityHelper />
            <SkipLink />
            <main id="main-content" className="min-h-full">
              {children}
            </main>
            <NotificationContainer />
          </NotificationProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
