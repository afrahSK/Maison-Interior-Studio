const Services = () => {
  const services = [
    {
      num: "01",
      title: "Residential Design",
      desc: "Full home transformations tailored to how you live. From concept to completion, we handle every detail.",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80",
      tags: ["Living Spaces", "Bedrooms", "Kitchens"],
    },
    {
      num: "02",
      title: "Commercial Interiors",
      desc: "Offices, restaurants and retail spaces designed to impress clients and inspire teams.",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
      tags: ["Offices", "Restaurants", "Retail"],
    },
    {
      num: "03",
      title: "Space Planning",
      desc: "Smart layouts that maximise flow, function and feeling — before a single wall is touched.",
      img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
      tags: ["Floor Plans", "3D Layouts", "Consultation"],
    },
    {
      num: "04",
      title: "Furniture & Styling",
      desc: "Curated furniture selection and finishing touches that tie every room together perfectly.",
      img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
      tags: ["Curation", "Sourcing", "Styling"],
    },
  ];

  return (
    <section id="services" className="bg-[#F5EDE4] px-12 py-32">

      {/* Header */}
      <div className="flex justify-between items-end mb-20">
        <div>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#AA7F66] mb-4">
            What We Do
          </p>
          <h2 className="font-display text-[5vw] leading-none text-[#443025]">
            Our <span className="italic text-[#7F5836]">Services</span>
          </h2>
        </div>
        <p className="font-body text-sm text-[#443025]/50 max-w-xs text-right leading-relaxed">
          Every project is unique. Every solution is bespoke. We don't do templates — we do you.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div
            key={service.num}
            className="group relative overflow-hidden cursor-pointer"
          >
            {/* Image */}
            <div className="relative h-80 overflow-hidden">
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-[#443025]/40 group-hover:bg-[#443025]/60 transition-all duration-500" />

              {/* Number */}
              <p className="absolute top-6 left-6 font-body text-xs tracking-[0.3em] text-[#F5EDE4]/60">
                {service.num}
              </p>

              {/* Tags */}
              <div className="absolute top-6 right-6 flex flex-col items-end gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-body text-xs tracking-[0.15em] uppercase text-[#F5EDE4]/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Content below image */}
            <div className="bg-[#F2CF2A]/10 p-8 border-b border-l border-r border-[#AA7F66]/20">
              <h3 className="font-display text-3xl text-[#443025] mb-3">
                {service.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-[#443025]/60">
                {service.desc}
              </p>
              <div className="mt-6 flex items-center gap-3 text-[#7F5836] group-hover:gap-5 transition-all duration-300">
                <span className="font-body text-xs tracking-[0.2em] uppercase">
                  Learn More
                </span>
                <span className="w-6 h-px bg-[#7F5836]" />
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Services;