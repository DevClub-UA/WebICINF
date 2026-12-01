// PAGINA - LISTADO DE NOTICIAS Y ACTIVIDADES.
// Estructurar, Diseñar y crear en base al prototipo de Figma (Pagina Noticias/Actividades en Figma)
// No es necesario crear texto para todas las noticias y actividades, basta con 2 Noticas y 2 Actividades.
// La paginacion no se implementa por ahora, ni la busqueda, pero deben estar modelados. ----
//

import { useState, useRef } from "react";
import styles from "./News.module.css";

const noticias = [
  { id: 1, categoria: "Académico", titulo: "Ayudantías de Programación Avanzada abren nuevos cupos", descripcion: "Estudiantes de segundo año podrán reforzar estructuras de datos con apoyo de ayudantes de cursos superiores." },
  { id: 2, categoria: "Académico", titulo: "Ajustes a la malla curricular para el próximo año", descripcion: "Revisa los cambios en asignaturas de especialidad y los nuevos electivos disponibles." },
  { id: 3, categoria: "Académico", titulo: "Calendario de evaluaciones del segundo semestre", descripcion: "Consulta las fechas de exámenes y entregas de proyectos de cada nivel." },
  { id: 4, categoria: "Académico", titulo: "Jornada de orientación para estudiantes de primer año", descripcion: "Conoce los laboratorios, las herramientas y los equipos de apoyo de la carrera." },
  { id: 5, categoria: "Investigación", titulo: "Proyectos de inteligencia artificial se presentan en la jornada anual", descripcion: "Equipos de estudiantes y docentes muestran avances en visión por computador y procesamiento de lenguaje." },
  { id: 6, categoria: "Investigación", titulo: "Nuevo artículo sobre redes neuronales aplicadas a la agricultura", descripcion: "El estudio propone un modelo para estimar el rendimiento de cultivos a partir de imágenes satelitales." },
  { id: 7, categoria: "Investigación", titulo: "Convocatoria a fondos internos para proyectos de investigación", descripcion: "Docentes y estudiantes tesistas pueden postular hasta el cierre de la convocatoria." },
  { id: 8, categoria: "Investigación", titulo: "Seminario de ciencia de datos reúne a investigadores de la región", descripcion: "Se discutieron casos de análisis de datos en salud, energía y educación." },
  { id: 9, categoria: "Vida Estudiantil", titulo: "Campeonato interno de programación competitiva", descripcion: "Equipos de tres personas resolverán problemas de algoritmos en una jornada de cuatro horas." },
  { id: 10, categoria: "Vida Estudiantil", titulo: "Taller de currículum y entrevistas técnicas", descripcion: "Aprende a presentar tus proyectos y a prepararte para procesos de selección en tecnología." },
  { id: 11, categoria: "Vida Estudiantil", titulo: "Centro de estudiantes convoca a nuevos voluntarios", descripcion: "Súmate a las comisiones de eventos, comunicaciones y apoyo a primer año." },
  { id: 12, categoria: "Vida Estudiantil", titulo: "Torneo de videojuegos cierra la semana de la carrera", descripcion: "Estudiantes de todos los niveles compiten en un torneo abierto a la comunidad." },
  { id: 13, categoria: "Vinculación", titulo: "Alianza con empresas regionales para prácticas profesionales", descripcion: "Se abren cupos de práctica en desarrollo de software y soporte de infraestructura." },
  { id: 14, categoria: "Vinculación", titulo: "Egresados comparten su experiencia en la industria", descripcion: "Una charla abierta sobre trayectorias laborales y las habilidades más valoradas en el mercado." },
  { id: 15, categoria: "Vinculación", titulo: "Estudiantes desarrollan una aplicación para una organización local", descripcion: "El proyecto de servicio busca digitalizar la gestión de inscripciones de una junta de vecinos." },
  { id: 16, categoria: "Tecnología", titulo: "Taller introductorio de desarrollo web con JavaScript", descripcion: "Una sesión práctica para construir y publicar tu primera página dinámica." },
  { id: 17, categoria: "Tecnología", titulo: "Introducción a la computación en la nube para estudiantes", descripcion: "Conoce los servicios básicos de despliegue y cómo usarlos en tus proyectos de curso." },
  { id: 18, categoria: "Tecnología", titulo: "Charla sobre buenas prácticas de ciberseguridad", descripcion: "Aprende a proteger cuentas, datos y aplicaciones con medidas simples y efectivas." }
];

const categorias = [
  { nombre: "Todas" },
  { nombre: "Académico" },
  { nombre: "Investigación" },
  { nombre: "Vida Estudiantil" },
  { nombre: "Vinculación" },
  { nombre: "Tecnología" }
];

const actividades = [
  { id: 1, etiqueta: "Evento/Actividad", fecha: "20 de Octubre", titulo: "Congreso Ingeniería Aplicada" },
  { id: 2, etiqueta: "Evento/Actividad", fecha: "28 de Noviembre", titulo: "Feria de Proyectos de Título" },
  { id: 3, etiqueta: "Evento/Actividad", fecha: "5 de Diciembre", titulo: "Charla de Ciberseguridad" }
];

const POR_PAGINA = 3;

