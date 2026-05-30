import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Gurukul Olympiad Hub | National Standard for Academic Excellence 2025-26',
  description: 'Join India\'s premier National Olympiad platform for Mathematics, Science, English and Creative arts. Register for 2025-26 exams, access results, and unlock merit scholarships worth ₹25 Lakhs.',
  keywords: [
    'National Olympiad 2025', 
    'Math Olympiad India', 
    'Science Olympiad Registration', 
    'Drona IQ Assessment', 
    'Student Merit Scholarships', 
    'Academic Excellence India',
    'Olympiad Results 2025',
    'School Talent Hunt'
  ],
  authors: [{ name: 'Gurukul Olympiad Hub' }],
  metadataBase: new URL('https://gurukulolympiad.edu.in'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Gurukul Olympiad Hub | Compete. Learn. Achieve.',
    description: 'The National Standard of Academic Honor. Benchmark your potential with India\'s most rigorous evaluation framework.',
    url: 'https://gurukulolympiad.edu.in',
    siteName: 'Gurukul Olympiad Hub',
    images: [
      {
        url: 'https://picsum.photos/seed/og1/1200/630',
        width: 1200,
        height: 630,
        alt: 'Gurukul Olympiad Hub - National Excellence',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gurukul Olympiad Hub | National Standard for Academic Excellence',
    description: 'India\'s premier platform for academic and creative Olympiads. Register for 2025-26 now.',
    images: ['https://picsum.photos/seed/og1/1200/630'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
