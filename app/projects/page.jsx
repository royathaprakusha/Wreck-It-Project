"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/tabs";
import ProjectCard from "../../components/ProjectCard";
import projectData from "../../lib/data";

const categories = ["semua produk", ...new Set(projectData.map((item) => item.category))];

const Page = () => {
  const [category, setCategory] = useState("semua produk");
  const filteredProjects = projectData.filter(
    (project) => category === "semua produk" || project.category === category
  );

  return (
    <section aria-labelledby="catalog-heading" className="min-h-screen py-12 sm:py-16 lg:py-20">
      <div className="container">
        <div className="mb-8 max-w-[54ch] sm:mb-10">
          <h1 id="catalog-heading" className="section-title mb-3">
            Produk Kami
          </h1>
          <p className="text-muted-foreground">
            Panel distribusi, kontrol pompa, smart home, dan sistem penangkal petir untuk hunian maupun industri.
          </p>
        </div>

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
              {filteredProjects.map((project) => (
                <ProjectCard project={project} key={project.id} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Page;
