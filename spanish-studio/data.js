// Built-in Spanish 3–4 (Intermediate) Curriculum Data
// Decks for Flashcards & Vocab Quizzes + Fill-in-the-Blank Grammar Sentences

const BUILTIN_DECKS = [
  {
    id: 'subjunctive-triggers',
    title: 'Subjunctive Triggers (WEIRDO)',
    category: 'Grammar & Phrases',
    description: 'Essential expressions that trigger the present and imperfect subjunctive.',
    builtin: true,
    cards: [
      { id: 'st-1', es: 'ojalá que', en: 'I hope that / if only', example: 'Ojalá que haga buen tiempo mañana.', tag: 'Wish' },
      { id: 'st-2', es: 'dudar que', en: 'to doubt that', example: 'Dudo que ellos lleguen a tiempo.', tag: 'Doubt' },
      { id: 'st-3', es: 'es imprescindible que', en: 'it is essential that', example: 'Es imprescindible que practiques todos los días.', tag: 'Impersonal' },
      { id: 'st-4', es: 'antes de que', en: 'before (always subjunctive)', example: 'Llámame antes de que salgas de casa.', tag: 'ESCAPA' },
      { id: 'st-5', es: 'a menos que', en: 'unless', example: 'Vamos al parque a menos que llueva.', tag: 'ESCAPA' },
      { id: 'st-6', es: 'para que', en: 'so that / in order that', example: 'Te lo explico para que lo entiendas mejor.', tag: 'ESCAPA' },
      { id: 'st-7', es: 'sin que', en: 'without', example: 'Se fue sin que nadie lo viera.', tag: 'ESCAPA' },
      { id: 'st-8', es: 'con tal de que', en: 'provided that', example: 'Puedes salir con tal de que termines la tarea.', tag: 'ESCAPA' },
      { id: 'st-9', es: 'me alegro de que', en: 'I am glad that', example: 'Me alegro de que estés aquí.', tag: 'Emotion' },
      { id: 'st-10', es: 'recomendar que', en: 'to recommend that', example: 'La profesora recomienda que leamos el capítulo.', tag: 'Recommendation' },
      { id: 'st-11', es: 'negar que', en: 'to deny that', example: 'Él niega que haya roto el vaso.', tag: 'Doubt' },
      { id: 'st-12', es: 'en caso de que', en: 'in case', example: 'Lleva un paraguas en caso de que llueva.', tag: 'ESCAPA' }
    ]
  },
  {
    id: 'essay-connectors',
    title: 'Connectors & Essay Transitions',
    category: 'Writing & Speaking',
    description: 'Upgrade your Spanish 3–4 essays and oral presentations with smooth transitions.',
    builtin: true,
    cards: [
      { id: 'ec-1', es: 'sin embargo', en: 'however / nevertheless', example: 'Quería ir; sin embargo, tenía mucho trabajo.', tag: 'Contrast' },
      { id: 'ec-2', es: 'por lo tanto', en: 'therefore / consequently', example: 'No estudió; por lo tanto, suspendió el examen.', tag: 'Cause/Effect' },
      { id: 'ec-3', es: 'a pesar de', en: 'in spite of / despite', example: 'Salimos a caminar a pesar del frío.', tag: 'Contrast' },
      { id: 'ec-4', es: 'en cambio', en: 'on the other hand / whereas', example: 'A mí me gusta el café; a ella, en cambio, el té.', tag: 'Contrast' },
      { id: 'ec-5', es: 'además', en: 'furthermore / moreover', example: 'Es inteligente y, además, muy amable.', tag: 'Addition' },
      { id: 'ec-6', es: 'es decir', en: 'that is to say / in other words', example: 'Es bilingüe, es decir, habla dos idiomas.', tag: 'Clarification' },
      { id: 'ec-7', es: 'mientras tanto', en: 'meanwhile', example: 'Yo cocino; mientras tanto, pon la mesa.', tag: 'Time' },
      { id: 'ec-8', es: 'por consiguiente', en: 'consequently / as a result', example: 'Llovió mucho; por consiguiente, el río creció.', tag: 'Cause/Effect' },
      { id: 'ec-9', es: 'en resumen', en: 'in summary / to sum up', example: 'En resumen, debemos proteger el planeta.', tag: 'Conclusion' },
      { id: 'ec-10', es: 'aunque', en: 'although / even though', example: 'Aunque estaba cansado, terminó el proyecto.', tag: 'Contrast' },
      { id: 'ec-11', es: 'no obstante', en: 'nevertheless / nonetheless', example: 'El plan era difícil; no obstante, funcionó.', tag: 'Contrast' },
      { id: 'ec-12', es: 'por un lado... por otro lado', en: 'on one hand... on the other hand', example: 'Por un lado es caro, por otro lado dura mucho.', tag: 'Comparison' }
    ]
  },
  {
    id: 'false-cognates-nuance',
    title: 'False Cognates & Tricky Verbs',
    category: 'Vocabulary',
    description: 'Common traps for English speakers in intermediate Spanish.',
    builtin: true,
    cards: [
      { id: 'fc-1', es: 'asistir a', en: 'to attend (not to assist)', example: 'Voy a asistir a la conferencia el viernes.', tag: 'Verb' },
      { id: 'fc-2', es: 'realizar', en: 'to carry out / accomplish (not to realize)', example: 'Vamos a realizar un experimento en clase.', tag: 'Verb' },
      { id: 'fc-3', es: 'darse cuenta de', en: 'to realize', example: 'No me di cuenta de que era tan tarde.', tag: 'Verb' },
      { id: 'fc-4', es: 'actualmente', en: 'currently / nowadays (not actually)', example: 'Actualmente vivo en Madrid.', tag: 'Adverb' },
      { id: 'fc-5', es: 'en realidad', en: 'actually / in reality', example: 'En realidad, no me gusta el chocolate.', tag: 'Phrase' },
      { id: 'fc-6', es: 'soportar', en: 'to put up with / tolerate (not to support)', example: 'No soporto el ruido del tráfico.', tag: 'Verb' },
      { id: 'fc-7', es: 'apoyar', en: 'to support', example: 'Siempre apoyo a mis amigos.', tag: 'Verb' },
      { id: 'fc-8', es: 'el éxito', en: 'success (not exit)', example: 'La obra de teatro fue un gran éxito.', tag: 'Noun' },
      { id: 'fc-9', es: 'sensible', en: 'sensitive (not sensible)', example: 'Es una persona muy sensible.', tag: 'Adjective' },
      { id: 'fc-10', es: 'sensato/a', en: 'sensible / reasonable', example: 'Tomaste una decisión muy sensata.', tag: 'Adjective' },
      { id: 'fc-11', es: 'recordar', en: 'to remember (something)', example: 'No recuerdo su número de teléfono.', tag: 'Verb' },
      { id: 'fc-12', es: 'acordarse de', en: 'to remember (reflexive + de)', example: '¿Te acuerdas de nuestro viaje?', tag: 'Verb' }
    ]
  },
  {
    id: 'society-environment',
    title: 'Environment, Culture & Society',
    category: 'Class Units',
    description: 'High-frequency vocabulary for Spanish 3–4 thematic units.',
    builtin: true,
    cards: [
      { id: 'se-1', es: 'el medio ambiente', en: 'the environment', example: 'Tenemos que cuidar el medio ambiente.', tag: 'Nature' },
      { id: 'se-2', es: 'el calentamiento global', en: 'global warming', example: 'El calentamiento global afecta a los glaciares.', tag: 'Nature' },
      { id: 'se-3', es: 'la contaminación', en: 'pollution / contamination', example: 'El transporte público reduce la contaminación.', tag: 'Nature' },
      { id: 'se-4', es: 'los recursos renovables', en: 'renewable resources', example: 'La energía solar es un recurso renovable.', tag: 'Nature' },
      { id: 'se-5', es: 'la herencia cultural', en: 'cultural heritage', example: 'La música es parte de nuestra herencia cultural.', tag: 'Culture' },
      { id: 'se-6', es: 'la ciudadanía', en: 'citizenship', example: 'El voluntariado fortalece la ciudadanía.', tag: 'Society' },
      { id: 'se-7', es: 'la desigualdad', en: 'inequality', example: 'El ensayo analiza la desigualdad económica.', tag: 'Society' },
      { id: 'se-8', es: 'los derechos humanos', en: 'human rights', example: 'Defendemos los derechos humanos en todo el mundo.', tag: 'Society' },
      { id: 'se-9', es: 'desarrollar', en: 'to develop', example: 'Los científicos desarrollan nuevas vacunas.', tag: 'Verb' },
      { id: 'se-10', es: 'fomentar', en: 'to promote / encourage / foster', example: 'La escuela fomenta la lectura diaria.', tag: 'Verb' },
      { id: 'se-11', es: 'el bienestar', en: 'well-being / welfare', example: 'Dormir bien es clave para el bienestar.', tag: 'Health' },
      { id: 'se-12', es: 'la costumbre', en: 'custom / tradition', example: 'Comer uvas en Año Nuevo es una costumbre española.', tag: 'Culture' }
    ]
  },
  {
    id: 'por-para-expressions',
    title: 'Por vs. Para Expressions',
    category: 'Grammar & Phrases',
    description: 'Idiomatic expressions with por and para that show up on every exam.',
    builtin: true,
    cards: [
      { id: 'pp-1', es: 'por fin', en: 'finally / at last', example: '¡Por fin terminamos los exámenes!', tag: 'Por' },
      { id: 'pp-2', es: 'por supuesto', en: 'of course', example: '¿Puedes ayudarme? —¡Por supuesto!', tag: 'Por' },
      { id: 'pp-3', es: 'por lo general', en: 'in general / generally', example: 'Por lo general, estudio en la biblioteca.', tag: 'Por' },
      { id: 'pp-4', es: 'por si acaso', en: 'just in case', example: 'Traje una chaqueta por si acaso.', tag: 'Por' },
      { id: 'pp-5', es: 'por eso', en: 'that is why / therefore', example: 'Estaba enfermo; por eso no vino.', tag: 'Por' },
      { id: 'pp-6', es: 'por completo', en: 'completely', example: 'Se me olvidó por completo.', tag: 'Por' },
      { id: 'pp-7', es: 'para siempre', en: 'forever', example: 'Seremos amigos para siempre.', tag: 'Para' },
      { id: 'pp-8', es: 'para colmo', en: 'to top it all off', example: 'Perdí el bus y, para colmo, empezó a llover.', tag: 'Para' },
      { id: 'pp-9', es: 'para variar', en: 'for a change', example: 'Vamos a comer sushi para variar.', tag: 'Para' },
      { id: 'pp-10', es: 'estar para', en: 'to be about to', example: 'El tren está para salir.', tag: 'Para' }
    ]
  }
];

