const services = [
  {
    icon: "📦",
    title: "Depo Optimizasyonu",
    description:
      "Deponuzun alan kullanımını, ürün yerleşimini ve malzeme akışını analiz ederek maksimum verimlilik için yeniden yapılandırıyoruz. Boşa harcanan alan, karmaşık akışlar ve uzun toplama süreleri sorunlarını kökten çözüyoruz.",
    tags: ["Layout Analizi", "Alan Kullanımı", "Akış Optimizasyonu"],
    highlight: true,
  },
  {
    icon: "📊",
    title: "Talep Tahminlemesi",
    description:
      "Geçmiş satış verilerinizi ve mevsimsel trendleri kullanarak gelecekteki talebi tahmin ediyoruz. Fazla stok maliyetlerini ve stok dışı kalma durumlarını en aza indiriyoruz.",
    tags: ["Stok Analizi", "Mevsimsel Planlama", "ABC Sınıflandırma"],
    highlight: false,
  },
  {
    icon: "🎯",
    title: "Depoya Özel Çözüm",
    description:
      "Her depo farklıdır. İş süreçlerinizi, sektörünüzü ve operasyonel kısıtlarınızı derinlemesine anlayarak sadece size özel strateji ve uygulama planı geliştiriyoruz.",
    tags: ["Yerinde Analiz", "Özel Strateji", "Uygulama Desteği"],
    highlight: false,
  },
  {
    icon: "🚀",
    title: "UDIM Entegrasyonu",
    description:
      "Geliştirmekte olduğumuz UDIM uygulaması ile depo operasyonlarınızı dijital ortamda yönetin. Gerçek zamanlı takip, raporlama ve optimizasyon önerileri tek platformda.",
    tags: ["Yakında", "Dijital Dönüşüm", "Gerçek Zamanlı Takip"],
    highlight: false,
    comingSoon: true,
  },
];

export default function Services() {
  return (
    <section id="hizmetler" className="py-28 px-6 section-line">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Hizmetlerimiz
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Operasyonunuzun Her Adımında
            <br />
            <span className="gradient-text">Yanınızdayız</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Analiz aşamasından uygulamaya kadar uçtan uca danışmanlık hizmeti sunuyoruz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className={`card-border rounded-2xl p-8 relative ${service.highlight ? "ring-1 ring-indigo-500/30" : ""}`}
            >
              {service.highlight && (
                <div className="absolute -top-3 left-8">
                  <span className="gradient-bg text-white text-xs font-semibold px-3 py-1 rounded-full">
                    En Çok Tercih Edilen
                  </span>
                </div>
              )}
              {service.comingSoon && (
                <div className="absolute -top-3 left-8">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full text-sky-300"
                    style={{ background: "rgba(14,165,233,0.15)", border: "1px solid rgba(14,165,233,0.3)" }}>
                    Yakında
                  </span>
                </div>
              )}

              <div className="text-4xl mb-5">{service.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed mb-6 text-sm">{service.description}</p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full text-indigo-300"
                    style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
