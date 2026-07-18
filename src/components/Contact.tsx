"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Send } from "lucide-react";

export default function Contact() {
  const [data, setData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setData({ name: "", email: "", phone: "", message: "" });
    } catch { setStatus("error"); }
  };

  const inputCls = "w-full bg-transparent border-b border-[#C9A24B]/20 py-4 text-sm text-[#F3E9DC] placeholder-[#F3E9DC]/30 focus:border-[#C9A24B] outline-none transition-colors";

  return (
    <>
      {/* Big CTA block — matching "LET'S CREATE SOMETHING TIMELESS" style */}
      <section className="bg-[#F5EDE4] text-[#3B0A1A] border-t border-[#3B0A1A]/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            <div className="lg:col-span-7">
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.05]"
              >
                Let's Create<br />
                Something<br />
                <em className="text-[#C9A24B] not-italic">Timeless.</em>
              </motion.h2>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
                className="mt-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-[#3B0A1A] group"
              >
                <span className="border-b border-[#3B0A1A]/30 pb-0.5 group-hover:border-[#C9A24B] group-hover:text-[#C9A24B] transition-colors">Say Hello</span>
                <span className="text-base group-hover:translate-x-2 transition-transform">→</span>
              </motion.button>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5 text-sm text-[#3B0A1A]/50">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xs text-[#3B0A1A]/40 leading-relaxed mb-4"
              >
                Available for collaborations<br />and commissions.
              </motion.p>
              {[
                { icon: "✉", val: "aleenaibtesam10@gmail.com" },
                { icon: "◎", val: "www.viorainteriors.in" },
                { icon: "◈", val: "Hyderabad, India · Worldwide" },
              ].map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-4 text-sm text-[#3B0A1A]/60"
                >
                  <span className="text-[#C9A24B] text-xs w-4">{r.icon}</span>
                  <span>{r.val}</span>
                </motion.div>
              ))}

              {/* Official logo badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="mt-6"
              >
                <Image src="/logov.png" alt="Viora Interiors" width={80} height={80} className="object-contain" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact form section */}
      <section id="contact" className="bg-[#3B0A1A] text-[#F3E9DC]">
        <div className="border-b border-[#C9A24B]/15">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex justify-between">
            <span className="text-[9px] uppercase tracking-[0.4em] text-[#F3E9DC]/30">Get In Touch</span>
          </div>
        </div>

        <div id="contact-form" className="max-w-[1400px] mx-auto px-6 md:px-12 py-20">
          {status === "success" ? (
            <div className="text-center py-20">
              <div className="w-12 h-12 border border-[#C9A24B] flex items-center justify-center text-[#C9A24B] mx-auto mb-6">
                <Send size={20} />
              </div>
              <h3 className="font-serif text-3xl text-[#F3E9DC] mb-3">Message Received.</h3>
              <p className="text-sm text-[#F3E9DC]/50">We'll be in touch very soon.</p>
              <button onClick={() => setStatus("idle")} className="mt-8 text-[9px] uppercase tracking-[0.4em] text-[#C9A24B] hover:underline">Send Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 max-w-3xl">
              <input required type="text" placeholder="Your Name" value={data.name} onChange={e => setData({ ...data, name: e.target.value })} className={inputCls} />
              <input required type="email" placeholder="Email Address" value={data.email} onChange={e => setData({ ...data, email: e.target.value })} className={inputCls} />
              <input type="tel" placeholder="Phone Number" value={data.phone} onChange={e => setData({ ...data, phone: e.target.value })} className={inputCls} />
              <div />
              <textarea required placeholder="Tell us about your project…" rows={4} value={data.message} onChange={e => setData({ ...data, message: e.target.value })} className={`${inputCls} md:col-span-2 resize-none`} />
              {status === "error" && <p className="text-red-400 text-sm md:col-span-2">Something went wrong. Please try again.</p>}
              <div className="md:col-span-2 mt-2">
                <button type="submit" disabled={status === "submitting"}
                  className="text-[10px] uppercase tracking-[0.35em] text-[#C9A24B] border-b border-[#C9A24B]/30 pb-0.5 hover:border-[#C9A24B] transition-colors">
                  {status === "submitting" ? "Sending…" : "Submit Enquiry →"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
