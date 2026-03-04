import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const services = [
    "Residential Design",
    "Commercial Interiors",
    "Space Planning",
    "Furniture & Styling",
    "Full Project",
  ];

  return (
    <section id="contact" className="bg-[#443025] px-12 py-32">

      {/* Header */}
      <div className="flex justify-between items-end mb-20">
        <div>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#AA7F66] mb-4">
            Get In Touch
          </p>
          <h2 className="font-display text-[5vw] leading-none text-[#F5EDE4]">
            Let's Build <br />
            <span className="italic text-[#EC9C9D]">Together</span>
          </h2>
        </div>
        <div className="max-w-xs text-right">
          <p className="font-body text-sm leading-relaxed text-[#F5EDE4]/50">
            Ready to transform your space? Tell us about your project and we'll get back to you within 24 hours.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">

        {/* Left — Form */}
        {submitted ? (
          <div className="flex flex-col justify-center">
            <div className="font-display text-6xl text-[#EC9C9D] mb-6">✦</div>
            <h3 className="font-display text-4xl text-[#F5EDE4] mb-4">
              Thank you.
            </h3>
            <p className="font-body text-sm text-[#F5EDE4]/50 leading-relaxed">
              We've received your message and will be in touch within 24 hours. We look forward to creating something beautiful together.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">

            {/* Name + Email */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-body text-xs tracking-[0.2em] uppercase text-[#AA7F66]">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="bg-transparent border-b border-[#F5EDE4]/20 pb-3 font-body text-sm text-[#F5EDE4] placeholder-[#F5EDE4]/20 focus:outline-none focus:border-[#AA7F66] transition-colors duration-300"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-body text-xs tracking-[0.2em] uppercase text-[#AA7F66]">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="bg-transparent border-b border-[#F5EDE4]/20 pb-3 font-body text-sm text-[#F5EDE4] placeholder-[#F5EDE4]/20 focus:outline-none focus:border-[#AA7F66] transition-colors duration-300"
                />
              </div>
            </div>

            {/* Location */}
            <div className="flex flex-col gap-2">
              <label className="font-body text-xs tracking-[0.2em] uppercase text-[#AA7F66]">
                Your Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City, Country"
                className="bg-transparent border-b border-[#F5EDE4]/20 pb-3 font-body text-sm text-[#F5EDE4] placeholder-[#F5EDE4]/20 focus:outline-none focus:border-[#AA7F66] transition-colors duration-300"
              />
            </div>

            {/* Service */}
            <div className="flex flex-col gap-2">
              <label className="font-body text-xs tracking-[0.2em] uppercase text-[#AA7F66]">
                Service Interested In
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="bg-[#443025] border-b border-[#F5EDE4]/20 pb-3 font-body text-sm text-[#F5EDE4]/60 focus:outline-none focus:border-[#AA7F66] transition-colors duration-300 cursor-pointer"
              >
                <option value="" disabled>Select a service</option>
                {services.map((s) => (
                  <option key={s} value={s} className="bg-[#443025]">{s}</option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label className="font-body text-xs tracking-[0.2em] uppercase text-[#AA7F66]">
                Tell Us About Your Project
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Describe your space, goals, timeline..."
                className="bg-transparent border-b border-[#F5EDE4]/20 pb-3 font-body text-sm text-[#F5EDE4] placeholder-[#F5EDE4]/20 focus:outline-none focus:border-[#AA7F66] transition-colors duration-300 resize-none"
              />
            </div>

            <button
              type="submit"
              className="self-start font-body text-xs tracking-[0.2em] uppercase px-10 py-4 bg-[#F5EDE4] text-[#443025] hover:bg-[#EC9C9D] hover:text-[#443025] transition-all duration-300 cursor-pointer border-none"
            >
              Send Message
            </button>

          </form>
        )}

        {/* Right — Info */}
        <div className="flex flex-col justify-between">

          {/* Contact details */}
          <div className="flex flex-col gap-12">
            {[
              { label: "Email", value: "hello@maisonstudio.com" },
              { label: "Phone", value: "+61 400 000 000" },
              { label: "Studio", value: "Sydney, Australia" },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-body text-xs tracking-[0.3em] uppercase text-[#AA7F66] mb-2">
                  {item.label}
                </p>
                <p className="font-display text-2xl text-[#F5EDE4]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Socials */}
          <div className="mt-16">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#AA7F66] mb-6">
              Follow Us
            </p>
            <div className="flex gap-8">
              {["Instagram", "Pinterest", "LinkedIn", "Behance"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="font-body text-xs tracking-[0.2em] uppercase text-[#F5EDE4]/40 hover:text-[#EC9C9D] transition-colors duration-300 no-underline"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;