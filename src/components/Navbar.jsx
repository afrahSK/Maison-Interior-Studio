import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["About", "Services", "Projects", "Testimonials"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-12 transition-all duration-500 ${
        scrolled
          ? "py-4 bg-[#F5EDE4]/90 backdrop-blur-md border-b border-[#AA7F66]/20"
          : "py-7 bg-transparent"
      }`}
    >
      <div className="font-display text-3xl font-semibold tracking-widest text-[#443025]">
        MAISON
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-10 list-none">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="font-body text-xs tracking-[0.2em] uppercase text-[#443025] hover:text-[#AA7F66] transition-colors duration-300"
            >
              {link}
            </a>
          </li>
        ))}

        <li>
          <a
            href="#contact"
            className="font-body text-xs tracking-[0.2em] uppercase px-6 py-3 bg-[#443025] text-[#F5EDE4] hover:bg-[#7F5836] transition-colors duration-300"
          >
            Get In Touch
          </a>
        </li>
      </ul>

      {/* Mobile Hamburger */}
      <div
        className="md:hidden flex flex-col gap-1.5 cursor-pointer z-50"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="w-6 h-px bg-[#443025] block" />
        <span className="w-6 h-px bg-[#443025] block" />
        <span className="w-6 h-px bg-[#443025] block" />
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 bg-[#F5EDE4] flex flex-col justify-center items-center gap-10 z-40">
          <div
            className="absolute top-8 right-12 text-4xl cursor-pointer text-[#443025]"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </div>

          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="font-display text-5xl text-[#443025] no-underline tracking-wide hover:text-[#AA7F66] transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;