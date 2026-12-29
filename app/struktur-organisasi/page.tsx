import { UserRound } from "lucide-react";
import Image from "next/image";
import Nav from "../components/nav";
import Footer from "../components/footer";
import Banner from "../components/banner";

type Official = {
  position: string;
  name: string;
};

const kepalaDesa: Official = {
  position: "Kepala Desa",
  name: "Handri Surahman",
};

const sekretaris: Official = {
  position: "Sekretaris Desa",
  name: "Warnoto Gondo Suwito",
};

const kaur: Official[] = [
  { position: "Kaur Perencanaan", name: "Refha Marisca" },
  { position: "Kaur Keuangan", name: "Ahmad Bakri" },
  { position: "Kaur TU & Umum", name: "Partini" },
];

const kasi: Official[] = [
  { position: "Kasi Pemerintahan", name: "Rizwan Nurjaman" },
  { position: "Kasi Kesejahteraan", name: "Wendy Pribadi" },
  { position: "Kasi Pelayanan", name: "Sumyati" },
];

const dusun: Official[] = [
  { position: "Kepala Dusun I", name: "Adin Mulyadin" },
  { position: "Kepala Dusun II", name: "Yuyu Wahyudin" },
];

const desktopCards = [
  { ...kepalaDesa, x: 50, y: 20, photo: "/images/kades.jpg" },
  { ...sekretaris, x: 75, y: 220 },
  { ...kasi[0], x: 9, y: 430 },
  { ...kasi[1], x: 25, y: 430 },
  { ...kasi[2], x: 41, y: 430 },
  { ...kaur[0], x: 59, y: 430 },
  { ...kaur[1], x: 75, y: 430 },
  { ...kaur[2], x: 91, y: 430 },
  { ...dusun[0], x: 40, y: 710 },
  { ...dusun[1], x: 60, y: 710 },
];

function OfficialCard({
  position,
  name,
  photo,
  featured = false,
}: Official & { photo?: string; featured?: boolean }) {
  return (
    <article className="flex min-h-[180px] w-[180px] flex-col items-center justify-center rounded-2xl border border-dark-green/20 bg-white px-3 py-4 text-center shadow-[0_7px_18px_rgba(7,94,59,0.12)] transition-transform duration-200 ease-out hover:scale-105">
      {photo ? (
        <Image
          src={photo}
          alt={`Foto ${name}`}
          width={76}
          height={76}
          className="size-[76px] shrink-0 rounded-2xl object-cover object-center"
        />
      ) : (
        <div
          className={`flex size-[76px] shrink-0 items-center justify-center rounded-2xl ${featured ? "bg-dark-green text-golden-yellow" : "bg-soft-background text-dark-green"}`}
        >
          <UserRound aria-hidden="true" className="size-10" strokeWidth={1.7} />
        </div>
      )}
      <p className="mt-3 font-poppins text-sm font-bold leading-snug text-dark-green">
        {name}
      </p>
      <h3 className="mt-1 text-xs font-semibold leading-snug text-primary-green">
        {position}
      </h3>
    </article>
  );
}

function MobileGroup({ title, people }: { title: string; people: Official[] }) {
  return (
    <section className="border-l-2 border-primary-green pl-4">
      <h2 className="mb-3 font-poppins text-xs font-bold uppercase tracking-[0.1em] text-dark-green">
        {title}
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {people.map((person) => (
          <OfficialCard key={person.position} {...person} />
        ))}
      </div>
    </section>
  );
}

export default function Struktur() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Banner sectionTitle="Struktur Organisasi" />

      <section className="overflow-x-auto bg-soft-background px-4 py-4 sm:px-8 lg:px-12">
        <div className="sm:mx-15">
          <span className="uppercase text-xs tracking-widest font-bold text-dark-green">
            Bagan desa
          </span>
          <h1 className="text-black font-black tracking-wide text-xl sm:text-4xl my-2">
            Struktur Organisasi Pemerintahan Desa
          </h1>
        </div>

        <div className="mx-auto max-w-7xl">
          <div className="relative mx-auto hidden h-[920px] w-full xl:block">
            <svg
              aria-hidden="true"
              className="absolute inset-0 size-full"
              viewBox="0 0 1000 920"
              preserveAspectRatio="none"
              fill="none"
            >
              <g
                stroke="var(--primary-green)"
                strokeWidth="2.2"
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
              >
                {/* Kepala Desa menjadi jalur utama untuk Kasi dan Kepala Dusun. */}
                <path d="M500 200 V690 H600 M400 690 H600 M400 690 V710 M600 690 V710" />
                <path d="M500 405 H90 V430 M250 405 V430 M410 405 V430" />
                {/* Kepala Desa terhubung ke Sekretaris, lalu Sekretaris ke tiga Kaur. */}
                <path d="M500 315 H680" />
                <path d="M750 400 V415 M590 415 H910 M590 415 V430 M750 415 V430 M910 415 V430" />
              </g>
            </svg>
            {desktopCards.map((person) => (
              <div
                className="absolute -translate-x-1/2"
                key={`${person.position}-${person.name}`}
                style={{ left: `${person.x}%`, top: person.y }}
              >
                <OfficialCard {...person} />
              </div>
            ))}
          </div>

          <div className="mx-auto grid max-w-3xl gap-7 xl:hidden">
            <div className="mx-auto">
              <OfficialCard
                {...kepalaDesa}
                photo="/images/kades.webp"
                featured
              />
            </div>
            <MobileGroup title="Sekretaris Desa" people={[sekretaris]} />
            <MobileGroup title="Kepala Seksi" people={kasi} />
            <MobileGroup title="Kepala Urusan" people={kaur} />
            <MobileGroup title="Kepala Dusun" people={dusun} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
