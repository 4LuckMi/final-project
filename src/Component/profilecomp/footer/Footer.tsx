import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();
    return (
      <footer className="bg-charcoal-slate text-gray-300 pt-16 pb-8 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center mb-6">
               <span className="text-2xl font-serif font-bold text-soft-slate tracking-wide">
                EvenTune<span className="text-metallic-gold">.</span>AGENCY
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Agensi musik premier yang menghubungkan Anda dengan musisi profesional. Kami menciptakan atmosfer tak terlupakan melalui kurasi musik yang sempurna.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-prime-navy p-2 rounded-full hover:bg-metallic-gold hover:text-prime-navy transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-prime-navy p-2 rounded-full hover:bg-metallic-gold hover:text-prime-navy transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-prime-navy p-2 rounded-full hover:bg-metallic-gold hover:text-prime-navy transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Navigasi</h3>
            <ul className="space-y-3">
              <li><a href="#hero" className="hover:text-metallic-gold transition-colors text-sm">Beranda</a></li>
              <li><a href="#carousels" className="hover:text-metallic-gold transition-colors text-sm">Talent Kami</a></li>
              <li><a href="#benefits" className="hover:text-metallic-gold transition-colors text-sm">Keunggulan</a></li>
              <li><a href="#team" className="hover:text-metallic-gold transition-colors text-sm">Anggota Tim</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Layanan Musik</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-metallic-gold transition-colors text-sm">Solo Singer</a></li>
              <li><a href="#" className="hover:text-metallic-gold transition-colors text-sm">Band & Akustik</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Hubungi Kami</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-metallic-gold mt-1 mr-3 shrink-0" size={18} />
                <span className="text-sm">Jl. Melodi Indah No. 10, Kemang, Jakarta Selatan, 12730</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-metallic-gold mr-3 shrink-0" size={18} />
                <span className="text-sm">+62 21 7890 1234</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-metallic-gold mr-3 shrink-0" size={18} />
                <span className="text-sm">booking@virtuoso.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} EvenTune Music Agency. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-xs text-gray-500 hover:text-metallic-gold">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-metallic-gold">Booking Terms</a>
          </div>
        </div>
      </div>
    </footer>
    )
}