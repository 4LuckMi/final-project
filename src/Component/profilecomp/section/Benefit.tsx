import { motion } from "framer-motion";
import { BENEFITS } from "../../../data/profileComp";

export default function Benefit() {
    const Variants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    }

    const itemVarians = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    }
    return (
         <section id="benefits" className="py-24 bg-soft-slate relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-strong-blue font-bold tracking-widest uppercase text-sm mb-2 block">
            Kenapa Memilih EvenTune
          </span>
          <h2 className="text-4xl font-serif font-bold text-prime-navy mb-4">
            Standar Musikalitas Tinggi
          </h2>
          <div className="w-24 h-1 bg-metallic-gold mx-auto rounded-full" />
        </div>

        <motion.div 
          variants={Variants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.id}
                variants={itemVarians}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border-t-4 border-transparent hover:border-metallic-gold group"
              >
                <div className="w-14 h-14 bg-soft-slate rounded-lg flex items-center justify-center mb-6 group-hover:bg-prime-navy transition-colors duration-300">
                  <Icon className="text-strong-blue w-8 h-8 group-hover:text-metallic-gold transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-charcoal-slate mb-3 group-hover:text-prime-navy transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
    )
}