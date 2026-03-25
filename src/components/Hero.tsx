export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Logo mark */}
        <div className="mx-auto mb-10 w-24 h-24 bg-chocolate-800/80 border border-chocolate-600/40 rounded-lg flex items-center justify-center backdrop-blur-sm">
          <div className="text-center">
            <span className="font-serif text-gold-400 text-4xl italic block leading-none">R</span>
            <span className="text-[8px] tracking-[0.3em] uppercase text-chocolate-300 mt-1 block">Chocolate</span>
          </div>
        </div>

        <h1 className="font-serif text-6xl md:text-8xl text-white mb-6">
          <span className="italic text-gold-400">R</span> Chocolate
        </h1>

        <div className="w-16 h-px bg-gold-500/50 mx-auto mb-6" />

        <p className="text-sm md:text-base tracking-[0.35em] uppercase text-chocolate-200/80">
          Roku darbs &middot; Latvijā &middot; Kopš 2018
        </p>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-gold-400/60 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
