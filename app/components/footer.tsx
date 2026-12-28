import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";
import logo from "@/app/assets/images/logo.webp";

const socialChannels = [
  { name: "Instagram", Icon: SiInstagram },
  { name: "Facebook", Icon: SiFacebook },
  { name: "YouTube", Icon: SiYoutube },
];

const copyrightYear = 2026;

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#003b28] text-white">
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-10 px-6 py-12 sm:px-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-14 lg:px-16 lg:py-16">
        <section aria-labelledby="footer-government" className="flex items-start gap-5">
          <Image
            src={logo}
            alt="Lambang Desa Cibinong"
            draggable={false}
            width={80}
            height={96}
            className="h-20 w-16 shrink-0 object-contain"
          />
          <div>
            <h2 id="footer-government" className="mb-4 text-lg font-bold">
              Pemerintah Desa Cibinong
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-white/85">
              Desa Cibinong, Kec. Jatiluhur, Kabupaten Purwakarta, Jawa Barat 41152
            </p>
          </div>
        </section>

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="mb-4 text-lg font-bold">
            Hubungi Kami
          </h2>
          <ul className="space-y-3 text-white/85 text-sm">
            <li className="flex items-center gap-3">
              <Phone className="size-5 shrink-0" aria-hidden="true" />
              <span>08xx-xxxx-xxxx</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-5 shrink-0" aria-hidden="true" />
              <span>email@desacibinong.id</span>
            </li>
          </ul>
        </section>

        <section aria-labelledby="footer-social">
          <h2 id="footer-social" className="mb-4 text-lg font-bold">
            Media Sosial
          </h2>
          <ul className="flex flex-wrap gap-3">
            {socialChannels.map(({ name, Icon }) => (
              <li
                key={name}
                className="flex items-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-white/90"
              >
                <Icon className="size-5" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="border-t border-white/15 px-6 py-4 text-center text-sm text-white/70">
        © {copyrightYear} Pemerintah Desa Cibinong
      </div>
    </footer>
  );
}
