
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import Script from 'next/script';
import { JsonLd } from '@/components/SEO/JsonLd';
import { ANALYTICS_IDS } from '@/lib/analytics';

export const viewport: Viewport = {
  themeColor: '#1C315E',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'Gurukul Olympiad Hub | National Standard for Academic Excellence 2026-27',
  description: 'India\'s premier National Olympiad platform for 2026. Register for Mathematics, Science, and Creative arts. Join 100,000+ scholars on the Ajinkya Merit Ledger. Verified by the National Expert Jury.',
  keywords: [
    'National Olympiad 2026', 
    'Math Olympiad India 2026', 
    'Science Olympiad Registration 2026', 
    'Ajinkya Standard', 
    'Drona IQ Assessment', 
    'Student Merit Scholarships', 
    'Bareilly Educational Hub',
    'Olympiad Results 2026'
  ],
  metadataBase: new URL('https://gurukulolympiad.edu.in'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Gurukul Olympiad Hub | National Authority in Academic Merit 2026',
    description: 'Benchmark your potential with India\'s most rigorous evaluation framework for the 2026-27 cycle. The Ajinkya Standard is here.',
    url: 'https://gurukulolympiad.edu.in',
    siteName: 'Gurukul Olympiad Hub',
    images: [
      {
        url: 'https://picsum.photos/seed/og1/1200/630',
        width: 1200,
        height: 630,
        alt: 'Gurukul Olympiad Hub - National Excellence 2026',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@GurukulOlympiad',
    creator: '@RahulPratapSingh',
    title: 'Gurukul Olympiad Hub | National Academic Authority 2026',
    description: 'Register for 2026-27 now. Experience the Ajinkya Standard of merit.',
    images: ['https://picsum.photos/seed/og1/1200/630'],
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
        
        {/* Microsoft Clarity (Simulation Mode Aware) */}
        <Script id="clarity-script" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${ANALYTICS_IDS.CLARITY_ID}");`}
        </Script>

        {/* Global Schema */}
        <JsonLd 
          type="EducationalOrganization" 
          data={{
            name: "Gurukul Olympiad Hub",
            url: "https://gurukulolympiad.edu.in",
            logo: "https://gurukulolympiad.edu.in/logo.png",
            address: {
              "@type": "PostalAddress",
              "streetAddress": "125, Vikas Nagar, near Swastik hospital",
              "addressLocality": "Bareilly",
              "addressRegion": "UP",
              "postalCode": "243001",
              "addressCountry": "IN"
            },
            contactPoint: {
              "@type": "ContactPoint",
              "telephone": "+91-6399000437",
              "contactType": "National Office",
              "email": "info@olympiadexam.com"
            }
          }} 
        />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <FirebaseClientProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <Toaster />
        </FirebaseClientProvider>
        
        {/* Google Analytics (Simulation Mode Aware) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_IDS.GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${ANALYTICS_IDS.GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
              simulation_mode: ${process.env.NEXT_PUBLIC_SIMULATION_MODE === 'true'}
            });
          `}
        </Script>
      </body>
    </html>
  );
}
