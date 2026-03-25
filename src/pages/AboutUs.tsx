export default function AboutUs() {
  return (
    <main className="pt-20">
      {/* Hero banner */}
      <section
        className="relative h-[50vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 text-center px-6">
          <p className="text-xs tracking-[0.35em] uppercase text-gold-400 mb-4">
            Par mums
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white italic">
            Mūsu stāsts
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28 px-6 bg-[#0f0f0f]">
        <div className="max-w-3xl mx-auto space-y-8 text-gray-400 leading-relaxed">
          <p className="text-lg">
            R Chocolate ir Latvijā radīts roku darba šokolādes zīmols, kas dibināts 2018. gadā
            ar mērķi radīt kvalitatīvus un unikālus šokolādes gardumus.
          </p>
          <p>
            Mūsu ceļojums sākās ar vienkāršu ideju — radīt šokolādes trifeļus, kas iemieso
            Latvijas garšu tradīcijas, izmantojot augstākās kvalitātes izejvielas. Katrs
            gardums tiek gatavots ar rokām, ar mīlestību un uzmanību pret detaļām.
          </p>
          <p>
            Mēs ticam, ka labākā šokolāde rodas no pacietības un aizraušanās. Tāpēc mūsu
            mērķis ir augt lēnām, bet pamatīgi — piedāvājot mūsu klientiem unikālas garšas
            pieredzes, kas rada prieku un siltas emocijas.
          </p>
          <p>
            Mūsu produkcija ir pieejama dāvanu komplektos, kas ir ideāla izvēle svētkiem,
            jubilējām un īpašiem notikumiem. Katrs komplekts ir rūpīgi sagatavots, lai
            sniegtu neaizmirstamu garšas baudījumu.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 px-6 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.35em] uppercase text-gold-400 mb-4">
              Mūsu vērtības
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-white italic">
              Kas mūs virza
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-chocolate-900/50 border border-chocolate-700/30 flex items-center justify-center">
                <span className="text-2xl">🍫</span>
              </div>
              <h3 className="font-serif text-xl text-white mb-3">Kvalitāte</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Izmantojam tikai augstākās kvalitātes izejvielas, lai katrs gardums būtu
                nevainojams.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-chocolate-900/50 border border-chocolate-700/30 flex items-center justify-center">
                <span className="text-2xl">🤲</span>
              </div>
              <h3 className="font-serif text-xl text-white mb-3">Roku darbs</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Katrs gardums tiek gatavots ar rokām, ieguldot mīlestību un uzmanību
                pret detaļām.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-chocolate-900/50 border border-chocolate-700/30 flex items-center justify-center">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="font-serif text-xl text-white mb-3">Mīlestība</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Mīlestība pret šokolādi un mūsu klientiem ir viss, kas mūs virza uz
                priekšu.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
