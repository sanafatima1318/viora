import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#3B0A1A] text-[#F3E9DC]">
      {/* Main footer content */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">
          {/* Brand col */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logov.png"
                alt="Viora Interiors"
                width={120}
                height={120}
                className="object-contain"
              />
            </Link>
            <p className="text-xs text-[#F3E9DC]/40 leading-relaxed max-w-xs mt-4">
              Designing spaces that transcend aesthetics — bespoke luxury interiors tailored to your singular vision, by Aleena Ibtesam.
            </p>
          </div>

          {/* Nav col */}
          <div className="md:col-span-3 md:col-start-6">
            <p className="text-[8px] uppercase tracking-[0.45em] text-[#C9A24B] mb-6">Navigate</p>
            <ul className="space-y-3">
              {["About", "Services", "Portfolio", "Process", "Calculator", "Contact"].map(l => (
                <li key={l}>
                  <Link href={`#${l.toLowerCase()}`} className="text-xs text-[#F3E9DC]/50 hover:text-[#C9A24B] transition-colors tracking-wider">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact col */}
          <div className="md:col-span-4">
            <p className="text-[8px] uppercase tracking-[0.45em] text-[#C9A24B] mb-6">Contact</p>
            <div className="space-y-4 text-xs text-[#F3E9DC]/50">
              <div className="flex items-start gap-3">
                <MapPin size={12} className="text-[#C9A24B] mt-0.5 shrink-0" />
                <span>Hyderabad, India<br /></span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={12} className="text-[#C9A24B] shrink-0" />
                <span>+91 7386207735</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={12} className="text-[#C9A24B] shrink-0" />
                <span>aleenaibtesam10@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#C9A24B]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[8px] tracking-[0.4em] text-[#F3E9DC]/25 uppercase">
            Design is not just what it looks like. ◆ It's how it makes you feel.
          </p>
          <p className="text-[8px] tracking-[0.3em] text-[#F3E9DC]/25 uppercase">
            © {new Date().getFullYear()} Viora Interiors. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
