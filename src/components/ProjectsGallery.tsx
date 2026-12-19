"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, X, Ruler, Building2, MapPin, Layers, Maximize2 } from "lucide-react";

type Proyecto = {
  slug: string;
  titulo: string;
  area: string;
  cliente: string;
  sector: string;
  ubicacion: string;
  descripcion: string;
  imagenes: string[];
  contain?: boolean; // fotos verticales: mostrar completas en vez de recortar
  nuevas?: number; // las primeras N imágenes llevan la etiqueta "Avance reciente"
};

// ponytail: datos hardcodeados; mover a src/lib cuando haya más de un puñado de proyectos.
const proyectos: Proyecto[] = [
  {
    slug: "hotel-four-points",
    titulo: "Hotel Four Points",
    area: "23.824 m²",
    cliente: "Caribbean Green Building Inc.",
    sector: "Hotelero",
    ubicacion: "Georgetown, Guyana",
    descripcion:
      "El Four Points by Sheraton – Guyana es un proyecto hotelero de gran escala ubicado en Georgetown, desarrollado bajo los estándares internacionales de la marca Marriott. Con un área construida aproximada de 23.824 m², el proyecto integra habitaciones, zonas comunes, áreas de servicio y espacios complementarios, junto con los diferentes sistemas técnicos y especialidades requeridos para la operación de una infraestructura hotelera de alto nivel. Grupo Contécnica participa en la gerencia integral del proyecto, liderando procesos de control de costos y presupuestos, programación y seguimiento de obra, procura nacional e internacional, coordinación técnica y gestión de contratistas y proveedores. Este acompañamiento permite articular las diferentes disciplinas y etapas de ejecución, anticipar riesgos y controlar los recursos del proyecto, buscando garantizar el cumplimiento de los estándares de calidad, alcance, costo y plazo establecidos para su desarrollo.",
    imagenes: Array.from({ length: 8 }, (_, i) => `/proyectos/hotel-four-points/${i + 1}.webp`),
  },
  {
    slug: "berbice-cricket-stadium",
    titulo: "Berbice Cricket Stadium",
    area: "36.612 m²",
    cliente: "Caribbean Green Construction Inc.",
    sector: "Deportivo",
    ubicacion: "Palmyra Berbice, Guyana",
    descripcion:
      "Construcción de un estadio internacional de cricket y centro multipropósito en Guyana, desarrollado bajo estándares de clase mundial. El proyecto contempla un área construida de 36.612 m², una inversión superior a USD 27 millones y una capacidad para más de 10.000 espectadores. Diseñado para albergar competencias deportivas de alto nivel, así como eventos culturales y de entretenimiento, este complejo representa un hito en la infraestructura deportiva de la región y un referente de ingeniería, calidad y desarrollo sostenible.",
    imagenes: [6, 7, 8, 9, 10, 11, 12, 13, 1, 2, 3, 4, 5].map((n) => `/proyectos/berbice-cricket/${n}.webp`), // 6-13 = avance reciente
    nuevas: 8,
  },
  {
    slug: "government-office-complex",
    titulo: "Government Office Complex",
    area: "54.000 m²",
    cliente: "Caribbean Green Infrastructure Inc.",
    sector: "Gubernamental",
    ubicacion: "Georgetown, Guyana",
    descripcion:
      "El Government Office Complex (GOC) es un ambicioso proyecto de infraestructura gubernamental ubicado en Georgetown, Guyana, concebido para centralizar en un solo complejo moderno las principales entidades del Gobierno y mejorar la eficiencia en la prestación de servicios públicos. El desarrollo comprende la construcción de cuatro torres de oficinas de doce niveles con capacidad para albergar aproximadamente 6.000 funcionarios, además de un edificio de servicios, helipuerto, áreas de estacionamiento y obras de urbanismo complementarias. El proyecto incorpora sistemas de alta tecnología para climatización, protección contra incendios, abastecimiento de agua, tratamiento de aguas residuales, respaldo eléctrico y gestión inteligente de edificios, siguiendo estándares internacionales de diseño y construcción. Asimismo, busca cumplir criterios de sostenibilidad y eficiencia energética mediante la certificación EDGE, consolidándose como uno de los proyectos públicos más importantes y representativos del crecimiento económico e institucional de Guyana.",
    imagenes: Array.from({ length: 8 }, (_, i) => `/proyectos/goc/${i + 1}.webp`),
  },
  {
    slug: "proyecto-privado-cajica",
    titulo: "Proyecto Privado Cajicá",
    area: "800 m²",
    cliente: "Privado",
    sector: "Construcción y remodelación",
    ubicacion: "Cajicá, Colombia",
    descripcion:
      "El proyecto, ubicado en Cajicá, Cundinamarca, está conformado por cuatro viviendas unifamiliares de tres pisos, cada una con un área aproximada de 60 m² por nivel, para un total cercano a 180 m² construidos por unidad. La distribución fue planteada para aprovechar de manera eficiente los espacios, integrando sala, comedor y cocina abierta con las áreas exteriores. Cada vivienda cuenta con habitaciones con buena iluminación y ventilación natural, baños con divisiones en vidrio templado, vestier, zona de ropas independiente, dos parqueaderos, jardín privado y una zona cubierta de BBQ para reuniones y actividades familiares. En materia de acabados se destacan las fachadas en ladrillo a la vista, la ventanería de gran formato, la carpintería arquitectónica fabricada a la medida, los mesones tipo mármol, los pisos en tonos madera y las escaleras de estructura metálica con peldaños en madera y barandas en vidrio. Las cubiertas inclinadas con estructura de madera a la vista complementan el diseño y aportan calidez a los espacios del último nivel. El proyecto tuvo un presupuesto aproximado de $600 millones de pesos por vivienda, equivalente a una inversión total cercana a los $2.400 millones.",
    imagenes: Array.from({ length: 17 }, (_, i) => `/proyectos/cajica-2/${i + 1}.webp`),
  },
];

