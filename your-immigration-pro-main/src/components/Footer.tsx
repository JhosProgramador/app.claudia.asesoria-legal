import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "15714178522";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20informaci%C3%B3n%20sobre%20sus%20servicios%20de%20preparaci%C3%B3n%20de%20documentos%20migratorios.`;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-1">Trámites sin Frontera</h3>
            <p className="text-primary-foreground/60 text-xs mb-3">Preparación de Documentos Migratorios</p>
            <p className="text-primary-foreground/80 mb-4 text-sm">
              Te acompaño paso a paso en tus trámites migratorios — accesible, en español y pensado para quienes no tienen acceso a abogado.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-accent transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-accent transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {[
                { label: "Servicios",     href: "#services" },
                { label: "Cómo Trabajo",  href: "#how-it-works" },
                { label: "Sobre Mí",      href: "#about" },
                { label: "Testimonios",   href: "#testimonials" },
                { label: "Recursos",      href: "#resources" },
                { label: "FAQ",           href: "#faq" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Trámites</h4>
            <ul className="space-y-2">
              {["Ajuste de Estatus","Reunificación Familiar","Naturalización","DACA y TPS","Permisos de Trabajo","Traducción de Documentos"].map((s) => (
                <li key={s} className="text-primary-foreground/80 text-sm">{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80 text-sm">Maryland, EE.UU.</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+15714178522" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                  +1 (571) 417-8522
                </a>
              </li>
              {/* WhatsApp */}
              <li className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 flex-shrink-0" />
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-[#25D366] transition-colors text-sm">
                  WhatsApp: +1 (571) 417-8522
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <a href="mailto:cmedocumentpreparer@gmail.com" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm break-all">
                  cmedocumentpreparer@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} Trámites sin Frontera — Preparación de Documentos Migratorios. Todos los derechos reservados.
          </p>
          <p className="text-primary-foreground/50 text-xs mt-2 max-w-2xl mx-auto">
            ⚖️ No somos abogados ni brindamos asesoría legal. Nuestros servicios se limitan a la preparación de documentos con base en la información proporcionada por el cliente. No representamos clientes ante USCIS ni corte.
          </p>
          <p className="text-primary-foreground/40 text-xs mt-4">
            Hecho con ❤️ por{" "}
            <a
              href="https://www.linkedin.com/in/jorge-carrillo5773a1bb"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground/60 hover:text-accent underline underline-offset-2 transition-colors"
            >
              Jorge Carrillo
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;