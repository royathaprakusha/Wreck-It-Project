import Link from "next/link";
import ProdukCatalog from "../../components/ProdukCatalog";
import projectData from "../../lib/data";
import { getCollectionPageJsonLd } from "../../lib/seo";

const ProdukPage = () => {
  const collectionJsonLd = getCollectionPageJsonLd(projectData);

  return (
    <section
      aria-labelledby="catalog-heading"
      className="min-h-screen py-12 sm:py-16 lg:py-20"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionJsonLd),
        }}
      />
      <div className="container">
        <div className="mb-8 max-w-[54ch] sm:mb-10">
          <h1 id="catalog-heading" className="section-title mb-3">
            Produk Kami
          </h1>
          <p className="text-muted-foreground">
            Pilihan panel listrik Semarang, Kendal, dan Jawa Tengah — mulai dari distribusi daya, kontrol pompa, smart home, hingga penangkal petir. Butuh rekomendasi sesuai beban daya?{" "}
            <Link
              href="/kontak"
              className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Konsultasikan dengan tim kami
            </Link>
            .
          </p>
        </div>

        <ProdukCatalog products={projectData} />
      </div>
    </section>
  );
};

export default ProdukPage;
