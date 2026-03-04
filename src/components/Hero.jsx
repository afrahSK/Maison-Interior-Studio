const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-end pb-20 px-12 overflow-hidden bg-[#F5EDE4]">
      
      {/* Background large text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-display text-[#AA7F66]/10 whitespace-nowrap select-none pointer-events-none">
        MAISON
      </div>

      {/* Top right tag */}
      <div className="absolute top-32 right-12 flex flex-col items-end gap-2">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-[#AA7F66]">
          Est. 2024
        </p>
        <p className="font-body text-xs tracking-[0.3em] uppercase text-[#443025]/50">
          Interior Design Studio
        </p>
      </div>

      {/* Left side vertical text */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 font-body text-xs tracking-[0.4em] uppercase text-[#443025]/40">
        Crafting Spaces · Defining Lives
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl">
        
        <h3 className="font-display text-[7vw] leading-none text-[#443025] mb-8">
          Where Every <br />
          <span className="italic text-[#7F5836]">Detail</span> Tells <br />
          Your Story
        </h3>
        <div className="flex items-center gap-8 mt-10">
          
           <a href="#projects"
            className="font-body text-xs tracking-[0.2em] uppercase px-8 py-4 bg-[#443025] text-[#F5EDE4] hover:bg-[#7F5836] transition-colors duration-300"
          >
            View Our Work
          </a>
          
           <a href="#about"
            className="font-body text-xs tracking-[0.2em] uppercase text-[#443025] hover:text-[#AA7F66] transition-colors duration-300 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-[#443025]" />
            Our Story
          </a>
        </div>
      </div>

      {/* Bottom right stats */}
      <div className="absolute bottom-20 right-12 flex gap-12">
        {[
          { num: "150+", label: "Projects Done" },
          { num: "8+", label: "Years Experience" },
          { num: "12", label: "Design Awards" },
        ].map((stat) => (
          <div key={stat.label} className="text-right">
            <p className="font-display text-4xl text-[#443025]">{stat.num}</p>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-[#AA7F66] mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-[#443025]/40">Scroll</p>
        <div className="w-px h-12 bg-[#AA7F66]/40" />
      </div>

    </section>
  );
};

export default Hero;