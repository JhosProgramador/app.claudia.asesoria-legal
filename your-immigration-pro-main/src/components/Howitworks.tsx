import { ClipboardList, Search, FileEdit, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Tú decides tu trámite",
    description: "El cliente elige qué proceso administrativo desea realizar. Yo no determino qué formulario usar ni evalúo tu elegibilidad — esa decisión es tuya.",
  },
  {
    icon: Search,
    number: "02",
    title: "Recopilamos tu información",
    description: "Me proporcionas los datos e información necesaria. Trabajo únicamente con lo que tú me das, de forma confidencial y en español.",
  },
  {
    icon: FileEdit,
    number: "03",
    title: "Preparo tus formularios",
    description: "Lleno los formularios con la información que me proporcionaste, organizo el paquete de documentos y explico cómo funciona cada formulario.",
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "Tú revisas y firmas",
    description: "Revisas todo el paquete, haces los ajustes que necesites y tú mismo presentas tu solicitud. El proceso es tuyo — yo solo te acompaño.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Cómo Trabajo
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Un proceso claro, transparente y en español — te acompaño paso a paso en la preparación de tus documentos
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in-up">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex gap-5 p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-elegant transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Number + Icon */}
                <div className="flex-shrink-0">
                  <div className="relative w-16 h-16">
                    <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center shadow-md">
                      <step.icon className="h-7 w-7 text-white" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                      {index + 1}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom callout */}
          <div className="mt-12 text-center bg-gradient-primary rounded-2xl p-8 text-white shadow-elegant animate-fade-in">
            <p className="text-2xl font-bold mb-2">¿Listo para empezar?</p>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">
              "Te acompaño paso a paso en tus trámites. Servicios accesibles en español, para personas que no tienen acceso a abogado."
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3 rounded-lg shadow-md transition-all hover:scale-105"
            >
              Contáctame hoy
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;