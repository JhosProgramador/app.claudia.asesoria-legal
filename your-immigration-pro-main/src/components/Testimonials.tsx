import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Rodríguez",
    case: "Residencia Permanente",
    text: "Después de años viviendo con miedo, finalmente obtuve mi Green Card. El equipo me guió en cada paso y siempre estuvo disponible para responder mis preguntas. ¡Eternamente agradecido!",
    rating: 5,
  },
  {
    name: "Ana Martínez",
    case: "Reunificación Familiar",
    text: "Logré traer a mis padres legalmente a Estados Unidos. El proceso fue largo pero con su ayuda profesional, todo salió perfectamente. Vale la pena cada centavo invertido.",
    rating: 5,
  },
  {
    name: "José Hernández",
    case: "Ciudadanía",
    text: "Hoy soy ciudadano estadounidense gracias a su excelente trabajo. Me prepararon completamente para la entrevista y todos los documentos estaban perfectos. ¡Altamente recomendados!",
    rating: 5,
  },
  {
    name: "María López",
    case: "DACA",
    text: "Renovaron mi DACA sin problemas. Son muy profesionales y me mantuvieron informada todo el tiempo. Definitivamente los recomendaré a mis amigos y familiares.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Historias de Éxito
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Lee lo que nuestros clientes satisfechos tienen que decir sobre nosotros
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="border-none shadow-elegant hover:shadow-glow transition-all duration-300 animate-fade-in-up bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-primary/20" />
                </div>
                
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground text-lg">{testimonial.name}</p>
                  <p className="text-primary text-sm font-medium">{testimonial.case}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-gradient-primary text-white px-8 py-4 rounded-full shadow-glow">
            <p className="text-2xl font-bold">⭐ 4.9/5.0</p>
            <p className="text-sm opacity-90">Basado en reseñas de clientes</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;