import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Volume2, Lightbulb, Lamp, LayoutGrid, MonitorPlay, Sparkles } from "lucide-react";

const services = [
  {
    icon: Volume2,
    title: "Sonorização Completa",
    description:
      "Sistemas de som profissional de alta potência para eventos de qualquer porte. Qualidade acústica impecável.",
  },
  {
    icon: Lightbulb,
    title: "Iluminação Cênica",
    description:
      "Iluminação profissional que transforma ambientes e cria atmosferas únicas para cada momento do seu evento.",
  },
  {
    icon: Lamp,
    title: "Iluminação Decorativa",
    description:
      "Lustres, pendentes e efeitos luminosos que adicionam sofisticação e elegância ao seu espaço.",
  },
  {
    icon: LayoutGrid,
    title: "Palco e Estruturas",
    description:
      "Estruturas modernas e seguras, palcos de diversos tamanhos adaptados às necessidades do seu evento.",
  },
  {
    icon: MonitorPlay,
    title: "Painel de LED",
    description:
      "Telões e painéis de LED de alta resolução para exibição de conteúdo visual impactante.",
  },
  {
    icon: Sparkles,
    title: "Pista Paris",
    description:
      "Pista de dança iluminada estilo Paris, o destaque que seu evento precisa para impressionar.",
  },
];

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicos" className="relative py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="container relative z-10 mx-auto px-4" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
            Nossos Serviços
          </span>
          <h2 className="mb-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            Soluções completas para{" "}
            <span className="text-gradient-gold">seu evento</span>
          </h2>
          <p className="text-muted-foreground">
            Oferecemos tudo o que você precisa para criar uma experiência 
            memorável, do som à iluminação.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-premium group relative overflow-hidden p-8 hover-lift"
            >
              {/* Glow Effect on Hover */}
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/0 blur-3xl transition-all duration-500 group-hover:bg-primary/10" />
              
              <div className="relative z-10">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_0_30px_hsl(45_100%_50%/0.3)]">
                  <service.icon className="h-7 w-7" />
                </div>
                
                <h3 className="mb-3 text-xl font-bold transition-colors group-hover:text-primary">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </div>

              {/* Bottom Border Animation */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-gold-glow transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
