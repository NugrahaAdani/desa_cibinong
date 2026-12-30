import Banner from "../components/banner";
import Footer from "../components/footer";
import Nav from "../components/nav";

export default function ProdukDesa(){
    return(
        <main>
            <Nav />
            <Banner sectionTitle="Hasil dan Produk Desa" />

            <section className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-8 lg:px-12">
                <div className="mb-6">
                </div>
            </section>
            
            <Footer />
        </main>
    )
}
