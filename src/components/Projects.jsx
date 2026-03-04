import { useState } from "react";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Residential", "Commercial", "Hospitality"];

  const projects = [
    {
      title: "The Neutral House",
      location: "Sydney, Australia",
      category: "Residential",
      year: "2024",
      img: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80",
      size: "large",
    },
    {
      title: "Sakura Cafe",
      location: "Singapore",
      category: "Hospitality",
      year: "2024",
      img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80",
      size: "small",
    },
    {
      title: "The Loft Office",
      location: "Kuala Lumpur, Malaysia",
      category: "Commercial",
      year: "2023",
      img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80",
      size: "small",
    },
    {
      title: "Milktea Penthouse",
      location: "Melbourne, Australia",
      category: "Residential",
      year: "2023",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      size: "large",
    },
    {
      title: "Aloewood Spa",
      location: "Singapore",
      category: "Hospitality",
      year: "2023",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80",
      size: "small",
    },
    {
      title: "Chocolate Studio",
      location: "Perth, Australia",
      category: "Commercial",
      year: "2024",
      img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80",
      size: "small",
    },
  ];

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="bg-[#443025] px-12 py-32">

      {/* Header */}
      <div className="flex justify-between items-end mb-16">
        <div>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#AA7F66] mb-4">
            Our Work
          </p>
          <h2 className="font-display text-[5vw] leading-none text-[#F5EDE4]">
            Selected <span className="italic text-[#EC9C9D]">Projects</span>
          </h2>
        </div>

        {/* Filters */}
        <div className="flex gap-6">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 bg-transparent border-none cursor-pointer pb-1
                ${activeFilter === filter
                  ? "text-[#EC9C9D] border-b border-[#EC9C9D]"
                  : "text-[#F5EDE4]/40 hover:text-[#F5EDE4]"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {filtered.map((project, index) => (
          <div
            key={project.title}
            className={`group relative overflow-hidden cursor-pointer
              ${project.size === "large" ? "md:col-span-7" : "md:col-span-5"}
              ${index % 4 === 1 || index % 4 === 2 ? "md:row-span-1" : ""}
            `}
          >
            {/* Image */}
            <div className="relative h-96 overflow-hidden">
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-[#443025]/0 group-hover:bg-[#443025]/70 transition-all duration-500" />

              {/* Content revealed on hover */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="flex justify-between items-start">
                  <span className="font-body text-xs tracking-[0.2em] uppercase text-[#EC9C9D]">
                    {project.category}
                  </span>
                  <span className="font-body text-xs text-[#F5EDE4]/60">
                    {project.year}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-3xl text-[#F5EDE4] mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-[#AA7F66]">
                    {project.location}
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-[#F5EDE4]">
                    <span className="font-body text-xs tracking-[0.2em] uppercase">
                      View Project
                    </span>
                    <span className="w-6 h-px bg-[#F5EDE4]" />
                  </div>
                </div>
              </div>

              {/* Always visible location tag */}
              <div className="absolute bottom-4 left-4 group-hover:opacity-0 transition-opacity duration-300">
                <p className="font-body text-xs tracking-[0.15em] uppercase text-[#F5EDE4]/70">
                  {project.location}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 flex justify-center">
        
         <a href="#contact"
          className="font-body text-xs tracking-[0.2em] uppercase px-10 py-4 border border-[#AA7F66]/40 text-[#F5EDE4] hover:bg-[#F5EDE4] hover:text-[#443025] transition-all duration-300"
        >
          Start Your Project
        </a>
      </div>

    </section>
  );
};

export default Projects;