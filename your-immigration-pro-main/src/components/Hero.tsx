import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";
import { useEffect, useState, CSSProperties } from "react";

const WHATSAPP_NUMBER = "15714178522";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20gratuita%20sobre%20mis%20tr%C3%A1mites%20migratorios.`;

const useMountReveal = (delay: number = 0) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return visible;
};

const Hero = () => {
  const titleVisible = useMountReveal(100);
  const subVisible   = useMountReveal(320);
  const btnsVisible  = useMountReveal(540);
  const statsVisible = useMountReveal(720);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const base: CSSProperties = {
    transition: "opacity 700ms cubic-bezier(0.4,0,0.2,1), transform 700ms cubic-bezier(0.4,0,0.2,1)",
    willChange: "opacity, transform",
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-28 md:pt-24"
      style={{
        background:
          "linear-gradient(135deg, hsl(221,83%,20%) 0%, hsl(221,83%,26%) 45%, hsl(221,83%,35%) 100%)",
        
      }}
    >
      {/* Dot pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 18c3.314 0 6 2.686 6 6s-2.686 6-6 6-6-2.686-6-6 2.686-6 6-6' stroke='%23fff' stroke-opacity='.05' stroke-width='2'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient glows */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          top: "20%", left: "20%", width: 480, height: 480,
          background: "radial-gradient(circle, rgba(100,140,255,0.25) 0%, transparent 70%)",
          filter: "blur(48px)",
          animation: "heroGlow 7s ease-in-out infinite",
        }}
      />
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          bottom: "25%", right: "15%", width: 320, height: 320,
          background: "radial-gradient(circle, rgba(251,191,36,0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
          animation: "heroGlow 9s ease-in-out infinite 3s",
        }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">

          <h1
            style={{
              ...base,
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? "none" : "translateY(36px)",
            }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Tus Trámites Migratorios,{" "}
            <span className="text-accent">Paso a Paso</span>
          </h1>

          <p
            style={{
              ...base,
              opacity: subVisible ? 1 : 0,
              transform: subVisible ? "none" : "translateY(28px)",
            }}
            className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl mx-auto px-2"
          >
            Preparación de documentos migratorios en español. Te acompaño en cada paso de tus trámites — accesible, claro y pensado para quienes no tienen acceso a abogado.
          </p>

          <div
            style={{
              ...base,
              opacity: btnsVisible ? 1 : 0,
              transform: btnsVisible ? "none" : "translateY(20px)",
            }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {/* WhatsApp primary CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-lg text-white
                bg-[#25D366] hover:bg-[#1ebe5d] shadow-xl hover:shadow-2xl
                transition-all duration-200 hover:scale-105 active:scale-95 w-full sm:w-auto"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Escríbeme por WhatsApp
            </a>

            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg
                rounded-full shadow-glow transition-all hover:scale-105 hover:shadow-xl w-full sm:w-auto"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Agenda tu Consulta Gratis
            </Button>

          </div>

          <div
            style={{
              ...base,
              opacity: statsVisible ? 1 : 0,
              transform: statsVisible ? "none" : "translateY(20px)",
            }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            {[
              { value: "4+",   label: "Años de Experiencia" },
              { value: "100%", label: "En Español" },
              { value: "✓",    label: "Experiencia con Procesos Reales" },
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl p-6"
                style={{
                  background: "rgba(255,255,255,0.10)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <div className="text-4xl font-bold text-accent mb-2">{stat.value}</div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>

      <style>{`
        @keyframes heroGlow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.1); }
        }
      `}</style>
    </section>
  );
};

export default Hero;