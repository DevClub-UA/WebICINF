import { useState } from "react";
import styles from "./NewsDetail.module.css";

interface Noticia {
  id: number;
  titulo: string;
  categoria: string;
  fecha: string;
  autor: string;
  descripcion: string;
  imagenPrincipal: string;
  pieImagenPrincipal: string;
  imagenSecundaria: string;
  pieImagenSecundaria: string;
  subtituloCuerpo: string;
  parrafos: string[];
  cita: string;
}

const NOTICIAS_SIMULADAS: Noticia[] = [
  {
    id: 1,
    titulo: "Estudiantes de Ingeniería Civil en Informática desarrollan sistema IoT para monitoreo ambiental en campus",
    categoria: "Proyectos",
    fecha: "28 de noviembre, 2026",
    autor: "Por Dirección de Carrera ICINF · Sede Temuco",
    descripcion:
      "El prototipo integra sensores de calidad del aire, microcontroladores de bajo consumo y paneles analíticos en tiempo real para optimizar la ventilación en salas y laboratorios.",
    imagenPrincipal:
      "https://placehold.co/960x540/1f2937/ffffff?text=Prototipo+IoT+y+Sensores+Ambientales",
    pieImagenPrincipal:
      "Nodo sensor ensamblado en laboratorio de hardware de la Facultad de Ingeniería.",
    imagenSecundaria:
      "https://placehold.co/800x420/2b2b2b/ffffff?text=Dashboard+de+Telemetria+en+Tiempo+Real",
    pieImagenSecundaria:
      "Visualización de series temporales de CO₂, temperatura y humedad relativa.",
    subtituloCuerpo: "Arquitectura embebida y visualización de datos",
    parrafos: [
      "Durante el segundo semestre académico, equipos de estudiantes diseñaron e implementaron una solución integral capaz de capturar concentraciones de dióxido de carbono, temperatura y humedad relativa de forma continua en espacios universitarios de alta circulación.",
      "La arquitectura del sistema combina nodos inalámbricos basados en microcontroladores ESP32, transmisión mediante protocolo MQTT y almacenamiento en bases de datos de series temporales para detectar patrones de ocupación y calidad ambiental.",
      "Esta iniciativa forma parte de los talleres prácticos de integración tecnológica, donde el alumnado aplica conocimientos de redes, programación de sistemas embebidos y análisis de datos frente a problemáticas reales de infraestructura."
    ],
    cita:
      "Integrar electrónica, protocolos de red y análisis de datos permite que los estudiantes validen soluciones completas desde el hardware hasta la interfaz de usuario."
  },
  {
    id: 2,
    titulo: "Facultad de Ingeniería realiza jornada de ciberseguridad e inteligencia artificial aplicada",
    categoria: "Eventos",
    fecha: "21 de noviembre, 2026",
    autor: "Por Comité de Extensión · Facultad de Ingeniería",
    descripcion:
      "Charlas técnicas, talleres defensivos y demostraciones de modelos predictivos reunieron a estudiantes, docentes y especialistas de la industria tecnológica regional.",
    imagenPrincipal:
      "https://placehold.co/960x540/1f2937/ffffff?text=Jornada+de+Ciberseguridad+e+IA",
    pieImagenPrincipal:
      "Auditorio principal durante el panel de seguridad en infraestructuras críticas.",
    imagenSecundaria:
      "https://placehold.co/800x420/2b2b2b/ffffff?text=Taller+Practico+de+Analisis+de+Vulnerabilidades",
    pieImagenSecundaria:
      "Sesión práctica de auditoría de redes y respuesta ante incidentes.",
    subtituloCuerpo: "Vinculación con desafíos actuales de la industria TI",
    parrafos: [
      "La jornada abordó el impacto de los modelos generativos en el desarrollo de software moderno junto con las principales estrategias de defensa ante amenazas en entornos cloud y redes corporativas.",
      "Durante el bloque vespertino se desarrollaron talleres prácticos en laboratorio donde los participantes pusieron a prueba técnicas de endurecimiento de servidores, análisis de tráfico y automatización de detección de anomalías."
    ],
    cita:
      "La formación continua en seguridad informática y ciencia de datos es un pilar clave para enfrentar los estándares actuales del sector tecnológico."
  },
  {
    id: 3,
    titulo: "Nuevos convenios de práctica profesional fortalecen inserción en desarrollo de software",
    categoria: "Convenios",
    fecha: "14 de noviembre, 2026",
    autor: "Por Coordinación de Prácticas · ICINF",
    descripcion:
      "Alianzas con empresas tecnológicas permitirán a estudiantes de últimos años integrarse a equipos ágiles de ingeniería de datos, desarrollo full-stack y arquitectura cloud.",
    imagenPrincipal:
      "https://placehold.co/960x540/1f2937/ffffff?text=Convenios+con+Empresas+Tecnologicas",
    pieImagenPrincipal:
      "Firma de acuerdo de colaboración entre representantes empresariales y autoridades de carrera.",
    imagenSecundaria:
      "https://placehold.co/800x420/2b2b2b/ffffff?text=Equipos+de+Desarrollo+y+Mentoria",
    pieImagenSecundaria:
      "Sesión de inducción sobre metodologías ágiles y control de versiones.",
    subtituloCuerpo: "Experiencia temprana en entornos productivos",
    parrafos: [
      "A través de estos acuerdos, los estudiantes contarán con cupos semestrales de práctica profesional y desarrollo de proyectos de título guiados por mentores técnicos de cada organización.",
      "Las líneas de trabajo contemplan el diseño de plataformas web escalables, pipelines de procesamiento de datos y automatización de pruebas de software."
    ],
    cita:
      "El contacto temprano con flujos reales de ingeniería acorta la brecha entre la formación universitaria y el desempeño profesional."
  },
  {
    id: 4,
    titulo: "Laboratorio de Ciencia de Datos incorpora nueva infraestructura de cómputo para investigación",
    categoria: "I+D",
    fecha: "05 de noviembre, 2026",
    autor: "Por Área de Investigación y Desarrollo · Sede Temuco",
    descripcion:
      "El equipamiento permitirá acelerar el entrenamiento de modelos de aprendizaje automático, visión por computador y simulaciones de algoritmos complejos.",
    imagenPrincipal:
      "https://placehold.co/960x540/1f2937/ffffff?text=Infraestructura+de+Computo+e+I%2BD",
    pieImagenPrincipal:
      "Nuevas estaciones de trabajo habilitadas para proyectos de investigación aplicada.",
    imagenSecundaria:
      "https://placehold.co/800x420/2b2b2b/ffffff?text=Entrenamiento+de+Modelos+de+Aprendizaje+Automatico",
    pieImagenSecundaria:
      "Ejecución de pruebas de rendimiento sobre conjuntos de datos académicos.",
    subtituloCuerpo: "Capacidad de procesamiento para tesis y proyectos",
    parrafos: [
      "La actualización tecnológica del laboratorio pone a disposición de estudiantes tesistas y académicos recursos dedicados para experimentar con redes neuronales profundas y procesamiento paralelo.",
      "El acceso se gestionará mediante entornos virtualizados que facilitan la reproducibilidad de experimentos y el trabajo colaborativo entre distintas asignaturas de la malla curricular."
    ],
    cita:
      "Contar con capacidad de cómputo local impulsa la investigación aplicada desde pregrado."
  }
];

