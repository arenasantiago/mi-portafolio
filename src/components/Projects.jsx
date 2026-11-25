import { motion } from 'framer-motion';
import {
  GitBranch,
  ExternalLink,
  Scale,
  Gem,
  Atom,
  Dumbbell,
  Car,
  Store,
  Wrench,
} from 'lucide-react';
import { projects } from '../data/projects';

// Mapa de claves de icono -> componente de lucide-react.
const ICONS = {
  store: Store,
  scale: Scale,
  gem: Gem,
  wrench: Wrench,
  car: Car,
  atom: Atom,
  dumbbell: Dumbbell,
};

function ProjectCard({ project, index }) {
  const Icon = ICONS[project.icon] ?? Scale;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.07 }}
      className="flex flex-col bg-white/5 p-6 rounded-2xl border border-white/10 shadow-lg hover:border-brand-purple/40 hover:bg-white/[0.07] transition-all"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-brand-purple/15 border border-brand-purple/30 flex items-center justify-center text-brand-purple">
          <Icon size={22} />
        </div>
        {project.category && (
          <span className="text-[11px] font-medium text-brand-muted bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
            {project.category}
          </span>
        )}
      </div>

      <h3 className="text-lg font-heading font-bold text-white leading-tight mb-3">
        {project.name}
      </h3>

      <p className="text-brand-muted text-sm leading-relaxed mb-5 flex-grow">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="text-xs font-medium text-brand-light bg-brand-purple/10 border border-brand-purple/20 px-2.5 py-1 rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mt-auto">
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 text-sm font-medium text-white bg-brand-purple hover:bg-purple-600 px-4 py-2 rounded-lg transition-all shadow-[0_0_15px_rgba(139,92,246,0.25)] hover:shadow-[0_0_22px_rgba(139,92,246,0.45)]"
          >
            <ExternalLink size={16} /> Ver Demo
          </a>
        )}
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className={`flex items-center justify-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-all ${
            project.demo
              ? 'text-brand-light border border-brand-muted/50 hover:border-brand-purple hover:text-brand-purple bg-white/5 hover:bg-brand-purple/10'
              : 'text-white bg-brand-purple hover:bg-purple-600 shadow-[0_0_15px_rgba(139,92,246,0.25)] hover:shadow-[0_0_22px_rgba(139,92,246,0.45)]'
          }`}
        >
          <GitBranch size={16} /> Código
        </a>
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <section id="proyectos" className="w-full px-6 py-20 scroll-mt-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center max-w-2xl mx-auto"
        >
          <h2 className="text-brand-purple font-semibold tracking-wide uppercase text-sm md:text-base mb-3">
            Portafolio
          </h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Proyectos reales y casos de ingeniería
          </h3>
          <p className="text-brand-muted text-base leading-relaxed">
            Productos construidos de principio a fin: desde e-commerce para negocios en
            operación hasta arquitecturas en tiempo real con Inteligencia Artificial.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
