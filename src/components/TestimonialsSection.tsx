import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote, Star, Building2, User } from "lucide-react";

const testimonials = [
  {
    type: 'personal',
    name: "Fernanda Oliveira",
    role: "Noiva - Casamento 2024",
    content:
      "A HN Produções superou todas as expectativas do nosso casamento. A iluminação estava impecável, criando uma atmosfera mágica que todos os convidados comentaram. Profissionais incríveis!",
    rating: 5,
  },
  {
    type: 'corporate',
    name: "Ricardo Santos",
    role: "Diretor - Empresa Tech Solutions",
    content:
      "Contratamos a HN para nosso evento corporativo anual e o resultado foi extraordinário. Som perfeito, iluminação de cinema e atendimento impecável do início ao fim.",
    rating: 5,
  },
  {
    type: 'personal',
    name: "Amanda Costa",
    role: "Organizadora - Festa de 15 anos",
    content:
      "A festa da minha filha foi um sonho realizado! A pista Paris foi o destaque da noite. Todos queriam saber quem tinha feito. Super indico a HN Produções!",
    rating: 5,
  },
  {
    type: 'corporate',
    name: "Carlos Mendes",
    role: "Produtor - Shows e Eventos",
    content:
      "Trabalho com eventos há 15 anos e a HN é, sem dúvida, uma das melhores empresas do mercado. Equipamentos de primeira e equipe extremamente competente.",
    rating: 5,
  },
  {
    type: 'personal',
    name: "Juliana Ferreira",
    role: "Noiva - Casamento 2023",
    content:
      "Desde o primeiro contato até o dia do evento, fomos tratados com muito carinho e profissionalismo. A decoração com iluminação ficou perfeita! Recomendo de olhos fechados.",
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="depoimentos" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(51_100%_50%_/_0.05)_0%,_transparent_60%)]" />

      <div className="container relative z-10 mx-auto px-4" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
            Depoimentos
          </span>
          <h2 className="mb-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            O que nossos <span className="text-gradient-gold">clientes</span> dizem
          </h2>
          <p className="text-muted-foreground">
            A satisfação dos nossos clientes é nossa maior conquista
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto max-w-4xl"
        >
          <div className="relative">
            {/* Main Testimonial Card */}
            <div className="card-premium relative overflow-hidden p-8 md:p-12">
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                  <Quote className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>

              <div className="relative z-10 pt-8">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="mb-8 text-lg leading-relaxed text-foreground md:text-xl italic">
                    "{currentTestimonial.content}"
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
                      {currentTestimonial.type === 'corporate' ? (
                        <Building2 className="w-6 h-6 text-primary" />
                      ) : (
                        <User className="w-6 h-6 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-foreground">
                        {currentTestimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {currentTestimonial.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Navigation - positioned inside card */}
              <div className="absolute bottom-8 right-8 flex gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-12 h-12 rounded-full border border-border hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all duration-300"
                  aria-label="Anterior"
                >
                  <ChevronLeft className="w-5 h-5 text-foreground" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-12 h-12 rounded-full border border-border hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all duration-300"
                  aria-label="Próximo"
                >
                  <ChevronRight className="w-5 h-5 text-foreground" />
                </button>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(index);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
