"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { ButtonLink } from "@/components/ui/button";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";
import { ScrollProgress } from "./scroll-progress";

function isCurrentPage(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => setIsScrolled(!entry.isIntersecting));
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // The menu only exists for small screens. Close it if the window grows past that.
    const wideScreen = window.matchMedia("(min-width: 64rem)");
    const closeMenu = () => menuRef.current?.close();
    wideScreen.addEventListener("change", closeMenu);
    return () => wideScreen.removeEventListener("change", closeMenu);
  }, []);

  const closeOnLinkClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target instanceof Element && event.target.closest("a")) menuRef.current?.close();
  };

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="absolute top-0 h-6 w-px" />
      <header
        className={cn(
          "on-dark fixed inset-x-0 top-0 z-40 text-white print:hidden transition-[background-color,box-shadow] duration-300",
          isScrolled && "bg-navy/95 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.8)] backdrop-blur-md",
        )}
      >
        <div className="wrap flex h-18 items-center justify-between gap-6 lg:h-20">
          <Link href="/" aria-label={`${siteConfig.name} home`} className="min-w-0 py-2">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNavigation.map(({ label, href }) => {
                const isCurrent = isCurrentPage(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={isCurrent ? "page" : undefined}
                      className="group relative block px-2.5 py-3 text-[0.95rem] font-medium whitespace-nowrap xl:px-3.5"
                    >
                      {label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-2.5 bottom-2 xl:inset-x-3.5 h-0.5 origin-left bg-green transition-transform duration-300 ease-out",
                          isCurrent ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden sm:block">
              <ButtonLink href="/contact#enquiry" size="compact">
                GET A QUOTE
              </ButtonLink>
            </div>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label="Open menu"
              onClick={() => menuRef.current?.showModal()}
              className="grid size-12 place-items-center lg:hidden"
            >
              <Menu aria-hidden="true" className="size-7" />
            </button>
          </div>
        </div>
        <ScrollProgress />
      </header>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        onClick={closeOnLinkClick}
        className="mobile-menu on-dark blueprint-grid fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-navy text-white"
      >
        <div className="wrap flex min-h-full flex-col pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]">
          <div className="flex h-18 shrink-0 items-center justify-between gap-6">
            <Logo />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => menuRef.current?.close()}
              className="grid size-12 shrink-0 place-items-center"
            >
              <X aria-hidden="true" className="size-7" />
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-6">
            <ul>
              {mainNavigation.map(({ label, href }, index) => (
                <li key={href} style={{ "--index": index } as CSSProperties} className="border-b border-white/12">
                  <Link
                    href={href}
                    aria-current={isCurrentPage(pathname, href) ? "page" : undefined}
                    className="display block py-3.5 text-[1.7rem] leading-tight aria-[current]:text-green"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink href="/contact#enquiry" className="w-full">
            GET A QUOTE
          </ButtonLink>
        </div>
      </dialog>
    </>
  );
}
