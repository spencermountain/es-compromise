import matches from './matches.js'
import guessNounGender from '../preTagger/compute/3rd-pass/noun-gender.js'
import tagArticles from './article-clitic.js'
import copulaAdjective, { copulaParticiple, copulaJob, tagTomorrow } from './copula-adjective.js'
import tagNumbers from './numbers.js'
import nounPhrase, { relativeQue } from './noun-phrase.js'
import adjectiveAdverb from './adjective-adverb.js'
let net = null

// rules like 'la-cura' flip a verb into a noun, after the preTagger's
// gender-pass already ran - so give those new nouns a gender here
const nounGender = function (view) {
  const world = view.world
  view.docs.forEach(terms => {
    for (let i = 0; i < terms.length; i += 1) {
      guessNounGender(terms, i, world)
    }
  })
}

const postTagger = function (view) {
  const { world } = view
  const { methods, model } = world
  // 'la cuenta' or 'la cuenta ella'
  tagArticles(view)
  // 'el médico llega', 'un nuevo empleo', 'una maleta pesada'
  nounPhrase(view)
  // 'es limpia'
  copulaAdjective(view)
  // 'está abierta', 'fue construida'
  copulaParticiple(view)
  // 'su mujer es médica'
  copulaJob(view)
  // 'corre rápido'
  adjectiveAdverb(view)
  // 'el postre que preparó'
  relativeQue(view)
  // 'vuelvo mañana'
  tagTomorrow(view)
  // 'un millón', 'treinta y dos'
  tagNumbers(view)
  // rebuild this only lazily
  net = net || methods.one.buildNet(matches, world)
  // perform these matches on a comma-seperated document
  const document = methods.two.quickSplit(view.document)
  // one word, by its neighbours - 'a menudo', 'el rojo'
  methods.two.leftRight(document, model.two.leftRight, world)
  const ptrs = document.map(terms => {
    const t = terms[0]
    return [t.index[0], t.index[1], t.index[1] + terms.length]
  })
  const m = view.update(ptrs)
  m.cache()
  m.sweep(net)
  view.uncache()
  nounGender(view)
  // view.cache()
  return view
}
export default postTagger