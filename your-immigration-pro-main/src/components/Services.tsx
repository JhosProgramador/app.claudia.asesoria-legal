import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, Heart, Shield, Home, Briefcase } from "lucide-react";
import ScrollReveal from "@/components/Scrollreveal";

const services = [
  { icon: FileText, title: "Ajuste de Estatus", description: "Preparación y organización de documentos para tu solicitud de residencia permanente (Green Card), con base en la información que tú me proporcionas." },
  { icon: Users,    title: "Reunificación Familiar", description: "Apoyo en la preparación del paquete de documentos para solicitudes de petición familiar. Tú decides tu trámite, yo organizo tu documentación." },
  { icon: Heart,    title: "Trámites por Matrimonio", description: "Organización de documentos para solicitudes basadas en matrimonio con ciudadanos o residentes. Te acompaño paso a paso en la preparación." },
  { icon: Shield,   title: "DACA y TPS", description: "Preparación de formularios para solicitudes y renovaciones de DACA, TPS y otros programas. Llenamos los formularios con la información que tú me das." },
  { icon: Home,     title: "Ciudadanía (Naturalización)", description: "Preparación del paquete de documentos y formularios para el proceso de naturalización. El cliente decide y firma — yo preparo y organizo." },
  { icon: Briefcase,title: "Permisos de Trabajo", description: "Organización de documentos y formularios para solicitudes de permiso de trabajo (EAD). Trabajamos con la información que tú nos proporcionas." },
];

const Services = () => (
  <section id="services" className="py-20 bg-secondary">
    <div className="container mx-auto px-4">

      <ScrollReveal variant="fade-up">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Nuestros Servicios</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Preparación de documentos para tus solicitudes migratorias — accesible, en español y paso a paso
          </p>
          <p className="text-sm text-muted-foreground mt-3 max-w-xl mx-auto bg-background rounded-lg px-4 py-2 border border-border inline-block">
            ⚖️ Preparamos documentos con base en tu información. No brindamos asesoría legal ni representación ante USCIS o corte.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {services.map((service, i) => (
          <ScrollReveal key={i} variant="scale-up" delay={i * 80}>
            <Card className="h-full border-none shadow-elegant hover:shadow-glow transition-all duration-300 hover:scale-105 bg-card">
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
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Services;