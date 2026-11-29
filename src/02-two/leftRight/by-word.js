// rules for one word, by the word or tag on either side of it.
// '_' is our word - 'a _ -> #Adverb' means 'after the word "a", tag this as an Adverb'
// the syntax is in ./README.md
export default {
  // 'a [menudo]' - but 'un menudo problema'
  menudo: ['a _ -> #Adverb'],
  // 'de [nuevo]', 'de [repente]' - set phrases that say how, or when
  'nuevo|pronto|repente|inmediato': ['de _ -> #Adverb'],
  // 'por [último]', 'por [cierto]'
  'último|cierto|completo': ['por _ -> #Adverb'],
  // 'en [serio]', 'en [general]'
  'serio|general|absoluto': ['en _ -> #Adverb'],

  // ==a word that is a noun, after its article==
  // 'el [sobre] está en la mesa' - an envelope
  sobre: ['(el|un|este|ese|mi|tu|su) _ -> #Noun'],
  // 'la [cerca] del jardín' - a fence
  cerca: ['(la|una) _ -> #Noun'],
  // 'la [era] digital' - an age
  era: ['(la|una|esta|nueva) _ -> #Noun'],
  // 'sin [duda]', 'tengo una [duda]'
  duda: ['(sin|la|una|ninguna) _ -> #Noun'],
  // 'estoy de [acuerdo]', 'un [acuerdo]'
  acuerdo: ['(de|el|un) _ -> #Noun'],
  // 'cambio de [idea]'
  idea: ['(de|la|una|ni|buena|mala) _ -> #Noun'],
  // 'por la [tarde]', 'esta [tarde]' - but 'llega tarde'
  tarde: ['(la|una|esta|esa|aquella|cada|toda|buena) _ -> #Noun'],

  // ==a word that is a verb, after its pronoun==
  // 'se [para] en la esquina', 'no [para] de llover' - but 'no es para mí'
  para: ['se _ -> #Verb | #PresentTense', 'no _ de -> #Verb | #PresentTense'],
  // 'espero que [entre]'
  entre: ['que _ $ -> #Verb | #Subjunctive'],

  // ==prepositions==
  // '[bajo] la mesa hay un gato' - but 'yo bajo la escalera'
  bajo: ['^ _ #Determiner -> #Preposition'],
  // '[debido] a la lluvia'
  debido: ['_ a -> #Preposition'],

  // ==adjectives==
  // 'el lunes [pasado]', 'la semana [pasada]' - but 'ha pasado'
  'pasado|pasada': ['(#WeekDay|#Month|año|mes|siglo|verano|invierno|otoño|semana|noche|primavera|vez) _ -> #Adjective'],

  // 'tiene buena [vista]' - but 'vista la situación'
  vista: ['(buena|mala|corta|larga) _ -> #Noun'],
  // 'en [medio] de la calle' - but 'medio litro'
  medio: ['en _ de -> #Noun'],
}
