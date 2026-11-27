"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { getWaLink } from "@/lib/data";
import { cn } from "@/lib/utils";

const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Tentang FTO", href: "#about" },
    { label: "Layanan", href: "#services" },
    { label: "Destinasi", href: "#featured" },
    { label: "FAQ", href: "#faq" },
];

const SECTION_IDS = navLinks.map((link) => link.href.slice(1));
const WA_URL = getWaLink("Halo, saya ingin konsultasi layanan FTO.");

function Brand({ className }: { className?: string }) {
    return (
        <Link href="#hero" className={cn("flex shrink-0 items-center gap-2.5", className)}>
            <Image
                src="/images/logo-fto.png"
                alt="From The Origin"
                width={48}
                height={48}
                className="h-8 w-auto"
                priority
            />
            <div className="leading-tight">
                <p className="text-sm font-semibold tracking-tight text-foreground">
                    From The Origin
                </p>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground">
                    Sport & Travel
                </p>
            </div>
        </Link>
    );
}

function ContactButton({ className }: { className?: string }) {
    return (
        <Button
            asChild
            size="lg"
            className={cn("font-semibold hover:brightness-110", className)}
            style={{ backgroundColor: "var(--fto-red)", color: "white" }}
        >
            <Link href={WA_URL} target="_blank" rel="noopener noreferrer">
                Hubungi Kami
            </Link>
        </Button>
    );
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState("#hero");
    const [open, setOpen] = useState(false);

    // Efek bayangan saat discroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Menu aktif mengikuti section yang sedang berada di tengah layar
    useEffect(() => {
        const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
            (el): el is HTMLElement => el !== null
        );
        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) setActive(`#${entry.target.id}`);
                }
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return (
        <div
            data-navbar
            className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 lg:px-8"
        >
            {/* Selalu berlatar terang agar teks gelap terbaca di atas gambar apa pun */}
            <header
                className={cn(
                    "mx-auto max-w-7xl rounded-2xl border backdrop-blur-md transition-all duration-300",
                    scrolled
                        ? "border-border/60 bg-background/90 shadow-lg shadow-black/5"
                        : "border-white/40 bg-background/75 shadow-md shadow-black/5"
                )}
            >
                <div className="flex h-14 items-center justify-between px-4 sm:px-5">
                    <Brand />

                    {/* ── Desktop & tablet ── */}
                    <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
                        {navLinks.map((link) => {
                            const isActive = active === link.href;
                            return (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    aria-current={isActive ? "true" : undefined}
                                    className={cn(
                                        "relative inline-flex h-8 items-center rounded-lg px-3.5 text-sm font-medium transition-colors duration-200",
                                        isActive
                                            ? "text-foreground"
                                            : "text-foreground/70 hover:text-foreground",
                                        isActive &&
                                        "after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-(--fto-red)"
                                    )}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="flex items-center gap-2">
                        <ContactButton className="hidden md:inline-flex" />

                        {/* ── Mobile ── */}
                        <div className="md:hidden">
                            <Sheet open={open} onOpenChange={setOpen}>
                                <SheetTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        aria-label="Buka menu navigasi"
                                        className="h-9 w-9 text-foreground hover:bg-accent"
                                    >
                                        <Menu className="h-5 w-5" />
                                    </Button>
                                </SheetTrigger>

                                <SheetContent side="right" className="flex w-75 flex-col sm:w-90">
                                    <SheetHeader className="pb-2 text-left">
                                        <div className="flex items-center gap-3">
                                            <Image
                                                src="/images/logo-fto.png"
                                                alt=""
                                                width={48}
                                                height={48}
                                                className="h-8 w-auto"
                                            />
                                            <div className="leading-tight">
                                                <SheetTitle className="text-sm font-semibold">
                                                    From The Origin
                                                </SheetTitle>
                                                <SheetDescription className="text-[10px] uppercase tracking-widest">
                                                    Sport & Travel
                                                </SheetDescription>
                                            </div>
                                        </div>
                                    </SheetHeader>

                                    <Separator />

                                    <nav
                                        className="flex-1 space-y-1 overflow-y-auto px-2 py-4"
                                        aria-label="Navigasi mobile"
                                    >
                                        {navLinks.map((link) => {
                                            const isActive = active === link.href;
                                            return (
                                                <Button
                                                    key={link.label}
                                                    asChild
                                                    variant="ghost"
                                                    className={cn(
                                                        "h-11 w-full justify-start text-base font-medium",
                                                        isActive && "bg-accent text-(--fto-red)"
                                                    )}
                                                >
                                                    <Link
                                                        href={link.href}
                                                        aria-current={isActive ? "true" : undefined}
                                                        onClick={() => setOpen(false)}
                                                    >
                                                        {link.label}
                                                    </Link>
                                                </Button>
                                            );
                                        })}
                                    </nav>

                                    <div className="border-t border-border p-4">
                                        <ContactButton className="w-full" />
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    );
}