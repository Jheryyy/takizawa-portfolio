import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeColorProvider } from "@/components/theme/ThemeColorProvider";
import { Navbar } from "@/components/layout/Navbar";
import { ClientEnhancements } from "@/components/layout/ClientEnhancements";
import { VideoSplashScreen } from "@/components/ui/VideoSplashScreen";
import LiquidTransitionProvider from "@/components/ui/LiquidTransition";
import { SpeedInsights } from "@vercel/speed-insights/next";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://jtakizawa.my.id';

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  colorScheme: 'dark light',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Jheryco Takizawa Natal Kristiawan — Frontend Developer & UI/UX Architect',
    template: '%s | Jheryco Takizawa Natal Kristiawan',
  },
  description:
    'Official portfolio of Jheryco Takizawa Natal Kristiawan (Jheryco Takizawa / Jheryco). Frontend Developer and UI/UX Architect specializing in Next.js 15, React 19, TypeScript, Tailwind CSS, and modern interface design.',
  keywords: [
    'Jheryco Takizawa Natal Kristiawan',
    'jheryco takizawa natal kristiawan',
    'Jheryco Takizawa',
    'jheryco takizawa',
    'Jheryco',
    'jheryco',
    'Natal Kristiawan',
    'natal kristiawan',
    'Jheryco Kristiawan',
    'jheryco kristiawan',
    'Takizawa',
    'takizawa',
    'Takizawablox',
    'jtakizawa',
    'jtakizawa.my.id',
    'Frontend Developer Indonesia',
    'Frontend Engineer',
    'UI/UX Designer Indonesia',
    'UI/UX Architect',
    'SMK Negeri 1 Depok',
    'Next.js 15',
    'React 19',
    'TypeScript',
    'Tailwind CSS v4',
    'Portfolio Jheryco Takizawa',
    'Creative Developer',
    'Web Architecture',
    'Supabase',
  ],
  authors: [{ name: 'Jheryco Takizawa Natal Kristiawan', url: siteUrl }],
  creator: 'Jheryco Takizawa Natal Kristiawan',
  publisher: 'Jheryco Takizawa Natal Kristiawan',
  category: 'Technology & Web Development',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Jheryco Takizawa Natal Kristiawan — Frontend Developer & UI/UX Architect',
    description:
      'Official portfolio of Jheryco Takizawa Natal Kristiawan (Jheryco Takizawa / Jheryco). Explore selected works, interactive prototypes, design systems, and technical case studies.',
    url: siteUrl,
    siteName: 'Jheryco Takizawa Natal Kristiawan Portfolio',
    locale: 'en_US',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jheryco Takizawa Natal Kristiawan — Frontend Developer & UI/UX Architect',
    description:
      'Official portfolio of Jheryco Takizawa Natal Kristiawan (Jheryco Takizawa / Jheryco).',
    creator: '@abcdefghijherr',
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
  icons: {
    icon: '/card-front.webp',
    apple: '/card-front.webp',
  },
  verification: {
    google: 'google285a3d20eceda9a1',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Jheryco Takizawa Natal Kristiawan',
      givenName: 'Jheryco',
      additionalName: 'Takizawa Natal',
      familyName: 'Kristiawan',
      alternateName: [
        'Jheryco Takizawa',
        'Jheryco',
        'jheryco takizawa natal kristiawan',
        'jheryco takizawa',
        'jheryco',
        'Natal Kristiawan',
        'Jheryco Kristiawan',
        'Takizawa',
        'takizawa',
        'Takizawablox',
        'jtakizawa',
      ],
      jobTitle: 'Frontend Developer & UI/UX Architect',
      url: siteUrl,
      image: `${siteUrl}/card-front.webp`,
      email: 'mailto:jherycotakizawa@gmail.com',
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'SMK Negeri 1 Depok',
      },
      sameAs: [
        'https://instagram.com/abcdefghijherr',
        'https://www.tiktok.com/@abcdefghijherr',
        'https://github.com/Jheryyy',
      ],
      knowsAbout: [
        'Next.js 15 App Router',
        'React 19',
        'TypeScript',
        'Tailwind CSS v4',
        'Figma Design Systems',
        'UI/UX Architecture',
        'Fullstack Web Development',
        'Supabase & PostgreSQL',
        'WebGL & 3D Web',
      ],
      description:
        'Jheryco Takizawa Natal Kristiawan (Jheryco Takizawa / Jheryco) is a Frontend Developer and UI/UX Architect focused on building modern web applications with Next.js 15, React 19, and high-craft interface design.',
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Jheryco Takizawa Natal Kristiawan Portfolio',
      alternateName: [
        'Jheryco Takizawa Portfolio',
        'Jheryco Portfolio',
        'jtakizawa.my.id',
      ],
      description: 'Creative software engineering portfolio of Jheryco Takizawa Natal Kristiawan',
      publisher: {
        '@id': `${siteUrl}/#person`,
      },
      inLanguage: ['en'],
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profile`,
      url: siteUrl,
      name: 'Jheryco Takizawa Natal Kristiawan Portfolio & Credentials',
      isPartOf: {
        '@id': `${siteUrl}/#website`,
      },
      about: {
        '@id': `${siteUrl}/#person`,
      },
      primaryImageOfPage: `${siteUrl}/card-front.webp`,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark theme-glass scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://bpzsqyqyhawwosoyfveb.supabase.co" />
        <link rel="dns-prefetch" href="https://bpzsqyqyhawwosoyfveb.supabase.co" />
        <script
          id="theme-color-initializer"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('takizawa_theme_color');
                  if (!saved) {
                    var raw = localStorage.getItem('takizawa_site_content');
                    if (raw) {
                      var p = JSON.parse(raw);
                      if (p && p.primaryColor) saved = p.primaryColor;
                    }
                  }
                  if (saved && saved.startsWith('#')) {
                    document.documentElement.style.setProperty('--color-primary', saved);
                  }

                  var savedStyle = localStorage.getItem('takizawa_theme_style');
                  if (savedStyle === 'solid') {
                    document.documentElement.classList.remove('theme-glass');
                  } else {
                    document.documentElement.classList.add('theme-glass');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} bg-canvas text-neutral-900 dark:text-white antialiased selection:bg-primary selection:text-white transition-colors duration-300 min-h-screen flex flex-col font-sans`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100000] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-primary focus:text-white focus:font-bold focus:text-xs focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ThemeColorProvider>
            <LiquidTransitionProvider>
              <VideoSplashScreen />
              <ClientEnhancements />
              <Navbar />
              <div id="main-content" className="flex-1 w-full">
                {children}
              </div>
              <SpeedInsights />
            </LiquidTransitionProvider>
          </ThemeColorProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
