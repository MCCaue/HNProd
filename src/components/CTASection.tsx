import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "5521995550519";
const WHATSAPP_MESSAGE = "Olá! Gostaria de solicitar um orçamento para meu evento.";

export const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      {/* Glow Effects */}
      <motion.div
        className="absolute left-1/4 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-1/4 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="container relative z-10 mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
            className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary"
          >
            <Sparkles className="h-10 w-10" />
          </motion.div>

          {/* Headline */}
          <h2 className="mb-6 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Pronto para transformar seu evento em algo{" "}
            <span className="text-gradient-gold">inesquecível</span>?
          </h2>

          {/* Subheadline */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Entre em contato agora e receba um orçamento personalizado.
            Nossa equipe está pronta para fazer do seu evento um sucesso.
          </p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button variant="hero" size="xl" className="group" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Falar Agora no WhatsApp
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </motion.div>

          {/* Trust Badge */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 text-sm text-muted-foreground"
          >
            ✓ Resposta rápida &nbsp; ✓ Orçamento sem compromisso &nbsp; ✓ Atendimento personalizado
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
