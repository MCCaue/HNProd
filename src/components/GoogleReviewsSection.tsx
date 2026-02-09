import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, ExternalLink } from "lucide-react";

export const GoogleReviewsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const rating = 4.7;
  const totalReviews = 127;
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary/30" />

      <div className="container relative z-10 mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl"
        >
          <div className="card-premium overflow-hidden">
            <div className="flex flex-col items-center gap-8 p-8 md:flex-row md:justify-between md:p-10">
              {/* Left Side - Rating */}
              <div className="text-center md:text-left">
                <div className="mb-2 flex items-center justify-center gap-2 md:justify-start">
                  <img
                    src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                    alt="Google"
                    className="h-6"
                  />
                  <span className="text-sm font-medium text-muted-foreground">
                    Avaliações
                  </span>
                </div>

                <div className="flex items-center justify-center gap-3 md:justify-start">
                  <span className="text-5xl font-black text-gradient-gold">
                    {rating}
                  </span>
                  <div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-6 w-6 ${i < fullStars
                            ? "fill-primary text-primary"
                            : i === fullStars && hasHalfStar
                              ? "fill-primary/50 text-primary"
                              : "fill-muted text-muted"
                            }`}
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {totalReviews} avaliações
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side - CTA */}
              <div className="text-center md:text-right">
                <p className="mb-4 text-lg font-medium text-foreground">
                  Avaliação média no
                  <br />
                  <span className="text-gradient-gold">Google Meu Negócio</span>
                </p>
                <a
                  href="https://www.google.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-20 cursor-pointer inline-flex items-center gap-3 rounded-xl border-2 border-primary bg-black px-6 py-3 text-base font-bold text-primary transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:shadow-primary/30"
                >
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  Nos avalie no Google
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="flex items-center justify-center gap-2 bg-primary/10 px-4 py-3">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span className="text-sm font-medium text-foreground">
                100% dos clientes recomendam a HN Produções
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
