import { Button } from "@/components/ui/button";
import { CheckCircle, Award, Clock, Heart } from "lucide-react";
import Raquel from "@/images/la raquel.jpg";

const About = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Image Side */}
          <div className="animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={Raquel}
                alt="Claudia Raquel Carrillo"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-2xl font-bold mb-1">Claudia Raquel Carrillo</h3>
                <p className="text-white/90">Preparadora de Documentos Migratorios</p>
                <p className="text-white/70 text-sm mt-1">Trámites sin Frontera</p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Comprometida con tu Proceso
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Con más de 4 años de experiencia en preparación de documentos migratorios, he acompañado a muchas familias en sus trámites. He pasado por procesos migratorios yo misma entiendo tu situación y lo que sientes.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Mi trabajo está pensado para quienes no tienen acceso a un abogado. Te ayudo a organizar tu documentación, llenar formularios con la información que tú me proporcionas, y preparar tu paquete siempre en español, siempre paso a paso.
            </p>

            {/* Legal notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8">
              <p className="text-sm text-amber-800 font-medium">
                <strong>Aviso importante:</strong> No soy abogada ni estoy autorizada para brindar asesoría legal. Mis servicios se limitan a la preparación de documentos con base en la información que tú me proporcionas. No represento clientes ante USCIS ni corte.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Experiencia con Procesos Reales</h4>
                  <p className="text-muted-foreground">He acompañado numerosos trámites y solicitudes migratorias exitosamente</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="h-6 w-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Atención Personalizada en Español</h4>
                  <p className="text-muted-foreground">Cada trámite es único te acompaño con atención individual y en tu idioma</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-6 w-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Respuesta Rápida</h4>
                  <p className="text-muted-foreground">Estoy disponible cuando me necesitas, con respuesta en 24 horas</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Heart className="h-6 w-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Lo Entiendo Porque Lo Viví</h4>
                  <p className="text-muted-foreground">He pasado por procesos migratorios, sé lo que se siente y trabajo con empatía real</p>
                </div>
              </div>
            </div>

            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold px-8 py-6 text-lg shadow-elegant transition-all hover:scale-105"
            >
              Comienza tu Trámite Hoy
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;