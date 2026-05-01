import './globals.css';
import BottomNav from '@/components/BottomNav';

export const metadata = {
  title: 'コーヒー警告君',
  description: 'コーヒーの飲みすぎを防ぐアプリ',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'コーヒー警告君',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#b8621e',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body className="max-w-md mx-auto pb-20">
        <main className="min-h-screen">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
