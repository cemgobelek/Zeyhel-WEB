const steps = [
  {
    number: "01",
    title: "Yerinde Analiz",
    description:
      "Deponuzu yerinde ziyaret ederek mevcut layout, iş akışları, stok yapısı ve operasyonel darboğazları detaylı biçimde inceliyoruz. Veri toplama ve süreç haritalama bu aşamada gerçekleşir.",
  },
  {
    number: "02",
    title: "Strateji Geliştirme",
    description:
      "Topladığımız verileri analiz ederek size özel optimizasyon planı oluşturuyoruz. Öncelikli iyileştirmeler, maliyet-fayda analizi ve uygulama takvimi bu raporda yer alır.",
  },
  {
    number: "03",
    title: "Uygulama & Takip",
    description:
      "Geliştirilen stratejiyi birlikte hayata geçiriyor, sonuçları ölçüyor ve süreç iyileştirmelerini kalıcı hale getiriyoruz. Uygulama sonrası destek sürecimiz devam eder.",
  },
];

export default function HowWeWork() {
  return (
    <section id="nasil-calisiyoruz" className="py-28 px-6 section-line">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Süreç
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nasıl <span className="gradient-text">Çalışıyoruz</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Yapılandırılmış ve şeffaf bir süreçle ilerliyoruz — her adımda ne olduğunu bilirsiniz.
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)" }} />

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="flex flex-col items-start">
                  <div className="gradient-bg w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg mb-6 shrink-0">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
