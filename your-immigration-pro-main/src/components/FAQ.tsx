import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Cuánto tiempo toma el proceso de inmigración?",
    answer: "El tiempo varía según el tipo de caso. Una residencia por matrimonio puede tomar de 12 a 24 meses, mientras que la ciudadanía usualmente toma de 6 a 12 meses. En tu consulta inicial evaluaremos tu caso específico y te daremos un estimado preciso.",
  },
  {
    question: "¿Puedo obtener ayuda si estoy indocumentado?",
    answer: "Sí, absolutamente. Tenemos experiencia trabajando con personas en diversas situaciones migratorias. Existen múltiples vías legales disponibles dependiendo de tu caso particular. La primera consulta es gratis y confidencial.",
  },
  {
    question: "¿Cuánto cuestan sus servicios?",
    answer: "Nuestros honorarios varían según la complejidad del caso. Ofrecemos precios justos y transparentes sin costos ocultos. Durante la consulta inicial gratuita, te proporcionaremos un presupuesto detallado. También ofrecemos planes de pago flexibles.",
  },
  {
    question: "¿Qué documentos necesito para empezar?",
    answer: "Los documentos necesarios dependen de tu tipo de caso. Generalmente incluyen identificación, prueba de estatus migratorio actual, historial laboral y documentos familiares. Te proporcionaremos una lista detallada durante tu consulta.",
  },
  {
    question: "¿Garantizan la aprobación de mi caso?",
    answer: "Aunque ningún abogado puede garantizar resultados, nuestra tasa de aprobación del 98% habla por sí misma. Evaluamos cuidadosamente cada caso y solo aceptamos aquellos en los que creemos poder lograr un resultado positivo.",
  },
  {
    question: "¿Ofrecen servicios en español?",
    answer: "Sí, todo nuestro equipo es bilingüe (español e inglés). Entendemos la importancia de comunicarnos en tu idioma nativo para asegurar que comprendas completamente cada aspecto de tu caso.",
  },
  {
    question: "¿Qué pasa si mi caso fue negado anteriormente?",
    answer: "Muchos clientes nos encuentran después de una negación. Revisamos exhaustivamente tu caso anterior, identificamos los problemas y desarrollamos una estrategia nueva. En muchos casos, podemos presentar una apelación o una nueva solicitud con mejores resultados.",
  },
  {
    question: "¿Cómo se diferencia una consulta de un paralegal vs un abogado?",
    answer: "Los paralegales trabamos bajo la supervisión de abogados licenciados y podemos asistir en la preparación de documentos y casos. Para casos complejos, trabajamos directamente con nuestro equipo de abogados asociados para garantizar la mejor representación legal.",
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
            Respuestas a las dudas más comunes sobre nuestros servicios de inmigración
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
            Contáctanos para obtener respuestas personalizadas
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;