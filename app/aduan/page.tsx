import Banner from "../components/banner";
import Footer from "../components/footer";
import Nav from "../components/nav";


export default function Aduan(){
    return (
        <main>
            <Nav />
            <Banner sectionTitle="Pengaduan Masyarakat"/>

            <section className="bg-[#f7f8fa] px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
                <div className="mx-auto w-full max-w-5xl rounded-lg bg-white p-5 sm:p-8 lg:p-9">
                    <h2 className="rounded-sm bg-dark-green px-5 py-4 font-poppins text-xl font-bold text-white sm:text-2xl">
                        Layanan Pengaduan
                    </h2>

                    <form className="mt-8 space-y-6">
                        <div>
                            <label htmlFor="nama" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                                Nama <span className="font-normal text-gray-500">(Opsional)</span>
                            </label>
                            <input
                                id="nama"
                                name="nama"
                                type="text"
                                placeholder="Kosongkan untuk mengirim sebagai Anonim"
                                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-base text-text-dark outline-none transition placeholder:text-gray-500 focus:border-dark-green focus:ring-2 focus:ring-dark-green/15"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                                Email <span className="font-normal text-gray-500">(Opsional)</span>
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-base text-text-dark outline-none transition focus:border-dark-green focus:ring-2 focus:ring-dark-green/15"
                            />
                        </div>

                        <div>
                            <label htmlFor="subjek" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                                Subjek Pengaduan <span className="text-accent-red">*</span>
                            </label>
                            <input
                                id="subjek"
                                name="subjek"
                                type="text"
                                required
                                className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-base text-text-dark outline-none transition focus:border-dark-green focus:ring-2 focus:ring-dark-green/15"
                            />
                        </div>

                        <div>
                            <label htmlFor="isi" className="mb-2 block text-base font-semibold text-text-dark sm:text-lg">
                                Isi Pengaduan <span className="text-accent-red">*</span>
                            </label>
                            <textarea
                                id="isi"
                                name="isi"
                                rows={6}
                                required
                                className="w-full resize-y rounded-md border border-gray-300 bg-white px-4 py-3 text-base text-text-dark outline-none transition focus:border-dark-green focus:ring-2 focus:ring-dark-green/15"
                            />
                        </div>

                        <button
                            type="button"
                            className="rounded-md bg-dark-green px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-primary-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
                        >
                            KIRIM PENGADUAN
                        </button>
                    </form>
                </div>
            </section>

            <Footer />
        </main>
    )
}
