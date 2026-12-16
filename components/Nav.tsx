"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { ChevronDown, Menu, X } from "lucide-react";
import { trackBookingEvent } from "@/lib/analytics";
import ThemeToggle from "@/components/ThemeToggle";
import { toolboxCopy, type ToolboxLocale } from "@/lib/toolbox-copy";

const LOCALE_META: Record<string, { flag: string; label: string }> = {
  en: { flag: "US", label: "English" },
  es: { flag: "ES", label: "Español" },
  vi: { flag: "VN", label: "Tiếng Việt" },
  it: { flag: "IT", label: "Italiano" },
  id: { flag: "ID", label: "Bahasa Indonesia" },
};

const links = [
  { key: "home", href: "/#home" },
  { key: "services", href: "/#services" },
  { key: "routes", href: "/#routes" },
  { key: "about", href: "/about" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/#contact" },
];
const NAV_COPY: Record<string, { home: string; services: string; routes: string; about: string; blog: string; contact: string; quote: string; language: string; menu: string }> = {
  en: { home: "Home", services: "Services", routes: "Routes", about: "About Us", blog: "Blog", contact: "Contact", quote: "Get a Quote", language: "Select language", menu: "Menu" },
  vi: { home: "Trang chủ", services: "Dịch vụ", routes: "Tuyến", about: "Về chúng tôi", blog: "Blog", contact: "Liên hệ", quote: "Nhận báo giá", language: "Chọn ngôn ngữ", menu: "Trình đơn" },
  it: { home: "Home", services: "Servizi", routes: "Rotte", about: "Chi siamo", blog: "Blog", contact: "Contatti", quote: "Richiedi preventivo", language: "Seleziona lingua", menu: "Menu" },
  es: { home: "Inicio", services: "Servicios", routes: "Rutas", about: "Nosotros", blog: "Blog", contact: "Contacto", quote: "Solicitar cotización", language: "Seleccionar idioma", menu: "Menú" },
  id: { home: "Beranda", services: "Layanan", routes: "Rute", about: "Tentang kami", blog: "Blog", contact: "Kontak", quote: "Minta penawaran", language: "Pilih bahasa", menu: "Menu" },
};

function LanguageSwitcher() {
  const locale = useLocale();
  const copy = NAV_COPY[locale] || NAV_COPY.en;
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function switchLocale(loc: string) {
    trackBookingEvent("language_change", { from: locale, to: loc });
    router.replace(pathname, { locale: loc });
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex min-h-10 items-center gap-1.5 rounded-md border border-border-subtle px-3 text-xs font-bold text-text-secondary transition hover:text-ocean-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue"
      >
        <span>{LOCALE_META[locale]?.flag ?? "EN"}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={copy.language}
          className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-lg border border-border-subtle bg-white shadow-lg"
        >
          {routing.locales.map((loc) => {
            const meta = LOCALE_META[loc];
            return (
              <li key={loc} role="option" aria-selected={loc === locale}>
                <button
                  type="button"
                  onClick={() => switchLocale(loc)}
                  className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm transition ${
                    loc === locale
                      ? "bg-orange-50 text-accent-orange"
                      : "text-text-secondary hover:bg-bg-primary hover:text-ocean-blue"
                  }`}
                >
                  <span className="font-bold">{meta.flag}</span>
                  <span>{meta.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function Nav() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const copy = NAV_COPY[locale] || NAV_COPY.en;
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header sticky top-0 z-50 border-b border-border-subtle bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 xl:px-8">
        <Link href="/#home" className="flex items-center gap-3" aria-label="Booking by John Ly home">
          <span className="logo-plate flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-[#B9E6F7]">
            <Image
              src="/byj-logo-mark.png"
              alt=""
              width={40}
              height={40}
              priority
              className="logo-mark h-10 w-10 object-contain"
            />
          </span>
          <span className="brand-wordmark text-base font-black tracking-tight text-[#0B1F3A] sm:text-lg">
            {t("logo")}
          </span>
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-semibold text-text-secondary xl:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-ocean-blue">
              {copy[link.key as keyof typeof copy]}
            </Link>
          ))}
          <Link href="/toolbox" className="transition hover:text-ocean-blue">{toolboxCopy[locale as ToolboxLocale]?.nav || 'Toolbox'}</Link>
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link
            href="/#request"
            data-quote-cta="nav-desktop"
            className="rounded-md bg-accent-orange px-5 py-3 text-sm font-black text-white shadow-sm transition hover:bg-[#EA580C]"
          >
            {copy.quote}
          </Link>
          <LanguageSwitcher />
          <ThemeToggle locale={locale} />
        </div>

        <button
          type="button"
          className="rounded-md border border-border-subtle p-2 text-[#0B1F3A] xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          <span className="sr-only">{copy.menu}</span>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-border-subtle bg-white px-5 py-4 xl:hidden">
          <nav className="grid gap-2 text-sm font-semibold text-text-secondary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-2 py-2 hover:bg-bg-primary hover:text-ocean-blue"
                onClick={() => setOpen(false)}
              >
                {copy[link.key as keyof typeof copy]}
              </Link>
            ))}
            <Link href="/toolbox" onClick={() => setOpen(false)} className="rounded-md px-2 py-2 hover:bg-bg-primary hover:text-ocean-blue">{toolboxCopy[locale as ToolboxLocale]?.nav || 'Toolbox'}</Link>
            <Link
              href="/#request"
              data-quote-cta="nav-mobile"
              className="mt-2 rounded-md bg-accent-orange px-4 py-3 text-center font-black text-white hover:bg-[#EA580C]"
              onClick={() => setOpen(false)}
            >
              {copy.quote}
            </Link>
            <div className="mt-2">
              <div className="flex items-center gap-3">
                <LanguageSwitcher />
                <ThemeToggle locale={locale} />
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
