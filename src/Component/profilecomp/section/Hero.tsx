import { motion } from "framer-motion";
import { Music, ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section id="hero" className="relative min-h-screen w-full flex items-center bg-prime-navy overflow-hidden">
      {/* Background Decor Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-charcoal-slate/20 skew-x-12 transform origin-top-right translate-x-32" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-strong-blue/10 rounded-full blur-3xl" />
      
      <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10 pt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <div className="inline-block px-4 py-1 mb-6 border border-metallic-gold/30 rounded-full bg-metallic-gold/10">
              <span className="text-metallic-gold text-xs font-bold tracking-widest uppercase flex items-center gap-2">
                <Music size={12} /> Premium Music Agency
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-soft-slate leading-tight mb-6">
              Nada Indah <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-metallic-gold to-white">
                Momen Abadi
              </span>
            </h1>
            <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
              Kami menyediakan talenta musik kelas dunia, dari penyanyi solo yang memukau hingga band energik, untuk menyempurnakan setiap detik acara istimewa Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group flex items-center justify-center gap-2 bg-strong-blue text-white px-8 py-4 rounded-sm font-semibold hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-blue-900/30">
                Unduh Aplikasi
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 rounded-sm font-semibold text-soft-slate border border-gray-600 hover:border-metallic-gold hover:text-metallic-gold transition-all duration-300">
                Hubungi Kami
              </button>
            </div>
          </motion.div>

          {/* Abstract Visual / Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block h-[600px]"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-metallic-gold/20 to-strong-blue/20 rounded-2xl transform rotate-3" />
             <div className="absolute inset-0 bg-charcoal-slate rounded-2xl overflow-hidden shadow-2xl border border-white/10 transform -rotate-2 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=800&auto=format&fit=crop" 
                  alt="Live Concert Atmosphere" 
                  className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-prime-navy via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-8 left-8">
                  <p className="text-metallic-gold font-serif text-2xl italic">"Musik adalah jiwa dari setiap perayaan."</p>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
    )
}