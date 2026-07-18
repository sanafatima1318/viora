"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Check } from "lucide-react";

const rooms = ["Living Room", "Kitchen", "Bedroom", "Bathroom", "Full Home"];
const finishes = [
  { level: "Standard", desc: "Quality materials, standard fixtures", rate: 100 },
  { level: "Premium", desc: "High-end finishes, custom cabinetry", rate: 150 },
  { level: "Luxury", desc: "Bespoke imports, smart home integration", rate: 250 },
];

export default function Calculator() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ roomType: "", sizeSqft: 500, finishLevel: "", name: "", email: "", phone: "" });
  const [cost, setCost] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const calc = () => {
    const f = finishes.find(f => f.level === data.finishLevel);
    const base = f?.rate || 100;
    const mult = data.roomType === "Kitchen" ? 1.5 : data.roomType === "Bathroom" ? 1.3 : 1;
    return data.sizeSqft * base * mult;
  };

  const handleCalc = () => { setCost(calc()); setStep(4); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, estimatedCost: cost, message: "Price Calculator Lead" })
      });
      if (res.ok) setStep(5);
    } finally { setSubmitting(false); }
  };

  const inputCls = "w-full bg-transparent border-b border-[#3B0A1A]/20 py-3 text-sm text-[#3B0A1A] placeholder-[#3B0A1A]/35 focus:border-[#C9A24B] outline-none transition-colors";

  return (
    <section id="calculator" className="bg-[#F5EDE4] text-[#3B0A1A]">
      {/* Label bar */}
      <div className="border-b border-[#3B0A1A]/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex justify-between">
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#3B0A1A]/40">Price Estimator</span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#3B0A1A]/40">Instant Estimate</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* LEFT — Heading */}
          <div className="lg:col-span-4">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
              <p className="text-[9px] uppercase tracking-[0.45em] text-[#C9A24B] mb-6">Investment</p>
              <h2 className="font-serif text-4xl sm:text-5xl leading-[1.15] mb-8">
                Estimate<br />Your<br />
                <em className="text-[#C9A24B] not-italic">Project.</em>
              </h2>
              <p className="text-sm text-[#3B0A1A]/55 leading-relaxed">
                Answer three quick questions to receive a customised ballpark investment range, tailored to your space and aspirations.
              </p>
            </motion.div>
          </div>

          {/* RIGHT — Steps */}
          <div className="lg:col-span-8">
            {/* Progress */}
            <div className="flex gap-1 mb-10">
              {[1,2,3,4].map(n => (
                <div key={n} className={`h-[2px] flex-1 transition-all duration-500 ${step >= n ? 'bg-[#C9A24B]' : 'bg-[#3B0A1A]/10'}`} />
              ))}
            </div>

            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <p className="text-[9px] uppercase tracking-[0.4em] text-[#3B0A1A]/40 mb-6">Step 01 — Room Type</p>
                <div className="flex flex-wrap gap-3 mb-10">
                  {rooms.map(r => (
                    <button key={r} onClick={() => setData({ ...data, roomType: r })}
                      className={`px-5 py-2.5 text-xs tracking-wider border transition-all duration-200 ${data.roomType === r ? 'border-[#C9A24B] bg-[#C9A24B] text-[#F5EDE4]' : 'border-[#3B0A1A]/20 text-[#3B0A1A] hover:border-[#C9A24B]'}`}>
                      {r}
                    </button>
                  ))}
                </div>
                <button disabled={!data.roomType} onClick={() => setStep(2)}
                  className="text-[10px] uppercase tracking-[0.35em] text-[#3B0A1A] border-b border-[#3B0A1A]/30 pb-0.5 hover:border-[#C9A24B] hover:text-[#C9A24B] disabled:opacity-30 transition-colors">
                  Next Step →
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <p className="text-[9px] uppercase tracking-[0.4em] text-[#3B0A1A]/40 mb-6">Step 02 — Space Size</p>
                <div className="mb-10">
                  <p className="font-serif text-5xl text-[#3B0A1A] mb-6">{data.sizeSqft} <span className="text-xl text-[#3B0A1A]/40">sq.ft</span></p>
                  <input type="range" min="100" max="5000" step="50" value={data.sizeSqft}
                    onChange={e => setData({ ...data, sizeSqft: +e.target.value })}
                    className="w-full accent-[#C9A24B]" />
                  <div className="flex justify-between mt-2 text-[9px] text-[#3B0A1A]/30 tracking-wider">
                    <span>100 sq.ft</span><span>5,000 sq.ft</span>
                  </div>
                </div>
                <div className="flex gap-6">
                  <button onClick={() => setStep(1)} className="text-[10px] uppercase tracking-[0.35em] text-[#3B0A1A]/40 hover:text-[#3B0A1A]">← Back</button>
                  <button onClick={() => setStep(3)} className="text-[10px] uppercase tracking-[0.35em] text-[#3B0A1A] border-b border-[#3B0A1A]/30 pb-0.5 hover:border-[#C9A24B] hover:text-[#C9A24B] transition-colors">Next Step →</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <p className="text-[9px] uppercase tracking-[0.4em] text-[#3B0A1A]/40 mb-6">Step 03 — Finish Level</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                  {finishes.map(f => (
                    <button key={f.level} onClick={() => setData({ ...data, finishLevel: f.level })}
                      className={`p-6 border text-left transition-all duration-200 ${data.finishLevel === f.level ? 'border-[#C9A24B] bg-[#C9A24B]/5' : 'border-[#3B0A1A]/15 hover:border-[#C9A24B]/50'}`}>
                      <p className={`font-serif text-lg mb-2 ${data.finishLevel === f.level ? 'text-[#C9A24B]' : 'text-[#3B0A1A]'}`}>{f.level}</p>
                      <p className="text-[10px] text-[#3B0A1A]/50 leading-relaxed">{f.desc}</p>
                    </button>
                  ))}
                </div>
                <div className="flex gap-6">
                  <button onClick={() => setStep(2)} className="text-[10px] uppercase tracking-[0.35em] text-[#3B0A1A]/40 hover:text-[#3B0A1A]">← Back</button>
                  <button disabled={!data.finishLevel} onClick={handleCalc}
                    className="text-[10px] uppercase tracking-[0.35em] text-[#3B0A1A] border-b border-[#3B0A1A]/30 pb-0.5 hover:border-[#C9A24B] hover:text-[#C9A24B] disabled:opacity-30 transition-colors">
                    Calculate →
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
                <p className="text-[9px] uppercase tracking-[0.4em] text-[#3B0A1A]/40 mb-4">Estimated Investment</p>
                <p className="font-serif text-6xl text-[#3B0A1A] mb-2">₹{cost?.toLocaleString()}<span className="text-2xl text-[#3B0A1A]/30">+</span></p>
                <p className="text-xs text-[#3B0A1A]/40 mb-10 italic">Estimate only. Final scope may vary.</p>
                <div className="border-t border-[#3B0A1A]/10 pt-10">
                  <p className="text-sm text-[#3B0A1A]/60 mb-6">Leave your details and we'll send a detailed breakdown.</p>
                  <form onSubmit={handleSubmit} className="space-y-6 max-w-md">
                    <input required type="text" placeholder="Your Name" value={data.name} onChange={e => setData({...data, name: e.target.value})} className={inputCls} />
                    <input required type="email" placeholder="Email Address" value={data.email} onChange={e => setData({...data, email: e.target.value})} className={inputCls} />
                    <input type="tel" placeholder="Phone (Optional)" value={data.phone} onChange={e => setData({...data, phone: e.target.value})} className={inputCls} />
                    <button type="submit" disabled={submitting}
                      className="text-[10px] uppercase tracking-[0.35em] text-[#3B0A1A] border-b border-[#3B0A1A]/30 pb-0.5 hover:border-[#C9A24B] hover:text-[#C9A24B] transition-colors">
                      {submitting ? "Sending..." : "Request Consultation →"}
                    </button>
                  </form>
                </div>
                <button onClick={() => setStep(1)} className="mt-8 text-[9px] uppercase tracking-[0.35em] text-[#3B0A1A]/30 hover:text-[#3B0A1A]">Start Over</button>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12">
                <div className="w-12 h-12 border border-[#C9A24B] flex items-center justify-center text-[#C9A24B] mb-6">
                  <Check size={20} />
                </div>
                <h3 className="font-serif text-3xl text-[#3B0A1A] mb-3">Request Received.</h3>
                <p className="text-sm text-[#3B0A1A]/55 leading-relaxed">Thank you, {data.name}. Aleena's team will be in touch to schedule your initial consultation.</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
