import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-chocolate-800 border border-chocolate-600/30 rounded flex items-center justify-center">
                <span className="font-serif text-gold-400 text-xl italic">R</span>
              </div>
              <span className="text-white font-serif text-lg">R Chocolate</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Roku darbs ar mīlestību,<br />
              Latvijā kopš 2018.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-medium mb-4">Kontakti</h3>
            <div className="space-y-3">
              <a href="mailto:info@rchocolate.lv" className="flex items-center gap-3 text-gray-400 hover:text-gold-400 text-sm transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                info@rchocolate.lv
              </a>
              <a href="tel:+37120000000" className="flex items-center gap-3 text-gray-400 hover:text-gold-400 text-sm transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                +371 20 000 000
              </a>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 shrink-0" />
                Rīga, Latvija
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-medium mb-4">Sekojiet mums</h3>
            <div className="space-y-3">
              <a
                href="https://instagram.com/rchocolate.lv"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-gold-400 text-sm transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com/rchocolate.lv"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-gold-400 text-sm transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} R Chocolate. Visas tiesības aizsargātas.
          </p>
        </div>
      </div>
    </footer>
  );
}
