import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  GitBranch,
  Link,
  Camera,
  Menu,
  X,
} from 'lucide-react';
import Services from './components/Services';
import Projects from './components/Projects';
import Stack from './components/Stack';
import About from './components/About';
import Contact from './components/Contact';
import { CONTACT, getWhatsAppUrl } from './data/contact';

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#stack', label: 'Stack' },
  { href: '#sobre-mi', label: 'Sobre mí' },
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      {/* Navegación pegajosa con isotipo AS y soporte móvil */}
      <header className="sticky top-0 z-50 w-full bg-brand-dark/85 backdrop-blur-md border-b border-white/5">
        <nav className="w-full px-6 py-3.5 flex justify-between items-center max-w-6xl mx-auto">
          <a
            href="#"
            className="flex items-center gap-2.5 text-xl md:text-2xl font-heading font-bold text-white tracking-tighter group"
          >
            <img
              src="/as-logo.png"
              alt="Isotipo AS de Santiago Arenas"
              width="36"
              height="36"
              className="w-9 h-9 rounded-lg border border-brand-purple/30 group-hover:border-brand-purple/70 transition-colors"
            />
            <span>
              arena<span className="text-brand-purple">santiago</span>
              <span className="text-brand-muted text-sm font-normal">.dev</span>
            </span>
          </a>

          {/* Enlaces escritorio */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-brand-muted">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-brand-purple transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              className="bg-brand-purple hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold transition-all shadow-[0_0_14px_rgba(139,92,246,0.3)]"
            >
              Cotizar proyecto
            </a>
          </div>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-brand-light hover:text-brand-purple rounded-lg border border-white/10 bg-white/5"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Menú desplegable móvil */}
        {mobileMenuOpen && (
          <div className="md:hidden px-6 pb-5 pt-2 bg-brand-dark border-b border-white/10 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="py-2 text-base font-medium text-brand-light hover:text-brand-purple transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={closeMobileMenu}
              className="mt-2 bg-brand-purple hover:bg-purple-600 text-white text-center px-5 py-3 rounded-xl font-semibold transition-all"
            >
              Cotizar proyecto
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="flex-grow flex items-center justify-center px-6 py-14 md:py-20">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          {/* 1. Tarjeta de Perfil con foto real (confianza humana) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col md:flex-row items-center gap-6 md:gap-10 mb-12 text-center md:text-left bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 shadow-lg"
          >
            <div className="flex-shrink-0">
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-brand-purple/40 p-1 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <img
                  src="/foto-hdv.png"
                  alt="Santiago Arenas — Desarrollador de Software en Medellín, Colombia"
                  width="176"
                  height="176"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col items-center md:items-start max-w-md">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Disponible para proyectos a medida
              </span>

              <h1 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3">
                Hola, soy Santiago Arenas.
              </h1>
              <p className="text-brand-muted text-base mb-5 leading-relaxed">
                Construyo plataformas web, sistemas de pedidos y automatizaciones con IA
                orientadas a generar ventas y eficiencia real en tu negocio.
              </p>

              <div className="flex gap-3">
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Perfil de GitHub de Santiago Arenas"
                  title="GitHub"
                  className="p-2.5 text-brand-muted hover:text-white hover:bg-brand-purple/20 rounded-full transition-all border border-white/10 hover:border-brand-purple/40"
                >
                  <GitBranch size={20} />
                </a>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Perfil de LinkedIn de Santiago Arenas"
                  title="LinkedIn"
                  className="p-2.5 text-brand-muted hover:text-white hover:bg-brand-purple/20 rounded-full transition-all border border-white/10 hover:border-brand-purple/40"
                >
                  <Link size={20} />
                </a>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram @arenasantiago.dev"
                  title="Instagram @arenasantiago.dev"
                  className="p-2.5 text-brand-muted hover:text-white hover:bg-brand-purple/20 rounded-full transition-all border border-white/10 hover:border-brand-purple/40"
                >
                  <Camera size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* 2. Propuesta de Valor y CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex flex-col items-center text-center"
          >
            <h2 className="text-brand-purple font-semibold tracking-wide uppercase text-sm md:text-base mb-4">
              Ingeniería · Tecnología · Desarrollo de Software
            </h2>

            <h3 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight max-w-3xl">
              Software que resuelve problemas reales con{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-purple-400">
                código limpio.
              </span>
            </h3>

            <p className="text-brand-muted text-base md:text-lg max-w-2xl mb-9 leading-relaxed">
              Desde catálogos digitales con pedidos a WhatsApp para comercios en crecimiento
              hasta backends empresariales e integraciones con Inteligencia Artificial.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="bg-brand-purple hover:bg-purple-600 text-white px-8 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_18px_rgba(139,92,246,0.35)] hover:shadow-[0_0_28px_rgba(139,92,246,0.55)]"
              >
                <MessageCircle size={19} /> Hablemos por WhatsApp
              </a>
              <a
                href="#proyectos"
                className="border border-white/15 hover:border-brand-purple hover:text-brand-purple text-brand-light px-8 py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-all bg-white/5 hover:bg-brand-purple/10"
              >
                Ver trabajo real <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </main>

      <Services />
      <Projects />
      <Stack />
      <About />
      <Contact />
    </div>
  );
}

export default App;