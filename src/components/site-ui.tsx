import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Camera,
  Menu,
  Phone,
  Scissors,
} from "lucide-react";
import { mapLink, store } from "@/lib/site";

export function DemoNotice({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={
        dark
          ? "bg-bark px-4 py-2.5 text-center text-[11px] font-semibold tracking-wide text-cream sm:text-xs"
          : "border-b border-forest/10 bg-sand px-4 py-2.5 text-center text-[11px] font-semibold tracking-wide text-bark sm:text-xs"
      }
    >
      海岸通り美容室様向け提案用サンプルサイト
    </div>
  );
}

export function SiteHeader() {
  const navItems = [
    ["選ばれる理由", "#reasons"],
    ["メニュー", "#menu"],
    ["成人式", "#ceremony"],
    ["初めての方へ", "#first"],
    ["店舗情報", "#access"],
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="海岸通り美容室 提案用サンプルサイトのトップへ"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-white shadow-leaf">
            <Scissors className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>
            <span className="block font-serif text-xl font-semibold leading-none text-bark">
              海岸通り美容室
            </span>
            <span className="mt-1 block text-[9px] font-bold tracking-[0.16em] text-wood">
              MIHAMA HAIR SALON
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-bark/68 lg:flex">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-forest">
              {label}
            </a>
          ))}
        </nav>

        <a
          href={store.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-11 items-center justify-center gap-2 rounded-full bg-forest px-5 text-sm font-bold text-white transition hover:bg-[#274633] sm:inline-flex"
        >
          <Camera className="h-4 w-4" aria-hidden="true" />
          Instagram DM
        </a>

        <a
          href="#access"
          className="grid h-11 w-11 place-items-center rounded-full border border-forest/15 bg-white text-forest sm:hidden"
          aria-label="店舗情報を見る"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-[11px] font-bold tracking-[0.2em] text-orange">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-[2rem] font-semibold leading-[1.4] text-bark sm:text-5xl">
        {title}
      </h2>
      {body ? (
        <p className="mt-5 text-sm leading-8 text-bark/66 sm:text-base sm:leading-9">
          {body}
        </p>
      ) : null}
    </div>
  );
}

export function ActionLink({
  href,
  children,
  icon: Icon = ArrowRight,
  secondary = false,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  icon?: LucideIcon;
  secondary?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={
        secondary
          ? "inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-forest/22 bg-white/92 px-6 text-sm font-bold text-forest transition hover:border-forest/45 hover:bg-white focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2"
          : "inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-bold text-white shadow-leaf transition hover:bg-[#274633] focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2"
      }
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {children}
    </a>
  );
}

export function MobileActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-forest/10 bg-cream/96 px-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_35px_rgba(49,43,35,.12)] backdrop-blur md:hidden">
      <div className="grid w-full grid-cols-2 gap-2 overflow-hidden">
        <a
          href={store.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg border border-forest/14 bg-white px-2 text-[11px] font-bold text-forest"
        >
          <Camera className="h-4 w-4" aria-hidden="true" />
          DM相談
        </a>
        <a
          href={`tel:${store.tel}`}
          className="inline-flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg bg-forest px-2 text-[11px] font-bold text-white"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          電話
        </a>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-bark px-4 pb-28 pt-12 text-cream md:pb-12 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-serif text-2xl">海岸通り美容室</p>
          <p className="mt-4 max-w-2xl text-xs leading-7 text-cream/60">
            海岸通り美容室様向け提案用サンプルサイトです。掲載写真はInstagram画像や公式画像の転載ではなく、
            店舗の公開情報を参考に作成したオリジナルAIイメージです。
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm font-semibold text-cream/72">
          <a
            href={store.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-white"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
            Instagram
          </a>
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            Googleマップ
          </a>
        </div>
      </div>
    </footer>
  );
}