const meta = [
  { icon: Ruler, label: "Área construida", key: "area" as const },
  { icon: Building2, label: "Cliente", key: "cliente" as const },
  { icon: Layers, label: "Sector", key: "sector" as const },
  { icon: MapPin, label: "Ubicación", key: "ubicacion" as const },
];

const NuevaBadge = ({ className }: { className: string }) => (
  <span className={`pointer-events-none absolute z-20 flex items-center gap-1.5 rounded-full bg-blue-brand px-3 py-1.5 text-xs font-semibold text-white shadow-navy ${className}`}>
    <span className="h-1.5 w-1.5 rounded-full bg-white" /> Avance reciente
  </span>
);

function ProjectBlock({ proyecto, first }: { proyecto: Proyecto; first: boolean }) {
  const imgs = proyecto.imagenes;
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + imgs.length) % imgs.length),
    [imgs.length]
  );

  // Swipe en móvil (carrusel y lightbox)
  // Mantener visible (centrada) la miniatura activa. scrollTo en la tira, no scrollIntoView: ese también movería la página.
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = strip.current?.children[index] as HTMLElement | undefined;
    if (!strip.current || !el) return;
    strip.current.scrollTo({ left: el.offsetLeft - (strip.current.clientWidth - el.clientWidth) / 2, behavior: "smooth" });
  }, [index]);

  const touchX = useRef(0);
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => (touchX.current = e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    },
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, go]);

  return (
    <div id={proyecto.slug} className={`scroll-mt-28 ${first ? "" : "pt-16 mt-16 border-t border-border"}`}>
      <div className="mb-6">
        <span className="section-badge mb-3">{proyecto.sector}</span>
        <h2 className="font-display text-navy text-2xl md:text-3xl font-extrabold mt-3">
          {proyecto.titulo}
        </h2>
      </div>

      {/* Imágenes a la izquierda, card de datos a la derecha */}
      <div className="grid gap-8 lg:grid-cols-3 items-start">
        {/* min-w-0: sin esto la fila de miniaturas ensancha la columna y rompe el carrusel */}
        <div className="min-w-0 lg:col-span-2">
      {/* Carrusel */}
      <div {...swipe} className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-secondary shadow-deep">
        <button
          onClick={() => setLightbox(true)}
          className="absolute inset-0 z-10 cursor-zoom-in"
          aria-label="Ampliar imagen"
        />
        <Image
          src={imgs[index]}
          alt={`${proyecto.titulo} — imagen ${index + 1}`}
          fill
          priority={first}
          sizes="(max-width: 768px) 100vw, 900px"
          quality={90}
          className={proyecto.contain ? "object-contain" : "object-cover"}
        />

        {/* Flechas */}
        <button
          onClick={() => go(-1)}
          className="absolute left-2 md:left-3 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-navy/70 text-white backdrop-blur transition hover:bg-navy"
          aria-label="Imagen anterior"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={() => go(1)}
          className="absolute right-2 md:right-3 top-1/2 z-20 -translate-y-1/2 flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-navy/70 text-white backdrop-blur transition hover:bg-navy"
          aria-label="Imagen siguiente"
        >
          <ChevronRight size={22} />
        </button>

        {index < (proyecto.nuevas ?? 0) && <NuevaBadge className="left-3 top-3" />}

        {/* Hint + contador */}
        <div className="pointer-events-none absolute right-3 top-3 z-20 flex items-center gap-1.5 rounded-full bg-navy/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          <Maximize2 size={12} /> {index + 1}/{imgs.length}
        </div>
      </div>

      {/* Miniaturas */}
      <div ref={strip} className="relative mt-3 flex gap-2 overflow-x-auto p-px pb-2">
        {imgs.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setIndex(i)}
            className={`relative h-16 w-24 flex-shrink-0 overflow-hidden rounded-lg ring-2 transition ${
              i === index ? "ring-blue-brand" : "ring-transparent opacity-60 hover:opacity-100"
            }`}
            aria-label={`Ver imagen ${i + 1}`}
          >
            <Image src={src} alt="" fill sizes="96px" className="object-cover" />
            {i < (proyecto.nuevas ?? 0) && (
              <span className="absolute left-1 top-1 rounded bg-blue-brand px-1 text-[9px] font-bold uppercase leading-4 text-white">Nueva</span>
            )}
          </button>
        ))}
      </div>
        </div>

        {/* Card de datos */}
        <div className="rounded-2xl border border-border bg-secondary/50 p-6">
          <ul className="space-y-4">
            {meta.map(({ icon: Icon, label, key }) => (
              <li key={key} className="flex items-start gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-pale text-blue-brand">
                  <Icon size={16} />
                </div>
                <div>
                  <span className="block font-body text-xs text-muted-foreground">{label}</span>
                  <span className="font-display text-navy text-sm font-bold">{proyecto[key]}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Descripción */}
      <p className="mt-8 font-body text-muted-foreground leading-relaxed">{proyecto.descripcion}</p>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/95 backdrop-blur-sm"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Cerrar"
          >
            <X size={24} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Anterior"
          >
            <ChevronLeft size={26} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); go(1); }}
            className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Siguiente"
          >
            <ChevronRight size={26} />
          </button>
          <div className="relative h-[80vh] w-[92vw] max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={imgs[index]}
              alt={`${proyecto.titulo} — imagen ${index + 1}`}
              fill
              sizes="92vw"
          quality={90}
              className="object-contain"
            />
          </div>
          {index < (proyecto.nuevas ?? 0) && <NuevaBadge className="left-5 top-5" />}
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white">
            {index + 1} / {imgs.length}
          </span>
        </div>
      )}
    </div>
  );
}

const ProjectsGallery = () => (
  <div className="container mx-auto py-16">
    {proyectos.map((p, i) => (
      <ProjectBlock key={p.titulo} proyecto={p} first={i === 0} />
    ))}
  </div>
);

export default ProjectsGallery;
