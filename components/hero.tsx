import Image from "next/image";
import Link from "next/link";

import { getWaLink, mosaicCards } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

/* ────────────────────────────────────────────────────────────
 * Ukuran gambar (atribut `sizes` next/image)
 *  < md   : kartu carousel 68vw (maks 288px)
 *  md–lg  : kartu carousel 288px
 *  ≥ lg   : kolom samping 280px, kolom tengah = 100vw - 624px
 * ──────────────────────────────────────────────────────────── */
const SIZES = {
    side: "(min-width: 1024px) 280px, (min-width: 768px) 288px, 68vw",
    center:
        "(min-width: 1024px) calc(100vw - 624px), (min-width: 768px) 288px, 68vw",
} as const;

/* ────────────────────────────────────────────────────────────
 * Konfigurasi panel — SATU DOM untuk semua ukuran layar.
 *
 * mosaicCards index:
 *   0 Sport Tourism · 1 Corporate Travel · 2 Travel Booking
 *   3 Community Tours · 4 Tailor-Made Travel
 *
 * < lg : carousel geser horizontal (urutan = urutan array ini)
 * ≥ lg : mosaic 3 kolom — kiri (0, 1), tengah (2, 3), kanan (4, span 2 baris)
 * ──────────────────────────────────────────────────────────── */
type Panel = {
    cardIndex: number;
    /** penempatan grid di desktop (≥ lg) */
    desktopClassName: string;
    sizes: string;
    /** hanya untuk gambar LCP — satu saja */
    priority?: boolean;
    /** fokus crop di carousel (< lg), mis. "object-[25%_center]" */
    mobileImageClassName?: string;
    /** fokus crop di desktop (≥ lg), mis. "lg:object-[center_65%]" */
    imageClassName?: string;
};

const PANELS: Panel[] = [
    {
        cardIndex: 0, // Sport Tourism — kiri atas
        sizes: SIZES.side,
        desktopClassName: "lg:col-start-1 lg:row-start-1",
    },
    {
        cardIndex: 2, // Travel Booking — tengah atas
        sizes: SIZES.center,
        priority: true,
        desktopClassName: "lg:col-start-2 lg:row-start-1",
    },
    {
        cardIndex: 1, // Corporate Travel — kiri bawah
        sizes: SIZES.side,
        desktopClassName: "lg:col-start-1 lg:row-start-2",
    },
    {
        cardIndex: 3, // Community Tours — tengah bawah
        sizes: SIZES.center,
        desktopClassName: "lg:col-start-2 lg:row-start-2",
    },
    {
        cardIndex: 4, // Tailor-Made Travel — kanan, span 2 baris
        sizes: SIZES.side,
        desktopClassName: "lg:col-start-3 lg:row-start-1 lg:row-span-2",
    },
];

function MosaicPanel({ panel }: { panel: Panel }) {
    const card = mosaicCards[panel.cardIndex];
    if (!card) return null;

    return (
        <div
            className={cn(
                "relative aspect-4/5 w-[68vw] max-w-72 shrink-0 snap-center overflow-hidden rounded-2xl",
                "md:w-72",
                "lg:aspect-auto lg:w-auto lg:max-w-none lg:shrink lg:snap-align-none",
                panel.desktopClassName
            )}
        >
            <Image
                src={card.src}
                alt={card.alt}
                fill
                priority={panel.priority}
                sizes={panel.sizes}
                className={cn(
                    "object-cover object-center",
                    panel.mobileImageClassName,
                    "lg:object-center",
                    panel.imageClassName
                )}
            />

            {/* Overlay gradasi: gelap di bawah (label), lebih terang di tengah */}
            <div className="absolute inset-0 bg-linear-to-t from-secondary-foreground/70 via-secondary-foreground/20 to-secondary-foreground/35" />

            <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-widest text-white/90">
                {card.label}
            </span>
        </div>
    );
}

export default function Hero() {
    return (
        <section
            id="hero"
            className={cn(
                "relative isolate flex w-full flex-col justify-center gap-10 overflow-hidden bg-secondary-foreground lg:bg-transparent",
                "min-h-dvh pb-10 pt-24 md:pt-28",
                // Desktop: panel jadi latar penuh, teks menimpa di tengah
                "lg:block lg:h-[98dvh] lg:max-h-240 lg:min-h-155 lg:gap-0 lg:p-0"
            )}
        >
            {/* ── Dim overlay tengah (desktop saja — menjaga judul terbaca) ── */}
            <div className="pointer-events-none absolute inset-0 z-10 hidden bg-[radial-gradient(ellipse_80%_50%_at_center,rgba(8,12,28,0.78)_0%,rgba(8,12,28,0.5)_40%,transparent_100%)] lg:block" />

            {/* ── Teks + CTA ──
                < lg : di atas carousel (tidak menimpa gambar)
                ≥ lg : overlay di tengah mosaic */}
            <div className="relative z-20 flex flex-col items-center px-4 text-center lg:absolute lg:inset-0 lg:justify-center">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60 md:text-[11px]">
                    Sport & Travel Experience Management
                </p>

                <h1 className="font-heading text-[clamp(2.8rem,8vw,4.5rem)] font-bold uppercase leading-none tracking-[-0.01em] text-white drop-shadow-[0_2px_32px_rgba(0,0,0,0.5)] 2xl:text-[6rem]">
                    <span className="block">From</span>
                    <span className="block text-(--fto-red)">The</span>
                    <span className="block">Origin</span>
                </h1>

                <div className="my-4 h-0.75 w-40 rounded-full bg-(--fto-red) sm:w-50 md:my-5 md:w-70 lg:w-80 xl:w-100" />

                <p className="max-w-65 text-sm leading-relaxed text-white/70 md:max-w-sm md:text-base">
                    Curating seamless sport, travel & leisure experiences worldwide
                </p>

                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row md:mt-8">
                    <Button
                        asChild
                        size="lg"
                        className="h-11 w-full px-8 text-sm font-semibold sm:w-auto"
                        style={{ backgroundColor: "var(--fto-red)", color: "white" }}
                    >
                        <Link
                            href={getWaLink("Halo, saya ingin konsultasi layanan FTO.")}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Mulai Sekarang
                        </Link>
                    </Button>

                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="h-11 w-full border-white/40 bg-white/10 px-8 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 hover:text-white sm:w-auto"
                    >
                        <Link href="#services">Lihat Layanan</Link>
                    </Button>
                </div>
            </div>

            {/* ── Panel: carousel geser (< lg) → mosaic 3 kolom (≥ lg) ── */}
            <div
                className={cn(
                    "relative z-0 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1",
                    "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                    "lg:absolute lg:inset-0 lg:grid lg:snap-none lg:grid-cols-[minmax(220px,280px)_1fr_minmax(220px,280px)] lg:grid-rows-2 lg:gap-4 lg:overflow-visible lg:px-4 lg:pb-4 lg:pt-20"
                )}
            >
                {PANELS.map((panel) => (
                    <MosaicPanel key={panel.cardIndex} panel={panel} />
                ))}
            </div>
        </section>
    );
}