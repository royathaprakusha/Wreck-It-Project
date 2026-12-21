import { siteConfig } from "../lib/seo";
import { Reveal } from "./Reveal";

const Workflow = () => {
  return (
    <section
      aria-labelledby="workflow-heading"
      className="border-t border-border bg-tertiary/30 py-14 sm:py-20 lg:py-24"
    >
      <div className="container">
        <Reveal>
          <div className="mb-10 max-w-[54ch] sm:mb-12">
            <h2 id="workflow-heading" className="section-title mb-3">
              Alur Kerja Pengerjaan
            </h2>
            <p className="text-muted-foreground">
              Tahapan kerja dari konsultasi awal hingga serah terima dan dukungan purna jual.
            </p>
          </div>
        </Reveal>

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {siteConfig.workflowSteps.map(({ step, title, description }) => (
            <li
              key={step}
              className="flex flex-col border-t border-border pt-5"
            >
              <span className="mb-3 text-xs font-semibold tracking-[0.14em] text-muted-foreground tabular-nums">
                {step}
              </span>
              <h3 className="mb-2 text-lg font-semibold leading-snug text-foreground">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Workflow;
