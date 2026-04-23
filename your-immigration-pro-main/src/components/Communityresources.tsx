import { ExternalLink, Scale, Utensils, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const legalResources = [
  {
    name: "USCIS",
    description: "Lista oficial de proveedores legales confiables del gobierno de EE.UU.",
    url: "https://www.uscis.gov/",
    badge: "Gobierno",
  },
  {
    name: "EOIR – Departamento de Justicia",
    description: "Lista de abogados de inmigración gratuitos o de bajo costo.",
    url: "https://www.justice.gov/eoir",
    badge: "Gobierno",
  },
  {
    name: "Catholic Charities DC",
    description: "Ayuda migratoria económica para inmigrantes en el área de DC.",
    url: "https://www.catholiccharitiesdc.org/",
    badge: "Organización",
  },
  {
    name: "RAICES Texas",
    description: "Apoyo legal a inmigrantes y familias separadas en todo EE.UU.",
    url: "https://raicestexas.org/",
    badge: "Sin fines de lucro",
  },
];

const economicResources = [
  {
    name: "Feeding America",
    description: "Red nacional de bancos de alimentos para familias que necesitan apoyo.",
    url: "https://www.feedingamerica.org",
    badge: "Alimentos",
  },
  {
    name: "211.org",
    description: "Directorio de servicios sociales locales: vivienda, comida, empleo y más.",
    url: "https://www.211.org",
    badge: "Servicios",
  },
  {
    name: "Salvation Army",
    description: "Asistencia de emergencia, alimentos, ropa y apoyo a familias en crisis.",
    url: "https://www.salvationarmyusa.org",
    badge: "Apoyo integral",
  },
];

const ResourceCard = ({
  name,
  description,
  url,
  badge,
}: {
  name: string;
  description: string;
  url: string;
  badge: string;
}) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="group block"
  >
    <Card className="h-full border border-border hover:border-primary/40 shadow-sm hover:shadow-elegant bg-card transition-all duration-300 group-hover:scale-[1.02]">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
            {name}
          </CardTitle>
          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-0.5" />
        </div>
        <Badge variant="secondary" className="w-fit text-xs">
          {badge}
        </Badge>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        <p className="text-xs text-primary mt-2 font-medium truncate">{url.replace(/^https?:\/\//, "")}</p>
      </CardContent>
    </Card>
  </a>
);

const CommunityResources = () => {
  return (
    <section id="resources" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Heart className="h-4 w-4" />
            Recursos gratuitos para ti y tu familia
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Recursos para la Comunidad
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Aquí encontrarás organizaciones y sitios de confianza que ofrecen ayuda legal, alimentaria y de apoyo social — muchos completamente gratuitos.
          </p>
        </div>

        {/* Legal Resources */}
        <div className="max-w-6xl mx-auto mb-12 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-md">
              <Scale className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Ayuda Legal Gratuita o Económica</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {legalResources.map((resource) => (
              <ResourceCard key={resource.name} {...resource} />
            ))}
          </div>
        </div>

        {/* Economic Resources */}
        <div className="max-w-6xl mx-auto animate-fade-in-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-md">
              <Utensils className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Ayuda Económica y Alimentaria</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {economicResources.map((resource) => (
              <ResourceCard key={resource.name} {...resource} />
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="max-w-6xl mx-auto mt-12">
          <p className="text-center text-sm text-muted-foreground bg-background rounded-lg px-6 py-4 border border-border">
            💡 Estos enlaces son externos y pertenecen a organizaciones independientes. Te recomendamos verificar la información directamente en cada sitio web.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CommunityResources;