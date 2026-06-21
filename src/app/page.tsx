"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./portfolio.module.css";

// ─── BASE DE DATOS ────────────────────────────────────────────────────────────
// Agrega o quita proyectos y habilidades aquí, el resto es automático.

const proyectos = [
  {
    sector: "sector 01 · web systems",
    titulo: "bdventas",
    descripcion:
      "Sistema de ventas web con dashboards administrativos, gestión de compras y diseño de base de datos relacional. Arquitectura orientada a flujos de negocio reales.",
    tags: [
      { label: "JavaScript", variante: "js" },
      { label: "SQL",        variante: "sql" },
      { label: "JSP",        variante: "jsp" },
    ],
    githubHref: "#",   // ← pega aquí el link de GitHub cuando esté listo
    demoHref: "",      // ← pega aquí el link de demo (déjalo vacío si no hay)
  },
  {
    sector: "sector 02 · ?",
    titulo: "Proyecto 2",           // ← cambia el nombre
    descripcion: "Descripción pendiente.",  // ← describe qué hace
    tags: [
      { label: "Next.js", variante: "next" },
    ],
    githubHref: "#",
    demoHref: "",
  },
];

const habilidades = [
  {
    categoria: "backend & cloud",
    items: ["Firebase", "Railway", "SQL", "JSP"],
  },
  {
    categoria: "frontend & core",
    items: ["JavaScript", "Next.js", "GitHub", "Estructuras de datos"],
  },
  {
    categoria: "ingeniería & gestión",
    items: [
      "Normas ISO de Sistemas",
      "Gestión de Stakeholders",
      "Milestones & Entregables",
      "Flujos de trabajo con IA",
    ],
  },
];

// ─── SOBRE MÍ ────────────────────────────────────────────────────────────────
// Edita cada campo con tu información real. Los valores actuales son un punto
// de partida honesto basado en tu perfil — cámbialo donde no te represente.

