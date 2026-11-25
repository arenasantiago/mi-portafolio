import { motion } from 'framer-motion';
import { Database, Code2, Cpu } from 'lucide-react';
import { stackGroups } from '../data/stack';

const STACK_ICONS = {
  database: Database,
  code: Code2,
  cpu: Cpu,
};

function Stack() {
  return (
    <section id="stack" className="w-full px-6 py-20 scroll-mt-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center max-w-2xl mx-auto"
        >
          <h2 className="text-brand-purple font-semibold tracking-wide uppercase text-sm md:text-base mb-3">
            Stack Tecnológico
          </h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Herramientas modernas para productos confiables
          </h3>
          <p className="text-brand-muted text-base leading-relaxed">
            Selecciono la tecnología adecuada según el problema: velocidad de entrega para
            validar negocios y solidez de arquitectura para escalar.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {stackGroups.map((group, index) => {
            const Icon = STACK_ICONS[group.icon] ?? Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 p-6 md:p-7 rounded-2xl border border-white/10 shadow-lg hover:border-brand-purple/40 transition-all"
              >
                <div className="w-11 h-11 rounded-lg bg-brand-purple/15 border border-brand-purple/30 flex items-center justify-center text-brand-purple mb-4">
                  <Icon size={22} />
                </div>
                <h4 className="text-lg font-heading font-bold text-white mb-2">
                  {group.title}
                </h4>
                <p className="text-brand-muted text-sm leading-relaxed mb-5">
                  {group.subtitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-medium text-brand-light bg-brand-purple/10 border border-brand-purple/20 px-3 py-1.5 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Stack;
