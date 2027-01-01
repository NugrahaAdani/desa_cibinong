import Banner from "../components/banner";
import Footer from "../components/footer";
import Nav from "../components/nav";

export default function berita(){
    return (
        <main className="min-h-screen">
            <Nav />
            <Banner sectionTitle="Berita Desa" />

            <section className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-8 lg:px-12">
                <div className="mb-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-dark-green">
                        Kabar Desa
                    </span>
                    <h1 className="my-2 text-xl font-black tracking-wide text-black sm:text-4xl">
                        Berita dan Informasi Desa Cibinong
                    </h1>
                    <p className="max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
                        Ikuti kabar terbaru seputar kegiatan, program, dan perkembangan Desa Cibinong.
                    </p>
                </div>
            </section>
            <Footer />
        </main>
    )
}