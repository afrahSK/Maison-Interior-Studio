const Footer = () => {
  return (
    <footer className="bg-[#2a1a0e] px-12 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="font-display text-2xl tracking-widest text-[#ffffff]/80">
          MAISON
        </div>

        <p className="font-body text-xs tracking-[0.2em] uppercase text-[#ffffff]/60">
          © 2024 Maison Studio. All rights reserved.
        </p>

        <div className="flex gap-8">
          {["Privacy", "Terms", "Sitemap"].map((link) => (
            <a
              key={link}
              href="#"
              className="font-body text-xs tracking-[0.2em] uppercase text-[#ffffff]/60 hover:text-[#AA7F66] transition-colors duration-300 no-underline"
            >
              {link}
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
};

export default Footer;