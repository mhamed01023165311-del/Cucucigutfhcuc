import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import '../src/index.css';

export const metadata: Metadata = {
  title: 'StayLuxe | Luxury Hotel Booking Platform',
  description: 'Enterprise-grade hotel booking platform with PMS integration.',
};

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params?: { locale?: string };
}) {
  const currentLocale = params?.locale || 'en';
  const isRtl = currentLocale === 'ar';

  return (
    <html lang={currentLocale} dir={isRtl ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body className="bg-slate-950 text-white min-h-screen antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
