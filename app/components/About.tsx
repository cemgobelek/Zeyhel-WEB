const values = [
  {
    title: "Veriye Dayalı Kararlar",
    description: "Her öneri, deponuza ait gerçek verilere dayanır. Tahminle değil, analizle hareket ederiz.",
  },
  {
    title: "Uygulanabilir Çözümler",
    description: "Sadece rapor değil, hayata geçirilebilir planlar sunuyoruz. Sürecin her adımında yanınızdayız.",
  },
  {
    title: "Sektör Bağımsız Uzmanlık",
    description: "Tekstilden gıdaya, e-ticaretten üretim lojistiğine geniş sektör deneyimiyle yaklaşıyoruz.",
  },
];

export default function About() {
  return (
    <section id="hakkimizda" className="py-28 px-6 section-line">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Hakkımızda
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Depo Operasyonları
              <br />
              <span className="gradient-text">Bizim Uzmanlığımız</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              Zeyhel Danışmanlık olarak depo ve lojistik operasyonlarını daha verimli,
              daha ölçeklenebilir ve daha sürdürülebilir hale getirmek için çalışıyoruz.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              Firmalar çoğu zaman mevcut alanlarının potansiyelini tam olarak kullanamıyor.
              Biz bu boşluğu kapatıyoruz — veriden başlayarak, uygulamaya kadar götürüyoruz.
            </p>
            <a
              href="#iletisim"
              className="btn-primary inline-block text-white font-semibold px-7 py-3 rounded-full text-sm"
            >
              Bizimle Çalışın →
            </a>
          </div>

          <div className="flex flex-col gap-5">
            {values.map((val) => (
              <div
                key={val.title}
                className="card-border rounded-xl p-6 flex gap-4 items-start"
              >
                <div className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                  style={{ background: "linear-gradient(135deg, #6366f1, #0ea5e9)" }} />
                <div>
                  <h4 className="font-semibold text-white mb-1">{val.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{val.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
