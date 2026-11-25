import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Briefcase } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Briefcase,
    title: 'Visión de Negocio + Ingeniería',
    description:
      'No solo escribo código: entiendo costos, inventarios, embudos de venta por WhatsApp y la urgencia real de quien dirige un negocio.',
  },
  {
    icon: ShieldCheck,
    title: 'Experiencia bajo SLAs Críticos',
    description:
      'Trayectoria previa coordinando operaciones técnicas en telecomunicaciones (GPON/HFC, Salesforce, Siebel) con métricas estrictas de respuesta.',
  },
  {
    icon: Zap,
    title: 'Entregas Ágiles y Mantenibles',
    description:
      'Comunicación directa sin tecnicismos innecesarios, avances visibles cada semana y software documentado que no te deja atado.',
  },
];

function About() {
  return (
    <section id="sobre-mi" className="w-full px-6 py-20 scroll-mt-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <h2 className="text-brand-purple font-semibold tracking-wide uppercase text-sm md:text-base mb-3">
              Sobre mí
            </h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-5 leading-tight">
              Ingeniería de software enfocada en resolver problemas del mundo real
            </h3>
            <div className="space-y-4 text-brand-muted text-base leading-relaxed">
              <p>
                Soy <strong className="text-white font-semibold">Santiago Arenas</strong>,
                desarrollador de software desde Medellín, Colombia (9.º semestre de
                Ingeniería de Software en el Tecnológico de Antioquia).
              </p>
              <p>
                Combino formación sólida en arquitectura backend (<strong className="text-brand-light font-medium">Java, Spring Boot, SQL</strong>)
                y desarrollo web moderno (<strong className="text-brand-light font-medium">React, Angular, TypeScript</strong>)
                con herramientas de Inteligencia Artificial para entregar productos rápidos,
                estables y listos para producir resultados.
              </p>
              <p>
                Antes de dedicarme de lleno al desarrollo trabajé en soporte y coordinación de
                infraestructura crítica de telecomunicaciones, donde aprendí que la tecnología
                solo sirve cuando funciona a tiempo, cuadra las cuentas y facilita el trabajo de
                las personas.
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-6 space-y-4">
            {HIGHLIGHTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 bg-white/5 p-5 rounded-2xl border border-white/10 hover:border-brand-purple/35 transition-all"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-brand-purple/15 border border-brand-purple/30 flex items-center justify-center text-brand-purple">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h4 className="text-base font-heading font-bold text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
