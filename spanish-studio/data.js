// Built-in Spanish 3–4 (Intermediate) Curriculum Data
// 8 Vocab Decks, 36 Fill-in-the-Blank Sentences, 20 Verbs x 7 Tenses, Grammar Reference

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
      { id: 'st-10', es: 'recomendar que', en: 'to recommend that', example: 'La profesora recomienda que leamos el capítulo.', tag: 'Advice' },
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
      { id: 'ec-6', es: 'es decir', en: 'that is to say / in other words', example: 'Es bilingüe, es decir, habla dos idiomas.', tag: 'Clarify' },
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
  },
  {
    id: 'idioms-expressions',
    title: 'Idioms & Everyday Expressions',
    category: 'Speaking',
    description: 'Sound natural in conversations and AP/Spanish 4 speaking assessments.',
    builtin: true,
    cards: [
      { id: 'id-1', es: 'valer la pena', en: 'to be worth it', example: 'Estudiar mucho vale la pena.', tag: 'Idiom' },
      { id: 'id-2', es: 'echar de menos', en: 'to miss (someone/something)', example: 'Echo de menos a mi familia.', tag: 'Idiom' },
      { id: 'id-3', es: 'tomar el pelo', en: 'to pull someone’s leg / tease', example: '¿Me estás tomando el pelo?', tag: 'Idiom' },
      { id: 'id-4', es: 'ponerse las pilas', en: 'to get energized / buckle down', example: 'Hay examen mañana, ¡ponte las pilas!', tag: 'Idiom' },
      { id: 'id-5', es: 'dar en el clavo', en: 'to hit the nail on the head', example: 'Tu comentario dio en el clavo.', tag: 'Idiom' },
      { id: 'id-6', es: 'tener en cuenta', en: 'to keep in mind / take into account', example: 'Debemos tener en cuenta todas las opiniones.', tag: 'Phrase' },
      { id: 'id-7', es: 'a fin de cuentas', en: 'at the end of the day / after all', example: 'A fin de cuentas, lo importante es aprender.', tag: 'Phrase' },
      { id: 'id-8', es: 'llevarse bien con', en: 'to get along well with', example: 'Me llevo muy bien con mis compañeros.', tag: 'Phrase' },
      { id: 'id-9', es: 'estar hasta las narices', en: 'to be fed up', example: 'Estoy hasta las narices de tanta lluvia.', tag: 'Idiom' },
      { id: 'id-10', es: 'quedarse boquiabierto', en: 'to be left speechless / amazed', example: 'Me quedé boquiabierto al ver el museo.', tag: 'Idiom' }
    ]
  },
  {
    id: 'tech-modern-life',
    title: 'Technology & Modern Life',
    category: 'Class Units',
    description: 'Essential Spanish 3–4 vocabulary for science, media, and digital society.',
    builtin: true,
    cards: [
      { id: 'tm-1', es: 'las redes sociales', en: 'social media', example: 'Las redes sociales conectan a millones de personas.', tag: 'Media' },
      { id: 'tm-2', es: 'la desinformación', en: 'misinformation', example: 'Es clave verificar las fuentes para evitar la desinformación.', tag: 'Media' },
      { id: 'tm-3', es: 'la privacidad', en: 'privacy', example: 'Debemos proteger nuestra privacidad en línea.', tag: 'Digital' },
      { id: 'tm-4', es: 'la huella digital', en: 'digital footprint', example: 'Todo lo que publicas deja una huella digital.', tag: 'Digital' },
      { id: 'tm-5', es: 'el avance tecnológico', en: 'technological breakthrough', example: 'Cada avance tecnológico trae nuevas oportunidades.', tag: 'Science' },
      { id: 'tm-6', es: 'la inteligencia artificial', en: 'artificial intelligence', example: 'La inteligencia artificial transforma la medicina.', tag: 'Science' },
      { id: 'tm-7', es: 'el dispositivo', en: 'device', example: 'Apaga los dispositivos electrónicos durante el examen.', tag: 'Tech' },
      { id: 'tm-8', es: 'almacenar datos', en: 'to store data', example: 'La nube permite almacenar datos de forma segura.', tag: 'Tech' },
      { id: 'tm-9', es: 'depender de', en: 'to depend on', example: 'Hoy en día dependemos mucho del teléfono móvil.', tag: 'Verb' },
      { id: 'tm-10', es: 'la brecha digital', en: 'the digital divide', example: 'Reducir la brecha digital mejora la educación.', tag: 'Society' }
    ]
  },
  {
    id: 'imperfect-subj-si',
    title: 'Imperfect Subjunctive & Si-Clauses',
    category: 'Grammar & Phrases',
    description: 'Hypothetical situations, polite requests, and past subjunctive frames.',
    builtin: true,
    cards: [
      { id: 'is-1', es: 'como si + imp. subj.', en: 'as if (always imperfect subjunctive)', example: 'Habla como si supiera todo.', tag: 'Trigger' },
      { id: 'is-2', es: 'quisiera', en: 'I would like (polite)', example: 'Quisiera reservar una mesa para dos.', tag: 'Polite' },
      { id: 'is-3', es: 'si tuviera...', en: 'if I had... (+ conditional)', example: 'Si tuviera dinero, viajaría por el mundo.', tag: 'Si-Clause' },
      { id: 'is-4', es: 'si fuera tú...', en: 'if I were you...', example: 'Si fuera tú, hablaría con el profesor.', tag: 'Si-Clause' },
      { id: 'is-5', es: 'ojalá pudiera', en: 'I wish I could', example: 'Ojalá pudiera ir al concierto contigo.', tag: 'Wish' },
      { id: 'is-6', es: 'dudaba que', en: 'I doubted that (+ imp. subj.)', example: 'Dudaba que vinieran a la fiesta.', tag: 'Past Doubt' },
      { id: 'is-7', es: 'era necesario que', en: 'it was necessary that', example: 'Era necesario que estudiáramos toda la noche.', tag: 'Past Trigger' },
      { id: 'is-8', es: 'me pidió que', en: 's/he asked me to (+ imp. subj.)', example: 'Me pidió que le ayudara con la tarea.', tag: 'Past Request' }
    ]
  }
];

