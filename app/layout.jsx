import './globals.css';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Jordan Roland — Full-Stack Engineer',
  description:
    'Full-Stack Engineer, USAF Veteran, and Instructor based in the Gulf Coast.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-bg text-text-primary font-sans">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
