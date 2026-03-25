import { useParams } from 'react-router-dom';

const categories = {
  trifeles: {
    title: 'Trifeles',
    description: 'Mūsu roku darba trifeļu kolekcija — katrai gaumei un noskaņai.',
    items: [
      {
        name: 'Klasiskā Trifele',
        desc: 'Tumšās šokolādes trifele ar kakao pūderi. Klasiskā garša, kas nekad neapnīk.',
        image: 'https://images.unsplash.com/photo-1551529834-525807d6b4f3?w=600&q=80',
      },
      {
        name: 'Karameles Trifele',
        desc: 'Piena šokolādes trifele ar karameli un lazdu riekstu. Saldā un kraukšķīgā harmonija.',
        image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&q=80',
      },
      {
        name: 'Apelsīnu Trifele',
        desc: 'Tumšās šokolādes trifele ar apelsīnu garšu. Svaigums un intensitāte vienā kumosā.',
        image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=600&q=80',
      },
      {
        name: 'Marcipāna Trifele',
        desc: 'Piena šokolādes trifele ar marcipāna pildījumu. Maigums un mandeļu aromāts.',
        image: 'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?w=600&q=80',
      },
      {
        name: 'Pistāciju Trifele',
        desc: 'Baltās šokolādes trifele ar pistāciju krēmu. Rafinēta un eleganta garša.',
        image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=600&q=80',
      },
      {
        name: 'Aveņu Trifele',
        desc: 'Tumšās šokolādes trifele ar aveņu pildījumu. Skābā un saldā saskaņa.',
        image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&q=80',
      },
    ],
  },
  'sokolades-tafeles': {
    title: 'Šokolādes tāfeles',
    description: 'Roku darba šokolādes tāfeles ar rūpīgi atlasītām sastāvdaļām.',
    items: [
      {
        name: 'Tumšā šokolāde 70%',
        desc: 'Intensīva tumšā šokolāde ar augstu kakao saturu. Īstiem šokolādes cienītājiem.',
        image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&q=80',
      },
      {
        name: 'Piena šokolāde ar lazdu riekstiem',
        desc: 'Krēmīga piena šokolāde ar grauzdētiem lazdu riekstiem.',
        image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&q=80',
      },
      {
        name: 'Baltā šokolāde ar vaniļu',
        desc: 'Maiga baltā šokolāde ar dabīgās vaniļas aromātu.',
        image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=600&q=80',
      },
      {
        name: 'Tumšā šokolāde ar jūras sāli',
        desc: 'Tumšā šokolāde ar smalku jūras sāli — negaidīta un brīnišķīga kombinācija.',
        image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=600&q=80',
      },
    ],
  },
  'davanu-komplekti': {
    title: 'Dāvanu komplekti',
    description: 'Eleganti dāvanu komplekti, kas iepriecinās ikvienu šokolādes cienītāju.',
    items: [
      {
        name: 'Trifeļu kolekcija (9 gab.)',
        desc: 'Izlase no mūsu populārākajām trifelēm elegantā kastītē.',
        image: 'https://images.unsplash.com/photo-1526081347589-7fa3cb41b4b2?w=600&q=80',
      },
      {
        name: 'Trifeļu kolekcija (16 gab.)',
        desc: 'Plašāka izlase ar visām mūsu trifeļu garšām — ideāla dāvana.',
        image: 'https://images.unsplash.com/photo-1551529834-525807d6b4f3?w=600&q=80',
      },
      {
        name: 'Premium dāvanu komplekts',
        desc: 'Trifeles, šokolādes tāfeles un kakao — viss vienā greznā komplektā.',
        image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&q=80',
      },
    ],
  },
};

export default function Production() {
  const { category } = useParams<{ category?: string }>();

  // Category page
  if (category && category in categories) {
    const cat = categories[category as keyof typeof categories];
    return (
      <main className="pt-20">
        <section
          className="relative h-[50vh] flex items-center justify-center bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=1920&q=80')`,
          }}
        >
          <div className="absolute inset-0 bg-black/65" />
          <div className="relative z-10 text-center px-6">
            <p className="text-xs tracking-[0.35em] uppercase text-gold-400 mb-4">
              Produkcija
            </p>
            <h1 className="font-serif text-4xl md:text-6xl text-white italic">
              {cat.title}
            </h1>
            <p className="text-gray-400 mt-4 max-w-lg mx-auto">{cat.description}</p>
          </div>
        </section>

        <section className="py-20 px-6 bg-[#0f0f0f]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {cat.items.map((item) => (
              <div key={item.name} className="group">
                <div className="aspect-square overflow-hidden rounded-lg mb-4 bg-[#1a1a1a]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-lg text-white mb-1">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    );
  }

  // Overview page
  return (
    <main className="pt-20">
      <section
        className="relative h-[50vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 text-center px-6">
          <p className="text-xs tracking-[0.35em] uppercase text-gold-400 mb-4">
            Kolekcija
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white italic">
            Mūsu produkcija
          </h1>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#0f0f0f]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(categories).map(([slug, cat]) => (
            <a
              key={slug}
              href={`/produkcija/${slug}`}
              className="group block"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-lg mb-4 bg-[#1a1a1a]">
                <img
                  src={cat.items[0].image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-xl text-white group-hover:text-gold-400 transition-colors">
                {cat.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{cat.description}</p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
