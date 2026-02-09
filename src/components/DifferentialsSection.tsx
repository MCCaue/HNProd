import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { UserCheck, Cpu, CheckCircle, Zap, Shield } from "lucide-react";

const differentials = [
  {
    icon: UserCheck,
    title: "Atendimento Personalizado",
    description:
      "Cada cliente é único. Desenvolvemos soluções sob medida para atender suas necessidades específicas.",
  },
  {
    icon: Cpu,
    title: "Equipamentos Modernos",
    description:
      "Investimos constantemente em tecnologia de ponta para oferecer o melhor em som e iluminação.",
  },
  {
    icon: CheckCircle,
    title: "Execução Impecável",
    description:
      "Nossa equipe experiente garante que cada detalhe seja executado com perfeição.",
  },
  {
    icon: Zap,
    title: "Do Som à Luz",
    description:
      "Experiência completa com todos os serviços integrados. Você não precisa de múltiplos fornecedores.",
  },
  {
    icon: Shield,
    title: "Zero Preocupação",
    description:
      "Cuidamos de tudo para que você aproveite seu evento com tranquilidade total.",
  },
];

export const DifferentialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="diferenciais" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container relative z-10 mx-auto px-4" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
            Por que nos escolher
          </span>
          <h2 className="mb-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            Nossos <span className="text-gradient-gold">Diferenciais</span>
          </h2>
          <p className="text-muted-foreground">
            O que nos torna a escolha certa para o seu evento
          </p>
        </motion.div>

        {/* Differentials List */}
        <div className="mx-auto max-w-4xl space-y-6">
          {differentials.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex items-start gap-6 rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card"
            >
              <div className="flex-shrink-0">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_0_20px_hsl(45_100%_50%/0.3)]">
                  <item.icon className="h-7 w-7" />
                </div>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold transition-colors group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
