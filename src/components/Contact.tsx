import { motion } from "motion/react";
import { MapPin, Phone, MessageSquare, Clock } from "lucide-react";

export default function Contact() {
  const addressLink = "https://gemini.google.com/app/ff89b10519bd660e?utm_source=app_launcher&utm_medium=owned&utm_campaign=base_all";

  return (
    <section id="contacto" className="py-32 bg-white/[0.02] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-gold/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-6 block">Contacto</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-10 leading-tight">¿Hablamos de <span className="text-gold italic underline decoration-gold/20 underline-offset-8">tu estilo</span>?</h2>
            
            <div className="space-y-10">
              {[
                { icon: MapPin, label: "Ubicación", value: "Carrer del Dr. Salvà, 85, 08224 Terrassa, Barcelona.", link: addressLink },
                { icon: Phone, label: "Teléfono", value: "+34 616 10 09 84", link: "tel:+34616100984" },
                { icon: Clock, label: "Horario", value: "Cita previa obligatoria", sub: "Para garantizar la exclusividad y puntualidad." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-8 group"
                >
                  <div className="w-14 h-14 glass-card flex items-center justify-center shrink-0 group-hover:border-gold/50 transition-all duration-500 group-hover:bg-gold/5">
                    <item.icon className="text-gold w-6 h-6 group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div>
                    <h4 className="text-gold uppercase tracking-[0.2em] text-[10px] font-bold mb-2">{item.label}</h4>
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-bone/70 hover:text-gold transition-colors text-lg font-light block">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-bone/70 text-lg font-light">{item.value}</p>
                    )}
                    {item.sub && <p className="text-bone/40 text-sm mt-1 font-light italic">{item.sub}</p>}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(212, 175, 55, 0.2)" }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/34616100984"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-16 inline-flex items-center gap-4 px-12 py-5 bg-gold text-charcoal font-bold uppercase tracking-[0.2em] text-xs hover:bg-gold-light transition-all duration-500 shadow-xl shadow-gold/10"
            >
              <MessageSquare className="w-5 h-5" />
              Pedir Cita por WhatsApp
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="h-[550px] glass-card overflow-hidden relative group"
          >
            <div className="absolute inset-0 bg-charcoal/40 group-hover:bg-charcoal/20 transition-colors duration-700 z-10" />
            
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-12 text-center">
              <div className="w-20 h-20 bg-gold/10 backdrop-blur-md rounded-full flex items-center justify-center mb-8 border border-gold/20 group-hover:scale-110 transition-transform duration-700">
                <MapPin className="w-10 h-10 text-gold" />
              </div>
              <p className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-4">Encuéntranos</p>
              <h3 className="text-3xl font-serif mb-4">Terrassa, Barcelona</h3>
              <p className="text-bone/60 max-w-xs font-light leading-relaxed mb-10">Carrer del Dr. Salvà, 85, 08224</p>
              
              <motion.a 
                whileHover={{ y: -5 }}
                href={addressLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-3 border border-gold/50 text-gold text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold hover:text-charcoal transition-all duration-500"
              >
                Ver Ubicación Exacta
              </motion.a>
            </div>

            <motion.img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop" 
              alt="Map Background"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 10 }}
              className="w-full h-full object-cover grayscale opacity-30"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
