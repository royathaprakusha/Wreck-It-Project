"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import ProjectCard from "./ProjectCard";

const ProdukCatalog = ({ products }) => {
  const categories = [
    "semua produk",
    ...new Set(products.map((item) => item.category)),
  ];
  const [category, setCategory] = useState("semua produk");

  const filteredProducts = products.filter(
    (product) => category === "semua produk" || product.category === category
  );

  return (
    <Tabs value={category} onValueChange={setCategory} className="mb-16">
      <TabsList className="mb-10 flex h-auto w-full flex-wrap justify-start gap-1.5 rounded-lg border border-border bg-card p-1 sm:inline-flex sm:w-auto">
        {categories.map((item) => (
          <TabsTrigger
            className="min-h-[40px] flex-1 rounded-md px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] capitalize data-[state=active]:bg-primary data-[state=active]:text-primary-foreground sm:flex-initial"
            value={item}
            key={item}
          >
            {item}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value={category} className="mt-0">
        <div
          aria-live="polite"
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {filteredProducts.map((project) => (
            <ProjectCard project={project} headingAs="h2" key={project.id} />
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default ProdukCatalog;
