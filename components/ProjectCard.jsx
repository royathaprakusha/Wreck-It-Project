import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { LineDraw } from "./Reveal";

const ProjectCard = ({ project, headingAs: Heading = "h3" }) => {
  return (
    <article className="group">
      <Link
        href={`/produk/${project.id}`}
        aria-label={`Lihat detail ${project.name}`}
        className="block focus-visible:outline-none"
      >
        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-border bg-muted/45 ring-1 ring-inset ring-black/5 transition-[border-color,transform] duration-300 ease-premium group-hover:border-primary/45 dark:ring-white/5 md:group-hover:-translate-y-0.5 group-focus-visible:ring-2 group-focus-visible:ring-primary">
          <div className="relative h-full w-full p-5 transition-transform duration-500 ease-premium group-hover:scale-[1.03] sm:p-7">
            <Image
              src={project.image}
              width={720}
              height={540}
              loading="lazy"
              decoding="async"
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
              alt={`${project.name} — ${project.category}`}
              className="h-full w-full object-contain"
            />
          </div>

          <span className="absolute bottom-3.5 right-3.5 inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors duration-300 group-hover:border-primary group-hover:text-primary">
            <span>Lihat</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          <LineDraw />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <Heading className="text-lg font-semibold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary sm:text-xl">
              {project.name}
            </Heading>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {project.category}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default ProjectCard;
