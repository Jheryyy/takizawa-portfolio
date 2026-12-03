import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Jheryco Takizawa Natal Kristiawan — Credentials & Experience',
  description:
    'Complete profile, software engineering journey, and design philosophy of Jheryco Takizawa Natal Kristiawan (Jheryco Takizawa), Frontend Developer & UI/UX Architect.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Jheryco Takizawa Natal Kristiawan — Credentials & Experience',
    description:
      'Complete profile, software engineering journey, and design philosophy of Jheryco Takizawa Natal Kristiawan (Jheryco Takizawa).',
    url: '/about',
  },
  twitter: {
    title: 'About Jheryco Takizawa Natal Kristiawan — Credentials & Experience',
    description:
      'Complete profile and software engineering journey of Jheryco Takizawa Natal Kristiawan.',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
