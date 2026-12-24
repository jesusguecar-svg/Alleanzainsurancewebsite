import { academyUrl } from "@/lib/config/contact";
import { academyConsentText } from "./contact";
import type { SpokeCrossLink, SpokePage } from "./spoke-types";

export type AcademyTrackId = "licencia" | "formacion-tecnica" | "practica";

/**
 * /academy. Institutional tone. State requirements are described in general terms because they
 * differ by state; no pass rates, study times, prices or student counts.
 */
export const academyPage: SpokePage<AcademyTrackId> & { crossLink: SpokeCrossLink } = {
  id: "academy",
  locale: "es",
  meta: {
    path: "/academy",
    title: "Alleanza Academy | Licencia y formación en seguros",
    description:
      "Preparación en español para la licencia de seguros de salud y vida, formación técnica de productos y estándares de cumplimiento para agentes.",
    keywords: [
      "licencia de seguros en español",
      "licencia de agente de seguros",
      "curso de seguros de salud y vida",
      "examen de licencia de seguros",
      "formación para agentes de seguros",
      "Alleanza Academy",
    ],
    openGraph: {
      title: "Alleanza Academy: licencia y formación profesional en seguros",
      description: "Preparación para la licencia estatal, dominio técnico de productos y práctica profesional ordenada.",
    },
    schema: {
      name: "Alleanza Academy | Licencia y formación en seguros",
      description:
        "Preparación en español para la licencia de seguros de salud y vida, formación técnica de productos y estándares de cumplimiento para agentes.",
      breadcrumb: "Academia",
    },
  },
  nav: {
    links: [
      { label: "Rutas", href: "#rutas" },
      { label: "Programa", href: "#programa" },
      { label: "Cómo funciona", href: "#como-funciona" },
      { label: "Requisitos", href: "#aprender" },
      { label: "Preguntas", href: "#preguntas" },
    ],
    cta: { label: "Hablar con un coordinador", href: "#contacto" },
  },
  whatsapp: {
    defaultMessage: "Hola, me gustaría recibir información sobre Alleanza Academy.",
    topicMessage: "Hola, me gustaría recibir información de Alleanza Academy sobre {topic}.",
  },
  hero: {
    headline: "Licencia y formación profesional en seguros de salud y vida",
    lead: "Alleanza Academy prepara a futuros agentes para obtener su licencia estatal y a agentes licenciados para dominar productos, documentación y cumplimiento.",
    ctas: [
      { kind: "link", label: "Acceder al portal de licencia", href: academyUrl, external: true, variant: "primary", cta: "academy_hero_portal" },
      { kind: "link", label: "Hablar con un coordinador", href: "#contacto", variant: "secondary", cta: "academy_hero_coordinator" },
      { kind: "link", label: "Explorar rutas", href: "#rutas", variant: "text", cta: "academy_hero_tracks" },
    ],
    trust: ["Formación en español", "Enfoque en salud y vida", "Cumplimiento desde el primer día"],
    disclaimer:
      "Alleanza Academy ofrece preparación y formación. El departamento de seguros de cada estado establece los requisitos y aprueba las licencias, no Alleanza Academy. Completar un curso no garantiza aprobar el examen, obtener una licencia ni conseguir un puesto.",
  },
  explorer: {
    id: "rutas",
    heading: "Elige tu punto de partida",
    lead: "Cada ruta responde a una etapa distinta de la carrera. Revisa a quién se dirige y qué exige.",
    legend: "Ruta de formación",
    fitsLabel: "A quién se dirige",
    knowLabel: "Requisitos y expectativas",
    primaryLabel: "Consultar esta ruta",
    whatsappLabel: "WhatsApp",
    detailLabel: "Ver el programa",
    options: [
      {
        id: "licencia",
        title: "Obtención de licencia estatal",
        description: "Preparación para el examen y orientación sobre el trámite ante tu estado.",
        fits: "Personas que aún no tienen licencia y quieren ejercer como agentes de seguros de salud y vida.",
        know: [
          "Cada estado define la edad mínima, las horas de estudio, el examen y la revisión de antecedentes.",
          "El examen, las huellas y la solicitud pueden tener cargos que se pagan al estado o a sus proveedores.",
          "El tiempo de preparación depende de tu disponibilidad y de tu constancia.",
        ],
        whatsappTopic: "la obtención de la licencia estatal",
        serviceValue: "licencia",
        anchorId: "programa-licencia",
        ctaLabel: "Iniciar mi evaluación",
      },
      {
        id: "formacion-tecnica",
        title: "Formación técnica en Salud (ACA) y Vida",
        description: "Estructura, alcances y límites de los productos que un agente debe saber explicar.",
        fits: "Agentes con licencia vigente que necesitan profundizar en planes ACA, seguro de vida y coberturas complementarias.",
        know: [
          "La licencia debe corresponder al estado y a la línea de producto que atiendes.",
          "Para inscribir en el Marketplace se requiere un registro y una certificación aparte de la licencia, que se renuevan cada año.",
          "Vender el producto de una compañía requiere, por lo general, su designación y su capacitación.",
        ],
        whatsappTopic: "la formación técnica en Salud (ACA) y Vida",
        serviceValue: "formacion-tecnica",
        anchorId: "programa-productos",
      },
      {
        id: "practica",
        title: "Desarrollo de práctica y cumplimiento",
        description: "Procesos, documentación y criterio ético para sostener una operación ordenada.",
        fits: "Agentes en actividad que quieren atender a sus clientes con un método consistente, documentado y verificable.",
        know: [
          "Exige registrar el consentimiento, las recomendaciones y el seguimiento de cada caso.",
          "Las normas de privacidad y publicidad se aplican también a mensajes y redes sociales.",
          "La formación no sustituye la asesoría legal ni las reglas de cada compañía y estado.",
        ],
        whatsappTopic: "el desarrollo de práctica y cumplimiento",
        serviceValue: "practica",
        anchorId: "programa-cumplimiento",
      },
    ],
    footnote: "Información general. Confirma los requisitos vigentes con el departamento de seguros de tu estado.",
  },
  offerings: {
    id: "programa",
    heading: "Pilares del programa",
    lead: "Cuatro áreas que sostienen una práctica profesional.",
    rowCtaLabel: "Consultar",
    items: [
      {
        id: "licencia",
        anchorId: "programa-licencia",
        title: "Preparación para la licencia",
        description: "Estudio ordenado de los conceptos generales de seguros y de las normas que evalúa el examen estatal.",
        details: ["Fundamentos de salud y vida", "Vocabulario técnico en español e inglés", "Orientación sobre los pasos del trámite"],
        note: "El contenido, el idioma y el formato del examen dependen del estado y de su proveedor.",
        serviceValue: "licencia",
        link: { kind: "link", label: "Acceder al portal de licencia", href: academyUrl, external: true, variant: "text", cta: "academy_program_portal" },
      },
      {
        id: "productos",
        anchorId: "programa-productos",
        title: "Dominio técnico de productos",
        description: "Cómo se estructura cada cobertura y cómo explicarla con precisión, incluidos sus límites.",
        details: ["Planes ACA: red, deducible y ayuda según elegibilidad", "Vida temporal, permanente y gastos finales", "Coberturas complementarias y sus exclusiones"],
        serviceValue: "formacion-tecnica",
      },
      {
        id: "cumplimiento",
        anchorId: "programa-cumplimiento",
        title: "Cumplimiento y documentación",
        description: "Los controles que protegen al cliente, al agente y a la agencia.",
        details: ["Consentimiento y manejo de datos personales", "Registro de recomendaciones y divulgaciones", "Comunicación comercial sin promesas indebidas"],
        serviceValue: "practica",
      },
      {
        id: "acompanamiento",
        anchorId: "programa-acompanamiento",
        title: "Acompañamiento estructurado",
        description: "Un punto de contacto para ordenar el avance, resolver dudas y definir el paso siguiente.",
        details: ["Revisión de tu punto de partida", "Seguimiento según la ruta elegida", "Transición de la teoría a la práctica"],
        note: "El avance depende del estudio y de la participación de cada persona.",
      },
    ],
    footnote: "El contenido y la disponibilidad de cada ruta pueden cambiar. Un coordinador confirma la información vigente antes de que te inscribas.",
  },
  process: {
    id: "como-funciona",
    heading: "Un proceso en cuatro etapas",
    steps: [
      { title: "Evaluación de tu estado y requisitos", text: "Identificamos dónde resides, si ya tienes licencia y qué pide tu departamento de seguros." },
      { title: "Preparación y examen estatal", text: "Estudias con un plan ordenado y presentas el examen con el proveedor autorizado por tu estado." },
      { title: "Activación y formación de productos", text: "Con la licencia aprobada, revisas las designaciones y certificaciones que correspondan y te formas en cada producto." },
      { title: "Práctica supervisada y actualización anual", text: "Aplicas lo aprendido con acompañamiento. La certificación del Marketplace se renueva cada año; la educación continua sigue el calendario de tu estado." },
    ],
    ctas: [
      { kind: "link", label: "Acceder al portal de licencia", href: academyUrl, external: true, variant: "primary", cta: "academy_process_portal" },
      { kind: "link", label: "Hablar con un coordinador", href: "#contacto", variant: "text", cta: "academy_process_coordinator" },
    ],
  },
  learn: {
    id: "aprender",
    heading: "Lo que exige la profesión",
    columns: [
      {
        heading: "Requisitos generales para licenciarse",
        items: [
          { title: "Edad y residencia", text: "Los estados suelen exigir ser mayor de edad y solicitar primero la licencia en el estado donde resides. Otros estados pueden otorgar después una licencia de no residente." },
          { title: "Educación previa", text: "Algunos estados exigen un número de horas de estudio antes del examen y otros no. Verifica la regla de tu estado y de la línea de seguro." },
          { title: "Examen estatal", text: "Evalúa conocimientos generales de seguros y normas del estado. Lo administra un proveedor autorizado, que publica el temario, los cargos y las reglas para repetirlo." },
          { title: "Huellas y antecedentes", text: "Muchos estados revisan antecedentes. Una situación previa no siempre impide obtener la licencia, pero debe declararse con exactitud. La decisión es del estado." },
          { title: "Solicitud y vigencia", text: "Después del examen se presenta la solicitud y se pagan los cargos correspondientes. La licencia debe renovarse y puede exigir educación continua." },
        ],
      },
      {
        heading: "Estándares de práctica profesional",
        items: [
          { title: "Atender solo donde tienes licencia", text: "La licencia del agente debe corresponder al estado del cliente y al producto que se ofrece." },
          { title: "Explicar alcances y límites", text: "Una recomendación responsable incluye exclusiones, períodos de espera y costos, no solo beneficios." },
          { title: "Documentar cada caso", text: "El consentimiento, la necesidad del cliente y las opciones presentadas deben quedar registrados." },
          { title: "Proteger la información", text: "Los datos personales y de salud se solicitan solo cuando son necesarios y se manejan por canales autorizados." },
          { title: "Comunicar con honestidad", text: "No se prometen ahorros, aprobaciones ni resultados. La publicidad debe seguir las reglas del estado y de la compañía." },
        ],
      },
    ],
    footnote: "Información educativa general. No constituye asesoría legal. Las reglas vigentes de cada estado prevalecen.",
  },
  faq: {
    id: "preguntas",
    heading: "Preguntas frecuentes",
    lead: "Si necesitas revisar tu caso, un coordinador puede orientarte.",
    items: [
      {
        question: "¿Alleanza Academy otorga la licencia de seguros?",
        answer: "No. La licencia la aprueba el departamento de seguros de cada estado. Alleanza Academy ofrece preparación y formación. Completar un curso no garantiza aprobar el examen ni obtener la licencia.",
      },
      {
        question: "¿Cuánto cuesta obtener la licencia?",
        answer: "Depende del estado. Puede haber cargos por curso, examen, huellas y solicitud, y cada entidad fija los suyos. Un coordinador puede ayudarte a identificar los que corresponden a tu caso antes de que te comprometas.",
      },
      {
        question: "¿Cuánto tiempo toma la preparación?",
        answer: "Varía según las horas que exija tu estado, tu disponibilidad y tu familiaridad con el tema. Los tiempos de examen y de aprobación dependen del proveedor y del estado, por lo que no ofrecemos plazos garantizados.",
      },
      {
        question: "¿Necesito experiencia previa en seguros?",
        answer: "No para comenzar la ruta de licencia. Sí se requiere disciplina de estudio y cumplir los requisitos de tu estado. Las rutas de formación técnica y de práctica están pensadas para agentes con licencia.",
      },
      {
        question: "¿Puedo presentar el examen en español?",
        answer: "Depende del estado, de la línea de seguro y del proveedor del examen. Confírmalo antes de programarlo. Aunque estudies en español, conviene dominar los términos en inglés, porque muchas pólizas se emiten en ese idioma.",
      },
      {
        question: "Ya tengo licencia. ¿Qué ruta me corresponde?",
        answer: "La formación técnica, si necesitas profundizar en productos de salud y vida. El desarrollo de práctica y cumplimiento, si buscas ordenar procesos, documentación y seguimiento. Un coordinador puede ayudarte a definir la prioridad.",
      },
      {
        question: "¿Estudiar en la Academia implica un puesto de trabajo?",
        answer: "No. La formación y el reclutamiento son procesos distintos. Si te interesa una carrera con un equipo, puedes conocer la oportunidad de Agencia Villard en la página de Trabajo y presentar tu solicitud por separado.",
      },
    ],
    ctas: [{ kind: "whatsapp", label: "Escribir por WhatsApp", variant: "secondary", cta: "academy_faq_whatsapp" }],
  },
  contact: {
    id: "contacto",
    heading: "Habla con un coordinador",
    lead: "Indícanos en qué etapa estás y en qué estado resides. Te orientaremos sobre la ruta y los requisitos que conviene confirmar.",
    formTitle: "Solicita información",
    formBadge: "Orientación sin compromiso",
    fields: {
      name: { label: "Nombre completo", required: true },
      phone: { label: "Teléfono", required: true },
      email: { label: "Correo electrónico", placeholder: "tu@correo.com", required: false },
      message: { label: "Estado donde resides y consulta", placeholder: "Por ejemplo: resido en Texas y aún no tengo licencia", required: false },
    },
    service: {
      label: "Ruta de interés",
      required: false,
      options: [
        { value: "guidance", label: "Necesito orientación", productId: "", leadNote: "Alleanza Academy: orientación general" },
        { value: "licencia", label: "Obtención de licencia estatal", productId: "", leadNote: "Alleanza Academy: obtención de licencia estatal" },
        { value: "formacion-tecnica", label: "Formación técnica en Salud (ACA) y Vida", productId: "", leadNote: "Alleanza Academy: formación técnica en Salud (ACA) y Vida" },
        { value: "practica", label: "Desarrollo de práctica y cumplimiento", productId: "", leadNote: "Alleanza Academy: desarrollo de práctica y cumplimiento" },
      ],
    },
    consent: academyConsentText,
    submitLabel: "Solicitar información",
    submittingLabel: "Enviando…",
    footnote: "Tus datos se usan para atender esta solicitud. Enviar este formulario no constituye una inscripción ni una solicitud de licencia.",
    success: {
      title: "Solicitud recibida.",
      text: "Un miembro del equipo se pondrá en contacto contigo para orientarte.",
      again: "Enviar otra consulta",
    },
    formType: "contact",
    productLine: "academy",
  },
  crossLink: {
    heading: "¿Buscas ejercer con un equipo?",
    text: "Agencia Villard entrevista a personas con y sin licencia que quieren desarrollar una carrera protegiendo familias. Es un proceso de selección independiente de la Academia.",
    cta: { kind: "link", label: "Conocer Agencia Villard", href: "/work", variant: "secondary", cta: "academy_crosslink_work" },
  },
  finalCta: {
    heading: "Comienza con una base sólida",
    lead: "Accede al portal de licencia o conversa con un coordinador antes de elegir tu ruta.",
    ctas: [
      { kind: "link", label: "Acceder al portal de licencia", href: academyUrl, external: true, variant: "primary", cta: "academy_final_portal" },
      { kind: "link", label: "Hablar con un coordinador", href: "#contacto", variant: "secondary", cta: "academy_final_coordinator" },
    ],
  },
  disclosure:
    "Alleanza Academy es el área de formación de Alleanza. No es una entidad gubernamental ni un departamento de seguros. Los requisitos, los exámenes, los cargos y las aprobaciones dependen de cada estado y de sus proveedores autorizados. La formación no garantiza una licencia, un empleo ni ingresos.",
};
