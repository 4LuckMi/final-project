import { motion } from "framer-motion";
import { TEAM_MEMBERS } from "../../../data/profileComp";
import { Linkedin, Twitter, Mail } from "lucide-react";

export default function OurTeam() {
    return(
        <section id="team" className="py-24 bg-prime-navy text-soft-slate">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-serif font-bold text-white mb-4">
              Anggota Tim Kami
            </h2>
            <p className="text-gray-400 text-lg">
              Dibalik panggung, tim profesional kami bekerja tanpa lelah untuk memastikan setiap layanan yang kami tawarkan memenuhi standar dan visi acara Anda.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-lg aspect-[3/4] mb-4 bg-charcoal-slate">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-prime-navy via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <div className="flex space-x-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <a href="#" className="text-white hover:text-metallic-gold"><Linkedin size={20} /></a>
                    <a href="#" className="text-white hover:text-metallic-gold"><Twitter size={20} /></a>
                    <a href="#" className="text-white hover:text-metallic-gold"><Mail size={20} /></a>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-metallic-gold transition-colors">
                {member.name}
              </h3>
              <p className="text-strong-blue font-medium text-sm mb-2">{member.role}</p>
              <p className="text-gray-400 text-sm line-clamp-2">{member.bio}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
            <button className="px-6 py-3 border border-metallic-gold text-metallic-gold hover:bg-metallic-gold hover:text-prime-navy transition-all rounded-sm font-medium w-full">
            Lihat Semua Agen
          </button>
        </div>
      </div>
    </section>
    )
}