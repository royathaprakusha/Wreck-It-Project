import { siteConfig } from "../lib/seo";
import { Reveal } from "./Reveal";

const Testimonials = () => {
  if (!siteConfig.testimonials || siteConfig.testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimoni"
      aria-labelledby="testimonials-heading"
      className="border-t border-border py-14 sm:py-20 lg:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="mb-10 max-w-[54ch] sm:mb-12">
            <h2 id="testimonials-heading" className="section-title mb-3">
              Testimoni Klien
            </h2>
            <p className="text-muted-foreground">
              Tanggapan klien setelah pengerjaan instalasi, perbaikan, atau pengadaan panel.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.testimonials.map((item, idx) => (
            <figure
              key={item.author || idx}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-6"
            >
              <blockquote className="text-sm leading-relaxed text-foreground sm:text-base">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <p className="text-sm font-semibold text-foreground">{item.author}</p>
                {item.role && (
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
