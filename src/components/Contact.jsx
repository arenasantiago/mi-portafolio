import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageCircle,
  Mail,
  Copy,
  Check,
  GitBranch,
  Link,
  Camera,
  MapPin,
} from 'lucide-react';
import { CONTACT, getWhatsAppUrl } from '../data/contact';

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <>
      <section id="contacto" className="w-full px-6 py-20 scroll-mt-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 p-8 md:p-12 rounded-3xl border border-brand-purple/30 shadow-[0_0_40px_rgba(139,92,246,0.12)] text-center"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-purple bg-brand-purple/10 border border-brand-purple/25 px-3.5 py-1.5 rounded-full mb-5">
              Disponible para nuevos proyectos
            </span>

            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4 leading-tight">
              ¿Listo para llevar tu idea o negocio a producción?
            </h2>

            <p className="text-brand-muted text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Cuéntame qué necesitas construir o mejorar. Te respondo con una propuesta
              clara de alcance, tiempos y presupuesto sin compromiso.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mb-8">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto bg-brand-purple hover:bg-purple-600 text-white px-7 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2.5 transition-all shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_28px_rgba(139,92,246,0.55)]"
              >
                <MessageCircle size={20} /> Escribir por WhatsApp
              </a>

              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Consulta desde arenasantiago.dev')}`}
                className="w-full sm:w-auto border border-white/15 hover:border-brand-purple hover:text-brand-purple text-brand-light px-6 py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-all bg-white/5 hover:bg-brand-purple/10"
              >
                <Mail size={19} /> {CONTACT.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full sm:w-auto border border-white/15 hover:border-brand-purple text-brand-muted hover:text-white px-4 py-3.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all bg-white/5 cursor-pointer"
                title="Copiar correo electrónico"
              >
                {copied ? (
                  <>
                    <Check size={17} className="text-emerald-400" />
                    <span className="text-emerald-400">¡Correo copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy size={17} />
                    <span>Copiar correo</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-brand-muted pt-6 border-t border-white/10">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={16} className="text-brand-purple" />
                {CONTACT.location}
              </span>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <GitBranch size={16} className="text-brand-purple" />
                GitHub
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Link size={16} className="text-brand-purple" />
                LinkedIn
              </a>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Camera size={16} className="text-brand-purple" />
                {CONTACT.instagramHandle}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="w-full px-6 py-8 border-t border-white/5 text-center text-sm text-brand-muted">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-heading font-bold text-white tracking-tight">
            <img
              src="/as-logo.png"
              alt="AS"
              width="28"
              height="28"
              className="w-7 h-7 rounded-md border border-brand-purple/30"
            />
            <span>
              arena<span className="text-brand-purple">santiago</span>
              <span className="text-brand-muted font-normal">.dev</span>
            </span>
          </div>
          <p>© {new Date().getFullYear()} Santiago Arenas · Ingeniería, Tecnología y Desarrollo.</p>
        </div>
      </footer>
    </>
  );
}

export default Contact;
