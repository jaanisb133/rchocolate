import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: 'Paldies sievai! Tieši viņa mani iepazīstināja ar R Chocolate piedāvājumu klāstu, kopš tās dienas esmu kļuvis par trifeļu piekritēju.',
    name: 'Jānis P.',
  },
  {
    text: 'Labākā dāvana, ko esmu saņēmusi. Trifeļu daudzveidīgās garšas ir vienkārši neatkārtojamas!',
    name: 'Anna K.',
  },
  {
    text: 'Kvalitatīva šokolāde ar dvēseli. Jūt, ka katrs gardums ir gatavots ar mīlestību un rūpību.',
    name: 'Māris L.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.35em] uppercase text-gold-400 mb-4">
            Atsauksmes
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white italic">
            Jau pagaršojuši
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((t) => (
            <div key={t.name} className="text-center">
              <Quote className="w-8 h-8 text-gold-500/40 mx-auto mb-6" />
              <p className="text-gray-400 italic leading-relaxed mb-6">
                {t.text}
              </p>
              <div className="w-10 h-px bg-gold-500/30 mx-auto mb-4" />
              <p className="text-sm tracking-[0.15em] uppercase text-white font-medium">
                {t.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