const normalizar = (texto: string) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function News() {
  const [pagina, setPagina] = useState(1);
  const [categoria, setCategoria] = useState("Todas");
  const [busqueda, setBusqueda] = useState("");
  const tituloRef = useRef<HTMLHeadingElement>(null);

  const q = normalizar(busqueda.trim());
  const noticiasFiltradas = noticias.filter(
    (n) =>
      (categoria === "Todas" || n.categoria === categoria) &&
      (!q || normalizar(`${n.titulo} ${n.descripcion} ${n.categoria}`).includes(q))
  );

  const totalPaginas = Math.max(1, Math.ceil(noticiasFiltradas.length / POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas);
  const inicio = (paginaActual - 1) * POR_PAGINA;
  const noticiasPaginadas = noticiasFiltradas.slice(inicio, inicio + POR_PAGINA);

  const cambiarPagina = (nuevaPagina: number) => {
    setPagina(nuevaPagina);
    if (tituloRef.current) {
      tituloRef.current.scrollIntoView({ behavior: "smooth" });
      tituloRef.current.focus({ preventScroll: true });
    }
  };

  const renderPaginacion = (ariaLabel: string) => (
    <nav className={styles.paginacion} aria-label={ariaLabel}>
      <button
        type="button"
        aria-label="Página anterior"
        disabled={paginaActual === 1}
        onClick={() => cambiarPagina(paginaActual - 1)}
      >
        ←
      </button>

      {Array.from({ length: totalPaginas }, (_, idx) => idx + 1).map((num) => (
        <button
          key={num}
          type="button"
          aria-label={`Página ${num}`}
          aria-current={num === paginaActual ? "page" : undefined}
          onClick={() => cambiarPagina(num)}
        >
          {num}
        </button>
      ))}

      <button
        type="button"
        aria-label="Página siguiente"
        disabled={paginaActual === totalPaginas}
        onClick={() => cambiarPagina(paginaActual + 1)}
      >
        →
      </button>
    </nav>
  );

  return (
    <div className={styles.page}>
      <header className={styles.navbar}>
        <div className={styles.navbar__inner}>
          <a href="#" className={styles.navbar__marca}>Ingeniería Civil Informática</a>
          <nav className={styles.navbar__links} aria-label="Principal">
            <a href="#">Malla Curricular</a>
            <a href="#" aria-current="page">Noticias</a>
            <a href="#">Cuerpo Docente</a>
            <a href="#">Comunidad</a>
          </nav>
          <div className={styles.navbar__acciones}>
            <button className={styles["icono-btn"]} type="button" aria-label="Cambiar entre modo claro y oscuro">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            </button>
            <button className={styles["icono-btn"]} type="button" aria-label="Cambiar idioma">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className={styles.contenido}>
        <section className={styles.noticias} aria-labelledby="titulo-noticias">
          <h1 id="titulo-noticias" ref={tituloRef} tabIndex={-1}>
            Noticias y Actividades
          </h1>

          {renderPaginacion("Paginación superior")}

          <div id="lista-noticias" className={styles["lista-noticias"]}>
            {noticiasPaginadas.length === 0 ? (
              <p className={styles.vacio}>
                No encontramos noticias con esos criterios. Prueba con otra palabra o categoría.
              </p>
            ) : (
              noticiasPaginadas.map((n) => (
                <article key={n.id} className={styles.tarjeta}>
                  <p className={styles.tarjeta__categoria}>{n.categoria}</p>
                  <h3 className={styles.tarjeta__titulo}>
                    <a href="#">{n.titulo}</a>
                  </h3>
                  <p className={styles.tarjeta__desc}>{n.descripcion}</p>
                </article>
              ))
            )}
          </div>

          {renderPaginacion("Paginación inferior")}
        </section>

        <aside className={styles.sidebar} aria-label="Búsqueda, categorías y actividades">
          <form
            className={styles.buscador}
            id="form-buscar"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="search"
              id="buscar"
              placeholder="Buscar"
              aria-label="Buscar noticias"
              autoComplete="off"
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value);
                setPagina(1);
              }}
            />
            <button type="submit" aria-label="Buscar">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
          </form>

          <section aria-labelledby="titulo-categorias">
            <h2 id="titulo-categorias">Categorías</h2>
            <ul id="lista-categorias" className={styles.categorias}>
              {categorias.map((c) => {
                const total =
                  c.nombre === "Todas"
                    ? noticias.length
                    : noticias.filter((n) => n.categoria === c.nombre).length;

                return (
                  <li key={c.nombre}>
                    <button
                      type="button"
                      aria-pressed={categoria === c.nombre}
                      onClick={() => {
                        setCategoria(c.nombre);
                        setPagina(1);
                      }}
                    >
                      <span>{c.nombre}</span>
                      <span className={styles.contador}>{total}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="titulo-actividades">
            <div className={styles.sidebar__cab}>
              <h2 id="titulo-actividades">Actividades</h2>
              <a href="#" className={styles["ver-mas"]}>Ver más →</a>
            </div>
            <div id="lista-actividades" className={styles.actividades}>
              {actividades.map((a) => (
                <a key={a.id} href="#" className={styles.actividad}>
                  <span className={styles.actividad__etiqueta}>{a.etiqueta}</span>
                  <p className={styles.actividad__fecha}>{a.fecha}</p>
                  <h3 className={styles.actividad__titulo}>{a.titulo}</h3>
                </a>
              ))}
            </div>
          </section>
        </aside>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footer__inner}>
          <div>
            <p className={styles.footer__univ}>Universidad Autónoma de Chile</p>
            <p>Ingeniería Civil Informática - Temuco</p>
          </div>
          <div>
            <h2>Enlaces Académicos</h2>
            <ul>
              <li><a href="#">Noticias</a></li>
              <li><a href="#">Publicaciones</a></li>
              <li><a href="#">Actividades</a></li>
            </ul>
          </div>
          <div>
            <h2>Contacto</h2>
            <ul>
              <li><a href="#">Malla Curricular</a></li>
              <li><a href="#">Cuerpo Académico</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default News;