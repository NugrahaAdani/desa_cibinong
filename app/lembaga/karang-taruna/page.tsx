import Banner from "../../components/banner";
import CardProfilLembaga, { type ProfilLembagaMember } from "../../components/card-profil-lembaga";
import Footer from "../../components/footer";
import Nav from "../../components/nav";

const positions = [
    "Ketua Karang Taruna",
    "Wakil Ketua",
    "Sekretaris",
    "Bendahara",
    "Koordinator Pendidikan",
    "Koordinator Usaha",
    "Koordinator Olahraga",
    "Koordinator Humas",
    "Anggota Karang Taruna",
    "Anggota Karang Taruna",
];

const members: ProfilLembagaMember[] = positions.map((position, index) => ({
    id: index + 1,
    name: `Nama Anggota ${index + 1}`,
    position,
}));

export default function KarangTaruna(){
    return(
        <main>
            <Nav />
            <Banner sectionTitle="Profil Lembaga Desa" />

            <section className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-8 lg:px-12">
                <div className="sm:mx-15">
                    <span className="uppercase text-xs tracking-widest font-bold text-dark-green">
                        Bagan Lembaga Desa
                    </span>
                    <h1 className="text-black font-black tracking-wide text-xl sm:text-4xl my-2">
                        Karang Taruna Desa
                    </h1>
                    <CardProfilLembaga title="Pengurus Karang Taruna" members={members} />
                </div>
            </section>
            
            <Footer />
        </main>
    )
}
