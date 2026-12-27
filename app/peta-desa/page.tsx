import Banner from "../components/banner";
import Footer from "../components/footer";
import Nav from "../components/nav";
import MapLoader from "./map-loader";

export default function PetaDesa(){
    return(
        <main className="min-h-screen">
            <Nav />
            <Banner sectionTitle="Wilayah" />
                
            <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 lg:px-12">
                <MapLoader />
            </section>

            <Footer />
        </main>
    )
}
