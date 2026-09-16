"use client";

import { useEffect, useRef, useState } from "react";
import { ClipboardCheck, Calculator, PenTool, BarChart3, Hammer, CheckCircle2 } from "lucide-react";

// ponytail: descripciones recortadas a una o dos frases; el texto completo del PDF va en tarjetas expandibles si el cliente lo pide.
const servicios = [
  {
    icon: ClipboardCheck,
    title: "Gerencia de Proyectos",
    description:
      "Asumimos la dirección, administración y control integral de los intereses de nuestros clientes, acompañando todas las fases del proyecto desde su inicio hasta su liquidación.",
    items: ["Interventoría de proyectos", "Gestión de contratación", "Gestión técnica"],
  },
  {
    icon: Calculator,
    title: "Presupuestos y Cronogramas de Obra",
    description:
      "Medición de cantidades, estimación de costos, presupuestos a nivel de anteproyecto y comparativo, programas definitivos de obra y flujos de caja proyectados.",
    items: ["Control de costo", "Control de cronograma", "Gestión de recursos"],
  },
  {
    icon: PenTool,
    title: "Coordinación de Diseños",
    description:
      "Coordinación técnica de los diseños desde la planeación, con metodología BIM para identificar cruces entre especialidades y anticipar errores en obra.",
    items: ["Coordinación BIM", "Gestión de trámites", "Seguimiento 2D a 7D"],
  },
  {
    icon: BarChart3,
    title: "Estructuración de Proyectos",
    description:
      "Análisis de riesgo desde la prefactibilidad hasta el análisis definitivo de costos, para que nuestros clientes tomen las decisiones más acertadas en cada etapa.",
    items: ["Prefactibilidad", "Factibilidad", "Definitivos"],
  },
  {
    icon: Hammer,
    title: "Construcción y Remodelaciones",
    description:
      "Remodelación de espacios residenciales y comerciales con servicios personalizados, cumplimiento en plazos y satisfacción total del cliente.",
    items: [
      "Remodelación de interiores y exteriores",
      "Construcción de espacios personalizados",
      "Diseño y planificación de proyectos",
      "Consultoría y gestión de proyectos",
    ],
  },
];

const ServicesSection = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="servicios" className="py-24 bg-white" ref={ref}>
      <div className="container mx-auto">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}>
          <span className="section-badge mb-4 inline-flex">Lo que hacemos</span>
          <h2 className="font-display text-navy text-3xl md:text-4xl font-extrabold mt-3 mb-4">
            Nuestros Servicios
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
            Brindamos soluciones integrales que acompañan a nuestros clientes desde la concepción hasta la entrega final.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicios.map((srv, i) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.title}
                className={`group bg-white border border-border rounded-xl p-7 card-lift cursor-default transition-all duration-700 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 100 + 150}ms` }}
              >
                <div className="w-12 h-12 bg-blue-pale rounded-xl flex items-center justify-center mb-5 group-hover:bg-navy group-hover:shadow-navy transition-all duration-300">
                  <Icon size={22} className="text-blue-brand group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display text-navy text-base font-bold mb-2">
                  {srv.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm leading-relaxed mb-5">
                  {srv.description}
                </p>
                <ul className="space-y-2 pt-4 border-t border-border">
                  {srv.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-blue-brand flex-shrink-0" />
                      <span className="font-body text-foreground text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
