import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SidebarAdSlot from "@/components/ui/SidebarAdSlot";
import { ADFIT_ENABLED } from "@/lib/ads";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const ADSENSE_CLIENT_ID = "ca-pub-7027560098948866";

const TITLE = `${SITE_NAME} · 퇴직금·실업급여·주휴수당 계산기`;
const DESCRIPTION = SITE_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    "퇴직금 계산기",
    "실업급여 조건",
    "주휴수당 계산기",
    "퇴직금 계산",
    "구직급여",
    "권고사직",
    "알바 급여",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
          crossOrigin="anonymous"
        />
        {/* 카카오 애드핏: 광고 단위가 설정된 경우에만 로드합니다. */}
        {ADFIT_ENABLED && (
          // eslint-disable-next-line @next/next/no-sync-scripts
          <script async src="https://t1.kakaocdn.net/kas/static/ba.min.js" />
        )}
        <Header />
        <SidebarAdSlot side="left" />
        <SidebarAdSlot side="right" />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
