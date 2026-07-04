export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-line py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm font-bold">
          <span className="text-white">Zeyhel</span>
          <span className="gradient-text"> Danışmanlık</span>
        </div>
        <p className="text-slate-600 text-xs text-center">
          © {year} Zeyhel Danışmanlık. Tüm hakları saklıdır.
        </p>
        <div className="flex gap-6 text-xs text-slate-500">
          <a href="#hizmetler" className="hover:text-slate-300 transition-colors">Hizmetler</a>
          <a href="#hakkimizda" className="hover:text-slate-300 transition-colors">Hakkımızda</a>
          <a href="#iletisim" className="hover:text-slate-300 transition-colors">İletişim</a>
        </div>
      </div>
    </footer>
  );
}