// Curated Fill-in-the-Blank Grammar Sentences for Spanish 3–4
const FILL_BLANK_EXERCISES = [
  // Preterite vs. Imperfect
  {
    id: 'fb-1',
    topic: 'Preterite vs. Imperfect',
    before: 'Mientras yo ',
    after: ' (estudiar) en mi cuarto, sonó el teléfono.',
    answers: ['estudiaba'],
    hint: 'Ongoing background action in the past → Imperfect (yo)',
    translation: 'While I was studying in my room, the phone rang.',
    explanation: 'Use the imperfect (estudiaba) for an ongoing background action that gets interrupted by a preterite event (sonó).'
  },
  {
    id: 'fb-2',
    topic: 'Preterite vs. Imperfect',
    before: 'Anoche nosotros ',
    after: ' (ir) al cine y vimos una película excelente.',
    answers: ['fuimos'],
    hint: 'Completed action at a specific time ("anoche") → Preterite (nosotros)',
    translation: 'Last night we went to the movies and saw an excellent film.',
    explanation: 'Specific completed past events ("anoche") use the preterite. Ir in preterite nosotros is "fuimos".'
  },
  {
    id: 'fb-3',
    topic: 'Preterite vs. Imperfect',
    before: 'Cuando era niño, siempre ',
    after: ' (jugar) al fútbol con mis primos.',
    answers: ['jugaba'],
    hint: 'Habitual past action ("siempre") → Imperfect (yo)',
    translation: 'When I was a child, I always played soccer with my cousins.',
    explanation: 'Habitual or repeated actions in the past take the imperfect: jugaba.'
  },
  {
    id: 'fb-4',
    topic: 'Preterite vs. Imperfect',
    before: 'De repente, ella ',
    after: ' (saber) la verdad sobre la sorpresa.',
    answers: ['supo'],
    hint: '"Saber" in preterite means "found out" → Preterite (ella)',
    translation: 'Suddenly, she found out the truth about the surprise.',
    explanation: '"De repente" triggers preterite, and saber in the preterite (supo) means "found out / learned".'
  },
  {
    id: 'fb-5',
    topic: 'Preterite vs. Imperfect',
    before: 'Hacía mucho frío y ',
    after: ' (nevar) cuando salimos de la escuela.',
    answers: ['nevaba'],
    hint: 'Weather description in the past → Imperfect',
    translation: 'It was very cold and it was snowing when we left school.',
    explanation: 'Background weather descriptions in the past use the imperfect (nevaba).'
  },

  // Present Subjunctive
  {
    id: 'fb-6',
    topic: 'Present Subjunctive',
    before: 'Espero que tú ',
    after: ' (tener) un excelente fin de semana.',
    answers: ['tengas'],
    hint: 'Wish/hope trigger ("espero que") → Present subjunctive of tener (tú)',
    translation: 'I hope that you have an excellent weekend.',
    explanation: '"Esperar que" expresses a wish and requires the subjunctive. Yo-form "tengo" → stem "teng-" + "-as" = tengas.'
  },
  {
    id: 'fb-7',
    topic: 'Present Subjunctive',
    before: 'Es importante que los estudiantes ',
    after: ' (practicar) el español todos los días.',
    answers: ['practiquen'],
    hint: 'Impersonal expression + -car spelling change → Subjunctive (ellos)',
    translation: 'It is important that students practice Spanish every day.',
    explanation: 'Verbs ending in -car change c → qu before e in the subjunctive: practiquen.'
  },
  {
    id: 'fb-8',
    topic: 'Present Subjunctive',
    before: 'Dudo que ellos ',
    after: ' (saber) la respuesta correcta.',
    answers: ['sepan'],
    hint: 'Irregular subjunctive (DISHES) after doubt → saber (ellos)',
    translation: 'I doubt that they know the right answer.',
    explanation: '"Dudar que" triggers the subjunctive. Saber is irregular in the subjunctive: sepa, sepas, sepa, sepamos, sepan.'
  },
  {
    id: 'fb-9',
    topic: 'Present Subjunctive',
    before: 'Vamos a cenar antes de que ',
    after: ' (empezar) la película.',
    answers: ['empiece'],
    hint: '"Antes de que" always triggers subjunctive + e→ie & z→c change',
    translation: 'We are going to eat dinner before the movie starts.',
    explanation: '"Antes de que" always takes the subjunctive. Empezar has both e→ie stem change and z→c spelling change: empiece.'
  },
  {
    id: 'fb-10',
    topic: 'Present Subjunctive',
    before: 'Ojalá que nosotros ',
    after: ' (poder) viajar a España este verano.',
    answers: ['podamos'],
    hint: 'Ojalá + poder (nosotros) — remember no stem change in nosotros for -ar/-er!',
    translation: 'Hopefully we can travel to Spain this summer.',
    explanation: '-ar and -er stem-changing verbs do NOT stem-change in the nosotros subjunctive form: podamos.'
  },

  // Por vs. Para
  {
    id: 'fb-11',
    topic: 'Por vs. Para',
    before: 'El ensayo es ',
    after: ' el lunes a las ocho de la mañana.',
    answers: ['para'],
    hint: 'Deadline / due date → por or para?',
    translation: 'The essay is due Monday at eight in the morning.',
    explanation: 'Use "para" for deadlines and specific due dates.'
  },
  {
    id: 'fb-12',
    topic: 'Por vs. Para',
    before: 'Muchas gracias ',
    after: ' tu ayuda con el proyecto.',
    answers: ['por'],
    hint: 'Gratitude / reason → por or para?',
    translation: 'Thank you very much for your help with the project.',
    explanation: 'Use "por" to express gratitude, cause, or motive ("gracias por").'
  },
  {
    id: 'fb-13',
    topic: 'Por vs. Para',
    before: 'Caminamos ',
    after: ' el parque durante dos horas.',
    answers: ['por'],
    hint: 'Movement through / around a place → por or para?',
    translation: 'We walked through the park for two hours.',
    explanation: 'Use "por" for motion through, along, or around a space.'
  },
  {
    id: 'fb-14',
    topic: 'Por vs. Para',
    before: 'Estudio mucho ',
    after: ' sacar buenas notas en la clase.',
    answers: ['para'],
    hint: '"In order to" (+ infinitive) → por or para?',
    translation: 'I study a lot in order to get good grades in class.',
    explanation: 'Use "para" + infinitive to express a goal or purpose ("in order to").'
  },
  {
    id: 'fb-15',
    topic: 'Por vs. Para',
    before: 'Pagué veinte dólares ',
    after: ' este diccionario.',
    answers: ['por'],
    hint: 'Exchange of money → por or para?',
    translation: 'I paid twenty dollars for this dictionary.',
    explanation: 'Use "por" for exchanges, prices, and trades.'
  },

  // Future & Conditional
  {
    id: 'fb-16',
    topic: 'Future & Conditional',
    before: 'El año que viene yo ',
    after: ' (hablar) español con mucha más fluidez.',
    answers: ['hablaré'],
    hint: 'Future tense: infinitive + -é (yo)',
    translation: 'Next year I will speak Spanish much more fluently.',
    explanation: 'Regular future tense adds endings directly to the infinitive: hablar + é = hablaré.'
  },
  {
    id: 'fb-17',
    topic: 'Future & Conditional',
    before: 'Si tuviera más tiempo, ',
    after: ' (aprender) a tocar la guitarra.',
    answers: ['aprendería'],
    hint: 'Hypothetical ("would learn") → Conditional (yo)',
    translation: 'If I had more time, I would learn to play the guitar.',
    explanation: 'After "si + imperfect subjunctive", use the conditional: aprender + ía = aprendería.'
  },
  {
    id: 'fb-18',
    topic: 'Future & Conditional',
    before: 'Mañana ellos ',
    after: ' (tener) que presentar su proyecto.',
    answers: ['tendrán'],
    hint: 'Irregular future stem "tendr-" + ellos ending',
    translation: 'Tomorrow they will have to present their project.',
    explanation: 'Tener has an irregular future/conditional stem "tendr-": tendr + án = tendrán.'
  },
  {
    id: 'fb-19',
    topic: 'Future & Conditional',
    before: '¿',
    after: ' (poder, tú) ayudarme con esta oración?',
    answers: ['Podrías', 'podrías'],
    hint: 'Polite request ("Could you...") → Conditional irregular stem "podr-" (tú)',
    translation: 'Could you help me with this sentence?',
    explanation: 'Poder uses the irregular stem "podr-" in the conditional: podrías.'
  },

  // Ser vs. Estar
  {
    id: 'fb-20',
    topic: 'Ser vs. Estar',
    before: 'La fiesta de graduación ',
    after: ' en el auditorio de la escuela.',
    answers: ['es'],
    hint: 'Location of an EVENT (not a physical object) → ser or estar?',
    translation: 'The graduation party is in the school auditorium.',
    explanation: 'Even though "estar" is used for physical locations, the location of an EVENT ("takes place at") always uses SER (es).'
  },
  {
    id: 'fb-21',
    topic: 'Ser vs. Estar',
    before: 'La puerta de la biblioteca ',
    after: ' abierta hasta las ocho.',
    answers: ['está'],
    hint: 'Resulting state / condition → estar (ella)',
    translation: 'The library door is open until eight.',
    explanation: 'Conditions and resulting states (open, closed, broken, tired) use ESTAR (está).'
  },
  {
    id: 'fb-22',
    topic: 'Ser vs. Estar',
    before: 'No comas esas manzanas; todavía ',
    after: ' verdes.',
    answers: ['están'],
    hint: 'Unripe (temporary state) vs. green in color → estar (ellas)',
    translation: "Don't eat those apples; they are still unripe.",
    explanation: '"Ser verde" means green in color, whereas "estar verde" means unripe. Because they are still unripe, use están.'
  }
];

window.SPANISH_DATA = { BUILTIN_DECKS, FILL_BLANK_EXERCISES };
