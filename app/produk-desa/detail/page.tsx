import Link from "next/link";
import { ArrowLeft, ChevronRight, Eye, PackageOpen, UserCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import Footer from "@/app/components/footer";
import Nav from "@/app/components/nav";

const otherProducts = [
  { id: 1, name: "Keripik Nanas", price: "Rp 15.000" },
  { id: 2, name: "Kopi Robusta Premium", price: "Rp 30.000" },
  { id: 3, name: "Minuman Cokelat", price: "Rp 35.000" },
  { id: 4, name: "Keripik Nanas", price: "Rp 15.000" },
  { id: 5, name: "Kopi Robusta Premium", price: "Rp 30.000" },
  { id: 6, name: "Minuman Cokelat", price: "Rp 35.000" },
  { id: 7, name: "Keripik Nanas", price: "Rp 15.000" },
  { id: 8, name: "Kopi Robusta Premium", price: "Rp 30.000" },
];

export default function DetailProduk() {
  return (
    <main className="min-h-screen bg-[#f5f6f7]">
      <Nav />

      <section className="mx-auto w-full max-w-7xl px-4 pb-12 pt-24 sm:px-8 sm:pt-28 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-dark-green">
          <Link href="/" className="rounded-sm hover:text-primary-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green">
            Beranda
          </Link>
          <ChevronRight aria-hidden="true" className="size-4 text-gray-400" />
          <Link href="/produk-desa" className="rounded-sm hover:text-primary-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green">
            Belanja
          </Link>
          <ChevronRight aria-hidden="true" className="size-4 text-gray-400" />
          <span aria-current="page" className="font-bold text-text-dark">Bayam Hidroponik</span>
        </nav>

        <article className="grid gap-6 rounded-3xl border border-dark-green/15 bg-white p-5 shadow-sm sm:p-7 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.5fr)] lg:gap-9 lg:p-8">
          <div
            role="img"
            aria-label="Foto Bayam Hidroponik belum tersedia"
            className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-soft-background text-dark-green/50 lg:aspect-auto lg:min-h-[26rem]"
          >
            <div className="flex flex-col items-center gap-3">
              <PackageOpen aria-hidden="true" className="size-16" strokeWidth={1.3} />
              <span className="text-sm font-medium">Foto produk</span>
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <h1 className="text-2xl font-black leading-tight text-text-dark sm:text-3xl lg:text-4xl">
              Bayam Hidroponik
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-2 font-semibold text-text-dark">
                <UserCircle aria-hidden="true" className="size-4 text-dark-green" />
                Admin Cibinong
              </span>
              <span aria-hidden="true" className="hidden h-5 border-l border-gray-300 sm:block" />
              <span className="inline-flex items-center gap-1.5 text-gray-500">
                <Eye aria-hidden="true" className="size-4" />
                2x dilihat
              </span>
            </div>

            <div className="my-5 border-t border-gray-200" />

            <p className="text-3xl font-black text-dark-green sm:text-4xl">Rp 1.000</p>

            <div className="mt-5">
              <h2 className="text-sm font-bold text-text-dark">Deskripsi Produk</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-dark sm:text-base">
                Bayam hidroponik, sehat, segar, higienis, dan bebas pestisida.
              </p>
            </div>

            <button
              type="button"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-3xl bg-dark-green px-5 py-3 font-semibold text-white shadow-sm transition duration-200 ease-in-out hover:-translate-y-0.5 hover:bg-primary-green active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
            >
              <SiWhatsapp aria-hidden="true" className="size-5" />
              Hubungi Penjual
            </button>

            <div className="mt-6 flex justify-start border-t border-dashed border-gray-300 pt-4 sm:justify-end">
              <Link
                href="/produk-desa"
                className="inline-flex items-center gap-2 rounded-full bg-soft-background px-4 py-2.5 text-sm font-semibold text-dark-green transition-colors hover:bg-green-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Kembali ke Belanja
              </Link>
            </div>
          </div>
        </article>

        <section className="mt-10" aria-labelledby="produk-lainnya-heading">
          <h2 id="produk-lainnya-heading" className="text-xl font-black text-dark-green sm:text-2xl">
            Produk lainnya
          </h2>
          <div
            className="hide-scrollbar mt-4 overflow-x-auto pb-4 scroll-smooth"
            role="region"
            aria-label="Delapan produk lainnya, geser horizontal untuk melihat semua produk"
            tabIndex={0}
          >
            <div className="flex w-max snap-x snap-mandatory gap-4">
              {otherProducts.map((product) => (
                <article
                  key={product.id}
                  className="w-48 shrink-0 snap-start overflow-hidden rounded-2xl border border-dark-green/15 bg-white shadow-[0_7px_18px_rgba(7,94,59,0.12)] sm:w-52"
                >
                  <div className="flex aspect-[1.25] items-center justify-center bg-soft-background text-dark-green/50">
                    <div className="flex flex-col items-center gap-2">
                      <PackageOpen aria-hidden="true" className="size-10" strokeWidth={1.4} />
                      <span className="text-xs font-medium">Foto produk</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-2 min-h-12 font-semibold leading-snug text-dark-green">
                      {product.name}
                    </h3>
                    <p className="mt-2 font-bold text-primary-green">{product.price}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </section>

      <Footer />
    </main>
  );
}
