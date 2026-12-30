import Banner from "../../components/banner";
import CardProfilLembaga, { type ProfilLembagaMember } from "../../components/card-profil-lembaga";
import Footer from "../../components/footer";
import Nav from "../../components/nav";

const members: ProfilLembagaMember[] = Array.from({ length: 10 }, (_, index) => ({
    id: index + 1,
    name: `Nama Anggota ${index + 1}`,
    position: "Anggota BPD",
}));

export default function Bpd(){
    return(
        <main className="min-h-screen">
            <Nav />
            <Banner sectionTitle="Profil Lembaga Desa" />

            <section className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-8 lg:px-12">
                <div className="sm:mx-15">
                    <span className="uppercase text-xs tracking-widest font-bold text-dark-green">
                        Bagan Lembaga Desa
                    </span>
                    <h1 className="text-black font-black tracking-wide text-xl sm:text-4xl my-2">
                        Badan Permusyawaratan Desa (BPD)
                    </h1>
                    <CardProfilLembaga
                        title="Anggota BPD"
                        members={members}
                        ariaLabel="Daftar anggota BPD, geser horizontal untuk melihat anggota lainnya"
                    />
                </div>
            </section>
            
            <Footer />
        </main>
    )
}
