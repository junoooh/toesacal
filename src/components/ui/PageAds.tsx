"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SidebarAdSlot from "./SidebarAdSlot";
import { ADFIT_ENABLED } from "@/lib/ads";

const ADSENSE_CLIENT_ID = "ca-pub-7027560098948866";

function allowsAds(path: string) {
  const route = path.replace(/\/$/, "") || "/";
  return ["/", "/retirement", "/holiday-pay", "/unemployment", "/articles", "/guide", "/faq"].includes(route)
    || route.startsWith("/articles/");
}

export default function PageAds() {
  const allowed = allowsAds(usePathname());
  const [initial] = useState(allowed);

  // 광고 스크립트가 만든 전역 상태까지 분리하기 위해 경계를 넘을 때만 문서를 새로 연다.
  useEffect(() => {
    if (allowed !== initial) {
      window.location.reload();
      return;
    }
    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target || link.hasAttribute("download")) return;
      if (link.origin === location.origin && allowsAds(link.pathname) !== allowed) {
        event.preventDefault();
        location.assign(link.href);
      }
    }
    document.addEventListener("click", navigate, true);
    return () => document.removeEventListener("click", navigate, true);
  }, [allowed, initial]);

  if (!allowed || !initial) return null;
  return (
    <>
      <script async crossOrigin="anonymous"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`} />
      {ADFIT_ENABLED && <script async src="https://t1.kakaocdn.net/kas/static/ba.min.js" />}
      <SidebarAdSlot side="right" />
    </>
  );
}
