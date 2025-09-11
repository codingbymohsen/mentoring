import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'منتور Node.js - تسریع سفر توسعه شما',
  description:
    'منتورینگ شخصی‌سازی شده، بررسی کدها و راهنمایی شغلی برای تبدیل شدن به متخصص Node.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

