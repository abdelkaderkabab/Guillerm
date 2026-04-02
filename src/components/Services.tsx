import { motion } from "motion/react";

const services = [
  {
    title: "Corte de Cabello",
    price: "Desde 18€",
    description: "Corte personalizado adaptado a tu fisonomía y estilo personal.",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop"
  },
  {
    title: "Arreglo de Barba",
    price: "Desde 12€",
    description: "Perfilado, hidratación y cuidado experto para una barba impecable.",
    image: "https://images.unsplash.com/photo-1621605815841-aa897bd43944?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Asesoramiento de Imagen",
    price: "Consultar",
    description: "Estudio detallado para encontrar el look que mejor potencia tu imagen.",
    image: "https://images.unsplash.com/photo-1599351431247-f13b3828e440?q=80&w=1974&auto=format&fit=crop"
  }
];

export default function Services() {
  return (
    <section id="servicios" className="py-32 bg-charcoal relative">
      <div className="absolute right-0 bottom-0 w-1/3 h-1/2 bg-gold/5 blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-4 block">Nuestros Servicios</span>
            <h2 className="text-5xl md:text-6xl font-serif">Artesanía en cada <span className="text-gold italic">detalle</span></h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-bone/50 max-w-md font-light leading-relaxed"
          >
            Combinamos técnicas tradicionales con tendencias modernas para ofrecerte un servicio de peluquería de autor único en Terrassa.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 lg:gap-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-8 glass-card border-none">
                <motion.img 
                  src={service.image} 
                  alt={service.title}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal/40 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Price Tag Overlay */}
                <div className="absolute top-6 right-6 bg-charcoal/80 backdrop-blur-md px-4 py-2 border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <span className="text-gold font-bold text-[10px] uppercase tracking-widest">{service.price}</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-px bg-gold/30 group-hover:w-12 group-hover:bg-gold transition-all duration-500" />
                  <h3 className="text-3xl font-serif tracking-wide group-hover:text-gold transition-colors duration-300">{service.title}</h3>
                </div>
                <p className="text-bone/40 font-light leading-relaxed text-sm lg:text-base group-hover:text-bone/60 transition-colors duration-300">
                  {service.description}
                </p>
                
                <motion.button
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-3 text-gold text-[10px] uppercase tracking-[0.3em] font-bold pt-4"
                >
                  Saber más
                  <span className="text-lg">→</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
