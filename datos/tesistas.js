const TESISTAS = [
  // ---------------------------- DOCTORADO ----------------------------
  {
    nombre: "Víctor Manuel Romero Juárez",
    nivel: "doctorado",
    estado: "actual",
    foto: "img/tesistas/victor-romero.jpeg",
    desde: "",
    egreso: "",
    tema: {
      es: "Aprendizaje profundo incremental para la detección de cultivos y malezas",
      en: "Incremental deep learning for crop and weed detection",
    },
    descripcion: {
      es: "Estudia cómo un detector de objetos puede aprender nuevas especies y dominios agrícolas sin olvidar lo aprendido. Propone un detector basado en DETR que se mantiene congelado y una memoria generativa con un modelo de difusión adaptado con LoRA, que sintetiza ejemplos de tareas anteriores para mitigar el olvido catastrófico.",
      en: "Studies how an object detector can learn new species and agricultural domains without forgetting what it already knows. He proposes a frozen DETR-based detector paired with a LoRA-adapted diffusion model as generative memory, which synthesizes examples from earlier tasks to mitigate catastrophic forgetting.",
    },
    enlaces: {
      orcid: "https://orcid.org/0009-0009-3203-4727",
      scholar: "https://scholar.google.com/citations?user=pS9lW_wAAAAJ&hl=es",
      correo: "", github: "", linkedin: "", sitio: "",
    },
  },
  {
    ejemplo: true,
    nombre: "Laura Méndez Ocampo",
    nivel: "doctorado",
    estado: "actual",
    foto: "",
    desde: "2024",
    tema: {
      es: "Estimación de profundidad monocular para la navegación de drones en cultivos",
      en: "Monocular depth estimation for drone navigation in crop fields",
    },
    descripcion: {
      es: "Desarrolla redes neuronales que estiman la distancia a obstáculos a partir de una sola cámara RGB, para que vehículos aéreos vuelen a baja altura sobre huertos y parcelas sin sensores costosos.",
      en: "Develops neural networks that estimate distance to obstacles from a single RGB camera, so aerial vehicles can fly at low altitude over orchards and plots without expensive sensors.",
    },
    enlaces: { orcid: "https://orcid.org/", scholar: "https://scholar.google.com/" },
  },

  // ----------------------------- MAESTRÍA ----------------------------
  {
    ejemplo: true,
    nombre: "Diego Salgado Ríos",
    nivel: "maestria",
    estado: "actual",
    foto: "",
    desde: "2025",
    tema: {
      es: "Detección de frutos de jitomate en invernadero con modelos YOLO ligeros",
      en: "Greenhouse tomato fruit detection with lightweight YOLO models",
    },
    descripcion: {
      es: "Entrena y compara detectores ligeros para localizar frutos y estimar su madurez en tiempo real sobre dispositivos de bajo costo, con miras a apoyar la cosecha y el conteo de producción.",
      en: "Trains and compares lightweight detectors to locate fruits and estimate ripeness in real time on low-cost devices, aiming to support harvesting and yield counting.",
    },
    enlaces: { orcid: "https://orcid.org/" },
  },
  {
    ejemplo: true,
    nombre: "Fernanda Aguilar Peña",
    nivel: "maestria",
    estado: "actual",
    foto: "",
    desde: "2025",
    tema: {
      es: "Segmentación de copas de árboles en imágenes aéreas RGB",
      en: "Tree crown segmentation in RGB aerial images",
    },
    descripcion: {
      es: "Combina segmentación semántica y mapas de profundidad para delimitar copas de árboles frutales en ortomosaicos capturados con dron y estimar su área foliar.",
      en: "Combines semantic segmentation and depth maps to delineate fruit tree crowns in drone orthomosaics and estimate their canopy area.",
    },
    enlaces: { scholar: "https://scholar.google.com/" },
  },

  // --------------------------- LICENCIATURA --------------------------
  {
    ejemplo: true,
    nombre: "Andrés Cuevas Montes",
    nivel: "licenciatura",
    estado: "actual",
    foto: "",
    desde: "2026",
    tema: {
      es: "Clasificación de residuos sólidos urbanos con redes convolucionales",
      en: "Urban solid waste classification with convolutional networks",
    },
    descripcion: {
      es: "Construye un prototipo que reconoce el tipo de residuo a partir de una fotografía para apoyar la separación en puntos de acopio.",
      en: "Builds a prototype that recognizes the type of waste from a photo to support sorting at collection points.",
    },
    enlaces: {},
  },

  // ----------------------------- EGRESADOS ---------------------------
  {
    ejemplo: true,
    nombre: "Mariana Torres Villalba",
    nivel: "maestria",
    estado: "egresado",
    foto: "",
    egreso: "2024",
    tema: {
      es: "Clasificación del nivel de nitrógeno en plantas a partir de imágenes RGB",
      en: "Nitrogen level classification in plants from RGB images",
    },
    descripcion: {
      es: "Propuso una estrategia de aprendizaje curricular para entrenar clasificadores con conjuntos de imágenes pequeños tomados con cámaras de bajo costo.",
      en: "Proposed a curriculum learning strategy to train classifiers on small image sets captured with low-cost cameras.",
    },
    enlaces: { orcid: "https://orcid.org/", scholar: "https://scholar.google.com/" },
  },

  /* ---- PLANTILLA: copie este bloque para agregar a otro tesista ----
  {
    nombre: "Nombre Apellido Apellido",
    nivel: "maestria",
    estado: "actual",
    foto: "img/tesistas/nombre-apellido.jpg",
    desde: "2025",
    egreso: "",
    tema: { es: "Título de la tesis", en: "Thesis title" },
    descripcion: { es: "Descripción breve del trabajo.", en: "Short description of the work." },
    enlaces: { orcid: "", scholar: "", correo: "", github: "", linkedin: "", sitio: "" },
  },
  ------------------------------------------------------------------- */
];
