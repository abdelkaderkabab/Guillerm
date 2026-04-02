import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
          alt="Barber Shop Interior" 
          className="w-full h-full object-cover opacity-30 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-transparent to-charcoal" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.span 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="inline-block px-5 py-1.5 border border-gold/30 text-gold text-[10px] uppercase tracking-[0.4em] mb-8 rounded-full bg-gold/5 backdrop-blur-sm"
          >
            Terrassa • Peluquería de Autor
          </motion.span>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif mb-10 leading-[0.9] tracking-tighter">
            <motion.span 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Tu tiempo es
            </motion.span>
            <motion.span 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="block italic text-gold-gradient"
            >
              sagrado
            </motion.span>
          </h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-lg md:text-2xl text-bone/60 max-w-3xl mx-auto mb-14 font-light leading-relaxed tracking-wide"
          >
            Atención exclusiva en Terrassa. Sin esperas, sin interrupciones, solo tú y tu estilo en un ambiente de máxima puntualidad.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(212, 175, 55, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/34616100984"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-12 py-5 bg-gold text-charcoal font-bold uppercase tracking-[0.2em] text-xs hover:bg-gold-light transition-all duration-500 shadow-2xl shadow-gold/20"
            >
              Pedir Cita por WhatsApp
            </motion.a>
            <motion.a 
              whileHover={{ x: 5 }}
              href="#experiencia"
              className="text-bone/40 hover:text-gold transition-all duration-300 uppercase tracking-[0.2em] text-[10px] font-bold flex items-center gap-3 group"
            >
              Descubrir Experiencia
              <span className="w-12 h-px bg-bone/20 group-hover:bg-gold transition-all duration-300" />
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] text-bone/20 rotate-90 origin-left translate-x-3 mb-8">Scroll</span>
        <motion.div 
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-gold to-transparent opacity-30"
        />
      </motion.div>
    </section>
  );
}
