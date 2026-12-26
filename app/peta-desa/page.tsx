import Banner from "../components/banner";
import Footer from "../components/footer";
import Nav from "../components/nav";

export default function PetaDesa(){
    return(
        <main className="min-h-screen">
            <Nav />
            <Banner sectionTitle="Wilayah" />
                
            <Footer />
        </main>
    )
}