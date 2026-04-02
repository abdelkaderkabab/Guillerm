import { Scissors } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-charcoal">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <Scissors className="text-gold w-5 h-5" />
          <span className="font-serif text-lg tracking-widest uppercase text-gold">Guillem</span>
        </div>
        
        <p className="text-bone/30 text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} Guillem Peluqueros. Todos los derechos reservados.
        </p>

        <div className="flex gap-6 text-bone/40 text-xs uppercase tracking-widest font-bold">
          <a href="#" className="hover:text-gold transition-colors">Aviso Legal</a>
          <a href="#" className="hover:text-gold transition-colors">Privacidad</a>
        </div>
      </div>
    </footer>
  );
}
