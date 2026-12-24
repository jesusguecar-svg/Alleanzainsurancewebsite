import { consentText } from "./contact";
import { policyDisclosures } from "./products";
import type { SpokePage } from "./spoke-types";

export type LifeOptionId = "temporal" | "permanente" | "gastos-finales" | "hipoteca";

/** /life. General education only: no prices, benefit amounts or approval claims. */
export const lifePage: SpokePage<LifeOptionId> = {
  id: "life",
  locale: "es",
  meta: {
    path: "/life",
    title: "Seguro de vida en Texas, en español | Alleanza Insurance",
    description:
      "Seguro de vida temporal, permanente y de gastos finales, explicado en español. Compara alcances, límites y prima con un agente con licencia.",
    keywords: [
      "seguro de vida en Texas",
      "seguro de vida en español",
      "seguro de vida temporal",
      "seguro de vida permanente",
      "seguro de gastos finales",
      "seguro de vida para hipoteca",
    ],
    openGraph: {
      title: "Seguro de vida, explicado con calma y en español",
      description: "Temporal, permanente y gastos finales: qué hace cada modalidad, qué límites tiene y qué revisar antes de firmar.",
    },
    schema: {
      name: "Seguro de vida en Texas, en español | Alleanza Insurance",
      description:
        "Seguro de vida temporal, permanente y de gastos finales, explicado en español. Compara alcances, límites y prima con un agente con licencia.",
      breadcrumb: "Vida",
    },
  },
  nav: {
    links: [
      { label: "Comparar", href: "#compare" },
      { label: "Modalidades", href: "#modalidades" },
      { label: "Cómo funciona", href: "#como-funciona" },
      { label: "Aprender", href: "#aprender" },
      { label: "Preguntas", href: "#preguntas" },
    ],
    cta: { label: "Hablar con un asesor", href: "#contacto" },
  },
  whatsapp: {
    defaultMessage: "Hola, me gustaría recibir orientación sobre seguros de vida con Alleanza Insurance Corp.",
    topicMessage: "Hola, me gustaría recibir orientación sobre {topic} con Alleanza Insurance Corp.",
  },
  hero: {
    headline: "Seguro de vida explicado en español, con un agente con licencia",
    lead: "Temporal, permanente y gastos finales. Te explicamos qué hace cada modalidad, cuánto dura y qué deja fuera, sin tecnicismos ni presión.",
    ctas: [
      { kind: "link", label: "Hablar con un asesor", href: "#contacto", variant: "primary", cta: "life_hero_advisor" },
      { kind: "whatsapp", label: "WhatsApp", variant: "secondary", cta: "life_hero_whatsapp" },
      { kind: "link", label: "Comparar opciones", href: "#compare", variant: "text", cta: "life_hero_compare" },
    ],
    trust: ["Agencia independiente", "Agentes con licencia según el estado y el producto", "Atención en español e inglés"],
    disclaimer:
      "Alleanza Insurance Corp. es una agencia independiente. Las pólizas son emitidas por las compañías aseguradoras correspondientes y están sujetas a disponibilidad, elegibilidad, exclusiones y términos.",
  },
  explorer: {
    id: "compare",
    heading: "¿Qué quieres proteger?",
    lead: "Elige una opción y mira para quién suele tener sentido y qué debes tener en cuenta.",
    legend: "Modalidad de seguro de vida",
    fitsLabel: "Para quién suele tener sentido",
    knowLabel: "Qué tener en cuenta",
    primaryLabel: "Revisar con un asesor",
    whatsappLabel: "WhatsApp",
    detailLabel: "Ver qué revisamos",
    options: [
      {
        id: "temporal",
        title: "Vida temporal",
        description: "Protección durante un número definido de años.",
        fits: "Familias que dependen de un ingreso durante una etapa concreta, como la crianza de los hijos o el pago de una deuda.",
        know: [
          "Cuando termina el plazo, termina la cobertura, salvo que el contrato permita renovarla o convertirla.",
          "Si se renueva, la prima puede ser más alta.",
          "Generalmente no acumula valor en efectivo.",
        ],
        whatsappTopic: "un seguro de vida temporal",
        serviceValue: "temporal",
        anchorId: "modalidad-temporal",
      },
      {
        id: "permanente",
        title: "Vida permanente",
        description: "Pensada para mantenerse vigente más allá de un plazo fijo, mientras se cumpla el contrato.",
        fits: "Quienes quieren dejar un beneficio sin depender de una fecha de término y pueden sostener la prima a largo plazo.",
        know: [
          "Para un mismo monto, la prima suele ser más alta que la de una póliza temporal.",
          "Algunas pólizas acumulan valor en efectivo. No es una cuenta de banco, y usarlo puede reducir el beneficio.",
          "Si dejas de pagar o cancelas pronto, puedes perder la cobertura y tener cargos, según el contrato.",
        ],
        whatsappTopic: "un seguro de vida permanente",
        serviceValue: "permanente",
        anchorId: "modalidad-permanente",
      },
      {
        id: "gastos-finales",
        title: "Gastos finales",
        description: "Un seguro de vida de monto más acotado, pensado para los gastos del final de la vida.",
        fits: "Personas que quieren dejar un respaldo para el funeral y otros gastos inmediatos, sin que recaigan por completo en su familia.",
        know: [
          "El monto es limitado y no está pensado para reemplazar un ingreso durante años.",
          "Algunas pólizas pagan un beneficio reducido si el fallecimiento ocurre durante los primeros años.",
          "Las preguntas de salud cambian según la compañía, y no todas las solicitudes se aprueban.",
        ],
        whatsappTopic: "un seguro de gastos finales",
        serviceValue: "gastos-finales",
        anchorId: "modalidad-gastos-finales",
      },
      {
        id: "hipoteca",
        title: "Protección familiar e hipotecaria",
        description: "Un seguro de vida elegido con la hipoteca y los gastos del hogar en mente.",
        fits: "Familias con una hipoteca u otra deuda compartida que quieren que el hogar pueda sostenerse si falta una persona.",
        know: [
          "No es lo mismo que el seguro hipotecario (PMI), que protege al prestamista y no a tu familia.",
          "El monto y el plazo no se ajustan solos si refinancias o cambias de casa. Conviene revisarlos.",
          "Según la póliza, el beneficio puede mantenerse igual o reducirse con el tiempo.",
        ],
        whatsappTopic: "un seguro de vida para proteger a mi familia y la hipoteca",
        serviceValue: "hipoteca",
        anchorId: "modalidad-hipoteca",
      },
    ],
    footnote: "Guía educativa, no una cotización. La prima, el monto y la elegibilidad varían según tu edad, tu salud, tu estado y la compañía.",
  },
  offerings: {
    id: "modalidades",
    heading: "Modalidades que revisamos contigo",
    rowCtaLabel: "Consultar",
    items: [
      {
        id: "temporal",
        anchorId: "modalidad-temporal",
        title: "Vida temporal",
        description: "Puede pagar un beneficio si la persona asegurada fallece durante el plazo y el fallecimiento está cubierto.",
        details: ["Plazo según tus años de mayor responsabilidad", "Opciones de renovación o conversión", "Monto que tu familia necesitaría"],
        note: "Si el plazo termina y la póliza no se renueva ni se convierte, no hay beneficio por fallecimiento.",
        serviceValue: "temporal",
      },
      {
        id: "permanente",
        anchorId: "modalidad-permanente",
        title: "Vida permanente",
        description: "Diseñada para mantenerse vigente mientras se cumplan las condiciones del contrato, incluida la prima.",
        details: ["Prima que puedas sostener a largo plazo", "Valor en efectivo: qué está garantizado y qué no", "Cargos por cancelación y efecto de los préstamos"],
        note: "No todas las pólizas permanentes acumulan valor en efectivo de la misma forma. No es un depósito bancario.",
        serviceValue: "permanente",
      },
      {
        id: "gastos-finales",
        anchorId: "modalidad-gastos-finales",
        title: "Gastos finales",
        description: "Un beneficio de monto acotado que tus beneficiarios pueden usar para los gastos inmediatos, hasta el monto de la póliza.",
        details: ["Preguntas de salud de cada compañía", "Períodos de espera o beneficio reducido", "Beneficiario que se ocupará de los gastos"],
        note: "El beneficio puede no alcanzar para todos los gastos. No es un contrato con una funeraria.",
        serviceValue: "gastos-finales",
      },
      {
        id: "hipoteca",
        anchorId: "modalidad-hipoteca",
        title: "Protección familiar e hipotecaria",
        description: "Usamos una póliza de vida, casi siempre temporal, para revisar cuánto necesitaría tu familia para sostener la casa.",
        details: ["Saldo y años que faltan de la hipoteca", "Otros gastos que dependen de tu ingreso", "Quién recibiría el beneficio y cómo podría usarlo"],
        note: "Contratar un seguro de vida es una decisión tuya. No sustituye el seguro de la vivienda ni el que exija tu prestamista.",
        serviceValue: "hipoteca",
      },
    ],
    footnote:
      "El beneficio por fallecimiento está sujeto a los términos, condiciones, limitaciones y exclusiones de la póliza. La disponibilidad, el monto y la elegibilidad varían según el estado y la compañía aseguradora.",
  },
  process: {
    id: "como-funciona",
    heading: "Cómo funciona",
    steps: [
      { title: "Cuéntanos a quién quieres proteger", text: "Quién depende de ti, qué gastos te preocupan y qué presupuesto puedes sostener." },
      { title: "Revisamos modalidades y elegibilidad", text: "Según tu edad, tu estado y las preguntas de salud de cada compañía. No todas las modalidades aplican a todos." },
      { title: "Comparamos alcances, exclusiones y prima", text: "Qué cubre cada póliza, qué deja fuera, cuánto dura y cuánto cuesta mantenerla." },
      { title: "Tú decides, sin compromiso", text: "Puedes tomarte tu tiempo, hablarlo con tu familia o decidir que no es el momento." },
    ],
    ctas: [
      { kind: "link", label: "Hablar con un asesor", href: "#contacto", variant: "primary", cta: "life_process_advisor" },
      { kind: "link", label: "Explorar por mi cuenta", href: "#compare", variant: "text", cta: "life_process_explore" },
    ],
  },
  learn: {
    id: "aprender",
    heading: "Entiende la póliza antes de firmarla",
    columns: [
      {
        heading: "Conceptos clave de una póliza",
        items: [
          { title: "Beneficio por fallecimiento", text: "El monto que la póliza puede pagar a tus beneficiarios si el fallecimiento está cubierto. Los préstamos o retiros pendientes pueden reducirlo." },
          { title: "Prima", text: "Lo que pagas para mantener la póliza vigente. Pregunta si es fija o si puede cambiar, y hasta cuándo se paga." },
          { title: "Beneficiario", text: "La persona o personas que designas para recibir el beneficio. También puedes nombrar beneficiarios contingentes, por si el principal no puede recibirlo." },
          { title: "Período de contestabilidad", text: "Un período inicial, por lo general de dos años, en el que la compañía puede revisar las respuestas de la solicitud antes de pagar. Por eso es importante responder con exactitud." },
          { title: "Exclusiones", text: "Situaciones que el contrato no cubre. Cada compañía las escribe en la póliza y conviene leerlas antes de firmar." },
          { title: "Valor en efectivo", text: "Una reserva que acumulan algunas pólizas permanentes. Puede tardar años en crecer, tener cargos y no estar garantizada por completo." },
        ],
      },
      {
        heading: "Qué comparar antes de firmar",
        items: [
          { title: "Plazo o permanencia", text: "Piensa cuántos años necesitaría apoyo tu familia. Una necesidad temporal y una permanente no siempre se resuelven con la misma póliza." },
          { title: "Designación de beneficiarios", text: "Usa nombres completos y porcentajes claros. Revísala después de una boda, un divorcio, un nacimiento o un fallecimiento. Si quieres nombrar a un menor, pregunta antes cómo recibiría el beneficio." },
          { title: "Requisitos de suscripción", text: "Es la evaluación que hace la compañía. Puede incluir preguntas de salud, historial de medicamentos o un examen médico, y el resultado puede cambiar la prima o la aprobación." },
          { title: "Período de gracia", text: "El tiempo que da el contrato para pagar una prima atrasada antes de que la póliza venza. Pregunta cuánto dura y qué se necesita para reactivarla." },
          { title: "Reclamos", text: "Pregunta qué documentos pide la compañía y dile a tus beneficiarios que la póliza existe, con qué compañía está y dónde guardas la copia." },
        ],
      },
    ],
    footnote: "Información educativa general. Los términos exactos los establece cada póliza y deben confirmarse con la compañía aseguradora.",
  },
  faq: {
    id: "preguntas",
    heading: "Preguntas frecuentes",
    lead: "Si tu caso es distinto, un asesor puede responderte por WhatsApp.",
    items: [
      {
        question: "¿En qué se diferencia una póliza temporal de una permanente?",
        answer:
          "La temporal cubre un plazo definido. Al terminar ese plazo, la cobertura termina, salvo que el contrato permita renovarla o convertirla. La permanente está pensada para mantenerse mientras se cumplan las condiciones, incluida la prima. El precio, el monto y cualquier valor en efectivo dependen de la modalidad y de la compañía.",
      },
      {
        question: "¿Qué es una póliza de gastos finales?",
        answer:
          "Es un seguro de vida de monto más acotado, pensado para dejar un beneficio que ayude con gastos finales. No está diseñada para reemplazar el ingreso de una familia durante muchos años. El monto y las condiciones están en la póliza.",
      },
      {
        question: "¿Cuánto cuesta un seguro de vida?",
        answer:
          "Depende de tu edad, tu salud, el monto, la modalidad, el estado y la compañía. Por eso no publicamos precios de ejemplo. Un asesor puede revisar contigo opciones concretas, y la compañía confirma la prima final después de evaluar la solicitud.",
      },
      {
        question: "¿Puedo solicitar un seguro de vida si tengo una condición de salud?",
        answer:
          "Puedes consultarlo. Cada compañía evalúa las condiciones de salud de manera distinta: puede aprobar la solicitud, cambiar la prima, limitar el beneficio o rechazarla. Responde siempre con exactitud, porque una respuesta incorrecta puede afectar un reclamo. No envíes detalles médicos por el formulario.",
      },
      {
        question: "¿Quién puede ser beneficiario?",
        answer:
          "La persona o personas que tú designas, según lo que permita la póliza. Puedes revisar esa designación cuando cambia tu familia. Si no está actualizada, el beneficio puede llegar a alguien distinto de quien tienes en mente hoy.",
      },
      {
        question: "¿Qué pasa si dejo de pagar la prima?",
        answer:
          "La póliza puede vencer, según el contrato y el período de gracia que establezca la compañía. Antes de dejar de pagar, conviene preguntar qué opciones existen para esa modalidad.",
      },
      {
        question: "¿Cómo se presenta un reclamo de vida?",
        answer:
          "Quien corresponda presenta el reclamo ante la compañía que emitió la póliza, normalmente con el certificado de defunción. Nosotros orientamos sobre la documentación que suele pedirse. La decisión y los tiempos dependen de la compañía y del contrato.",
      },
      {
        question: "¿Alleanza es una compañía de seguros?",
        answer:
          "No. Alleanza Insurance Corp. es una agencia independiente. Te ayudamos a comparar y entender las opciones; la compañía aseguradora correspondiente evalúa la solicitud, emite la póliza y paga los reclamos cubiertos.",
      },
    ],
    ctas: [{ kind: "whatsapp", label: "Escribir por WhatsApp", variant: "secondary", cta: "life_faq_whatsapp" }],
  },
  contact: {
    id: "contacto",
    heading: "Revisa tus opciones con un asesor",
    lead: "Cuéntanos cómo contactarte. Un agente con licencia te ayudará a entender las modalidades y los próximos pasos.",
    formTitle: "Hablemos de tu familia.",
    formBadge: "Orientación sin compromiso",
    fields: {
      name: { label: "Nombre completo", placeholder: "¿Cómo te llamas?", required: true },
      phone: { label: "Teléfono", required: true },
      email: { label: "Correo electrónico", placeholder: "tu@correo.com", required: false },
      message: { label: "¿Qué te gustaría resolver?", placeholder: "Por ejemplo, cuántos años de cobertura necesito", required: false },
    },
    service: {
      label: "Me interesa",
      required: false,
      options: [
        { value: "guidance", label: "Necesito orientación", productId: "", leadNote: "Interés: orientación general sobre seguro de vida" },
        { value: "temporal", label: "Vida temporal", productId: "vida-temporal", leadNote: "Interés: vida temporal" },
        { value: "permanente", label: "Vida permanente", productId: "vida-permanente", leadNote: "Interés: vida permanente" },
        { value: "gastos-finales", label: "Gastos finales", productId: "gastos-finales", leadNote: "Interés: gastos finales" },
        { value: "hipoteca", label: "Protección familiar e hipotecaria", productId: "", leadNote: "Interés: protección familiar e hipotecaria" },
      ],
    },
    consent: consentText,
    submitLabel: "Quiero que me contacten",
    submittingLabel: "Enviando…",
    footnote:
      "Tus datos se usan para atender esta solicitud. No incluyas información médica. Enviar este formulario no crea una solicitud de seguro ni garantiza cobertura.",
    success: {
      title: "Gracias por escribirnos.",
      text: "Recibimos tus datos. Un agente de seguros con licencia se pondrá en contacto contigo.",
      again: "Enviar otra consulta",
    },
    formType: "contact",
    productLine: "life",
  },
  finalCta: {
    heading: "Una conversación tranquila es un buen comienzo",
    lead: "Habla con un asesor cuando te convenga, o sigue explorando a tu ritmo.",
    ctas: [
      { kind: "link", label: "Hablar con un asesor", href: "#contacto", variant: "primary", cta: "life_final_advisor" },
      { kind: "link", label: "Comparar opciones", href: "#compare", variant: "secondary", cta: "life_final_compare" },
    ],
  },
  disclosure: policyDisclosures.life,
};
