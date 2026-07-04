export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #6366f1 0%, transparent 70%)" }} />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.05]"
          style={{ background: "radial-gradient(circle, #0ea5e9 0%, transparent 70%)" }} />
      </div>

      <div className="relative max-w-4xl mx-auto text-center pt-24">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium text-indigo-300 mb-8"
          style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Depo Optimizasyonu & Lojistik Danışmanlık
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
          Deponuzu{" "}
          <span className="gradient-text">Verimli</span>
          <br />
          Hale Getirin
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Depo layout optimizasyonundan talep tahminlemesine, size özel analiz ve
          çözümlerle operasyonel verimliliğinizi kalıcı biçimde artırıyoruz.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#iletisim"
            className="btn-primary text-white font-semibold px-8 py-3.5 rounded-full text-base"
          >
            Ücretsiz Danışmanlık Al
          </a>
          <a
            href="#hizmetler"
            className="text-slate-300 hover:text-white font-medium px-8 py-3.5 rounded-full text-base transition-colors"
            style={{ border: "1px solid rgba(148,163,184,0.2)" }}
          >
            Hizmetlerimiz →
          </a>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto section-line pt-10">
          {[
            { value: "3+", label: "Yıl Deneyim" },
            { value: "%30+", label: "Verimlilik Artışı" },
            { value: "7/24", label: "Destek" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