const sobreMi = {
  // Dos o tres líneas que resuman quién eres y qué haces. Sin floro.
  intro: `Soy estudiante de Ingeniería Informática con foco en desarrollo frontend
  y fullstack. Me interesa construir interfaces que tengan sentido para quien
  las usa, no solo que funcionen.`,

  // Una frase más personal — qué te mueve, qué buscas.
  enfoque: `Estoy en la etapa en que cada proyecto enseña más que cualquier
  clase. Busco ese primer rol donde pueda aportar desde el día uno y seguir
  creciendo en un equipo real.`,

  // Tres o cuatro puntos concretos que te diferencien.
  puntos: [
    "Formación en normas ISO y gestión de proyectos — no solo código",
    "Cómodo trabajando con IA como herramienta dentro del flujo de trabajo",
    "Atención al detalle en diseño: el frontend tiene que verse bien Y funcionar",
    "Actualmente buscando prácticas o primer empleo en desarrollo web",
  ],
};

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────────
export default function MiPortafolio() {
  const starsRef = useRef<HTMLDivElement>(null);

  // Genera estrellas con JS al montar el componente (SSR-safe)
  useEffect(() => {
    const container = starsRef.current;
    if (!container) return;

    const COUNT = 90;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < COUNT; i++) {
      const star = document.createElement("div");
      star.className = styles.star;
      const size = Math.random() < 0.7 ? 1 : Math.random() < 0.9 ? 1.5 : 2;
      const opacity = (0.15 + Math.random() * 0.55).toFixed(2);
      star.style.cssText = `
        width:${size}px;
        height:${size}px;
        top:${(Math.random() * 100).toFixed(2)}%;
        left:${(Math.random() * 100).toFixed(2)}%;
        opacity:${opacity};
      `;
      fragment.appendChild(star);
    }

    container.appendChild(fragment);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <main className={styles.root}>
      {/* Estrellas y nebulosas */}
      <div ref={starsRef} className={styles.starsLayer} aria-hidden="true" />
      <div className={styles.nebula1} aria-hidden="true" />
      <div className={styles.nebula2} aria-hidden="true" />

      {/* ── NAVEGACIÓN ─────────────────────────────────────────────────────── */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <span className={styles.navLogo}>
            LM<span className={styles.navDot}>.</span>
          </span>
          <div className={styles.navLinks}>
            <a href="#sobre-mi">sobre mí</a>
            <a href="#proyectos">proyectos</a>
            <a href="#educacion">educación</a>
            <a href="#tecnologias">tecnologías</a>
          </div>
        </div>
      </nav>

      <div className={styles.content}>

        {/* ── HERO ───────────────────────────────────────────────────────────── */}
        <section className={styles.hero}>
          {/* Texto — izquierda */}
          <div className={styles.heroText}>
            <div className={styles.heroBadge}>
              <span className={styles.badgeDot} />
              disponible para nuevos retos
            </div>

            <h1 className={styles.heroName}>Louis Martin Manayay Saavedra</h1>
            <p className={styles.heroRole}>
              Desarrollador <span>&amp;</span> Diseñador de Software
            </p>
            <p className={styles.heroCoords}>
              — 12.0464° S, 77.0428° W · sistemas · full-stack
            </p>
            <p className={styles.heroDesc}>
              Especializado en ingeniería de sistemas. Transformo problemas
              complejos en bases de datos robustas e interfaces que realmente
              funcionan.
            </p>
            <a href="mailto:louis13ms@gmail.com" className={styles.btnContact}>
              contactar →
            </a>
          </div>

          {/* Foto / iniciales — derecha */}
          <div className={styles.heroImgWrap}>
            <div className={styles.heroImgRing} />
            <div className={styles.heroImgInner}>
              {/* Cuando tengas la foto, descomenta esto y borra el span: */}
               <Image src="/xd.png" alt="Perfil de Louis" fill priority className="object-cover" /> 
              <span>LM</span>
            </div>
          </div>
        </section>

        {/* ── SOBRE MÍ ───────────────────────────────────────────────────────── */}
        <section id="sobre-mi" className={styles.section}>
          <SectionLabel slash="/" color="amber" label="sobre mí" />

          <div className={styles.sobreGrid}>
            {/* Texto principal */}
            <div className={styles.sobreTexto}>
              <p className={styles.sobreIntro}>{sobreMi.intro}</p>
              <p className={styles.sobreEnfoque}>{sobreMi.enfoque}</p>
            </div>

            {/* Puntos diferenciadores */}
            <div className={styles.sobrePuntos}>
              {sobreMi.puntos.map((punto, i) => (
                <div key={i} className={styles.sobrePunto}>
                  <span className={styles.sobrePuntoNum}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.sobrePuntoText}>{punto}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROYECTOS ──────────────────────────────────────────────────────── */}
        <section id="proyectos" className={styles.section}>
          <SectionLabel slash="/" color="blue" label="proyectos" />

          <div className={styles.projectGrid}>
            {proyectos.map((p, i) => (
              <div key={i} className={styles.projectCard}>
                <div className={styles.cardTopLine} />
                <p className={styles.cardSector}>{p.sector}</p>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>{p.titulo}</h3>
                  <div className={styles.cardActions}>
                    {p.githubHref && (
                      <a href={p.githubHref} className={styles.cardLink} title="Ver código" target="_blank" rel="noopener noreferrer">
                        {/* GitHub icon */}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.34-3.369-1.34-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                        </svg>
                      </a>
                    )}
                    {p.demoHref && (
                      <a href={p.demoHref} className={styles.cardLink} title="Ver demo" target="_blank" rel="noopener noreferrer">
                        ↗
                      </a>
                    )}
                  </div>
                </div>
                <p className={styles.cardDesc}>{p.descripcion}</p>
                <div className={styles.cardTags}>
                  {p.tags.map((t, j) => (
                    <span
                      key={j}
                      className={`${styles.tag} ${styles[`tag_${t.variante}`]}`}
                    >
                      {t.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── EDUCACIÓN ──────────────────────────────────────────────────────── */}
        <section id="educacion" className={styles.section}>
          <SectionLabel slash="/" color="green" label="formación" />

          <div className={styles.eduCard}>
            <div className={styles.eduSideLine} />
            <h3 className={styles.eduDegree}>Grado en Ingeniería Informática</h3>
            <p className={styles.eduUniv}>Universidad Europea</p>
            <p className={styles.eduDesc}>
              Formación integral en arquitectura de software, algoritmos
              avanzados, metodologías de ingeniería y gestión de sistemas de
              información.
            </p>
          </div>
        </section>

        {/* ── HABILIDADES ────────────────────────────────────────────────────── */}
        <section id="tecnologias" className={styles.section}>
          <SectionLabel slash="/" color="violet" label="habilidades" />

          {habilidades.map((cat, i) => (
            <div key={i} className={styles.skillsBlock}>
              <p className={styles.skillsCat}>{cat.categoria}</p>
              <div className={styles.skillsTags}>
                {cat.items.map((item, j) => (
                  <span key={j} className={styles.skillTag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
        <footer className={styles.footer}>
          <span className={styles.footerMono}>Louis Martin · 2025</span>
          <span className={styles.footerMono}>v1.0 · lima, perú</span>
        </footer>
      </div>
    </main>
  );
}

// ─── HELPER: etiqueta de sección ─────────────────────────────────────────────
function SectionLabel({
  slash,
  color,
  label,
}: {
  slash: string;
  color: "blue" | "green" | "violet" | "amber";
  label: string;
}) {
  const colorMap = {
    blue:   "#5b9cf6",
    green:  "#34d399",
    violet: "#9b7cf6",
    amber:  "#f59e0b",
  };
  return (
    <div className={styles.sectionLabel}>
      <span className={styles.sectionSlash} style={{ color: colorMap[color] }}>
        {slash}
      </span>
      <span className={styles.sectionLabelText}>{label}</span>
      <div className={styles.sectionLine} />
    </div>
  );
}