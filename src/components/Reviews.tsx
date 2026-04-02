import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "Trabaja muy bien, pides hora y sólo está por ti. Súper puntual.",
    author: "Cliente Verificado",
    stars: 5,
    date: "Hace 2 meses"
  },
  {
    text: "Buen profesional y eficiente a un precio competitivo.",
    author: "Cliente Verificado",
    stars: 5,
    date: "Hace 1 mes"
  }
];

export default function Reviews() {
  return (
    <section className="py-32 bg-white/[0.02] relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex gap-2 mb-6"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-gold text-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
            ))}
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-serif text-center mb-4"
          >
            5.0 Estrellas en Google
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold"
          >
            Excelencia reconocida por nuestros clientes
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ y: -5 }}
              className="relative p-12 lg:p-16 glass-card group"
            >
              <Quote className="absolute top-10 left-10 w-16 h-16 text-gold/5 group-hover:text-gold/10 transition-colors duration-500" />
              
              <div className="relative z-10">
                <p className="text-2xl md:text-3xl text-bone/80 leading-relaxed font-serif italic mb-10 group-hover:text-bone transition-colors duration-300">
                  "{review.text}"
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-px bg-gold/30 group-hover:w-16 group-hover:bg-gold transition-all duration-500" />
                    <div>
                      <span className="text-xs uppercase tracking-[0.2em] text-gold font-bold block mb-1">
                        {review.author}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-bone/30 block">
                        {review.date}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <a 
            href="https://www.google.com/maps" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-bone/40 hover:text-gold transition-all duration-300 uppercase tracking-[0.3em] text-[10px] font-bold border-b border-bone/10 hover:border-gold pb-2"
          >
            Leer todas las reseñas en Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  );
}
