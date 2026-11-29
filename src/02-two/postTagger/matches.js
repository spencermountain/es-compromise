export default [
  // east berlin
  { match: '[este] #Place', group: 0, tag: 'Adjective', reason: 'este-place' },
  // ('treinta y dos' and 'menos cinco' are done in ./numbers.js)
  // 3 pintas de cerveza
  { match: '#Value [#PresentTense] de #Noun', group: 0, tag: 'Plural', reason: '3-pintas' },

  // ('el rojo', 'la tarde' and 'el final de' are done in ../leftRight/by-tag.js)

  // 'un poco de sal' - but 'un poco cansado'
  { match: 'un [poco] de', group: 0, tag: 'Noun', reason: 'un-poco-de' },
  // 'mucho calor', 'poco tiempo' - like 'mucha' and 'pocos' are
  { match: '[(mucho|poco|tanto|demasiado|bastante)] (#Noun && !#Pronoun && !#ProperNoun)', group: 0, tag: 'Determiner', reason: 'mucho-noun' },
  // ('a menudo', 'de nuevo' and 'por último' are done in ../leftRight/by-word.js)
  // ('hace frío' and 'habla español' are done in ./noun-phrase.js - a '{hacer/verb}' is not conjugated inside a (list|of|choices))

  // 'dar las gracias', 'pido el perdón'
  { match: '(#Determiner && !muchas && !mil) [(gracias|perdón)]', group: 0, tag: 'Noun', reason: 'las-gracias' },
  // 'sí, quiero' - a whole answer
  { match: '^[(sí|vale)]$', group: 0, tag: 'Expression', reason: 'sí-answer' },

  // homographs - 'él vino a casa' (he came home)
  { match: '#Pronoun [vino] (a|de|en|con)', group: 0, tag: ['Verb', 'PastTense', 'ThirdPerson'], reason: 'el-vino' },
  // (articles before a verb-form are done in ./article-clitic.js)
  // 'este come mucho', 'esa es mi casa' - with a verb after it, it is the thing itself
  {
    match: '[(este|esta|estos|estas|ese|esa|esos|esas|aquel|aquella|aquellos|aquellas)] (#Copula|#Auxiliary|#Modal|#PresentTense|#PastTense|#FutureTense|#Conditional)',
    group: 0,
    tag: 'Pronoun',
    reason: 'este-verb'
  },
  // 'gran parte de', 'forma parte de'
  { match: '(gran|mayor|buena|toda|esa|esta) [parte]', group: 0, tag: 'Noun', reason: 'gran-parte' },

  // no exageres
  { match: 'no [(#Noun && !#Pronoun)]', group: 0, tag: 'Verb', reason: 'no-noun' },

  // moods
  // 'espero que tengas' - a command-form after 'que' is subjunctive
  { match: 'que [#Imperative]', group: 0, tag: 'Subjunctive', reason: 'que-subjunctive' },
  // 'ojalá llueva mañana'
  { match: '(ojalá|quizás|quizá) [#Imperative]', group: 0, tag: 'Subjunctive', reason: 'ojalá-subjunctive' },
  // 'no hables tan alto' - a negative command borrows the subjunctive form
  { match: '^no [#Subjunctive]', group: 0, tag: 'Imperative', reason: 'negative-imperative' },

  // auxiliary verbs
  { match: '[#Modal] #Verb', group: 0, tag: 'Auxiliary', reason: 'modal-verb' },
  // ('{seguir/verb}' is any form of the verb - compromise conjugates the infinitive, to find them)
  // alcanzar a + infinitive (to manage to do)
  // comenzar a + infinitive (to begin doing)
  // echar a + infinitive (to begin doing)
  { match: '[{alcanzar/verb}] a #Infinitive', group: 0, tag: 'Auxiliary', reason: 'alcanzar-a-inf' },
  { match: '[{comenzar/verb}] a #Infinitive', group: 0, tag: 'Auxiliary', reason: 'comenzar-a-inf' },
  { match: '[{echar/verb}] a #Infinitive', group: 0, tag: 'Auxiliary', reason: 'echar-a-inf' },
  // resultar + infinitive (to end up doing)
  { match: '[{resultar/verb}] #Infinitive', group: 0, tag: 'Auxiliary', reason: 'resultar-inf' },
  // haber de + infinitive (to have to do) - 'de' stays a preposition
  // parar de + infinitive (to stop doing)
  // acabar de + infinitive (to have just done)
  { match: '[{haber/verb}] de #Infinitive', group: 0, tag: 'Auxiliary', reason: 'haber-de-inf' },
  { match: '[{parar/verb}] de #Infinitive', group: 0, tag: 'Auxiliary', reason: 'parar-de-inf' },
  { match: '[{acabar/verb}] de #Infinitive', group: 0, tag: 'Auxiliary', reason: 'acabar-de-inf' },
  // quedar en + infinitive (to arrange to do)
  { match: '[{quedar/verb}] en #Infinitive', group: 0, tag: 'Auxiliary', reason: 'quedar-en-inf' },
  // seguir + gerund (to keep on doing, to continue to do)
  { match: '[{seguir/verb}] #Gerund', group: 0, tag: 'Auxiliary', reason: 'seguir-gerund' },
  // be walking
  { match: '[{estar/verb}] #Gerund', group: 0, tag: 'Auxiliary', reason: 'estar-gerund' },
  // andar + gerund (to go about doing)
  { match: '[{andar/verb}] #Gerund', group: 0, tag: 'Auxiliary', reason: 'andar-gerund' },
  // poder  "to be able to"
  { match: '[{poder/verb}] #Infinitive', group: 0, tag: 'Auxiliary', reason: 'poder-inf' },
  // 'se venden casas' - the thing that is sold, not 'tú casas'
  { match: 'se #ThirdPersonPlural [(#SecondPerson && /s$/)]', group: 0, tag: 'Plural', reason: 'se-venden-casas' },
  // any missing estar
  { match: '[#Copula] #Infinitive', group: 0, tag: 'Auxiliary', reason: 'copula-inf' },
]
