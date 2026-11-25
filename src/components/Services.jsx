import { motion } from 'framer-motion';
import { ShoppingBag, Layers, Bot, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { services } from '../data/services';
import { getWhatsAppUrl } from '../data/contact';

const SERVICE_ICONS = {
  shoppingBag: ShoppingBag,
  layers: Layers,
  bot: Bot,
};

function ServiceCard({ service, index }) {
  const Icon = SERVICE_ICONS[service.icon] ?? Layers;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.1 }}
      className="flex flex-col bg-white/5 p-6 md:p-7 rounded-2xl border border-white/10 shadow-lg hover:border-brand-purple/40 hover:bg-white/[0.07] transition-all"
    >
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="w-12 h-12 rounded-xl bg-brand-purple/15 border border-brand-purple/30 flex items-center justify-center text-brand-purple">
          <Icon size={24} />
        </div>
        <span className="text-xs font-semibold text-brand-purple bg-brand-purple/10 border border-brand-purple/25 px-3 py-1 rounded-full">
          {service.badge}
        </span>
      </div>

      <h3 className="text-xl font-heading font-bold text-white mb-3 leading-snug">
        {service.title}
      </h3>

      <p className="text-brand-muted text-sm leading-relaxed mb-6">
        {service.description}
      </p>

      <ul className="space-y-3 mb-7 flex-grow">
        {service.deliverables.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-brand-light/90">
            <CheckCircle2
              size={17}
              className="text-brand-purple flex-shrink-0 mt-0.5"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <a
        href={getWhatsAppUrl(service.whatsappPrompt)}
        target="_blank"
        rel="noreferrer"
        className="w-full mt-auto flex items-center justify-center gap-2 text-sm font-semibold text-white bg-brand-purple/15 hover:bg-brand-purple border border-brand-purple/40 hover:border-brand-purple px-4 py-3 rounded-xl transition-all"
      >
        Cotizar esta solución <ArrowUpRight size={16} />
      </a>
    </motion.article>
  );
}

function Services() {
  return (
    <section id="servicios" className="w-full px-6 py-20 scroll-mt-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center max-w-2xl mx-auto"
        >
          <h2 className="text-brand-purple font-semibold tracking-wide uppercase text-sm md:text-base mb-3">
            Servicios
          </h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Soluciones diseñadas para impulsar tu negocio
          </h3>
          <p className="text-brand-muted text-base leading-relaxed">
            Desde tu primer catálogo de ventas en línea hasta sistemas empresariales y
            automatización con IA, enfocados en retorno real y facilidad de uso.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
