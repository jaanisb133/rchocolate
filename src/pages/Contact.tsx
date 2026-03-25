import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section
        className="relative h-[50vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 text-center px-6">
          <p className="text-xs tracking-[0.35em] uppercase text-gold-400 mb-4">
            Sazinies
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white italic">
            Kontakti
          </h1>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 bg-[#0f0f0f]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact info */}
          <div>
            <h2 className="font-serif text-2xl text-white mb-8">Sazinies ar mums</h2>
            <div className="space-y-6">
              <a
                href="mailto:info@rchocolate.lv"
                className="flex items-center gap-4 text-gray-400 hover:text-gold-400 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-chocolate-900/50 border border-chocolate-700/30 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-0.5">E-pasts</p>
                  <p className="text-white">info@rchocolate.lv</p>
                </div>
              </a>

              <a
                href="tel:+37120000000"
                className="flex items-center gap-4 text-gray-400 hover:text-gold-400 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-chocolate-900/50 border border-chocolate-700/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-0.5">Tālrunis</p>
                  <p className="text-white">+371 20 000 000</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-chocolate-900/50 border border-chocolate-700/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-0.5">Adrese</p>
                  <p className="text-white">Rīga, Latvija</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-white font-medium mb-3">Sekojiet mums</h3>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/rchocolate.lv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-white/10 rounded text-sm text-gray-400 hover:text-gold-400 hover:border-gold-500/30 transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://facebook.com/rchocolate.lv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-white/10 rounded text-sm text-gray-400 hover:text-gold-400 hover:border-gold-500/30 transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2 className="font-serif text-2xl text-white mb-8">Raksti mums</h2>
            {submitted ? (
              <div className="bg-chocolate-900/30 border border-chocolate-700/30 rounded-lg p-8 text-center">
                <p className="text-gold-400 font-serif text-xl mb-2">Paldies!</p>
                <p className="text-gray-400">Mēs sazināsimies ar jums tuvākajā laikā.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-5"
              >
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-400 mb-1.5">
                    Vārds
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-gold-500/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-400 mb-1.5">
                    E-pasts
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-gold-500/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-gray-400 mb-1.5">
                    Ziņojums
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-gold-500/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-chocolate-800 hover:bg-chocolate-700 text-gold-400 text-sm tracking-[0.15em] uppercase rounded transition-colors"
                >
                  Nosūtīt
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
