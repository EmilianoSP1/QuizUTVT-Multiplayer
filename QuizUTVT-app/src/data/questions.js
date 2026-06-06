// Preguntas locales (modo Individual offline). Misma data que el backend.
// El servidor las baraja por sala para que ambos jugadores reciban el mismo orden.
const questions = [
  // BIG DATA (3)
  {
    id: 1,
    category: "Big Data",
    question: "¿Qué es Big Data?",
    options: [
      "Un lenguaje de programación",
      "Conjunto de datos masivos que requieren procesamiento especial",
      "Un sistema operativo",
      "Un framework web",
    ],
    answer: "Conjunto de datos masivos que requieren procesamiento especial",
  },
  {
    id: 2,
    category: "Big Data",
    question: "¿Cuál es una característica de Big Data?",
    options: [
      "Velocidad, volumen y variedad",
      "Solo texto plano",
      "Solo bases de datos pequeñas",
      "Solo aplicaciones móviles",
    ],
    answer: "Velocidad, volumen y variedad",
  },
  {
    id: 3,
    category: "Big Data",
    question: "¿Cuál es una herramienta usada en Big Data?",
    options: ["Photoshop", "Hadoop", "Word", "Excel básico"],
    answer: "Hadoop",
  },

  // PYTHON (3)
  {
    id: 4,
    category: "Python",
    question: "¿Qué tipo de lenguaje es Python?",
    options: [
      "Compilado de bajo nivel",
      "Interpretado y de alto nivel",
      "Lenguaje de hardware",
      "Solo para web",
    ],
    answer: "Interpretado y de alto nivel",
  },
  {
    id: 5,
    category: "Python",
    question: "¿Cuál es un tipo de dato en Python?",
    options: ["string", "table", "document", "layout"],
    answer: "string",
  },
  {
    id: 6,
    category: "Python",
    question: "¿Cuál es una ventaja de Python?",
    options: [
      "Difícil de aprender",
      "Sintaxis simple y legible",
      "Solo funciona en Windows",
      "No sirve para datos",
    ],
    answer: "Sintaxis simple y legible",
  },

  // REACT NATIVE (3)
  {
    id: 7,
    category: "React Native",
    question: "¿Para qué sirve React Native?",
    options: [
      "Crear bases de datos",
      "Desarrollar aplicaciones móviles",
      "Diseñar redes",
      "Crear sistemas operativos",
    ],
    answer: "Desarrollar aplicaciones móviles",
  },
  {
    id: 8,
    category: "React Native",
    question: "¿React Native usa principalmente?",
    options: ["Python", "JavaScript", "C++", "PHP"],
    answer: "JavaScript",
  },
  {
    id: 9,
    category: "React Native",
    question: "Ventaja de React Native:",
    options: ["Solo Android", "Multiplataforma", "Solo escritorio", "Solo backend"],
    answer: "Multiplataforma",
  },

  // METODOLOGÍAS ÁGILES (3)
  {
    id: 10,
    category: "Metodologías Ágiles",
    question: "¿Qué es Scrum?",
    options: [
      "Base de datos",
      "Metodología ágil",
      "Lenguaje de programación",
      "Sistema operativo",
    ],
    answer: "Metodología ágil",
  },
  {
    id: 11,
    category: "Metodologías Ágiles",
    question: "¿Qué es un Sprint?",
    options: [
      "Una base de datos",
      "Un ciclo corto de trabajo en Scrum",
      "Un lenguaje",
      "Un servidor",
    ],
    answer: "Un ciclo corto de trabajo en Scrum",
  },
  {
    id: 12,
    category: "Metodologías Ágiles",
    question: "¿Qué hace un Product Owner?",
    options: [
      "Diseña hardware",
      "Define prioridades del producto",
      "Programa en Python",
      "Administra redes",
    ],
    answer: "Define prioridades del producto",
  },

  // BD RELACIONALES (2)
  {
    id: 13,
    category: "BD Relacionales",
    question: "¿Qué lenguaje usan las bases de datos relacionales?",
    options: ["HTML", "SQL", "Python", "CSS"],
    answer: "SQL",
  },
  {
    id: 14,
    category: "BD Relacionales",
    question: "¿Qué es una llave primaria?",
    options: [
      "Un antivirus",
      "Identificador único de una tabla",
      "Un servidor",
      "Un sistema operativo",
    ],
    answer: "Identificador único de una tabla",
  },

  // BD NO RELACIONALES (2)
  {
    id: 15,
    category: "BD No Relacionales",
    question: "¿Cuál es una base de datos NoSQL?",
    options: ["MySQL", "MongoDB", "Oracle", "PostgreSQL"],
    answer: "MongoDB",
  },
  {
    id: 16,
    category: "BD No Relacionales",
    question: "¿Cómo almacenan datos las NoSQL como MongoDB?",
    options: [
      "Tablas rígidas",
      "Archivos de sistema",
      "Documentos tipo JSON",
      "Solo texto plano",
    ],
    answer: "Documentos tipo JSON",
  },

  // DESARROLLO WEB (2)
  {
    id: 17,
    category: "Desarrollo Web",
    question: "¿Qué es HTML?",
    options: [
      "Lenguaje de estructura web",
      "Base de datos",
      "Sistema operativo",
      "Lenguaje de backend",
    ],
    answer: "Lenguaje de estructura web",
  },
  {
    id: 18,
    category: "Desarrollo Web",
    question: "¿Para qué sirve CSS?",
    options: ["Base de datos", "Estilos y diseño web", "Programación backend", "Redes"],
    answer: "Estilos y diseño web",
  },

  // GESTIÓN DE SOFTWARE (2)
  {
    id: 19,
    category: "Gestión de Software",
    question: "¿Qué es el ciclo de vida del software?",
    options: [
      "Proceso de desarrollo de software",
      "Un lenguaje",
      "Un hardware",
      "Un sistema operativo",
    ],
    answer: "Proceso de desarrollo de software",
  },
  {
    id: 20,
    category: "Gestión de Software",
    question: "¿Qué es la gestión de proyectos?",
    options: [
      "Administrar y planear recursos y tareas",
      "Programar en Java",
      "Diseñar hardware",
      "Crear redes",
    ],
    answer: "Administrar y planear recursos y tareas",
  },
];

export default questions;
