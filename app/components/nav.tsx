"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BarChart3, Building2, Landmark, Leaf, MapPinned, Network, Newspaper, Store, Target, type LucideIcon,} from "lucide-react";

type MenuIconName =
  | "target"
  | "landmark"
  | "organization"
  | "map"
  | "building"
  | "leaf"
  | "store"
  | "news"
  | "chart";

type MenuItem = {
  title: string;
  description: string;
  href: string;
  icon: MenuIconName;
};

const profileSections: { heading: string; items: MenuItem[] }[] = [
  {
    heading: "Tentang Desa",
    items: [
      { title: "Visi Misi", description: "Arah dan tujuan desa", href: "/#visi-misi", icon: "target" },
      { title: "Sejarah", description: "Asal-usul dan perjalanan desa", href: "/#sejarah", icon: "landmark" },
      { title: "Struktur Organisasi Desa", description: "Susunan perangkat desa", href: "/#struktur-organisasi", icon: "organization" },
    ],
  },
  {
    heading: "Wilayah",
    items: [
      { title: "Peta Desa", description: "Letak dan batas wilayah", href: "/#peta-desa", icon: "map" },
      { title: "Fasilitas Umum", description: "Sarana untuk warga", href: "/#fasilitas-umum", icon: "building" },
    ],
  },
  {
    heading: "Potensi Desa",
    items: [
      { title: "Potensi Alam", description: "Kekayaan alam desa", href: "/#potensi-alam", icon: "leaf" },
      { title: "Produk Desa", description: "Produk unggulan desa", href: "/#produk-desa", icon: "store" },
    ],
  },
];

const informationItems: MenuItem[] = [
  { title: "Berita Desa", description: "Kabar dan kegiatan", href: "/#berita-desa", icon: "news" },
  { title: "Data Desa", description: "Data umum dan kependudukan", href: "/#data-desa", icon: "chart" },
];

const allProfileItems = profileSections.flatMap((section) => section.items);
const informationSections = [{ heading: "Informasi", items: informationItems }];

function Chevron() {
  return (
    <span
      aria-hidden="true"
      className="ml-1.5 inline-block size-2 rotate-45 border-r-2 border-t-2 border-golden-yellow"
    />
  );
}

function MenuIcon({ name }: { name: MenuIconName }) {
  const icons: Record<MenuIconName, LucideIcon> = {
    target: Target,
    landmark: Landmark,
    organization: Network,
    map: MapPinned,
    building: Building2,
    leaf: Leaf,
    store: Store,
    news: Newspaper,
    chart: BarChart3,
  };
  const Icon = icons[name];
  return <Icon className="size-6" strokeWidth={2} aria-hidden="true" />;
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <Link
      href={item.href}
      className="group/card flex items-center gap-2 rounded-xl p-2 transition-colors hover:bg-soft-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-green"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-soft-background text-dark-green transition-colors group-hover/card:bg-dark-green group-hover/card:text-golden-yellow">
        <MenuIcon name={item.icon} />
      </span>
      <span className="min-w-0">
        <span className="block font-bold leading-snug text-gray-900">{item.title}</span>
        <span className="mt-1 block text-sm leading-snug text-gray-500">{item.description}</span>
      </span>
    </Link>
  );
}

