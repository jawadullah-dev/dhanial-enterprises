"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

const NAV_LINKS = [
  { href: "/properties?purpose=sale", label: "Buy" },
  { href: "/properties?purpose=rent", label: "Rent" },
  { href: "/properties?purpose=wanted", label: "Wanted" },
  { href: "/collections/commercial-investment", label: "Collections" },
  { href: "/services", label: "Services" },
  { href: "/overseas", label: "Overseas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A2540] text-white">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0]"
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-1 ring-white/80 bg-white">
            <Image
              src={SITE.logoPath}
              alt={`${SITE.name} logo`}
              width={48}
              height={48}
              sizes="48px"
              priority
              className="h-full w-full object-cover scale-[1.03]"
            />
          </div>
          <div className="min-w-0">
            <span className="block font-serif text-base font-semibold leading-tight tracking-tight text-white sm:text-lg">
              {SITE.name}
            </span>
            <span className="block truncate text-[11px] font-medium tracking-wide text-white/75 sm:text-xs">
              {SITE.descriptor}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const baseHref = item.href.split("?")[0];
            const isActive =
              baseHref === "/collections"
                ? pathname.startsWith("/collections")
                : pathname === baseHref && !item.href.includes("?");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0]",
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={SITE.phoneHref}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-white/90 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0] tabular-nums"
          >
            <Phone className="h-4 w-4 text-[#18A0E0]" />
            <span>{SITE.phoneDisplay}</span>
          </a>
          <Button variant="whatsapp" size="sm" asChild className="min-h-[40px] px-3.5 text-sm">
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </Button>
        </div>

        <div className="flex items-center lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18A0E0] cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#0A2540] text-white border-white/10">
              <SheetHeader className="border-b border-white/10 pb-4">
                <SheetTitle className="text-white font-serif">
                  {SITE.name}
                </SheetTitle>
                <p className="text-xs text-white/70">{SITE.descriptor}</p>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-4 flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-white/90 hover:bg-white/10 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link
                    href="/sell"
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#18A0E0] hover:bg-white/10"
                  >
                    List Your Property
                  </Link>
                </SheetClose>
              </nav>
              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                <Button variant="whatsapp" className="w-full" asChild>
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp {SITE.representative}</span>
                  </a>
                </Button>
                <Button variant="outline-light" className="w-full" asChild>
                  <a href={SITE.phoneHref}>
                    <Phone className="h-4 w-4" />
                    <span className="tabular-nums">Call {SITE.phoneDisplay}</span>
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
