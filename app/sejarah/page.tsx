import Banner from "../components/banner";
import Footer from "../components/footer";
import Nav from "../components/nav";

export default function Sejarah(){
    return(
    <main className="min-h-screen">
        <Nav />
        <Banner sectionTitle="Sejarah" />
    
        <section className="relative z-10 flex w-full flex-col items-center gap-6 bg-soft-background px-4 py-8 sm:px-6">
            <div className="w-full max-w-6xl rounded-3xl bg-white shadow-[0_2px_16px_6px_rgba(0,0,0,0.2)] p-10">
                <div className="flex flex-col items-center">
                    <h2 className="mb-5 text-center font-poppins text-[22px] sm:text-3xl font-bold text-dark-green">
                        Sejarah Desa Cibinong
                    </h2>
                    <div className="bg-golden-yellow h-[2px] w-48 sm:w-94 mb-8 -mt-4 sm:mb-12"/>
                </div>
                <p className="text-justify text-sm sm:text-lg leading-loose text-dark">
                    Desa Cibinong merupakan hasil pemekaran dari Desa Kembangkuning pada tahun
                    1983. Setelah pemekaran, wilayah tersebut terbagi menjadi dua desa, yaitu
                    Desa Kembangkuning sebagai desa induk dan Desa Cibinong sebagai desa
                    pemekaran. Keduanya termasuk dalam wilayah Kecamatan Jatiluhur.
                    <br />
                    <br />
                    Asal-usul nama “Cibinong” memiliki beberapa versi yang berkembang di
                    masyarakat. Versi pertama menyebutkan bahwa nama tersebut berasal dari
                    ungkapan “Cai handap Tangkal Binong” dalam bahasa Sunda, yang berarti “air
                    di bawah pohon binong”. Menurut cerita yang beredar, dahulu kawasan ini
                    merupakan dataran tinggi.
                    <br />
                    <br />
                    Versi lainnya menyebutkan bahwa nama “Cibinong” berkaitan dengan “Tangkal
                    Binong”, yang berarti pohon binong dalam bahasa Sunda. Menurut cerita
                    masyarakat, dahulu kawasan ini masih berupa hutan bambu dan kebun karet.
                    Warga juga menuturkan bahwa hewan liar, termasuk macan, pernah ditemukan di
                    kawasan tersebut.
                </p>
            </div>
        </section>

        <Footer/>
    </main>
    )
}
