import Image from "next/image";
import { Reveal } from "./Reveal";

const clients = [
  { image: "/clients/erp-rm.png", name: "PT.ERPI" },
  { image: "/clients/global-perkasa.jpeg", name: "CV. GLOBAL PERKASA" },
  { image: "/clients/haistar-rm.png", name: "PT. HAISTAR" },
  { image: "/clients/juki.jpeg", name: "PT.JUKI SINGAPORE INDONESIA" },
  { image: "/clients/ojek.png", name: "OTORITAS JASA KEUANGAN" },
  { image: "/clients/stefanie.png", name: "KLINIK STEFANIE" },
];

const Reviews = () => {
  return (
    <section
      aria-labelledby="clients-heading"
      className="border-t border-border py-16 sm:py-20"
    >
      <div className="container">
        <Reveal>
          <div className="mb-8 max-w-[54ch] sm:mb-10">
            <h2 id="clients-heading" className="section-title mb-3">
              Dipercaya Perusahaan dan Instansi
            </h2>
            <p className="text-muted-foreground">
              Sebagian mitra sektor industri, keuangan, dan layanan kesehatan yang telah menggunakan layanan kami.
            </p>
          </div>
        </Reveal>

        <ul className="grid grid-cols-2 border-l border-t border-border sm:grid-cols-3 xl:grid-cols-6">
          {clients.map(({ image, name }) => (
            <li
              className="group flex min-h-32 flex-col items-center justify-center gap-3 border-b border-r border-border bg-card/50 px-3 py-5 text-center transition-colors duration-300 hover:bg-card sm:min-h-36"
              key={name}
            >
              <Image
                src={image}
                width={180}
                height={96}
                loading="eager"
                decoding="async"
                sizes="(min-width: 1280px) 15vw, (min-width: 640px) 28vw, 45vw"
                alt={`Logo ${name}`}
                className="h-14 w-full object-contain opacity-80 grayscale transition-[filter,opacity,transform] duration-300 ease-premium group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
              />
              <span className="text-[0.7rem] font-semibold leading-snug text-muted-foreground sm:text-xs">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Reviews;
