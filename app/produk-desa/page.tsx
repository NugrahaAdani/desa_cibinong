"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, PackageOpen, Search, ShoppingCart } from "lucide-react";
import Banner from "../components/banner";
import Footer from "../components/footer";
import Nav from "../components/nav";
import Link from "next/link";

const products = [
  { id: 1, name: "Keripik Nanas", price: "Rp. 15.000" },
  { id: 2, name: "Kopi Robusta Premium", price: "Rp. 30.000" },
  { id: 3, name: "Minuman Cokelat", price: "Rp. 35.000" },
  { id: 4, name: "Keripik Nanas", price: "Rp. 15.000" },
  { id: 5, name: "Kopi Robusta Premium", price: "Rp. 30.000" },
  { id: 6, name: "Minuman Cokelat", price: "Rp. 35.000" },
  { id: 7, name: "Keripik Nanas", price: "Rp. 15.000" },
  { id: 8, name: "Kopi Robusta Premium", price: "Rp. 30.000" },
  { id: 9, name: "Minuman Cokelat", price: "Rp. 35.000" },
  { id: 10, name: "Keripik Nanas", price: "Rp. 15.000" },
  { id: 11, name: "Kopi Robusta Premium", price: "Rp. 30.000" },
  { id: 12, name: "Minuman Cokelat", price: "Rp. 35.000" },
  { id: 13, name: "Minuman Cokelat", price: "Rp. 35.000" },
  { id: 14, name: "Keripik Nanas", price: "Rp. 15.000" },
  { id: 15, name: "Kopi Robusta Premium", price: "Rp. 30.000" },
  { id: 16, name: "Minuman Cokelat", price: "Rp. 35.000" },
];

function displayPrice(price: string) {
  const [currency, amount] = price.split(/\s+/, 2);
  const groups = amount?.split(".") ?? [];
  const digitCount = amount?.replace(/\D/g, "").length ?? 0;

  if (digitCount <= 9) return price;

  return `${currency} ${groups.slice(0, 3).join(".")} ...`;
}

export default function ProdukDesa() {
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(9);
  const productSectionRef = useRef<HTMLElement>(null);
  const shouldScrollAfterPageChange = useRef(false);
  const visibleProducts = useMemo(
    () =>
        products.filter((product) =>
        product.name.toLocaleLowerCase("id").includes(query.trim().toLocaleLowerCase("id")),
      ),
    [query],
  );
  const pageCount = Math.max(1, Math.ceil(visibleProducts.length / pageSize));
  const displayedPage = Math.min(currentPage, pageCount);
  const pageProducts = visibleProducts.slice(
    (displayedPage - 1) * pageSize,
    displayedPage * pageSize,
  );
  const scrollToProducts = () => {
    const sectionTop = productSectionRef.current?.getBoundingClientRect().top ?? 0;
    window.scrollTo({
      top: Math.max(0, window.scrollY + sectionTop - 80),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const mobileBreakpoint = window.matchMedia("(max-width: 639px)");
    const updatePageSize = () => setPageSize(mobileBreakpoint.matches ? 5 : 9);

    updatePageSize();
    mobileBreakpoint.addEventListener("change", updatePageSize);
    return () => mobileBreakpoint.removeEventListener("change", updatePageSize);
  }, []);

  useLayoutEffect(() => {
    if (!shouldScrollAfterPageChange.current) return;

    shouldScrollAfterPageChange.current = false;
    scrollToProducts();
  }, [currentPage]);

  return (
    <main>
      <Nav />
      <Banner sectionTitle="Hasil dan Produk Desa" />

      <section
        ref={productSectionRef}
        className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 lg:px-12"
      >
        <div className="flex flex-col gap-4 sm:mx-15 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-dark-green">
              Potensi Desa
            </span>
            <h1 className="my-2 text-xl font-black tracking-wide text-black sm:text-4xl">
              Produk Unggulan Desa Cibinong
            </h1>
          </div>
          <Link
            href="/produk-desa/ajukan-produk"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-dark-green px-4 py-2.5 font-semibold text-white shadow-[2px_2px_0] shadow-black transition duration-200 ease-in-out hover:-translate-y-0.5 hover:bg-primary-green active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
          >
            Pasarkan Produkmu
            <ShoppingCart aria-hidden="true" className="size-5" />
          </Link>
        </div>

        <label className="mx-auto my-8 flex w-full max-w-lg items-center gap-3 rounded-lg border border-dark-green/15 bg-white px-4 py-3 text-dark-green/55 shadow-sm focus-within:border-primary-green focus-within:ring-2 focus-within:ring-primary-green/15">
          <Search aria-hidden="true" className="size-5 shrink-0" />
          <span className="sr-only">Cari produk</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Cari Produk"
            className="w-full bg-transparent text-base text-text-dark outline-none placeholder:text-gray-500 sm:text-lg"
          />
        </label>

        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pageProducts.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-dark-green/15 bg-white shadow-[0_8px_20px_rgba(7,94,59,0.14)] transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(7,94,59,0.18)]"
              >
                <div
                  aria-label={`Placeholder foto ${product.name}`}
                  className="flex aspect-[1.25] items-center justify-center bg-soft-background"
                >
                  <div className="flex flex-col items-center gap-2 text-dark-green/55">
                    <PackageOpen aria-hidden="true" className="size-12" strokeWidth={1.4} />
                    <span className="text-sm font-medium">Foto produk</span>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-3 p-4 text-dark-green">
                  <div className="min-w-0 flex-1">
                    <h2 className="break-words text-lg font-medium sm:text-xl">{product.name}</h2>
                    <p className="mt-1 text-xl font-bold sm:text-2xl">{displayPrice(product.price)}</p>
                  </div>
                  <button
                    type="button"
                    className="shrink-0 rounded-lg bg-dark-green px-4 py-2 font-semibold text-white shadow-[2px_2px_0] shadow-black transition duration-200 ease-in-out hover:-translate-y-0.5 hover:bg-primary-green active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
                  >
                    Beli
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-10 text-center text-text-dark">
            Produk dengan nama “{query}” tidak ditemukan.
          </p>
        )}

        <nav className="mt-8 flex items-center justify-center gap-3" aria-label="Paginasi produk">
          <button
            type="button"
            aria-label="Halaman sebelumnya"
            disabled={displayedPage === 1}
            onClick={() => {
              shouldScrollAfterPageChange.current = true;
              setCurrentPage((page) => Math.max(1, Math.min(page, pageCount) - 1));
            }}
            className="flex size-10 items-center justify-center rounded-lg border border-dark-green/20 bg-white text-dark-green transition-colors hover:bg-soft-background disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <span className="min-w-20 text-center text-sm font-semibold text-dark-green" aria-live="polite">
            {displayedPage} / {pageCount}
          </span>
          <button
            type="button"
            aria-label="Halaman berikutnya"
            disabled={displayedPage >= pageCount}
            onClick={() => {
              shouldScrollAfterPageChange.current = true;
              setCurrentPage((page) => Math.min(pageCount, Math.min(page, pageCount) + 1));
            }}
            className="flex size-10 items-center justify-center rounded-lg border border-dark-green/20 bg-white text-dark-green transition-colors hover:bg-soft-background disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </nav>
      </section>

      <Footer />
    </main>
  );
}