// 36 Curated Fill-in-the-Blank Grammar Sentences for Spanish 3–4
const FILL_BLANK_EXERCISES = [
  // Preterite vs. Imperfect
  {
    id: 'fb-1', topic: 'Preterite vs. Imperfect',
    before: 'Mientras yo ', after: ' (estudiar) en mi cuarto, sonó el teléfono.',
    answers: ['estudiaba'],
    hint: 'Ongoing background action in the past → Imperfect (yo)',
    translation: 'While I was studying in my room, the phone rang.',
    explanation: 'Use the imperfect (estudiaba) for an ongoing background action interrupted by a preterite event (sonó).'
  },
  {
    id: 'fb-2', topic: 'Preterite vs. Imperfect',
    before: 'Anoche nosotros ', after: ' (ir) al cine y vimos una película excelente.',
    answers: ['fuimos'],
    hint: 'Completed action at a specific time ("anoche") → Preterite (nosotros)',
    translation: 'Last night we went to the movies and saw an excellent film.',
    explanation: 'Specific completed past events ("anoche") use the preterite. Ir in preterite nosotros is "fuimos".'
  },
  {
    id: 'fb-3', topic: 'Preterite vs. Imperfect',
    before: 'Cuando era niño, siempre ', after: ' (jugar) al fútbol con mis primos.',
    answers: ['jugaba'],
    hint: 'Habitual past action ("siempre") → Imperfect (yo)',
    translation: 'When I was a child, I always played soccer with my cousins.',
    explanation: 'Habitual or repeated actions in the past take the imperfect: jugaba.'
  },
  {
    id: 'fb-4', topic: 'Preterite vs. Imperfect',
    before: 'De repente, ella ', after: ' (saber) la verdad sobre la sorpresa.',
    answers: ['supo'],
    hint: '"Saber" in preterite means "found out" → Preterite (ella)',
    translation: 'Suddenly, she found out the truth about the surprise.',
    explanation: '"De repente" triggers preterite, and saber in the preterite (supo) means "found out / learned".'
  },
  {
    id: 'fb-5', topic: 'Preterite vs. Imperfect',
    before: 'Hacía mucho frío y ', after: ' (nevar) cuando salimos de la escuela.',
    answers: ['nevaba'],
    hint: 'Weather description in the past → Imperfect',
    translation: 'It was very cold and it was snowing when we left school.',
    explanation: 'Background weather descriptions in the past use the imperfect (nevaba).'
  },
  {
    id: 'fb-6', topic: 'Preterite vs. Imperfect',
    before: 'Ayer no ', after: ' (poder, yo) terminar el informe a tiempo.',
    answers: ['pude'],
    hint: 'Failed to do something at a specific moment → Preterite of poder (yo)',
    translation: 'Yesterday I failed to / could not finish the report on time.',
    explanation: '"No poder" in the preterite (pude) means tried and failed to do something.'
  },

  // Present Subjunctive
  {
    id: 'fb-7', topic: 'Present Subjunctive',
    before: 'Espero que tú ', after: ' (tener) un excelente fin de semana.',
    answers: ['tengas'],
    hint: 'Wish/hope trigger ("espero que") → Present subjunctive of tener (tú)',
    translation: 'I hope that you have an excellent weekend.',
    explanation: '"Esperar que" requires the subjunctive. Yo-form "tengo" → stem "teng-" + "-as" = tengas.'
  },
  {
    id: 'fb-8', topic: 'Present Subjunctive',
    before: 'Es importante que los estudiantes ', after: ' (practicar) el español todos los días.',
    answers: ['practiquen'],
    hint: 'Impersonal expression + -car spelling change → Subjunctive (ellos)',
    translation: 'It is important that students practice Spanish every day.',
    explanation: 'Verbs ending in -car change c → qu before e in the subjunctive: practiquen.'
  },
  {
    id: 'fb-9', topic: 'Present Subjunctive',
    before: 'Dudo que ellos ', after: ' (saber) la respuesta correcta.',
    answers: ['sepan'],
    hint: 'Irregular subjunctive (DISHES) after doubt → saber (ellos)',
    translation: 'I doubt that they know the right answer.',
    explanation: '"Dudar que" triggers the subjunctive. Saber is irregular: sepa, sepas, sepa, sepamos, sepan.'
  },
  {
    id: 'fb-10', topic: 'Present Subjunctive',
    before: 'Vamos a cenar antes de que ', after: ' (empezar) la película.',
    answers: ['empiece'],
    hint: '"Antes de que" always triggers subjunctive + e→ie & z→c change',
    translation: 'We are going to eat dinner before the movie starts.',
    explanation: '"Antes de que" always takes the subjunctive. Empezar has e→ie and z→c: empiece.'
  },
  {
    id: 'fb-11', topic: 'Present Subjunctive',
    before: 'Ojalá que nosotros ', after: ' (poder) viajar a España este verano.',
    answers: ['podamos'],
    hint: 'Ojalá + poder (nosotros) — remember no stem change in nosotros for -ar/-er!',
    translation: 'Hopefully we can travel to Spain this summer.',
    explanation: '-ar and -er stem-changing verbs do NOT stem-change in the nosotros subjunctive form: podamos.'
  },
  {
    id: 'fb-12', topic: 'Present Subjunctive',
    before: 'Busco un libro que ', after: ' (ser) interesante y corto.',
    answers: ['sea'],
    hint: 'Indefinite antecedent (looking for one that may or may not exist) → Subjunctive of ser',
    translation: 'I am looking for a book that is interesting and short.',
    explanation: 'Adjective clauses describing an unknown/indefinite thing take the subjunctive: sea.'
  },

  // Imperfect Subjunctive & Si-Clauses
  {
    id: 'fb-13', topic: 'Imperfect Subjunctive & Si-Clauses',
    before: 'Si yo ', after: ' (tener) más tiempo libre, aprendería italiano.',
    answers: ['tuviera', 'tuviese'],
    hint: 'Hypothetical si-clause → Imperfect subjunctive from ellos preterite "tuvieron"',
    translation: 'If I had more free time, I would learn Italian.',
    explanation: 'Hypothetical si-clauses use Si + Imperfect Subjunctive (tuviera) + Conditional (aprendería).'
  },
  {
    id: 'fb-14', topic: 'Imperfect Subjunctive & Si-Clauses',
    before: 'Él gasta dinero como si ', after: ' (ser) millonario.',
    answers: ['fuera', 'fuese'],
    hint: '"Como si" ALWAYS takes the imperfect subjunctive → ser (él)',
    translation: 'He spends money as if he were a millionaire.',
    explanation: '"Como si" always requires the imperfect subjunctive: fuera (from preterite fueron).'
  },
  {
    id: 'fb-15', topic: 'Imperfect Subjunctive & Si-Clauses',
    before: 'La profesora nos pidió que ', after: ' (escribir) un ensayo de dos páginas.',
    answers: ['escribiéramos', 'escribiésemos'],
    hint: 'Past request ("pidió que") → Imperfect subjunctive nosotros (don’t forget the accent!)',
    translation: 'The teacher asked us to write a two-page essay.',
    explanation: 'In the imperfect subjunctive, nosotros ALWAYS carries an accent on the vowel before -ramos: escribiéramos.'
  },
  {
    id: 'fb-16', topic: 'Imperfect Subjunctive & Si-Clauses',
    before: 'Ojalá ', after: ' (poder, tú) venir a mi cumpleaños el sábado.',
    answers: ['pudieras', 'pudieses'],
    hint: 'Preterite ellos "pudieron" → drop -ron + -ras',
    translation: 'I wish you could come to my birthday on Saturday.',
    explanation: 'From preterite "pudieron", drop -ron and add -ras → pudieras.'
  },

  // Por vs. Para
  {
    id: 'fb-17', topic: 'Por vs. Para',
    before: 'El ensayo es ', after: ' el lunes a las ocho de la mañana.',
    answers: ['para'],
    hint: 'Deadline / due date → por or para?',
    translation: 'The essay is due Monday at eight in the morning.',
    explanation: 'Use "para" for deadlines and specific due dates.'
  },
  {
    id: 'fb-18', topic: 'Por vs. Para',
    before: 'Muchas gracias ', after: ' tu ayuda con el proyecto.',
    answers: ['por'],
    hint: 'Gratitude / reason → por or para?',
    translation: 'Thank you very much for your help with the project.',
    explanation: 'Use "por" to express gratitude, cause, or motive ("gracias por").'
  },
  {
    id: 'fb-19', topic: 'Por vs. Para',
    before: 'Caminamos ', after: ' el parque durante dos horas.',
    answers: ['por'],
    hint: 'Movement through / around a place → por or para?',
    translation: 'We walked through the park for two hours.',
    explanation: 'Use "por" for motion through, along, or around a space.'
  },
  {
    id: 'fb-20', topic: 'Por vs. Para',
    before: 'Estudio mucho ', after: ' sacar buenas notas en la clase.',
    answers: ['para'],
    hint: '"In order to" (+ infinitive) → por or para?',
    translation: 'I study a lot in order to get good grades in class.',
    explanation: 'Use "para" + infinitive to express a goal or purpose ("in order to").'
  },
  {
    id: 'fb-21', topic: 'Por vs. Para',
    before: 'Pagué veinte dólares ', after: ' este diccionario.',
    answers: ['por'],
    hint: 'Exchange of money → por or para?',
    translation: 'I paid twenty dollars for this dictionary.',
    explanation: 'Use "por" for exchanges, prices, and trades.'
  },
  {
    id: 'fb-22', topic: 'Por vs. Para',
    before: 'Este regalo es ', after: ' mi abuela.',
    answers: ['para'],
    hint: 'Recipient of a gift → por or para?',
    translation: 'This gift is for my grandmother.',
    explanation: 'Use "para" for the intended recipient of something.'
  },

  // Future & Conditional
  {
    id: 'fb-23', topic: 'Future & Conditional',
    before: 'El año que viene yo ', after: ' (hablar) español con mucha más fluidez.',
    answers: ['hablaré'],
    hint: 'Future tense: infinitive + -é (yo)',
    translation: 'Next year I will speak Spanish much more fluently.',
    explanation: 'Regular future tense adds endings directly to the infinitive: hablar + é = hablaré.'
  },
  {
    id: 'fb-24', topic: 'Future & Conditional',
    before: 'Si tuviera más tiempo, ', after: ' (aprender) a tocar la guitarra.',
    answers: ['aprendería'],
    hint: 'Hypothetical ("would learn") → Conditional (yo)',
    translation: 'If I had more time, I would learn to play the guitar.',
    explanation: 'After "si + imperfect subjunctive", use the conditional: aprender + ía = aprendería.'
  },
  {
    id: 'fb-25', topic: 'Future & Conditional',
    before: 'Mañana ellos ', after: ' (tener) que presentar su proyecto.',
    answers: ['tendrán'],
    hint: 'Irregular future stem "tendr-" + ellos ending',
    translation: 'Tomorrow they will have to present their project.',
    explanation: 'Tener has an irregular future/conditional stem "tendr-": tendr + án = tendrán.'
  },
  {
    id: 'fb-26', topic: 'Future & Conditional',
    before: '¿', after: ' (poder, tú) ayudarme con esta oración?',
    answers: ['Podrías', 'podrías'],
    hint: 'Polite request ("Could you...") → Conditional irregular stem "podr-" (tú)',
    translation: 'Could you help me with this sentence?',
    explanation: 'Poder uses the irregular stem "podr-" in the conditional: podrías.'
  },
  {
    id: 'fb-27', topic: 'Future & Conditional',
    before: 'Nosotros ', after: ' (hacer) todo lo posible para llegar a tiempo.',
    answers: ['haremos'],
    hint: 'Irregular future stem "har-" (nosotros)',
    translation: 'We will do everything possible to arrive on time.',
    explanation: 'Hacer has the irregular future/conditional stem "har-": har + emos = haremos.'
  },

  // Ser vs. Estar
  {
    id: 'fb-28', topic: 'Ser vs. Estar',
    before: 'La fiesta de graduación ', after: ' en el auditorio de la escuela.',
    answers: ['es'],
    hint: 'Location of an EVENT (not a physical object) → ser or estar?',
    translation: 'The graduation party is in the school auditorium.',
    explanation: 'Location of an EVENT ("takes place at") always uses SER (es).'
  },
  {
    id: 'fb-29', topic: 'Ser vs. Estar',
    before: 'La puerta de la biblioteca ', after: ' abierta hasta las ocho.',
    answers: ['está'],
    hint: 'Resulting state / condition → estar (ella)',
    translation: 'The library door is open until eight.',
    explanation: 'Conditions and resulting states (open, closed, broken, tired) use ESTAR (está).'
  },
  {
    id: 'fb-30', topic: 'Ser vs. Estar',
    before: 'No comas esas manzanas; todavía ', after: ' verdes.',
    answers: ['están'],
    hint: 'Unripe (temporary state) vs. green in color → estar (ellas)',
    translation: "Don't eat those apples; they are still unripe.",
    explanation: '"Ser verde" means green in color, whereas "estar verde" means unripe.'
  },

  // Commands & Object Pronouns
  {
    id: 'fb-31', topic: 'Commands & Pronouns',
    before: '¡No ', after: ' (hablar, tú) tan rápido, por favor!',
    answers: ['hables'],
    hint: 'Negative tú command = tú form of present subjunctive',
    translation: "Don't speak so fast, please!",
    explanation: 'Negative tú commands always use the tú form of the present subjunctive: no hables.'
  },
  {
    id: 'fb-32', topic: 'Commands & Pronouns',
    before: '¡', after: ' (tener, tú) cuidado al cruzar la calle!',
    answers: ['Ten', 'ten'],
    hint: 'Irregular affirmative tú command ("Vin Diesel has ten weapons...")',
    translation: 'Be careful when crossing the street!',
    explanation: 'Tener has the irregular affirmative tú command "ten".'
  },
  {
    id: 'fb-33', topic: 'Commands & Pronouns',
    before: 'Señor García, ', after: ' (pasar, Ud.) por aquí, por favor.',
    answers: ['pase'],
    hint: 'Formal Ud. command = Ud. form of present subjunctive',
    translation: 'Mr. García, come this way, please.',
    explanation: 'Formal (Ud. / Uds.) commands use the present subjunctive: pase.'
  },
  {
    id: 'fb-34', topic: 'Commands & Pronouns',
    before: '¿Le diste el libro a Ana? —Sí, ', after: ' lo di ayer.',
    answers: ['se'],
    hint: '"Le" changes to ___ before lo/la/los/las ("don’t le-lo!")',
    translation: 'Did you give the book to Ana? —Yes, I gave it to her yesterday.',
    explanation: 'When indirect object pronoun le/les precedes direct object lo/la/los/las, le/les becomes "se".'
  },
  {
    id: 'fb-35', topic: 'Commands & Pronouns',
    before: '¡', after: ' (hacer, tú) la tarea antes de cenar!',
    answers: ['Haz', 'haz'],
    hint: 'Irregular affirmative tú command of hacer',
    translation: 'Do your homework before dinner!',
    explanation: 'Hacer has the irregular affirmative tú command "haz".'
  },
  {
    id: 'fb-36', topic: 'Commands & Pronouns',
    before: '¡No ', after: ' (ir, tú) sin tu chaqueta!',
    answers: ['vayas'],
    hint: 'Negative tú command of ir (present subjunctive tú)',
    translation: "Don't go without your jacket!",
    explanation: 'Negative tú commands use present subjunctive; ir → no vayas.'
  }
];

