import { motion, useScroll, useTransform } from "motion/react";
import { Scissors } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-charcoal/90 backdrop-blur-lg py-4 border-b border-white/10" : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
        >
          <Scissors className="text-gold w-6 h-6" />
          <span className="font-serif text-xl tracking-widest uppercase text-gold">Guillem</span>
        </motion.div>
        
        <div className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.2em] font-bold">
          {["Experiencia", "Servicios", "Contacto"].map((item, i) => (
            <motion.a 
              key={item}
              href={`#${item.toLowerCase()}`} 
              className="relative hover:text-gold transition-colors group"
              whileHover={{ y: -2 }}
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        <motion.a 
          href="https://wa.me/34616100984" 
          target="_blank" 
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05, backgroundColor: "#D4AF37", color: "#121212" }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 border border-gold text-gold transition-all duration-300 text-xs uppercase tracking-widest font-bold"
        >
          Cita Previa
        </motion.a>
      </div>
    </motion.nav>
  );
}
