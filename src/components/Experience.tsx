import { motion } from "motion/react";
import { UserCheck, Clock, Award } from "lucide-react";

const features = [
  {
    icon: UserCheck,
    title: "Atención 1 a 1",
    description: "Nunca doblamos citas. Durante tu sesión, el profesional está dedicado exclusivamente a ti, sin interrupciones."
  },
  {
    icon: Clock,
    title: "Puntualidad Total",
    description: "Tu hora es tu hora. Respetamos tu agenda con puntualidad británica para que no pierdas ni un minuto de tu día."
  },
  {
    icon: Award,
    title: "Acabado Profesional",
    description: "Técnicas de autor y productos premium para un resultado impecable que supera tus expectativas."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Experience() {
  return (
    <section id="experiencia" className="py-32 bg-charcoal relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute -left-24 top-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-4 block"
          >
            Filosofía de Trabajo
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-serif mb-8"
          >
            La Experiencia <span className="text-gold italic">Guillem</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px bg-gold mx-auto" 
          />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 lg:gap-12"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass-card p-12 text-center group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-20 h-20 bg-gold/5 rounded-full flex items-center justify-center mx-auto mb-10 group-hover:bg-gold transition-all duration-700 group-hover:rotate-[360deg]">
                <feature.icon className="text-gold w-10 h-10 group-hover:text-charcoal transition-colors duration-700" />
              </div>
              
              <h3 className="text-2xl font-serif mb-6 tracking-wide group-hover:text-gold transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-bone/50 leading-relaxed font-light text-sm md:text-base">
                {feature.description}
              </p>
              
              <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">Excelencia Garantizada</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
