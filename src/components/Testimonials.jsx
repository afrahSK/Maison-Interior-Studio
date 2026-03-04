import { useState } from "react";

const Testimonials = () => {
  const [active, setActive] = useState(0);

  const testimonials = [
    {
      quote: "Maison completely transformed our home. Every room feels intentional, warm and uniquely ours. We've never felt more at home anywhere in the world.",
      name: "Sarah & James Whitfield",
      location: "Sydney, Australia",
      project: "Residential — Full Home",
    },
    {
      quote: "From the first consultation to the final reveal, the process was seamless. Our office now reflects exactly who we are as a brand. Clients notice it immediately.",
      name: "Daniel Teo",
      location: "Singapore",
      project: "Commercial — Office Space",
    },
    {
      quote: "We gave them a blank canvas and a vague mood board. What they delivered was beyond anything we imagined. Our cafe has become a destination in itself.",
      name: "Aisha Rahman",
      location: "Kuala Lumpur, Malaysia",
      project: "Hospitality — Cafe Interior",
    },
    {
      quote: "The attention to detail is unmatched. Every material, every light fixture, every corner was considered. It feels like luxury without being cold.",
      name: "Marcus & Priya Lim",
      location: "Melbourne, Australia",
      project: "Residential — Penthouse",
    },
  ];

  const handlePrev = () => setActive((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const handleNext = () => setActive((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  return (
    <section id="testimonials" className="bg-[#F5EDE4] px-12 py-32 relative overflow-hidden">

      {/* Background watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[15vw] text-[#AA7F66]/5 whitespace-nowrap select-none pointer-events-none">
        LOVE
      </div>

      {/* Header */}
      <div className="mb-20">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-[#AA7F66] mb-4">
          Kind Words
        </p>
        <h2 className="font-display text-[5vw] leading-none text-[#443025]">
          What Our <span className="italic text-[#7F5836]">Clients</span> Say
        </h2>
      </div>

      {/* Testimonial card */}
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Quote mark */}
        <div className="font-display text-9xl text-[#EC9C9D]/30 leading-none mb-4">
          "
        </div>

        {/* Quote text */}
        <p className="font-display text-3xl md:text-4xl leading-relaxed text-[#443025] mb-12 italic">
          {testimonials[active].quote}
        </p>

        {/* Divider */}
        <div className="w-12 h-px bg-[#AA7F66] mb-8" />

        {/* Client info */}
        <div className="flex justify-between items-end">
          <div>
            <p className="font-body text-sm font-medium tracking-[0.1em] text-[#443025]">
              {testimonials[active].name}
            </p>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-[#AA7F66] mt-1">
              {testimonials[active].location}
            </p>
            <p className="font-body text-xs tracking-[0.2em] uppercase text-[#443025]/40 mt-1">
              {testimonials[active].project}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-6">
            <button
              onClick={handlePrev}
              className="w-12 h-12 border border-[#443025]/20 flex items-center justify-center text-[#443025] hover:bg-[#443025] hover:text-[#F5EDE4] transition-all duration-300 bg-transparent cursor-pointer font-body"
            >
              ←
            </button>
            <span className="font-body text-xs tracking-[0.2em] text-[#443025]/40">
              {String(active + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </span>
            <button
              onClick={handleNext}
              className="w-12 h-12 border border-[#443025]/20 flex items-center justify-center text-[#443025] hover:bg-[#443025] hover:text-[#F5EDE4] transition-all duration-300 bg-transparent cursor-pointer font-body"
            >
              →
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-2 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-px transition-all duration-300 bg-transparent border-none cursor-pointer p-0
                ${active === i ? "w-8 bg-[#443025]" : "w-4 bg-[#AA7F66]/40"}`}
              style={{ height: "1px", padding: 0 }}
            />
          ))}
        </div>
      </div>

    </section>
  );
};

export default Testimonials;