import { Button } from "@/components/ui/button";
import { CheckCircle, Award, Clock, Heart } from "lucide-react";
import Raquel from "@/images/la raquel.jpg"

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
                alt="Profesional de inmigración"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Claudia Raquel Carrillo, Paralegal</h3>
                <p className="text-white/90">Especialista en Derecho Migratorio</p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Comprometidos con tu Futuro
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Con más de 4 años de experiencia en derecho migratorio, nuestro equipo ha ayudado a muchas familias a alcanzar sus sueños en Estados Unidos. Entendemos los desafíos que enfrentas y trabajamos incansablemente para brindarte soluciones efectivas.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              No importa cuán complejo sea tu caso, estamos aquí para guiarte en cada paso del proceso con profesionalismo, empatía y dedicación absoluta.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Experiencia Comprobada</h4>
                  <p className="text-muted-foreground">varios casos exitosos en todo tipo de situaciones migratorias</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="h-6 w-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Atención Personalizada</h4>
                  <p className="text-muted-foreground">Cada caso es único y recibe nuestra completa atención individual</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-6 w-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Respuesta Rápida</h4>
                  <p className="text-muted-foreground">Estamos disponibles cuando nos necesitas, respondiendo en 24 horas</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Heart className="h-6 w-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Compromiso Real</h4>
                  <p className="text-muted-foreground">Tu éxito es nuestro éxito, trabajamos por tu bienestar y el de tu familia</p>
                </div>
              </div>
            </div>

            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold px-8 py-6 text-lg shadow-elegant transition-all hover:scale-105"
            >
              Comienza tu Proceso Hoy
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;