function Dropdown({
  label,
  sections,
  compact = false,
}: {
  label: string;
  sections: { heading: string; items: MenuItem[] }[];
  compact?: boolean;
}) {
  return (
    <div className="group relative flex self-stretch items-center">
      <button
        type="button"
        aria-haspopup="true"
        className="flex items-center py-2 font-semibold text-white transition-colors hover:text-golden-yellow"
      >
        {label}
        <Chevron />
      </button>
      <div
        className="fixed left-1/2 top-20 z-50 invisible w-[min(72rem,calc(100vw-2rem))] -translate-x-1/2 pt-3 pointer-events-none transition-[visibility] duration-0 delay-200 group-hover:visible group-hover:pointer-events-auto group-hover:delay-0 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:delay-0"
      >
        <div className="translate-y-4 rounded-3xl border border-dark-green/10 bg-white p-4 opacity-0 shadow-xl transition-[opacity,translate] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          {compact ? (
            <div className="grid grid-cols-2 divide-x divide-gray-100">
              {sections.flatMap((section) => section.items).map((item) => (
                <div key={item.title} className="px-2">
                  <MenuCard item={item} />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3">
              {sections.map((section, index) => (
                <section
                  key={section.heading}
                  className={`min-w-0 px-2 sm:px-3 ${index < sections.length - 1 ? "border-r border-gray-100" : ""}`}
                >
                  <h2 className="mb-2 px-3 pt-1 text-sm font-extrabold uppercase tracking-[0.12em] text-gray-400">
                    {section.heading}
                  </h2>
                  <div className="flex flex-col gap-1">
                    {section.items.map((item) => (
                      <MenuCard key={item.title} item={item} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-100 w-full font-poppins transition-colors duration-300 ${
        isScrolled ? "bg-dark-green/95 shadow-lg backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex min-h-20 max-w-screen-2xl items-center justify-between gap-6 px-4 sm:mx-10 sm:px-8 lg:px-12 font-poppins"
      >
          <Link
            href="/"
            aria-label="Beranda Desa Cibinong"
            className="flex items-center shrink-0 gap-1.5 text-white"
          >
            <Image
              src="/images/logo.webp"
              alt="Logo Desa Cibinong"
              width={64}
              height={64}
              priority
              className="h-14 w-14 object-contain"
            />
            <div className="flex-col items-center justify-center text-sm">
              <p className="font-black tracking-wider">
                Desa Cibinong
              </p>
              <span className="text-xs tracking-wide">
                Kabupaten Purwakarta
              </span>
            </div>
          </Link>

        <div className="hidden w-full max-w-[25rem] flex-1 self-stretch items-center justify-between md:flex">
          <Link
            href="/"
            className="py-2 font-bold text-white hover:text-golden-yellow"
          >
            Beranda
          </Link>
          <Dropdown label="Profil Desa" sections={profileSections} />
          <Dropdown label="Informasi" sections={informationSections} compact />
          <Link
            href="/#aduan"
            className="py-2 font-semibold text-white hover:text-golden-yellow"
          >
            Aduan
          </Link>
        </div>

        <details className="group absolute left-1/2 -translate-x-1/2 md:hidden">
          <summary className="flex size-11 cursor-pointer list-none flex-col items-center justify-center gap-1.5 rounded-full border border-white text-white [&::-webkit-details-marker]:hidden">
            <span className="h-0.5 w-5 bg-current" />
            <span className="h-0.5 w-5 bg-current" />
            <span className="h-0.5 w-5 bg-current" />
            <span className="sr-only">Buka menu</span>
          </summary>
          <div className="absolute left-1/2 top-[calc(100%+0.75rem)] z-50 hidden w-[min(20rem,calc(100vw-2rem))] -translate-x-1/2 flex-col gap-1 rounded-2xl border border-dark-green/10 bg-white p-3 shadow-xl group-open:flex">
            <Link
              href="/"
              className="rounded-xl px-4 py-3 font-semibold text-primary-green hover:bg-soft-background"
            >
              Beranda
            </Link>
            <details className="group rounded-xl">
              <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3 font-semibold text-dark-green hover:bg-soft-background [&::-webkit-details-marker]:hidden">
                Profil Desa <Chevron />
              </summary>
              <div className="flex flex-col border-l-2 border-primary-green/20 pl-3">
                {allProfileItems.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="rounded-lg px-3 py-2 text-sm text-text-dark hover:bg-soft-background"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </details>
            <details className="group rounded-xl">
              <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3 font-semibold text-dark-green hover:bg-soft-background [&::-webkit-details-marker]:hidden">
                Informasi <Chevron />
              </summary>
              <div className="flex flex-col border-l-2 border-primary-green/20 pl-3">
                {informationItems.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="rounded-lg px-3 py-2 text-sm text-text-dark hover:bg-soft-background"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </details>
            <Link
              href="/#aduan"
              className="rounded-xl px-4 py-3 font-semibold text-dark-green hover:bg-soft-background"
            >
              Aduan
            </Link>
          </div>
        </details>
      </nav>
    </header>
  );
}
