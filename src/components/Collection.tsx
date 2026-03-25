import { Link } from 'react-router-dom';

const truffles = [
  {
    name: 'Klasiskā Trifele',
    description: 'Tumšās šokolādes trifele ar kakao pūderi',
    image: 'https://images.unsplash.com/photo-1551529834-525807d6b4f3?w=600&q=80',
  },
  {
    name: 'Karameles Trifele',
    description: 'Piena šokolādes trifele ar karameli un lazdu riekstu',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&q=80',
  },
  {
    name: 'Apelsīnu Trifele',
    description: 'Tumšās šokolādes trifele ar apelsīnu garšu',
    image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=600&q=80',
  },
  {
    name: 'Marcipāna Trifele',
    description: 'Piena šokolādes trifele ar marcipāna pildījumu',
    image: 'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?w=600&q=80',
  },
];

export default function Collection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.35em] uppercase text-gold-400 mb-4">
            Kolekcija
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-white italic">
            Mūsu Trifeles
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {truffles.map((item) => (
            <div key={item.name} className="group cursor-pointer">
              <div className="aspect-square overflow-hidden rounded-lg mb-4 bg-[#1a1a1a]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-lg text-white mb-1">{item.name}</h3>
              <p className="text-sm text-gray-500">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/produkcija"
            className="inline-block px-8 py-3 border border-gold-500/40 text-gold-400 text-sm tracking-[0.15em] uppercase rounded hover:bg-gold-500/10 transition-colors"
          >
            Skatīt visu produkciju
          </Link>
        </div>
      </div>
    </section>
  );
}
