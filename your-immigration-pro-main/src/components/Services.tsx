import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, Heart, Shield, Home, Briefcase } from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Ajuste de Estatus",
    description: "Te ayudamos a obtener tu residencia permanente (Green Card) a través de diferentes vías legales disponibles.",
  },
  {
    icon: Users,
    title: "Reunificación Familiar",
    description: "Facilitamos el proceso para reunir a tu familia en Estados Unidos de manera legal y permanente.",
  },
  {
    icon: Heart,
    title: "Casos Matrimoniales",
    description: "Asesoría completa para peticiones basadas en matrimonio con ciudadanos o residentes estadounidenses.",
  },
  {
    icon: Shield,
    title: "DACA y TPS",
    description: "Asistencia con solicitudes y renovaciones de DACA, TPS y otros programas de protección temporal.",
  },
  {
    icon: Home,
    title: "Ciudadanía",
    description: "Te guiamos en el proceso de naturalización para convertirte en ciudadano estadounidense.",
  },
  {
    icon: Briefcase,
    title: "Permisos de Trabajo",
    description: "Tramitamos permisos de trabajo y visas laborales para que puedas trabajar legalmente en EE.UU.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos soluciones legales completas para todos tus necesidades de inmigración
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-none shadow-elegant hover:shadow-glow transition-all duration-300 hover:scale-105 animate-fade-in-up bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 shadow-md">
                  <service.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl font-bold text-card-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;