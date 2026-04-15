import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";

const Hero = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center bg-gradient-to-br from-primary via-primary-light to-primary-dark overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Tu Futuro en Estados Unidos Comienza Aquí
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Asesoría legal especializada en inmigración. Te ayudamos a navegar el complejo sistema migratorio con experiencia, dedicación y resultados comprobados.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg shadow-glow transition-all hover:scale-105 hover:shadow-xl"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Agenda tu Consulta Gratis
            </Button>
            <Button
              onClick={() => window.location.href = "tel:+1234567890"}
              size="lg"
              variant="outline"
              className="border-2 border-white text-blue-950 hover:bg-white hover:text-primary font-semibold px-8 py-6 text-lg transition-all hover:scale-105"
            >
              <Phone className="mr-2 h-5 w-5" />
              Llama Ahora
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 animate-scale-in">
              <div className="text-4xl font-bold text-accent mb-2">4+</div>
              <div className="text-white/80">Años de Experiencia</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 animate-scale-in" style={{ animationDelay: "0.1s" }}>
              <div className="text-4xl font-bold text-accent mb-2">High</div>
              <div className="text-white/80">Casos Exitosos</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 animate-scale-in" style={{ animationDelay: "0.2s" }}>
              <div className="text-4xl font-bold text-accent mb-2">98%</div>
              <div className="text-white/80">Tasa de Aprobación</div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;