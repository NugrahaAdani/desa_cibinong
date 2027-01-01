"use client";

import { useState } from "react";
import Banner from "../../components/banner";
import Footer from "../../components/footer";
import Nav from "../../components/nav";

const fieldClassName =
  "w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-base text-text-dark outline-none transition placeholder:text-gray-500 focus:border-dark-green focus:ring-2 focus:ring-dark-green/15";

export default function AjukanProduk() {
  const [hargaProduk, setHargaProduk] = useState("");

  const handleHargaChange = (value: string) => {
    const digits = value.replace(/\D/g, "").replace(/^0+(?=\d)/, "");
    setHargaProduk(digits.replace(/\B(?=(\d{3})+(?!\d))/g, "."));
  };

  return (
    <main>
      <Nav />
      <Banner sectionTitle="Ajukan Produk Anda" />

      <section className="bg-[#f7f8fa] px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="mx-auto w-full max-w-5xl rounded-lg bg-white p-5 sm:p-8 lg:p-9">
          <h2 className="rounded-sm bg-dark-green px-5 py-4 font-poppins text-xl font-bold text-white sm:text-2xl">
            Form Pengajuan Produk
          </h2>

          <form className="mt-8 space-y-6">
            <div>
              <label htmlFor="nama-produk" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                Nama Produk <span className="text-accent-red">*</span>
              </label>
              <input
                id="nama-produk"
                name="namaProduk"
                type="text"
                placeholder="Masukkan nama produk"
                required
                className={fieldClassName}
              />
            </div>

            <div>
              <label htmlFor="deskripsi-produk" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                Deskripsi Produk <span className="text-accent-red">*</span>
              </label>
              <textarea
                id="deskripsi-produk"
                name="deskripsiProduk"
                rows={5}
                placeholder="Jelaskan produk yang diajukan"
                required
                className={`${fieldClassName} resize-y`}
              />
            </div>

            <div>
              <label htmlFor="harga-produk" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                Harga Produk (Rp) <span className="text-accent-red">*</span>
              </label>
              <input
                id="harga-produk"
                name="hargaProduk"
                type="text"
                inputMode="numeric"
                pattern="[0-9.]*"
                value={hargaProduk}
                onChange={(event) => handleHargaChange(event.target.value)}
                placeholder="Contoh: 15.000"
                required
                className={fieldClassName}
              />
            </div>

            <div>
              <label htmlFor="nama-penjual" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                Nama Penjual <span className="text-accent-red">*</span>
              </label>
              <input
                id="nama-penjual"
                name="namaPenjual"
                type="text"
                placeholder="Masukkan nama penjual"
                required
                className={fieldClassName}
              />
            </div>

            <div>
              <label htmlFor="alamat-penjual" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                Alamat <span className="text-accent-red">*</span>
              </label>
              <textarea
                id="alamat-penjual"
                name="alamatPenjual"
                rows={3}
                placeholder="Masukkan alamat penjual"
                required
                className={`${fieldClassName} resize-y`}
              />
            </div>

            <div>
              <label htmlFor="nomor-telepon" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                Nomor Telepon <span className="text-accent-red">*</span>
              </label>
              <input
                id="nomor-telepon"
                name="nomorTelepon"
                type="tel"
                inputMode="tel"
                placeholder="Contoh: 081234567890"
                required
                className={fieldClassName}
              />
            </div>

            <div>
              <label htmlFor="foto-produk" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                Foto Produk <span className="text-accent-red">*</span>
              </label>
              <input
                id="foto-produk"
                name="fotoProduk"
                type="file"
                accept="image/*"
                required
                className={`${fieldClassName} file:mr-4 file:rounded-md file:border-0 file:bg-soft-background file:px-4 file:py-2 file:font-semibold file:text-dark-green`}
              />
              <p className="mt-2 text-sm text-gray-500">Pilih file gambar produk (JPG, PNG, atau format gambar lainnya).</p>
            </div>

            <button
              type="button"
              className="rounded-md bg-dark-green px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-primary-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
            >
              AJUKAN PRODUK
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
