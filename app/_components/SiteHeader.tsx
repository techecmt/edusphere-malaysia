"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiMenu, FiPhone, FiX } from "react-icons/fi";
import { SITE } from "../data/seo";

const navItems = [
  { label: "About Us", href: "/about" },
  { label: "Student Affairs", href: "/student-affairs" },
  { label: "Courses", href: "/courses" },
  { label: "Contact", href: "/#contact" },
] as const;

const REGISTER_URL = "https://form.jotform.com/262932743826465";
const SHORT_ADDRESS = `${SITE.address.street.split(", ").pop()}, ${SITE.address.locality}`;

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  href,
  className,
  children,
  onClick,
  active,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
  onClick?: () => void;
  active: boolean;
}) {
  const shared = {
    className,
    onClick,
    "aria-current": active ? ("page" as const) : undefined,
  };
  // Hash links to the homepage use a plain anchor so the browser scrolls to the section.
  return href.startsWith("/#") ? (
    <a href={href} {...shared}>
      {children}
    </a>
  ) : (
    <Link href={href} {...shared}>
      {children}
    </Link>
  );
}

function RegisterButton({
  className = "",
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={REGISTER_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={[
        "inline-flex items-center justify-center rounded-xl bg-(--brand) font-bold text-(--brand-2) transition-[filter,transform] hover:brightness-[1.06] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--brand-2)",
        className,
      ].join(" ")}
    >
      Register now
    </a>
  );
}

export default function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      {/* Contact strip */}
      <div id="home" className="hidden bg-(--brand-2) text-[13px] text-white/80 lg:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-6 px-4">
          <a
            href={SITE.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={SITE.address.formatted}
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <FiMapPin className="h-3.5 w-3.5 text-(--brand)" aria-hidden />
            {SHORT_ADDRESS}
          </a>

          <ul className="flex items-center gap-6">
            <li>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <FaWhatsapp className="h-3.5 w-3.5 text-(--brand)" aria-hidden />
                <span className="sr-only">WhatsApp </span>
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={SITE.phoneAltTel}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <FiPhone className="h-3.5 w-3.5 text-(--brand)" aria-hidden />
                <span className="sr-only">Call </span>
                {SITE.phoneAlt}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <FiMail className="h-3.5 w-3.5 text-(--brand)" aria-hidden />
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Main bar */}
      <header
        className={[
          "sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow",
          scrolled
            ? "border-transparent shadow-[0_8px_24px_-16px_rgba(50,0,79,0.45)]"
            : "border-(--border)",
        ].join(" ")}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:h-[72px]">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Edusphere Academy home">
            <Image
              src="/logo.png"
              alt="Edusphere Academy"
              width={190}
              height={64}
              priority
              className="h-11 w-auto object-contain lg:h-13"
            />
          </Link>

          <nav aria-label="Main" className="hidden h-full lg:block">
            <ul className="flex h-full items-stretch gap-8">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="flex">
                    <NavLink
                      href={item.href}
                      active={active}
                      className={[
                        "relative flex items-center text-[15px] font-medium transition-colors",
                        "after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:rounded-t-full after:bg-(--brand) after:transition-transform after:duration-200 after:origin-center",
                        "focus-visible:outline-none focus-visible:after:scale-x-100",
                        active
                          ? "text-(--brand-2) after:scale-x-100"
                          : "text-slate-600 after:scale-x-0 hover:text-(--brand-2) hover:after:scale-x-50",
                      ].join(" ")}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <RegisterButton className="h-10 whitespace-nowrap px-3.5 text-sm sm:px-4 lg:h-11 lg:px-6" />

            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${SITE.phone}`}
              className="hidden h-10 w-10 place-items-center rounded-xl border border-(--border) text-(--brand-2) min-[420px]:grid lg:hidden"
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-xl bg-(--brand-2) text-white lg:hidden"
            >
              <FiMenu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen ? (
        <div className="fixed inset-0 z-60 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            tabIndex={-1}
            className="absolute inset-0 bg-(--brand-2)/50 backdrop-blur-sm"
            onClick={close}
            aria-label="Close menu"
          />
          <div
            id="mobile-menu"
            className="absolute inset-y-0 right-0 flex w-[min(340px,88vw)] flex-col bg-white shadow-2xl motion-safe:animate-[drawer-in_220ms_ease-out]"
          >
            <div className="flex h-16 items-center justify-between border-b border-(--border) px-4">
              <Image
                src="/logo.png"
                alt="Edusphere Academy"
                width={130}
                height={44}
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                autoFocus
                onClick={close}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-xl text-(--brand-2) hover:bg-slate-100"
              >
                <FiX className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <nav aria-label="Main" className="flex-1 overflow-y-auto px-2 py-3">
              <ul>
                {navItems.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <NavLink
                        href={item.href}
                        active={active}
                        onClick={close}
                        className={[
                          "flex items-center border-l-[3px] px-4 py-3.5 text-base font-semibold transition-colors",
                          active
                            ? "border-(--brand) bg-(--brand)/10 text-(--brand-2)"
                            : "border-transparent text-slate-700 hover:bg-slate-50",
                        ].join(" ")}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-(--border) bg-slate-50 p-4 text-sm">
              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-700">
                <FaWhatsapp className="h-4 w-4 text-(--brand-secondary)" aria-hidden />
                WhatsApp {SITE.phone}
              </a>
              <a href={SITE.phoneAltTel} className="flex items-center gap-3 text-slate-700">
                <FiPhone className="h-4 w-4 text-(--brand-secondary)" aria-hidden />
                Call {SITE.phoneAlt}
              </a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 break-all text-slate-700">
                <FiMail className="h-4 w-4 shrink-0 text-(--brand-secondary)" aria-hidden />
                {SITE.email}
              </a>
              <RegisterButton onClick={close} className="mt-1 h-12 w-full text-base" />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
