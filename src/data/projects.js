// Inventario de proyectos del portafolio.
// Ordenados priorizando impacto comercial real y solidez de ingeniería.
// `icon` se traduce en Projects.jsx a un componente de lucide-react.

export const projects = [
  {
    id: 'arepas-la-troncal',
    category: 'Caso Real B2B · Comercio',
    name: 'Arepas La Troncal',
    description:
      'Digitalización comercial y operativa de una fábrica tradicional con más de 30 años en Caucasia: catálogo interactivo, pedidos directos por WhatsApp y panel administrativo de productos e inventario sobre Supabase.',
    tech: ['Angular', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    icon: 'store',
    repo: 'https://github.com/arenasantiago/arepaslatroncalv.2',
    demo: 'https://arepaslatroncal.com',
  },
  {
    id: 'truth-tribunal',
    category: 'IA en Tiempo Real · 67 Tests',
    name: 'Truth Tribunal',
    description:
      'Plataforma colaborativa en tiempo real para auditar afirmaciones y contenido viral con IA: jurado en vivo, investigación web automatizada y worker resiliente respaldado por 67 pruebas automatizadas.',
    tech: ['Next.js', 'TypeScript', 'Convex', 'LLMs / IA'],
    icon: 'scale',
    repo: 'https://github.com/arenasantiago/burningtoken',
    demo: 'https://brave-lemur-868.convex.site',
  },
  {
    id: 'joyeria-rous',
    category: 'E-Commerce',
    name: 'Joyería Rous',
    description:
      'Tienda online responsive para una marca de joyería en plata 925 y 950: catálogo con filtros dinámicos, carrito persistente, flujo de checkout y panel de gestión de inventario.',
    tech: ['Angular', 'TypeScript', 'Tailwind CSS', 'RxJS'],
    icon: 'gem',
    repo: 'https://github.com/arenasantiago/joyeria-rouss',
    demo: 'https://joyeria-rouss.vercel.app',
  },
  {
    id: 'reptools',
    category: 'Marketplace Automotriz',
    name: 'REPTOOLS',
    description:
      'Marketplace especializado de repuestos para motocicletas con filtro inteligente de compatibilidad ("Le sirve a tu moto"), módulos de comprador y vendedor, API Express con JWT y PostgreSQL.',
    tech: ['React', 'Node.js / Express', 'PostgreSQL', 'JWT'],
    icon: 'wrench',
    repo: 'https://github.com/arenasantiago/reptools',
    demo: 'https://reptools.onrender.com/',
  },
  {
    id: 'parqueadero-vehiculos',
    category: 'Backend Enterprise',
    name: 'API Parqueadero de Vehículos',
    description:
      'API REST empresarial para control de acceso vehicular: gestión de celdas para carros y motos, liquidación automática de tarifas por permanencia y servicios adicionales sobre MySQL.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    icon: 'car',
    repo: 'https://github.com/arenasantiago/parqueaderovehiculos',
    demo: null,
  },
  {
    id: 'fisica-simulador',
    category: 'Visualización Interactiva',
    name: 'Simulador de Conservación de Energía',
    description:
      'Aplicación web interactiva que modela y visualiza la conservación de la energía mecánica en tiempo real, integrando gráficos analíticos con D3.js y validación matemática.',
    tech: ['React', 'TypeScript', 'D3.js'],
    icon: 'atom',
    repo: 'https://github.com/arenasantiago/fisica-simulador',
    demo: 'https://fisica-simulador.vercel.app',
  },
  {
    id: 'gymstatus',
    category: 'App Móvil Full-Stack',
    name: 'GymStatus',
    description:
      'Aplicación móvil multiplataforma para seguimiento físico, cálculo de indicadores corporales (IMC/ICC) y gestión de progreso, conectada a un backend propio en Node.js y MongoDB.',
    tech: ['React Native', 'Expo', 'Node.js', 'MongoDB'],
    icon: 'dumbbell',
    repo: 'https://github.com/arenasantiago/gymstatus',
    demo: null,
  },
];
