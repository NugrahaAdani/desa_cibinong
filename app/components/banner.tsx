import { preload } from "react-dom";
import background from "../assets/images/background.webp";

type BannerProps = {
  sectionTitle: string;
};

export default function Banner({ sectionTitle }: BannerProps) {
  preload(background.src, { as: "image", fetchPriority: "high" });

  return (
    <section
      className="relative isolate flex min-h-80 sm:min-h-70 items-center justify-center overflow-hidden px-6 pt-20 text-center"
      style={{
        backgroundImage: `url(${background.src})`,
        backgroundAttachment: "fixed",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-dark-green/30"
      />
      <div className="relative z-10 flex flex-col tracking-wide items-center text-white">
        <p
          className="font-poppins text-3xl font-normal leading-tight sm:text-4xl"
          style={{ textShadow: "2px 2px 2px rgba(0, 0, 0, 1)" }}
        >
          {sectionTitle}
        </p>
        <h1
          className="font-poppins text-3xl font-bold tracking-wide leading-tight pt-4 sm:text-5xl"
          style={{ textShadow: "4px 4px 2.5px rgba(0, 0, 0, 0.8)" }}
        >
          Desa Cibinong
        </h1>
      </div>
    </section>
  );
}
