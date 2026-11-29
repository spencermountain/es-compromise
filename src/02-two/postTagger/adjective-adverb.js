// some adjectives are used, unchanged, as an adverb - 'corre rápido', 'habla alto', 'juega mejor'
// (the ones that agree with their subject are still adjectives - 'llega cansada', 'viven solos')
const adverbial = new Set('rápido,lento,alto,bajo,fuerte,claro,duro,recto,directo,barato,caro,mejor,peor,igual,fatal,genial,hondo,firme,justo,gratis'.split(','))
// .. and their diminutives - 'habla bajito', 'ven rapidito'
const small = new Set('rapidito,lentito,altito,bajito,fuertecito,clarito,durito,rectito,directito,baratito,carito,mejorcito,igualito,justito'.split(','))
// verbs that link a subject to its description - 'parece alto', 'resulta caro'
const linking = /^(pare(c[eií]|zc)|result|sal(e|ió|ía|dr)|v[ou][ei]?lv|pon[eg]|pus[oei])/

const feels = /^s[ie]{1,2}nt/
const manner = new Set(['mejor', 'peor', 'fatal', 'genial', 'igual'])

const has = (term, tag) => Boolean(term) && term.tags.has(tag)
const hasPunct = (term) => /[,;:.!?]/.test(term.post || '')

const adjectiveAdverb = function (view) {
  const world = view.world
  const setTag = world.methods.one.setTag
  view.docs.forEach((terms) => {
    for (let i = 1; i < terms.length; i += 1) {
      const term = terms[i]
      // 'esperan [bajo] la lluvia' - before an article, it is 'under' - but 'es más bajo el precio'
      if (term.normal === 'bajo' && term.tags.has('Adjective') && !hasPunct(term) && has(terms[i + 1], 'Determiner')) {
        let b = i - 1
        while (b > 0 && has(terms[b], 'Adverb')) {
          b -= 1
        }
        if (!has(terms[b], 'Copula') && !has(terms[i + 1], 'Pronoun')) {
          term.tags.clear()
          setTag([term], 'Preposition', world, false, 'bajo-la')
          continue
        }
      }
      const isSmall = small.has(term.normal) && !term.tags.has('Verb')
      if (!(isSmall || (adverbial.has(term.normal) && term.tags.has('Adjective'))) || /\p{Lu}/u.test(term.text)) {
        continue
      }
      // 'tiene alto nivel', 'un claro ejemplo'
      const next = hasPunct(term) ? undefined : terms[i + 1]
      if (has(next, 'Noun') && !has(next, 'Pronoun')) {
        continue
      }
      // look back over 'muy', 'más', 'demasiado'
      let n = i - 1
      while (n > 0 && has(terms[n], 'Adverb') && !hasPunct(terms[n])) {
        n -= 1
      }
      const verb = terms[n]
      if (hasPunct(verb) || !has(verb, 'Verb') || has(verb, 'Copula') || has(verb, 'Auxiliary') || linking.test(verb.normal)) {
        continue
      }
      // 'se siente fuerte' is how she is, but 'se siente mejor' is how she feels
      if (feels.test(verb.normal) && !manner.has(term.normal)) {
        continue
      }
      term.tags.clear()
      setTag([term], 'Adverb', world, false, 'adjective-adverb')
    }
  })
}
export default adjectiveAdverb
