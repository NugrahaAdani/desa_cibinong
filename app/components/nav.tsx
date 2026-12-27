"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BarChart3, Building2, ChevronRight, Landmark, Leaf, MapPinned, Network, Newspaper, Gem, Target, X, Menu, type LucideIcon,} from "lucide-react";
import logo from "@/app/assets/images/logo.webp";

type MenuIconName =
  | "target"
  | "landmark"
  | "organization"
  | "map"
  | "building"
  | "leaf"
  | "gem"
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
      { title: "Visi Misi", description: "Arah dan tujuan desa", href: "/visi-misi", icon: "target" },
      { title: "Sejarah", description: "Asal-usul dan perjalanan desa", href: "/sejarah", icon: "landmark" },
      { title: "Struktur Organisasi Desa", description: "Susunan perangkat desa", href: "/struktur-organisasi", icon: "organization" },
    ],
  },
  {
    heading: "Wilayah",
    items: [
      { title: "Peta Desa", description: "Letak dan batas wilayah", href: "/peta-desa", icon: "map" },
      { title: "Fasilitas Umum", description: "Sarana untuk warga", href: "/fasilitas-umum", icon: "building" },
    ],
  },
  {
    heading: "Potensi Desa",
    items: [
      { title: "Hasil dan Produk Desa", description: "Hasil dan Produk unggulan desa", href: "/produk-desa", icon: "gem" },
    ],
  },
];

const informationItems: MenuItem[] = [
  { title: "Berita Desa", description: "Kabar dan kegiatan", href: "/berita-desa", icon: "news" },
  { title: "Data Desa", description: "Data umum dan kependudukan", href: "/data-desa", icon: "chart" },
];

const informationSections = [{ heading: "Informasi", items: informationItems }];

function Chevron({ desktop = false }: { desktop?: boolean }) {
  return (
    <ChevronRight
      aria-hidden="true"
      className={`ml-1.5 size-4 shrink-0 text-golden-yellow font-black transition-transform duration-200 ${desktop ? "rotate-90 group-hover/dropdown:-rotate-90" : "group-open:rotate-90"}`}
    />
  );
}

function MenuIcon({ name, className = "size-6" }: { name: MenuIconName; className?: string }) {
  const icons: Record<MenuIconName, LucideIcon> = {
    target: Target,
    landmark: Landmark,
    organization: Network,
    map: MapPinned,
    building: Building2,
    leaf: Leaf,
    gem: Gem,
    news: Newspaper,
    chart: BarChart3,
  };
  const Icon = icons[name];
  return <Icon className={className} strokeWidth={2} aria-hidden="true" />;
}

function isCurrentPath(pathname: string, href: string) {
  const normalize = (path: string) => path.replace(/\/$/, "") || "/";
  return normalize(pathname) === normalize(href);
}