// ==================== VERB CONJUGATION TRAINER DATA ====================
// Pronouns: [yo, tú, él/ella/Ud., nosotros, vosotros, ellos/Uds.]
const PRONOUNS = ['yo', 'tú', 'él / ella / Ud.', 'nosotros', 'vosotros', 'ellos / Uds.'];

const TENSE_META = {
  present: { label: 'Present Indicative', short: 'Presente' },
  preterite: { label: 'Preterite (Past)', short: 'Pretérito' },
  imperfect: { label: 'Imperfect (Past)', short: 'Imperfecto' },
  subjunctive: { label: 'Present Subjunctive', short: 'Subj. Pres.' },
  imp_subj: { label: 'Imperfect Subjunctive', short: 'Subj. Imp.' },
  future: { label: 'Future', short: 'Futuro' },
  conditional: { label: 'Conditional', short: 'Condicional' }
};

const VERB_CONJUGATIONS = [
  {
    infinitive: 'hablar', meaning: 'to speak', group: 'regular',
    forms: {
      present: ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'],
      preterite: ['hablé', 'hablaste', 'habló', 'hablamos', 'hablasteis', 'hablaron'],
      imperfect: ['hablaba', 'hablabas', 'hablaba', 'hablábamos', 'hablabais', 'hablaban'],
      subjunctive: ['hable', 'hables', 'hable', 'hablemos', 'habléis', 'hablen'],
      imp_subj: ['hablara', 'hablaras', 'hablara', 'habláramos', 'hablarais', 'hablaran'],
      future: ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán'],
      conditional: ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían']
    }
  },
  {
    infinitive: 'comer', meaning: 'to eat', group: 'regular',
    forms: {
      present: ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'],
      preterite: ['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron'],
      imperfect: ['comía', 'comías', 'comía', 'comíamos', 'comíais', 'comían'],
      subjunctive: ['coma', 'comas', 'coma', 'comamos', 'comáis', 'coman'],
      imp_subj: ['comiera', 'comieras', 'comiera', 'comiéramos', 'comierais', 'comieran'],
      future: ['comeré', 'comerás', 'comerá', 'comeremos', 'comeréis', 'comerán'],
      conditional: ['comería', 'comerías', 'comería', 'comeríamos', 'comeríais', 'comerían']
    }
  },
  {
    infinitive: 'vivir', meaning: 'to live', group: 'regular',
    forms: {
      present: ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'],
      preterite: ['viví', 'viviste', 'vivió', 'vivimos', 'vivisteis', 'vivieron'],
      imperfect: ['vivía', 'vivías', 'vivía', 'vivíamos', 'vivíais', 'vivían'],
      subjunctive: ['viva', 'vivas', 'viva', 'vivamos', 'viváis', 'vivan'],
      imp_subj: ['viviera', 'vivieras', 'viviera', 'viviéramos', 'vivierais', 'vivieran'],
      future: ['viviré', 'vivirás', 'vivirá', 'viviremos', 'viviréis', 'vivirán'],
      conditional: ['viviría', 'vivirías', 'viviría', 'viviríamos', 'viviríais', 'vivirían']
    }
  },
  {
    infinitive: 'ser', meaning: 'to be (essence)', group: 'irregular',
    forms: {
      present: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
      preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperfect: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
      subjunctive: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'],
      imp_subj: ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran'],
      future: ['seré', 'serás', 'será', 'seremos', 'seréis', 'serán'],
      conditional: ['sería', 'serías', 'sería', 'seríamos', 'seríais', 'serían']
    }
  },
  {
    infinitive: 'estar', meaning: 'to be (state/location)', group: 'irregular',
    forms: {
      present: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
      preterite: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
      imperfect: ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'],
      subjunctive: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'],
      imp_subj: ['estuviera', 'estuvieras', 'estuviera', 'estuviéramos', 'estuvierais', 'estuvieran'],
      future: ['estaré', 'estarás', 'estará', 'estaremos', 'estaréis', 'estarán'],
      conditional: ['estaría', 'estarías', 'estaría', 'estaríamos', 'estaríais', 'estarían']
    }
  },
  {
    infinitive: 'ir', meaning: 'to go', group: 'irregular',
    forms: {
      present: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
      preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperfect: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
      subjunctive: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
      imp_subj: ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran'],
      future: ['iré', 'irás', 'irá', 'iremos', 'iréis', 'irán'],
      conditional: ['iría', 'irías', 'iría', 'iríamos', 'iríais', 'irían']
    }
  },
  {
    infinitive: 'tener', meaning: 'to have', group: 'irregular',
    forms: {
      present: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
      preterite: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
      imperfect: ['tenía', 'tenías', 'tenía', 'teníamos', 'teníais', 'tenían'],
      subjunctive: ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'],
      imp_subj: ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvierais', 'tuvieran'],
      future: ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendréis', 'tendrán'],
      conditional: ['tendría', 'tendrías', 'tendría', 'tendríamos', 'tendríais', 'tendrían']
    }
  },
  {
    infinitive: 'hacer', meaning: 'to do / make', group: 'irregular',
    forms: {
      present: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
      preterite: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
      imperfect: ['hacía', 'hacías', 'hacía', 'hacíamos', 'hacíais', 'hacían'],
      subjunctive: ['haga', 'hagas', 'haga', 'hagamos', 'hagáis', 'hagan'],
      imp_subj: ['hiciera', 'hicieras', 'hiciera', 'hiciéramos', 'hicierais', 'hicieran'],
      future: ['haré', 'harás', 'hará', 'haremos', 'haréis', 'harán'],
      conditional: ['haría', 'harías', 'haría', 'haríamos', 'haríais', 'harían']
    }
  },
  {
    infinitive: 'poder', meaning: 'to be able to / can', group: 'stem',
    forms: {
      present: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
      preterite: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
      imperfect: ['podía', 'podías', 'podía', 'podíamos', 'podíais', 'podían'],
      subjunctive: ['pueda', 'puedas', 'pueda', 'podamos', 'podáis', 'puedan'],
      imp_subj: ['pudiera', 'pudieras', 'pudiera', 'pudiéramos', 'pudierais', 'pudieran'],
      future: ['podré', 'podrás', 'podrá', 'podremos', 'podréis', 'podrán'],
      conditional: ['podría', 'podrías', 'podría', 'podríamos', 'podríais', 'podrían']
    }
  },
  {
    infinitive: 'querer', meaning: 'to want / love', group: 'stem',
    forms: {
      present: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
      preterite: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
      imperfect: ['quería', 'querías', 'quería', 'queríamos', 'queríais', 'querían'],
      subjunctive: ['quiera', 'quieras', 'quiera', 'queramos', 'queráis', 'quieran'],
      imp_subj: ['quisiera', 'quisieras', 'quisiera', 'quisiéramos', 'quisierais', 'quisieran'],
      future: ['querré', 'querrás', 'querrá', 'querremos', 'querréis', 'querrán'],
      conditional: ['querría', 'querrías', 'querría', 'querríamos', 'querríais', 'querrían']
    }
  },
  {
    infinitive: 'saber', meaning: 'to know (facts)', group: 'irregular',
    forms: {
      present: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
      preterite: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
      imperfect: ['sabía', 'sabías', 'sabía', 'sabíamos', 'sabíais', 'sabían'],
      subjunctive: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'],
      imp_subj: ['supiera', 'supieras', 'supiera', 'supiéramos', 'supierais', 'supieran'],
      future: ['sabré', 'sabrás', 'sabrá', 'sabremos', 'sabréis', 'sabrán'],
      conditional: ['sabría', 'sabrías', 'sabría', 'sabríamos', 'sabríais', 'sabrían']
    }
  },
  {
    infinitive: 'decir', meaning: 'to say / tell', group: 'irregular',
    forms: {
      present: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
      preterite: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
      imperfect: ['decía', 'decías', 'decía', 'decíamos', 'decíais', 'decían'],
      subjunctive: ['diga', 'digas', 'diga', 'digamos', 'digáis', 'digan'],
      imp_subj: ['dijera', 'dijeras', 'dijera', 'dijéramos', 'dijerais', 'dijeran'],
      future: ['diré', 'dirás', 'dirá', 'diremos', 'diréis', 'dirán'],
      conditional: ['diría', 'dirías', 'diría', 'diríamos', 'diríais', 'dirían']
    }
  },
  {
    infinitive: 'venir', meaning: 'to come', group: 'irregular',
    forms: {
      present: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
      preterite: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
      imperfect: ['venía', 'venías', 'venía', 'veníamos', 'veníais', 'venían'],
      subjunctive: ['venga', 'vengas', 'venga', 'vengamos', 'vengáis', 'vengan'],
      imp_subj: ['viniera', 'vinieras', 'viniera', 'viniéramos', 'vinierais', 'vinieran'],
      future: ['vendré', 'vendrás', 'vendrá', 'vendremos', 'vendréis', 'vendrán'],
      conditional: ['vendría', 'vendrías', 'vendría', 'vendríamos', 'vendríais', 'vendrían']
    }
  },
  {
    infinitive: 'poner', meaning: 'to put / place', group: 'irregular',
    forms: {
      present: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
      preterite: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
      imperfect: ['ponía', 'ponías', 'ponía', 'poníamos', 'poníais', 'ponían'],
      subjunctive: ['ponga', 'pongas', 'ponga', 'pongamos', 'pongáis', 'pongan'],
      imp_subj: ['pusiera', 'pusieras', 'pusiera', 'pusiéramos', 'pusierais', 'pusieran'],
      future: ['pondré', 'pondrás', 'pondrá', 'pondremos', 'pondréis', 'pondrán'],
      conditional: ['pondría', 'pondrías', 'pondría', 'pondríamos', 'pondríais', 'pondrían']
    }
  },
  {
    infinitive: 'salir', meaning: 'to leave / go out', group: 'irregular',
    forms: {
      present: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
      preterite: ['salí', 'saliste', 'salió', 'salimos', 'salisteis', 'salieron'],
      imperfect: ['salía', 'salías', 'salía', 'salíamos', 'salíais', 'salían'],
      subjunctive: ['salga', 'salgas', 'salga', 'salgamos', 'salgáis', 'salgan'],
      imp_subj: ['saliera', 'salieras', 'saliera', 'saliéramos', 'salierais', 'salieran'],
      future: ['saldré', 'saldrás', 'saldrá', 'saldremos', 'saldréis', 'saldrán'],
      conditional: ['saldría', 'saldrías', 'saldría', 'saldríamos', 'saldríais', 'saldrían']
    }
  },
  {
    infinitive: 'dar', meaning: 'to give', group: 'irregular',
    forms: {
      present: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
      preterite: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
      imperfect: ['daba', 'dabas', 'daba', 'dábamos', 'dabais', 'daban'],
      subjunctive: ['dé', 'des', 'dé', 'demos', 'deis', 'den'],
      imp_subj: ['diera', 'dieras', 'diera', 'diéramos', 'dierais', 'dieran'],
      future: ['daré', 'darás', 'dará', 'daremos', 'daréis', 'darán'],
      conditional: ['daría', 'darías', 'daría', 'daríamos', 'daríais', 'darían']
    }
  },
  {
    infinitive: 'dormir', meaning: 'to sleep (o→ue / o→u)', group: 'stem',
    forms: {
      present: ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'],
      preterite: ['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron'],
      imperfect: ['dormía', 'dormías', 'dormía', 'dormíamos', 'dormíais', 'dormían'],
      subjunctive: ['duerma', 'duermas', 'duerma', 'durmamos', 'durmáis', 'duerman'],
      imp_subj: ['durmiera', 'durmieras', 'durmiera', 'durmiéramos', 'durmierais', 'durmieran'],
      future: ['dormiré', 'dormirás', 'dormirá', 'dormiremos', 'dormiréis', 'dormirán'],
      conditional: ['dormiría', 'dormirías', 'dormiría', 'dormiríamos', 'dormiríais', 'dormirían']
    }
  },
  {
    infinitive: 'pedir', meaning: 'to ask for / order (e→i)', group: 'stem',
    forms: {
      present: ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'],
      preterite: ['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron'],
      imperfect: ['pedía', 'pedías', 'pedía', 'pedíamos', 'pedíais', 'pedían'],
      subjunctive: ['pida', 'pidas', 'pida', 'pidamos', 'pidáis', 'pidan'],
      imp_subj: ['pidiera', 'pidieras', 'pidiera', 'pidiéramos', 'pidierais', 'pidieran'],
      future: ['pediré', 'pedirás', 'pedirá', 'pediremos', 'pediréis', 'pedirán'],
      conditional: ['pediría', 'pedirías', 'pediría', 'pediríamos', 'pediríais', 'pedirían']
    }
  },
  {
    infinitive: 'empezar', meaning: 'to begin (e→ie, z→c)', group: 'stem',
    forms: {
      present: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'],
      preterite: ['empecé', 'empezaste', 'empezó', 'empezamos', 'empezasteis', 'empezaron'],
      imperfect: ['empezaba', 'empezabas', 'empezaba', 'empezábamos', 'empezabais', 'empezaban'],
      subjunctive: ['empiece', 'empieces', 'empiece', 'empecemos', 'empecéis', 'empiecen'],
      imp_subj: ['empezara', 'empezaras', 'empezara', 'empezáramos', 'empezarais', 'empezaran'],
      future: ['empezaré', 'empezarás', 'empezará', 'empezaremos', 'empezaréis', 'empezarán'],
      conditional: ['empezaría', 'empezarías', 'empezaría', 'empezaríamos', 'empezaríais', 'empezarían']
    }
  },
  {
    infinitive: 'ver', meaning: 'to see', group: 'irregular',
    forms: {
      present: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
      preterite: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
      imperfect: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
      subjunctive: ['vea', 'veas', 'vea', 'veamos', 'veáis', 'vean'],
      imp_subj: ['viera', 'vieras', 'viera', 'viéramos', 'vierais', 'vieran'],
      future: ['veré', 'verás', 'verá', 'veremos', 'veréis', 'verán'],
      conditional: ['vería', 'verías', 'vería', 'veríamos', 'veríais', 'verían']
    }
  }
];

