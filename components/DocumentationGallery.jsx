import Image from "next/image";

const DocumentationGallery = ({ items = [], heading = "Dokumentasi Pengerjaan" }) => {
  if (!items || items.length === 0) return null;

  const gridClass =
    items.length === 1
      ? "grid-cols-1 max-w-md"
      : items.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className="mt-12 border-t border-border pt-10">
      <h2 className="mb-6 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {heading}
      </h2>
      <div className={`grid gap-6 ${gridClass}`}>
        {items.map((item) => (
          <figure
            key={item.src}
            className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
          >
            <div
              className={`relative w-full overflow-hidden bg-muted/45 ${
                item.portrait ? "aspect-[3/4]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="lazy"
                sizes={
                  items.length === 1
                    ? "(min-width: 640px) 448px, 100vw"
                    : items.length === 2
                    ? "(min-width: 640px) 48vw, 100vw"
                    : "(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
                }
                className="object-cover object-center"
              />
            </div>
            {item.caption && (
              <figcaption className="border-t border-border p-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
};

export default DocumentationGallery;
