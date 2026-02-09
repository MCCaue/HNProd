import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Calendar, Users, Award, Heart } from 'lucide-react';

const stats = [
    { icon: Calendar, value: 500, suffix: '+', label: 'Eventos Realizados' },
    { icon: Heart, value: 98, suffix: '%', label: 'de Satisfação' },
    { icon: Users, value: 50, suffix: '+', label: 'Equipe Especializada' },
    { icon: Award, value: 10, suffix: '+', label: 'Anos de Experiência' },
];

const Counter = ({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const duration = 2000;
        const increment = value / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [isInView, value]);

    return (
        <span className="text-gradient-gold">
            {count}{suffix}
        </span>
    );
};

export const StatsSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="relative py-20 md:py-28 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-secondary/30 to-black" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(51_100%_50%_/_0.05)_0%,_transparent_50%)]" />

            {/* Decorative lines */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

            <div className="relative container mx-auto px-4" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight">
                        Por que escolher a <span className="text-gradient-gold">HN Produções</span>?
                    </h2>
                </motion.div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="text-center group"
                        >
                            <div className="relative inline-flex items-center justify-center w-20 h-20 mb-6">
                                <div className="absolute inset-0 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-500" />
                                <div className="absolute inset-2 rounded-full border border-primary/30 group-hover:border-primary/50 transition-colors duration-500" />
                                <stat.icon className="w-8 h-8 text-primary relative z-10" />
                            </div>

                            <div className="text-4xl md:text-5xl font-black mb-2">
                                <Counter value={stat.value} suffix={stat.suffix} isInView={isInView} />
                            </div>

                            <p className="text-muted-foreground font-medium">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