function NewsDetail() {
  const [indiceActiva, setIndiceActiva] = useState<number>(0);
  const noticiaActual = NOTICIAS_SIMULADAS[indiceActiva];

  return (
    <main className={styles.newsDetail}>
      <div className={styles.container}>
        {/* Ruta de navegación superior */}
        <nav className={styles.breadcrumb} aria-label="Navegación">
          <a href="/noticias" className={styles.backLink}>
            ← Volver a Noticias
          </a>
          <span className={styles.separator}>/</span>
          <span className={styles.currentCategory}>{noticiaActual.categoria}</span>
        </nav>

        {/* Encabezado principal de la noticia */}
        <header className={styles.header}>
          <span className={styles.categoryBadge}>{noticiaActual.categoria}</span>
          <h1 className={styles.title}>{noticiaActual.titulo}</h1>
          <div className={styles.meta}>
            <span>{noticiaActual.fecha}</span>
            <span className={styles.dot}>•</span>
            <span>{noticiaActual.autor}</span>
          </div>
        </header>

        {/* Esquema principal: 70% artículo / 30% noticias recientes */}
        <div className={styles.layout}>
          {/* Columna izquierda: Contenido completo */}
          <article className={styles.article}>
            <figure className={styles.figure}>
              <img
                src={noticiaActual.imagenPrincipal}
                alt={noticiaActual.titulo}
                className={styles.mainImage}
              />
              <figcaption className={styles.caption}>
                {noticiaActual.pieImagenPrincipal}
              </figcaption>
            </figure>

            <p className={styles.lead}>{noticiaActual.descripcion}</p>

            <div className={styles.body}>
              <h2 className={styles.subtitle}>{noticiaActual.subtituloCuerpo}</h2>

              {noticiaActual.parrafos.slice(0, 2).map((parrafo, idx) => (
                <p key={idx}>{parrafo}</p>
              ))}

              <blockquote className={styles.quote}>
                “{noticiaActual.cita}”
              </blockquote>

              {/* Segunda imagen integrada en el cuerpo */}
              <figure className={styles.figureSecondary}>
                <img
                  src={noticiaActual.imagenSecundaria}
                  alt={noticiaActual.pieImagenSecundaria}
                  className={styles.secondaryImage}
                />
                <figcaption className={styles.caption}>
                  {noticiaActual.pieImagenSecundaria}
                </figcaption>
              </figure>

              {noticiaActual.parrafos.slice(2).map((parrafo, idx) => (
                <p key={`extra-${idx}`}>{parrafo}</p>
              ))}
            </div>
          </article>

          {/* Columna derecha: Tarjetas de noticias recientes */}
          <aside className={styles.sidebar}>
            <div className={styles.sidebarBox}>
              <h2 className={styles.sidebarTitle}>Noticias Recientes</h2>
              <p className={styles.sidebarHint}>
                Selecciona una noticia para ver su detalle completo:
              </p>

              <div className={styles.recentList}>
                {NOTICIAS_SIMULADAS.map((item, index) => {
                  const esActiva = index === indiceActiva;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setIndiceActiva(index);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className={`${styles.recentCard} ${
                        esActiva ? styles.recentCardActive : ""
                      }`}
                    >
                      <div className={styles.recentCardTop}>
                        <span className={styles.recentCategory}>
                          {item.categoria}
                        </span>
                        <span className={styles.recentDate}>{item.fecha}</span>
                      </div>
                      <h3 className={styles.recentTitle}>{item.titulo}</h3>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default NewsDetail;