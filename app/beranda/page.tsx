"use client";

import Image from "next/image";
import { useState } from "react";
import Nav from "../components/nav";
import Footer from "../components/footer";
import background from "../assets/images/background.webp";

export default function Beranda() {
  const [isBackgroundLoaded, setIsBackgroundLoaded] = useState(false);

  return (
    <main className="relative isolate">
      <div className="fixed inset-0 z-0">
        <Image
          src={background}
          alt=""
          fill
          preload
          fetchPriority="high"
          onLoad={() => setIsBackgroundLoaded(true)}
          onError={() => setIsBackgroundLoaded(true)}
          sizes="100vw"
          className="z-0 object-cover"
        />
        <div className="absolute inset-0 bg-dark-green/30" />
      </div>

      {!isBackgroundLoaded && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-dark-green text-white"
        >
          Memuat halaman...
        </div>
      )}

      <section className="relative flex min-h-screen items-center justify-center">
        <Nav transparentOnTop />
        <div className="relative z-10 flex max-w-4xl flex-col items-center gap-5 px-6 text-center">
          <h1
            className="font-poppins text-2xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
            style={{ textShadow: "4px 4px 2.5px rgba(0, 0, 0, 0.8)" }}
          >
            Selamat Datang di Website Resmi Desa Cibinong Purwakarta
          </h1>
          <p
            className="max-w-2xl text-sm font-bold leading-relaxed text-white"
            style={{ textShadow: "2px 2px 2px rgba(0, 0, 0, 1)" }}
          >
            Portal informasi resmi Pemerintahan Desa Cibinong Purwakarta.
          </p>
        </div>
      </section>

      <section className="relative z-10 min-h-screen bg-white px-6 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-poppins text-3xl font-bold text-dark-green sm:text-4xl">
            Informasi Desa Cibinong
          </h2>
        </div>
      </section>

      <Footer />
    </main>
  );
}
