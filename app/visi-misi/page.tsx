import Nav from "../components/nav";
import Banner from "../components/banner";
import Footer from "../components/footer";

export default function VisiMisi() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Banner sectionTitle="Visi Misi" />

      <section className="relative z-10 flex w-full flex-col items-center gap-8 bg-soft-background px-4 py-8 sm:px-6">
        <div className="w-full max-w-6xl rounded-3xl bg-white p-6 shadow-[0_2px_14px_4px_rgba(0,0,0,0.2)] sm:p-8">
          <div className="flex flex-col items-center">
            <h2 className="mb-5 text-center font-poppins text-3xl font-bold text-dark-green">
                Visi
            </h2>
            <div className="bg-golden-yellow h-[3px] w-22 -mt-5 mb-4"/>
          </div>
          <p className="text-center text-lg leading-relaxed text-text-dark ">
            Desa Cibinong memiliki visi, “Menuju Desa Cibinong Lebih Maju dan
            Berpotensi”, yang diintegrasikan dengan keinginan bersama masyarakat
            desa. Proses penyusunannya dilakukan secara partisipatif, mulai dari
            tingkat dusun/RW sampai tingkat desa.
          </p>
        </div>

        <div className="w-full max-w-6xl rounded-3xl bg-white p-6 shadow-[0_2px_14px_4px_rgba(0,0,0,0.2)] sm:p-8">
          <div className="flex flex-col items-center">
            <h2 className="mb-5 text-center font-poppins text-3xl font-bold text-dark-green">
                Misi
            </h2>
            <div className="bg-golden-yellow h-[3px] w-22 -mt-5 mb-4"/>
          </div>
          <ol className="list-decimal space-y-3 pl-7 text-lg leading-relaxed text-text-dark">
            <li>
              Menyelenggarakan pemerintahan desa yang transparan dan berkualitas
              dengan pelayanan maksimal kepada warga masyarakat.
            </li>
            <li>
              Menciptakan Desa Cibinong yang lebih nyaman dengan meningkatkan
              sarana transportasi melalui pembangunan infrastruktur yang
              berkesinambungan.
            </li>
            <li>
              Menghadirkan keamanan dan ketertiban masyarakat dengan melibatkan
              seluruh warga serta instansi terkait.
            </li>
            <li>
              Bekerja sama dengan seluruh pemangku kepentingan yang berkompeten
              dalam pemberdayaan perekonomian dan kesehatan masyarakat.
            </li>
          </ol>
        </div>
      </section>

      <Footer />
    </main>
  );
}
