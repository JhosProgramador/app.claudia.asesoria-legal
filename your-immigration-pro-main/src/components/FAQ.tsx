import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Qué hace exactamente una preparadora de documentos?",
    answer: "Preparo y organizo formularios migratorios con base en la información que tú me proporcionas. Lleno los formularios, traduzco documentos y armo el paquete completo. No soy abogada, no brindo asesoría legal ni represento clientes ante USCIS o corte — esa decisión y responsabilidad es del cliente.",
  },
  {
    question: "¿Cuánto tiempo toma preparar los documentos?",
    answer: "El tiempo varía según el tipo de trámite y la documentación que tengas disponible. Una vez que me proporcionas toda la información necesaria, coordino contigo los tiempos de entrega. Algunos paquetes pueden estar listos en días; otros más completos pueden tomar una o dos semanas.",
  },
  {
    question: "¿Puedo contactarte si estoy indocumentado?",
    answer: "Sí, absolutamente. Mi servicio está pensado para personas en diversas situaciones. Sin embargo, es importante que sepas que no brindo asesoría legal. Si tienes dudas sobre tu elegibilidad para un trámite, te recomiendo consultar con un abogado de inmigración o una organización acreditada.",
  },
  {
    question: "¿Cuánto cuestan los servicios?",
    answer: "Los honorarios varían según el tipo de trámite y la complejidad de los documentos a preparar. Ofrezco precios justos, accesibles y transparentes sin costos ocultos. Contáctame para obtener una cotización según tu trámite específico.",
  },
  {
    question: "¿Qué documentos necesito para empezar?",
    answer: "Depende del tipo de trámite que tú hayas decidido realizar. Generalmente incluye identificación, documentos de estatus actual, historial laboral y documentos familiares según el caso. Te envío una lista detallada una vez que me cuentes qué solicitud administrativa quieres preparar.",
  },
  {
    question: "¿Ofrecen servicios en español?",
    answer: "Sí, todo mi servicio es en español. Entiendo que la barrera del idioma puede ser un obstáculo enorme, por eso trabajo completamente en español para asegurar que entiendas cada parte de tu documentación.",
  },
  {
    question: "¿Me ayudas si mis documentos fueron rechazados antes?",
    answer: "Puedo ayudarte a revisar los documentos y a reorganizar el paquete. Sin embargo, si hubo una negación formal o estás en un proceso legal, te recomiendo consultar primero con un abogado de inmigración, ya que eso está fuera del alcance de mis servicios.",
  },
  {
    question: "¿Cuál es la diferencia entre una preparadora de documentos y un abogado?",
    answer: "Un abogado puede darte asesoría legal, evaluar tu elegibilidad, representarte ante USCIS y en corte. Yo, como preparadora de documentos, solo puedo llenar formularios con la información que tú me das, traducir documentos, y organizar tu paquete. No evalúo casos, no doy estrategia migratoria, y no te represento. Para decisiones legales, consulta siempre con un abogado.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Respuestas claras sobre mis servicios de preparación de documentos migratorios
          </p>
        </div>

        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-lg px-6 bg-card shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-foreground hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground text-lg mb-4">
            ¿Tienes más preguntas?
          </p>
          <a
            href="#contact"
            className="text-primary font-semibold text-lg hover:text-primary-light transition-colors underline"
          >
            Contáctame para obtener información personalizada
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;