// ==================== GRAMMAR CHEAT SHEETS ====================
const GRAMMAR_GUIDES = [
  {
    title: 'Preterite vs. Imperfect',
    badge: 'Past Tenses',
    summary: 'Preterite = completed snapshots & interruptions (SIMBA). Imperfect = ongoing background, habits & descriptions (WATERS).',
    points: [
      { label: 'Preterite triggers', text: 'ayer, anoche, de repente, una vez, el año pasado, en ese momento.' },
      { label: 'Imperfect triggers', text: 'siempre, todos los días, mientras, cuando era niño, frecuentemente.' },
      { label: 'Meaning changers', text: 'saber → supo (found out); conocer → conoció (met); poder → no pudo (failed to); querer → no quiso (refused).' }
    ]
  },
  {
    title: 'Present Subjunctive (WEIRDO + DISHES)',
    badge: 'Subjunctive',
    summary: 'Form from yo-present → drop -o → add opposite endings (-ar → -e, -er/-ir → -a).',
    points: [
      { label: 'WEIRDO', text: 'Wishes, Emotions, Impersonal expressions, Recommendations, Doubt/Denial, Ojalá.' },
      { label: 'ESCAPA (always subj.)', text: 'En caso de que, Sin que, Con tal de que, Antes de que, Para que, A menos que.' },
      { label: 'DISHES (irregulars)', text: 'Dar (dé), Ir (vaya), Ser (sea), Haber (haya), Estar (esté), Saber (sepa).' }
    ]
  },
  {
    title: 'Imperfect Subjunctive & Si-Clauses',
    badge: 'Spanish 4 Core',
    summary: 'Take ellos preterite → drop -ron → add -ra, -ras, -ra, -ramos (accent!), -rais, -ran.',
    points: [
      { label: 'Likely (present)', text: 'Si + Present Indicative, + Future / Present (Si llueve, nos quedamos).' },
      { label: 'Hypothetical', text: 'Si + Imperfect Subjunctive, + Conditional (Si tuviera tiempo, viajaría).' },
      { label: 'Como si', text: 'ALWAYS followed by Imperfect Subjunctive (Habla como si supiera todo).' }
    ]
  },
  {
    title: 'Por vs. Para',
    badge: 'Prepositions',
    summary: 'Por = cause, exchange, route, duration. Para = goal, recipient, deadline, destination.',
    points: [
      { label: 'POR', text: 'Gratitude (gracias por), exchange ($20 por), through/around (por el parque), duration (por dos horas), means (por tren).' },
      { label: 'PARA', text: 'Purpose (para + inf.), recipient (para ti), deadline (para el lunes), destination (salgo para Madrid), opinion (para mí).' }
    ]
  },
  {
    title: 'Ser vs. Estar (DOCTOR vs. PLACE)',
    badge: 'Core Verbs',
    summary: 'Ser = identity, traits, origin, time, & EVENT locations. Estar = physical location, conditions, & progressive.',
    points: [
      { label: 'SER (DOCTOR)', text: 'Description, Occupation, Characteristic, Time/Date, Origin, Relationship + where an EVENT takes place.' },
      { label: 'ESTAR (PLACE)', text: 'Position, Location (physical), Action (-ndo), Condition, Emotion.' },
      { label: 'Adjective shifts', text: 'ser listo (smart) vs. estar listo (ready); ser aburrido (boring) vs. estar aburrido (bored); ser verde (green) vs. estar verde (unripe).' }
    ]
  },
  {
    title: 'Commands & Double Object Pronouns',
    badge: 'Imperativo',
    summary: 'Pronoun order is always RID: Reflexive → Indirect → Direct. Attach to affirmative commands; put before negative ones.',
    points: [
      { label: 'Affirmative tú', text: 'él/ella present form. 8 irregulars: ven, di, sal, haz, ten, ve, pon, sé.' },
      { label: 'Negative tú / Ud. / Uds.', text: 'Use present subjunctive! (no hables, pase Ud., digan Uds.).' },
      { label: 'No "le lo" rule', text: 'Change le/les → se before lo/la/los/las (Se lo di ayer).' }
    ]
  }
];

window.SPANISH_DATA = {
  BUILTIN_DECKS,
  FILL_BLANK_EXERCISES,
  PRONOUNS,
  TENSE_META,
  VERB_CONJUGATIONS,
  GRAMMAR_GUIDES
};
