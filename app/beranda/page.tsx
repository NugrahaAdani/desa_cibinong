"use client";

import Image from "next/image";
import Nav from "../components/nav";
import Footer from "../components/footer";
import ParallaxBackground from "../components/parallax-background";
import background from "../assets/images/background.webp";

export default function Beranda() {
  return (
    <main className="relative isolate">
      <Nav transparentOnTop />

      <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden">
        <ParallaxBackground>
          <Image
            src={background}
            alt=""
            draggable={false}
            fill
            preload
            unoptimized
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
        </ParallaxBackground>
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
