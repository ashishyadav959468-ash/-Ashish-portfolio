import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-slate-950/90 backdrop-blur-xl border-b border-slate-800 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto h-20 px-6 flex justify-between items-center">

        {/* Logo */}
        <a href="#home" className="text-3xl font-extrabold">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Ashish
          </span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`relative transition-all duration-300 group ${
                  active === link.href.substring(1)
                    ? "text-cyan-400"
                    : "text-white hover:text-cyan-400"
                }`}
              >
                {link.name}

                <span
                  className={`absolute left-0 -bottom-2 h-0.5 bg-cyan-400 transition-all duration-300 ${
                    active === link.href.substring(1)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Resume */}
        <a
          href="/resume.pdf"
          className="hidden md:block bg-cyan-500 hover:bg-cyan-600 px-6 py-2.5 rounded-lg text-white font-semibold transition duration-300"
        >
          Resume
        </a>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-white"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">
          <ul className="flex flex-col text-center py-6">

            {navLinks.map((link) => (
              <li key={link.name} className="py-3">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white hover:text-cyan-400 transition"
                >
                  {link.name}
                </a>
              </li>
            ))}

            <li className="mt-4">
              <a
                href="/resume.pdf"
                className="inline-block bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold"
              >
                Download Resume
              </a>
            </li>

          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;