"use client";

import { useTranslation } from "@/lib/i18n";

// Enlace de propina a Ko-fi. Envía el evento de GA4 solo si gtag está cargado (con consentimiento).
export default function KofiLink({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <a
      href="https://ko-fi.com/marabunta"
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      title={t.common.kofiLabel}
      aria-label={t.common.kofiLabel}
      onClick={() => {
        if (typeof window.gtag === "function") window.gtag("event", "kofi_click", { project: "teaserflix", link_url: "https://ko-fi.com/marabunta" });
      }}
    >
      {t.common.kofi}
    </a>
  );
}
