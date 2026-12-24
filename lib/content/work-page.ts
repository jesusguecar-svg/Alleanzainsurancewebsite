import { academyUrl } from "@/lib/config/contact";
import { workConsentText } from "./contact";
import type { SpokeCrossLink, SpokeLeadership, SpokePage } from "./spoke-types";

export type WorkProfileId = "sin-licencia" | "con-licencia" | "liderazgo";

/**
 * /work, in the voice of Cynthia Villard, who leads Agencia Villard.
 *
 * Drafted copy, not a transcript: Cynthia Villard must approve the first-person text before it is
 * published. Do not add biography, income figures, team size or awards without a recorded source.
 * Sources in this repo: shared ownership with Alleanza and the Carrollton listing
 * (`lib/google-reviews.ts`); guiding families since 2019 (`lib/content/health-credibility.ts`).
 * The agency's relationship with Globe Life Family Heritage Division comes from the page brief.
 */
export const workPage: SpokePage<WorkProfileId> & { leadership: SpokeLeadership; crossLink: SpokeCrossLink } = {
  id: "work",
  locale: "es",
  meta: {
    path: "/work",
    title: "Trabaja en Agencia Villard | Globe Life Family Heritage",
    description:
      "Construye una carrera en seguros con Agencia Villard. Formación, acompañamiento y servicio a familias en español e inglés. Solicita una entrevista.",
    keywords: [
      "trabajo como agente de seguros",
      "carrera en seguros",
      "agente de seguros bilingüe",
      "trabajo de ventas en español",
      "Agencia Villard",
      "Globe Life Family Heritage Division",
    ],
    openGraph: {
      title: "Una carrera protegiendo familias, con Agencia Villard",
      description: "Cynthia Villard y su equipo buscan personas con disciplina, vocación de servicio y ganas de aprender.",
    },
    schema: {
      name: "Trabaja con nosotros | Carrera en seguros",
      description:
        "Carrera como agente de seguros al servicio de las familias, en español e inglés, con formación, acompañamiento y proceso de entrevista.",
      breadcrumb: "Trabajo",
    },
  },
  nav: {
    links: [
      { label: "Liderazgo", href: "#liderazgo" },
      { label: "Perfiles", href: "#perfiles" },
      { label: "Respaldo", href: "#respaldo" },
      { label: "Proceso", href: "#como-funciona" },
      { label: "Preguntas", href: "#preguntas" },
    ],
    cta: { label: "Postularme", href: "#contacto" },
  },
  whatsapp: {
    defaultMessage: "Hola, me gustaría conocer la oportunidad de carrera en Agencia Villard.",
    topicMessage: "Hola, me interesa una carrera en Agencia Villard. Mi perfil: {topic}.",
  },
  hero: {
    headline: "Soy Cynthia Villard. Busco personas que quieran hacer carrera protegiendo familias.",
    lead: "En Agencia Villard, dentro de Globe Life Family Heritage Division, ayudamos a las familias a prepararse para una enfermedad grave, un accidente o un momento difícil. Es un trabajo serio, y no tienes que aprenderlo a solas.",
    ctas: [
      { kind: "link", label: "Postularme a una entrevista", href: "#contacto", variant: "primary", cta: "work_hero_apply" },
      { kind: "whatsapp", label: "Escribir por WhatsApp", variant: "secondary", cta: "work_hero_whatsapp" },
      { kind: "link", label: "Ver perfiles", href: "#perfiles", variant: "text", cta: "work_hero_profiles" },
    ],
    trust: ["Acompañamiento de un equipo", "Trabajo en español e inglés", "Expectativas claras desde la entrevista"],
    disclaimer:
      "Agencia Villard es una agencia independiente que representa a Globe Life Family Heritage Division. Esta página es informativa y no es una oferta de empleo ni una garantía de ingresos. Para vender seguros se requiere la licencia que exija cada estado.",
  },
  leadership: {
    id: "liderazgo",
    heading: "Tu futuro no tiene techo cuando decides construirlo",
    portrait: {
      src: "/agents/cynthia-villard.jpg",
      alt: "Cynthia Villard, Directora de Agencia Villard",
    },
    paragraphs: [
      "Desde 2019 lidero Agencia Villard desde Carrollton, Texas, con una convicción clara: cuando te preparas con disciplina y sirves con integridad, puedes transformar tu carrera y al mismo tiempo proteger el futuro de cientos de familias.",
      "Aquí no te medimos por de dónde vienes, sino por la determinación con la que trabajas hoy. Busco personas valientes, con visión y hambre de superación, que quieran dejar de esperar permiso para crecer y estén listas para adueñarse de su tiempo, su desarrollo y su liderazgo.",
      "Esta carrera exige carácter, estudio y constancia — pero nunca caminas a solas. Si traes compromiso real y ganas de liderar con ejemplo, en Agencia Villard tienes la estructura, la mentoría directa y un equipo que te impulsa a llegar más lejos de lo que hoy imaginas.",
    ],
    qualities: [
      { title: "Determinación", text: "Tomas responsabilidad total por tu agenda, tus metas y tu crecimiento diario." },
      { title: "Liderazgo con ejemplo", text: "Cumples tu palabra, mantienes tus estándares altos e inspiras a quienes te rodean." },
      { title: "Propósito real", text: "Te sientas frente a cada familia con empatía y claridad para proteger lo que más aman." },
      { title: "Mentalidad de crecimiento", text: "Estudias, pides retroalimentación y conviertes cada reto en experiencia que te fortalece." },
    ],
    signature: { name: "Cynthia Villard", role: "Directora de Agencia Villard · Globe Life Family Heritage Division" },
  },
  explorer: {
    id: "perfiles",
    heading: "¿Desde dónde empiezas?",
    lead: "Cada persona llega con una historia distinta. Elige la que más se parece a la tuya.",
    legend: "Perfil profesional",
    fitsLabel: "Es para ti si",
    knowLabel: "Lo que debes saber",
    primaryLabel: "Postularme con este perfil",
    whatsappLabel: "WhatsApp",
    detailLabel: "Ver cómo te respaldamos",
    options: [
      {
        id: "sin-licencia",
        title: "Comenzando desde cero",
        description: "Aún no tienes licencia y quieres saber si esta carrera es para ti.",
        fits: "Vienes de otro oficio, te gusta tratar con la gente y tienes la disposición de estudiar antes de empezar a vender.",
        know: [
          "Necesitas aprobar los requisitos de tu estado y obtener la licencia antes de vender.",
          "El trámite puede tener cargos de curso, examen, huellas y solicitud. Pregúntanos por ellos en la entrevista.",
          "Los primeros meses exigen estudio, práctica y paciencia. Los resultados dependen del esfuerzo de cada persona.",
        ],
        whatsappTopic: "comienzo desde cero, sin licencia",
        serviceValue: "sin-licencia",
        anchorId: "respaldo-formacion",
      },
      {
        id: "con-licencia",
        title: "Agente con licencia",
        description: "Ya tienes licencia y buscas un equipo con más orden y acompañamiento.",
        fits: "Conoces el campo, quieres especializarte en protección complementaria y valoras trabajar con un método.",
        know: [
          "Revisamos que tu licencia esté vigente y corresponda al estado y al producto.",
          "Tendrás que completar la designación y la capacitación que pida la compañía.",
          "Tu experiencia cuenta, pero no garantiza resultados. Aquí también se aprende y se da seguimiento.",
        ],
        whatsappTopic: "agente con licencia",
        serviceValue: "con-licencia",
        anchorId: "respaldo-portafolio",
      },
      {
        id: "liderazgo",
        title: "Líder o profesional comercial",
        description: "Has dirigido equipos o carteras de clientes y quieres aplicar esa experiencia en seguros.",
        fits: "Te gusta formar a otras personas, sabes rendir cuentas y quieres dominar el trabajo antes de dirigirlo.",
        know: [
          "También necesitas licencia y conocer el producto en campo.",
          "El liderazgo se gana con trabajo y ejemplo. No se ofrece un cargo por adelantado.",
          "Los criterios de crecimiento se conversan en la entrevista, sin garantías de tiempo ni de resultado.",
        ],
        whatsappTopic: "líder o profesional comercial",
        serviceValue: "liderazgo",
        anchorId: "respaldo-liderazgo",
      },
    ],
    footnote: "Información general sobre la carrera. No es una oferta de empleo ni una promesa de ingresos.",
  },
  offerings: {
    id: "respaldo",
    heading: "Lo que construimos contigo",
    lead: "Una carrera se sostiene con personas, método y un producto que sabes explicar.",
    rowCtaLabel: "Quiero conversar",
    items: [
      {
        id: "liderazgo",
        anchorId: "respaldo-liderazgo",
        title: "Acompañamiento directo de liderazgo",
        description: "Personas que conocen el trabajo de campo y te ayudan a prepararte, revisar y mejorar.",
        details: ["Preparación antes de tus citas", "Revisión honesta de lo que funcionó y lo que no", "Metas de actividad que sí dependen de ti"],
      },
      {
        id: "formacion",
        anchorId: "respaldo-formacion",
        title: "Formación de producto y de campo",
        description: "Primero entiendes la póliza. Después aprendes a explicarla con palabras sencillas y sin ocultar sus límites.",
        details: ["Preparación para la licencia estatal", "Coberturas, exclusiones y períodos de espera", "Práctica de conversación y seguimiento"],
        note: "El estado aprueba la licencia. La preparación no garantiza el resultado del examen.",
        link: { kind: "link", label: "Conocer Alleanza Academy", href: academyUrl, external: true, variant: "text", cta: "work_support_academy" },
      },
      {
        id: "portafolio",
        anchorId: "respaldo-portafolio",
        title: "Protección complementaria para familias",
        description: "Coberturas que pueden pagar un beneficio ante eventos cubiertos, como un diagnóstico grave o un accidente.",
        details: ["Enfermedades graves", "Accidentes", "Apoyo económico según la póliza"],
        note: "La cobertura complementaria no sustituye un seguro médico integral. Los productos y beneficios varían según el estado y la póliza.",
      },
      {
        id: "cultura",
        anchorId: "respaldo-cultura",
        title: "Cultura de equipo en español e inglés",
        description: "Servimos a familias que merecen entender su póliza en el idioma en el que toman decisiones.",
        details: ["Respeto por cada familia", "Compañerismo sin perder la exigencia", "Servicio a la comunidad en dos idiomas"],
      },
    ],
    footnote: "El acompañamiento, la capacitación y los productos disponibles pueden variar según tu estado, tu licencia y los requisitos de la compañía.",
  },
  process: {
    id: "como-funciona",
    heading: "De la solicitud al campo",
    steps: [
      { title: "Envías tu solicitud", text: "Cuéntanos quién eres, si tienes licencia y qué buscas en tu próximo paso." },
      { title: "Conversamos contigo", text: "Una charla informativa con el equipo de Agencia Villard. Tú también nos entrevistas: pregunta todo lo que necesites." },
      { title: "Licencia y capacitación", text: "Si avanzamos, cumples los requisitos de tu estado y sigues una formación estructurada." },
      { title: "Campo y crecimiento por mérito", text: "Empiezas con acompañamiento. Las responsabilidades crecen con tu constancia, tu conducta y tu trabajo." },
    ],
    ctas: [
      { kind: "link", label: "Postularme a una entrevista", href: "#contacto", variant: "primary", cta: "work_process_apply" },
      { kind: "link", label: "Ver perfiles", href: "#perfiles", variant: "text", cta: "work_process_profiles" },
    ],
  },
  learn: {
    id: "aprender",
    heading: "Antes de postularte, conoce el trabajo",
    columns: [
      {
        heading: "Cómo es el día a día en Agencia Villard",
        items: [
          { title: "Organizas tu agenda", text: "Buena parte del trabajo ocurre antes de la cita: contactar, confirmar, preparar y dar seguimiento. Sin orden, lo demás no se sostiene." },
          { title: "Te sientas con familias", text: "Escuchas su situación, explicas las opciones y respondes preguntas. A veces la respuesta correcta es que una cobertura no les conviene." },
          { title: "Escuchas que no", text: "Es parte del oficio. Aprendemos a recibirlo con respeto, sin presionar y sin tomarlo como algo personal." },
          { title: "Sigues estudiando", text: "Los productos, las reglas y las preguntas de las familias cambian. La formación no termina con la licencia." },
          { title: "Trabajas con tu equipo", text: "Compartes dudas, practicas y revisas tu semana con personas que hacen el mismo trabajo." },
        ],
      },
      {
        heading: "Qué evaluamos en una entrevista",
        items: [
          { title: "Tu motivo", text: "Queremos entender por qué te interesa este trabajo y qué esperas construir." },
          { title: "Tu constancia", text: "Cuéntanos de algo que hayas sostenido cuando se puso difícil. No tiene que ser en ventas." },
          { title: "Cómo tratas a las personas", text: "Escuchar, explicar con paciencia y cumplir lo que prometes pesa más que hablar bonito." },
          { title: "Tu disposición para aprender", text: "No esperamos que lo sepas todo. Sí esperamos que estudies y aceptes orientación." },
          { title: "Tus preguntas", text: "Trae las tuyas sobre licencia, horarios, gastos, compensación y tipo de relación laboral o contractual. Decidir bien también te corresponde a ti." },
        ],
      },
    ],
    footnote: "Descripción general. Las actividades y los requisitos pueden variar según el puesto, el estado y la licencia.",
  },
  faq: {
    id: "preguntas",
    heading: "Preguntas directas, respuestas claras",
    lead: "Si te queda una duda, escríbenos antes de postularte.",
    items: [
      {
        question: "¿Necesito licencia para postularme?",
        answer: "No para tener la primera conversación. Sí la necesitas antes de vender, ofrecer o negociar seguros, según las reglas de tu estado. Si empiezas desde cero, te orientamos sobre los pasos y puedes conocer la preparación de Alleanza Academy.",
      },
      {
        question: "¿Necesito experiencia en ventas?",
        answer: "No es indispensable para conversar con nosotros. Valoramos la disciplina, el trato con las personas y la disposición para aprender. Si ya tienes experiencia, también tendrás que conocer nuestros productos y nuestra forma de trabajar.",
      },
      {
        question: "¿El trabajo es presencial o a distancia?",
        answer: "El contacto con las familias y el trabajo de campo son una parte importante. La zona, el horario y la modalidad dependen de tu licencia y del perfil. Los revisamos contigo en la entrevista, antes de que tomes una decisión.",
      },
      {
        question: "¿Qué capacitación voy a recibir?",
        answer: "Formación sobre las coberturas y sus límites, práctica de conversación y acompañamiento en campo. La licencia depende de los requisitos de tu estado, y la compañía puede pedir una capacitación propia.",
      },
      {
        question: "¿Cómo funciona la compensación?",
        answer: "La explicamos en la entrevista: cómo se calcula, qué condiciones tiene, qué gastos pueden correr por tu cuenta y qué tipo de relación tendrías con la agencia. No publicamos cifras ni garantizamos ingresos. Los resultados varían y dependen del trabajo de cada persona, entre otros factores.",
      },
      {
        question: "¿Qué relación hay entre Agencia Villard y Alleanza?",
        answer: "Agencia Villard y Alleanza Insurance Corp. comparten propietarios y el equipo de Carrollton, Texas. Agencia Villard representa a Globe Life Family Heritage Division, y esta página describe su oportunidad de carrera. Alleanza Insurance Corp. es una agencia independiente que orienta sobre salud, vida y otras coberturas.",
      },
      {
        question: "¿Postularme garantiza una entrevista o un puesto?",
        answer: "No. Revisamos cada solicitud, y avanzar depende del perfil, de los requisitos y de las oportunidades disponibles. Solicitar información tampoco te compromete a continuar.",
      },
    ],
    ctas: [{ kind: "whatsapp", label: "Escribir por WhatsApp", variant: "secondary", cta: "work_faq_whatsapp" }],
  },
  contact: {
    id: "contacto",
    heading: "Cuéntanos quién eres",
    lead: "No necesitas un currículum perfecto. Dinos desde dónde empiezas y qué te gustaría construir.",
    formTitle: "Solicita una entrevista",
    formBadge: "Agencia Villard",
    fields: {
      name: { label: "Nombre completo", placeholder: "¿Cómo te llamas?", required: true },
      phone: { label: "Teléfono", required: true },
      email: { label: "Correo electrónico", placeholder: "tu@correo.com", required: false },
      message: { label: "¿Por qué te interesa esta carrera?", placeholder: "Tu experiencia, tu ciudad y si ya tienes licencia", required: false },
    },
    service: {
      label: "Mi perfil",
      required: false,
      options: [
        { value: "guidance", label: "Quiero más información", productId: "", leadNote: "Carrera en Agencia Villard: solicita información" },
        { value: "sin-licencia", label: "Comienzo desde cero, sin licencia", productId: "", leadNote: "Carrera en Agencia Villard: sin licencia" },
        { value: "con-licencia", label: "Agente con licencia", productId: "", leadNote: "Carrera en Agencia Villard: agente con licencia" },
        { value: "liderazgo", label: "Líder o profesional comercial", productId: "", leadNote: "Carrera en Agencia Villard: líder o profesional comercial" },
      ],
    },
    consent: workConsentText,
    submitLabel: "Enviar mi solicitud",
    submittingLabel: "Enviando…",
    footnote: "Usamos tus datos para atender esta solicitud. No incluyas tu número de Seguro Social ni información médica. Enviar el formulario no garantiza una entrevista ni un puesto.",
    success: {
      title: "Gracias por dar este paso.",
      text: "Recibimos tu solicitud. El equipo de Agencia Villard la revisará para conversar contigo sobre el siguiente paso.",
      again: "Enviar otra solicitud",
    },
    formType: "work",
    productLine: "work",
  },
  crossLink: {
    heading: "¿Aún no tienes licencia?",
    text: "Conoce los requisitos generales y las rutas de preparación de Alleanza Academy. Puedes informarte antes de postularte.",
    cta: { kind: "link", label: "Ver Alleanza Academy", href: academyUrl, external: true, variant: "secondary", cta: "work_crosslink_academy" },
  },
  finalCta: {
    heading: "Si te importa la gente y quieres trabajar en serio, conversemos",
    lead: "Una entrevista no te compromete. Te ayuda a decidir con información.",
    ctas: [
      { kind: "link", label: "Postularme a una entrevista", href: "#contacto", variant: "primary", cta: "work_final_apply" },
      { kind: "whatsapp", label: "Escribir por WhatsApp", variant: "secondary", cta: "work_final_whatsapp" },
    ],
  },
  disclosure:
    "Agencia Villard es una agencia independiente que representa a Globe Life Family Heritage Division y comparte propietarios y equipo en Carrollton, Texas, con Alleanza Insurance Corp. No es la compañía aseguradora. La información de esta página es general: no constituye una oferta de empleo, un contrato ni una garantía de ingresos o de crecimiento. La licencia estatal, las designaciones y otros requisitos se aplican según el estado y el producto. Los resultados varían.",
};
