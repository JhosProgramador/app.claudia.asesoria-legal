import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, MessageCircle } from "lucide-react";
import { useScrollProgress } from "@/hooks/use-parallax";

const WHATSAPP_NUMBER = "15714178522"; // sin + ni espacios
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20informaci%C3%B3n%20sobre%20sus%20servicios%20de%20preparaci%C3%B3n%20de%20documentos%20migratorios.`;

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: "Inicio",      id: "hero" },
    { name: "Servicios",   id: "services" },
    { name: "Sobre Mí",    id: "about" },
    { name: "Testimonios", id: "testimonials" },
    { name: "Recursos",    id: "resources" },
    { name: "FAQ",         id: "faq" },
  ];

  return (
    <>
      {/* Barra de progreso */}
      <div
        className="fixed top-0 left-0 h-1 z-[60] transition-all duration-300"
        style={{
          width: `${scrollProgress}%`,
          background: "linear-gradient(90deg, hsl(221,83%,26%), hsl(43,96%,56%), hsl(221,83%,26%))",
        }}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        } bg-white shadow-md border-b border-gray-100`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollToSection("hero"); }}
              className="flex flex-col leading-tight group"
            >
              <span className="text-lg md:text-xl font-extrabold text-primary tracking-tight group-hover:text-primary/80 transition-colors">
                Trámites sin Frontera
              </span>
              <span className="text-[10px] md:text-xs text-muted-foreground font-medium tracking-wide uppercase">
                Preparación de Documentos Migratorios
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
                  className="relative text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200
                    after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[2px] after:bg-accent
                    after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </a>
              ))}

              {/* WhatsApp CTA */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-white
                  bg-[#25D366] hover:bg-[#1ebe5d] shadow-md hover:shadow-lg
                  transition-all duration-200 hover:scale-105 active:scale-95"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>

              <Button
                onClick={() => scrollToSection("contact")}
                size="sm"
                className="rounded-full px-5 font-semibold bg-primary text-white hover:bg-primary/90
                  shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Contactar
              </Button>
            </div>

            {/* Mobile: WhatsApp icon + hamburger */}
            <div className="lg:hidden flex items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-white
                  bg-[#25D366] hover:bg-[#1ebe5d] transition-all duration-200 shadow"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-foreground hover:bg-secondary transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-400 ease-in-out ${
            isMobileMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white border-t border-gray-100 shadow-lg">
            <div className="container mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
                  className="flex items-center py-3 px-3 rounded-lg text-foreground hover:text-primary
                    hover:bg-secondary font-medium transition-all duration-200 text-sm"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-3 pb-1 space-y-2 border-t border-gray-100 mt-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full font-semibold text-sm text-white
                    bg-[#25D366] hover:bg-[#1ebe5d] transition-colors shadow"
                >
                  <MessageCircle className="h-4 w-4" />
                  Escribir por WhatsApp
                </a>
                <Button
                  onClick={() => scrollToSection("contact")}
                  size="lg"
                  className="w-full rounded-full font-semibold bg-primary text-white hover:bg-primary/90"
                >
                  Ver formulario de contacto
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;