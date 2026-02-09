import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Heart, Shield, Target, Eye } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Excelência",
    description: "Compromisso com a qualidade em cada projeto",
  },
  {
    icon: Users,
    title: "Experiência",
    description: "Mais de 10 anos transformando eventos",
  },
  {
    icon: Heart,
    title: "Dedicação",
    description: "Paixão por criar momentos únicos",
  },
  {
    icon: Shield,
    title: "Confiança",
    description: "Parceiro seguro para seu evento",
  },
];

const milestones = [
  { year: '2014', title: 'Fundação', description: 'Início das operações com foco em sonorização' },
  { year: '2016', title: 'Expansão', description: 'Inclusão de serviços de iluminação cênica' },
  { year: '2019', title: 'Inovação', description: 'Investimento em painéis de LED e tecnologia' },
  { year: '2022', title: 'Referência', description: 'Reconhecimento como líder regional em eventos' },
  { year: '2024', title: 'Excelência', description: '+500 eventos realizados com sucesso' },
  { year: '2026', title: 'Era Digital', description: 'Presença digital fortalecida e atendimento inteligente' },
];

const values = [
  {
    icon: Target,
    title: 'Missão',
    description: 'Transformar cada evento em uma experiência única e memorável, superando expectativas.',
  },
  {
    icon: Eye,
    title: 'Visão',
    description: 'Ser a referência nacional em produção de eventos de alto padrão.',
  },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sobre" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container relative z-10 mx-auto px-4" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-medium tracking-[0.3em] uppercase mb-4">
            Nossa história
          </span>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl mb-4">
            Sobre a <span className="text-gradient-gold">HN Produções</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full" />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6 mb-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                A <span className="text-primary font-semibold">HN Produções</span> nasceu da paixão por criar
                momentos extraordinários. Há mais de uma década, nos dedicamos a transformar eventos em
                experiências inesquecíveis, combinando tecnologia de ponta com criatividade e atenção aos detalhes.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Combinamos <strong className="text-foreground">tecnologia de ponta</strong>,
                equipamentos modernos e uma equipe apaixonada pelo que faz. Do som à
                iluminação, do palco à pista de LED, cada detalhe é pensado para
                superar expectativas.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nossa equipe de profissionais especializados trabalha incansavelmente para garantir que cada
                projeto seja executado com excelência, desde o planejamento até a realização final.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <value.icon className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-bold text-foreground mb-1">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent" />

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.3 + index * 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                className="relative pl-20 pb-8 last:pb-0"
              >
                <motion.div 
                  className="absolute left-4 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.4 + index * 0.2,
                    type: "spring",
                    stiffness: 200
                  }}
                >
                  <div className="w-3 h-3 rounded-full bg-black" />
                </motion.div>
                <motion.div 
                  className="text-primary font-bold text-lg mb-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.2 }}
                >
                  {milestone.year}
                </motion.div>
                <motion.h4 
                  className="font-bold text-foreground text-xl mb-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.55 + index * 0.2 }}
                >
                  {milestone.title}
                </motion.h4>
                <motion.p 
                  className="text-muted-foreground"
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.2 }}
                >
                  {milestone.description}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.7, 
                delay: 0.5 + index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="card-premium group p-6 text-center"
            >
              <motion.div 
                className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
                initial={{ scale: 0, rotate: -90 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.7 + index * 0.15,
                  type: "spring",
                  stiffness: 200
                }}
              >
                <feature.icon className="h-6 w-6" />
              </motion.div>
              <motion.h3 
                className="mb-2 text-lg font-bold"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.8 + index * 0.15 }}
              >
                {feature.title}
              </motion.h3>
              <motion.p 
                className="text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.85 + index * 0.15 }}
              >
                {feature.description}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
