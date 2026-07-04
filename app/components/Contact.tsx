"use client";

import { useState, FormEvent } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_4vscvu2";
const EMAILJS_TEMPLATE_ID = "template_piz2m0h";
const EMAILJS_PUBLIC_KEY = "533bC6OQ-LFTq59Ua";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          company: form.company,
          email: form.email,
          phone: form.phone,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm({ name: "", company: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="iletisim" className="py-28 px-6 section-line">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-3">
            İletişim
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Projenizi <span className="gradient-text">Konuşalım</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Deponuzu optimize etmek için ilk adımı atın. Sizi arayalım, ihtiyaçlarınızı anlayalım.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-2 flex flex-col justify-center gap-8">
            {[
              {
                icon: "✉️",
                label: "E-posta",
                value: "info@zeyhel.com",
                note: "24 saat içinde yanıt veririz",
              },
              {
                icon: "📍",
                label: "Konum",
                value: "Türkiye",
                note: "Tüm Türkiye'ye hizmet veriyoruz",
              },
              {
                icon: "⏱️",
                label: "Yanıt Süresi",
                value: "24 saat içinde",
                note: "İş günlerinde",
              },
            ].map((item) => (
              <div key={item.label} className="flex gap-4 items-start">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <div className="text-xs text-indigo-400 font-semibold uppercase tracking-wide mb-0.5">
                    {item.label}
                  </div>
                  <div className="text-white font-medium">{item.value}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{item.note}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-3 card-border rounded-2xl p-8">
            {status === "success" ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-white mb-2">Mesajınız İletildi!</h3>
                <p className="text-slate-400 text-sm">
                  En kısa sürede size geri dönüş yapacağız.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-indigo-400 text-sm hover:text-indigo-300 transition-colors"
                >
                  Yeni mesaj gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">Ad Soyad *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Ad Soyad"
                      className="rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">Firma</label>
                    <input
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Firma adı"
                      className="rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">E-posta *</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="ornek@firma.com"
                      className="rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">Telefon</label>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="0500 000 00 00"
                      className="rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-400">Mesajınız *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Deponuz ve ihtiyaçlarınız hakkında kısaca bilgi verin..."
                    className="rounded-xl px-4 py-3 text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary text-white font-semibold py-3.5 rounded-xl text-sm disabled:opacity-60"
                >
                  {status === "sending" ? "Gönderiliyor..." : "Mesaj Gönder"}
                </button>

                {status === "error" && (
                  <p className="text-xs text-red-400 text-center">
                    Bir hata oluştu, lütfen tekrar deneyin.
                  </p>
                )}
                <p className="text-xs text-slate-600 text-center">
                  Bilgileriniz üçüncü taraflarla paylaşılmaz.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
