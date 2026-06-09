import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";


export const viewport: Viewport = {
  themeColor: '#4a55e8',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}


export const metadata: Metadata = {
  title: {
    default: 'EventHub',
    template: '%s | EventHub',
  },
  description: 'ثبت‌نام آنلاین رویدادها',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'EventHub',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-touch-icon.png',
  },
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`font-sans antialiased`} >
        <Header />
        <div className="max-w-5xl mx-auto px-4 py-8">
          {children}
        </div>
      </body>
    </html>
  );
}
