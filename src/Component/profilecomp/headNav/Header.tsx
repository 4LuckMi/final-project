import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../../../data/profileComp";
import { Menu, X } from "lucide-react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const hanldeScroll = () => {
            setScrolled(window.scrollY > 0);
        }
        window.addEventListener('scroll', hanldeScroll);
        return () => {
            window.removeEventListener('scroll', hanldeScroll);
        }
    },[])
    
    return(
        <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-prime-navy/95 backdrop-blur-sm shadow-lg py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-serif font-bold text-soft-slate tracking-wide">
              EventTune<span className="text-metallic-gold">.</span>AGENCY
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-soft-slate hover:text-metallic-gold transition-colors duration-200 text-sm font-medium tracking-wider uppercase"
              >
                {item.label}
              </a>
            ))}
            <button className="bg-metallic-gold text-prime-navy px-5 py-2 rounded-sm font-bold text-sm hover:bg-white transition-colors duration-300">
              Download Sekarang
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-soft-slate hover:text-metallic-gold focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-prime-navy absolute w-full border-t border-charcoal-slate shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 text-base font-medium text-soft-slate hover:text-metallic-gold hover:bg-charcoal-slate rounded-md transition-all"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <button className="w-full bg-metallic-gold text-prime-navy px-5 py-3 rounded-sm font-bold text-sm hover:bg-white transition-colors">
                BOOKING SEKARANG
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
    )
}