function MenuCard({ item, pathname }: { item: MenuItem; pathname: string }) {
  const isActive = isCurrentPath(pathname, item.href);

  return (
    <Link
      href={item.href}
      aria-current={isActive ? "page" : undefined}
      className={`group/card flex items-center gap-2 rounded-xl p-2 transition-colors focus:bg-soft-background hover:bg-soft-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-green ${isActive ? "bg-soft-background" : ""}`}
    >
      <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors group-focus-within/card:bg-dark-green group-focus-within/card:text-golden-yellow group-hover/card:bg-dark-green group-hover/card:text-golden-yellow ${isActive ? "bg-dark-green text-golden-yellow" : "bg-soft-background text-dark-green"}`}>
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
  pathname,
  compact = false,
}: {
  label: string;
  sections: { heading: string; items: MenuItem[] }[];
  pathname: string;
  compact?: boolean;
}) {
  const isActive = sections.some((section) => section.items.some((item) => isCurrentPath(pathname, item.href)));

  return (
    <div className="group/dropdown relative flex self-stretch items-center">
      <span
        className={`flex items-center whitespace-nowrap rounded-lg px-3 py-2 font-semibold transition-colors lg:hover:text-golden-yellow ${isActive ? "text-golden-yellow" : "text-white"}`}
      >
        {label}
        <Chevron desktop />
      </span>
      <div
        className="fixed left-1/2 top-20 z-50 invisible w-[min(72rem,calc(100vw-2rem))] -translate-x-1/2 pt-3 pointer-events-none transition-[visibility] duration-0 delay-200 group-hover/dropdown:visible group-hover/dropdown:pointer-events-auto group-hover/dropdown:delay-0"
      >
        <div className="translate-y-4 rounded-3xl border border-dark-green/10 bg-white p-4 opacity-0 shadow-xl transition-[opacity,translate] duration-200 ease-out group-hover/dropdown:translate-y-0 group-hover/dropdown:opacity-100">
          {compact ? (
            <div className="grid grid-cols-2 divide-x divide-gray-100">
              {sections.flatMap((section) => section.items).map((item) => (
                <div key={item.title} className="px-2">
                  <MenuCard item={item} pathname={pathname} />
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
                      <MenuCard key={item.title} item={item} pathname={pathname} />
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

export default function Nav({ transparentOnTop = false,}: {transparentOnTop?: boolean;}) {
  const pathname = usePathname();
  const isProfilePage = profileSections.some((section) => section.items.some((item) => isCurrentPath(pathname, item.href)));
  const isInformationPage = informationItems.some((item) => isCurrentPath(pathname, item.href));
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSectionOverride, setMobileSectionOverride] = useState<{
    pathname: string;
    section: "profile" | "information" | null;
  } | null>(null);
  const expandedMobileSection = mobileSectionOverride?.pathname === pathname
    ? mobileSectionOverride.section
    : isProfilePage
      ? "profile"
      : isInformationPage
        ? "information"
        : null;
  const isTransparent = transparentOnTop && !isScrolled;

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-100 w-full font-poppins transition-colors duration-300 ${
        isTransparent
          ? "bg-dark-green/95 shadow-lg backdrop-blur-sm lg:bg-transparent lg:shadow-none lg:backdrop-blur-none"
          : "bg-dark-green/95 shadow-lg backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex min-h-20 max-w-screen-2xl items-center justify-between gap-12 px-4 sm:mx-10 sm:px-8 lg:px-12 font-poppins "
      >
          <Link
            href="/"
            aria-label="Beranda Desa Cibinong"
            className="flex items-center shrink-0 gap-1.5 text-white"
          >
            <Image
              src={logo}
              alt="Logo Desa Cibinong"
              width={64}
              height={64}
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

        <div className="hidden w-full max-w-[26rem] flex-1 self-stretch items-center justify-between lg:flex">
          <Link
            href="/"
            aria-current={isCurrentPath(pathname, "/") ? "page" : undefined}
            className={`whitespace-nowrap rounded-lg px-3 py-2 font-semibold transition-colors focus:text-golden-yellow lg:hover:text-golden-yellow ${isCurrentPath(pathname, "/") ? "text-golden-yellow" : "text-white"}`}
          >
            Beranda
          </Link>
          <Dropdown label="Profil Desa" sections={profileSections} pathname={pathname} />
          <Dropdown label="Informasi" sections={informationSections} pathname={pathname} compact />
          <Link
            href="/aduan"
            aria-current={isCurrentPath(pathname, "/aduan") ? "page" : undefined}
            className={`whitespace-nowrap rounded-lg px-3 py-2 font-semibold transition-colors focus:text-golden-yellow lg:hover:text-golden-yellow ${isCurrentPath(pathname, "/aduan") ? "text-golden-yellow" : "text-white"}`}
          >
            Aduan
          </Link>
        </div>

        <button
          type="button"
          aria-label="Buka menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMobileMenuOpen(true)}
          className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 text-white lg:hidden"
        >
            <Menu />
        </button>

        {isMobileMenuOpen && (
          <>
            <button
              type="button"
              aria-label="Tutup menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            />
            <aside
              id="mobile-navigation"
              aria-label="Menu navigasi"
              className="fixed inset-y-0 left-0 z-50 flex h-dvh w-[min(19rem,85vw)] flex-col overflow-y-auto bg-white text-dark-green shadow-2xl lg:hidden"
            >
              <div className="flex min-h-16 items-center justify-between border-b border-gray-100 px-4">
                <div className="flex items-center gap-2">
                  <Image
                    src={logo}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 object-contain"
                  />
                  <span className="text-sm font-extrabold">Desa Cibinong</span>
                </div>
                <button
                  type="button"
                  aria-label="Tutup menu"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex size-9 items-center justify-center rounded-full text-gray-500 focus:bg-soft-background focus:text-dark-green"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Navigasi mobile" className="flex flex-col gap-1 px-4 py-3 text-sm font-semibold">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={isCurrentPath(pathname, "/") ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 focus:bg-soft-background ${isCurrentPath(pathname, "/") ? "bg-green-100 text-primary-green" : "text-dark-green"}`}
                >
                  Beranda
                </Link>
                <details
                  className="group rounded-lg"
                  open={expandedMobileSection === "profile"}
                >
                  <summary
                    onClick={(event) => {
                      event.preventDefault();
                      setMobileSectionOverride({
                        pathname,
                        section: expandedMobileSection === "profile" ? null : "profile",
                      });
                    }}
                    className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2.5 focus:bg-soft-background [&::-webkit-details-marker]:hidden"
                  >
                    Profil Desa <Chevron />
                  </summary>
                  <div className="flex flex-col pl-3">
                    {profileSections.map((section) => (
                      <section key={section.heading} className="py-1">
                        <h2 className="px-2 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-gray-400">
                          {section.heading}
                        </h2>
                        {section.items.map((item) => (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                            className={`flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-medium focus:bg-soft-background ${isCurrentPath(pathname, item.href) ? "bg-green-100 text-primary-green" : "text-dark-green"}`}
                          >
                            <MenuIcon name={item.icon} className="size-4 shrink-0" />
                            {item.title}
                          </Link>
                        ))}
                      </section>
                    ))}
                  </div>
                </details>
                <details
                  className="group rounded-lg"
                  open={expandedMobileSection === "information"}
                >
                  <summary
                    onClick={(event) => {
                      event.preventDefault();
                      setMobileSectionOverride({
                        pathname,
                        section: expandedMobileSection === "information" ? null : "information",
                      });
                    }}
                    className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2.5 focus:bg-soft-background [&::-webkit-details-marker]:hidden"
                  >
                    Informasi <Chevron />
                  </summary>
                  <div className="flex flex-col pl-3">
                    {informationItems.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                        className={`flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-medium focus:bg-soft-background ${isCurrentPath(pathname, item.href) ? "bg-green-100 text-primary-green" : "text-dark-green"}`}
                      >
                        <MenuIcon name={item.icon} className="size-4 shrink-0" />
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </details>
                <Link
                  href="/aduan"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={isCurrentPath(pathname, "/aduan") ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 focus:bg-soft-background ${isCurrentPath(pathname, "/aduan") ? "bg-green-100 text-primary-green" : "text-dark-green"}`}
                >
                  Aduan
                </Link>
              </nav>
            </aside>
          </>
        )}
      </nav>
    </header>
  );
}
