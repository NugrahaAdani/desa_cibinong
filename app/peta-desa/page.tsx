import Banner from "../components/banner";
import Footer from "../components/footer";
import Nav from "../components/nav";
import MapLoader from "./map-loader";

export default function PetaDesa(){
    return(
        <main className="min-h-screen">
            <Nav />
            <Banner sectionTitle="Wilayah" />
                
            <section className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-8 lg:px-12">
                <div className="mb-6">
                    <span className="uppercase text-xs tracking-widest font-bold text-dark-green">
                        panduan desa
                    </span> 
                    <h1 className="text-black font-black tracking-wide text-[22px] sm:text-4xl my-2">
                        Jelajahi Cibinong Melalui Peta
                    </h1>
                    <p className="text-[13px] leading-relaxed sm:text-lg text-justify tracking-wide">
                        Ingin menemukan lokasi penting di Desa Cibinong? Jelajahi peta untuk melihat berbagai fasilitas, tempat layanan, usaha masyarakat, dan destinasi menarik yang ada di desa kami.
                    </p>
                </div>
                <MapLoader />
            </section>

            <Footer />
        </main>
    )
}
