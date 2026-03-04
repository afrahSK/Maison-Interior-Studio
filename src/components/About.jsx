const About = () => {
  const values = [
    { num: "01", title: "Vision", desc: "We begin with listening — understanding how you live, work and feel in your space." },
    { num: "02", title: "Design", desc: "Every element is chosen with intention. Nothing is accidental, everything is deliberate." },
    { num: "03", title: "Craft", desc: "We work with the finest artisans and materials to bring your vision to life." },
  ];

  return (
    <section id="about" className="min-h-screen bg-[#443025] px-12 py-32 flex flex-col justify-center">
      
      {/* Header row */}
      <div className="flex justify-between items-start mb-24">
        <div>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#AA7F66] mb-4">
            Who We Are
          </p>
          <h2 className="font-display text-[6vw] leading-none text-[#F5EDE4]">
            Design is not <br />
            <span className="italic text-[#EC9C9D]">decoration,</span> <br />
            it is intention.
          </h2>
        </div>

        {/* Right side paragraph */}
        <div className="max-w-sm flex flex-col justify-end mt-auto pt-16">
          <p className="font-body text-sm leading-relaxed text-[#F5EDE4]/60 mb-6">
            Maison is a boutique interior design studio founded on the belief that great spaces don't just look beautiful — they feel like home from the very first moment.
          </p>
          <p className="font-body text-sm leading-relaxed text-[#F5EDE4]/60">
            With projects across Australia, Singapore and Malaysia, we bring a refined, global sensibility to every space we touch.
          </p>
          
           <a href="#contact"
            className="mt-8 font-body text-xs tracking-[0.2em] uppercase text-[#EC9C9D] flex items-center gap-3 hover:gap-5 transition-all duration-300"
          >
            Work With Us
            <span className="w-8 h-px bg-[#EC9C9D]" />
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-[#F5EDE4]/10 mb-24" />

      {/* Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {values.map((val) => (
          <div key={val.num} className="flex flex-col gap-4">
            <p className="font-body text-xs tracking-[0.3em] text-[#AA7F66]">
              {val.num}
            </p>
            <h3 className="font-display text-3xl text-[#F5EDE4]">
              {val.title}
            </h3>
            <div className="w-8 h-px bg-[#EC9C9D]" />
            <p className="font-body text-sm leading-relaxed text-[#F5EDE4]/50">
              {val.desc}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default About;