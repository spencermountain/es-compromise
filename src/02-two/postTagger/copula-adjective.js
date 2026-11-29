// the lexicon gives 'limpia', 'duras', 'alegres' to a verb, and 'cara', 'rojas', 'china' to a name
// but after 'ser' or 'estar', a form of an adjective that we know is that adjective - 'es limpia', 'son rojas'
const copulaAdjective = function (view) {
  const world = view.world
  const setTag = world.methods.one.setTag
  const lexicon = world.model.one.lexicon
  const { fromFemale, fromFemalePlural, toSingular } = world.methods.two.transform.adjective
  const isAdj = (str) => lexicon[str] === 'Adjective'
  view.docs.forEach((terms) => {
    for (let i = 1; i < terms.length; i += 1) {
      const term = terms[i]
      const tags = term.tags
      if (/\p{Lu}/u.test(term.text) || !(tags.has('Verb') || tags.has('ProperNoun'))) {
        continue
      }
      // look back over 'casi', 'muy', 'tan' - 'está casi vacía'
      let n = i - 1
      while (n > 0 && terms[n].tags.has('Adverb') && !/[,;:.!?]/.test(terms[n].post || '')) {
        n -= 1
      }
      if (!terms[n].tags.has('Copula') || /[,;:.!?]/.test(terms[n].post || '')) {
        continue
      }
      const str = term.normal
      const isPlural = str.endsWith('s')
      let isFemale = false
      let found = isAdj(str)
      if (!found && /as?$/.test(str)) {
        isFemale = isAdj(isPlural ? fromFemalePlural(str, lexicon) : fromFemale(str, lexicon))
        found = isFemale
      }
      if (found || (isPlural && isAdj(toSingular(str, lexicon)))) {
        tags.clear()
        const out = ['Adjective', isPlural ? 'PluralAdjective' : 'SingularAdjective']
        if (isFemale || /os?$/.test(str)) {
          out.push(isFemale ? 'FemaleAdjective' : 'MaleAdjective')
        }
        setTag([term], out, world, false, 'copula-adjective')
      }
    }
  })
}

// forms of 'ser' that describe, more than they tell of an event - 'es educada', but 'fue construida'
const describes = new Set(['soy', 'eres', 'es', 'somos', 'sois', 'son', 'era', 'eras', 'éramos', 'erais', 'eran', 'sea', 'seas', 'sean'])
const isEstar = /^est[aáeéuo]/
const isParecer = /^pare(c[eií]|zc)/
// 'abierta' -> 'abierto'
const toMasc = (str) => str.replace(/(as|os|a)$/, 'o')
// participles that are things, more often - 'es comida italiana'
const things = new Set('comida,bebida,entrada,salida,llegada,herida,mirada,medida,partida,caída,subida,bajada,jugada,llamada,parada,pedido,hecho,dicho,puesto,vuelta,vista'.split(','))
// 'amado' -> 'amar', 'vendidas' -> 'vender', 'vendir'
const toInfinitives = (str) => (/ad[oa]s?$/.test(str) ? [str.replace(/ad[oa]s?$/, 'ar')] : [str.replace(/id[oa]s?$/, 'er'), str.replace(/id[oa]s?$/, 'ir')])
const looksParticiple = /([aií]d|t|ch|s)[oa]s?$/
// participles that say what someone is like - and their 'por' is a reason, not the one who did it
//  'es conocido por su música', 'es admirada por ser valiente' - but 'es conocido por todos'
const stative = new Set('conocido,reconocido,admirado,respetado,criticado,apreciado,recordado,temido,querido,preocupado,interesado,caracterizado,obsesionado,apasionado,destacado,distinguido'.split(','))
const reasons = new Set(['lo', 'eso', 'esto', 'ello', 'qué'])
// is this 'por' followed by a reason? - 'por su música', 'por ser', 'por eso'
const isReason = function (str, terms, i) {
  const what = terms[i + 2]
  if (!what || !stative.has(toMasc(str))) {
    return false
  }
  return what.tags.has('Possessive') || what.tags.has('Infinitive') || reasons.has(what.normal)
}

// jobs that are an adjective, too - 'un informe médico', but 'mi mujer es médica'
const jobs = new Set('médico,químico,físico,músico,técnico,político,mecánico,matemático,informático,científico,crítico,farmacéutico,académico,diplomático,clínico,óptico,estadístico,lingüista,botánico,electrónico'.split(','))
// someone that has a job - 'mi [mujer] es', '[ella] es'
const someone = new Set('mujer,marido,esposo,esposa,padre,madre,hijo,hija,hermano,hermana,abuelo,abuela,tío,tía,primo,prima,novio,novia,amigo,amiga,vecino,vecina,hombre,señor,señora,chico,chica,jefe,jefa,nieto,nieta,sobrino,sobrina,suegro,suegra,cuñado,cuñada,pareja,compañero,compañera'.split(','))
const they = /^(yo|tú|él|ella|usted|nosotr[oa]s|vosotr[oa]s|ell[oa]s|ustedes)$/
const isSer = /^(soy|eres|es|somos|sois|son|era|eras|éramos|erais|eran|fu[ei]|fuiste|fuimos|fueron|ser[áé]|serán|sea|seas|sean)$/

// 'su mujer es [médica]' - a job, said of a person, is the thing that they are
const copulaJob = function (view) {
  const world = view.world
  const setTag = world.methods.one.setTag
  view.docs.forEach((terms) => {
    for (let i = 1; i < terms.length; i += 1) {
      const term = terms[i]
      const str = term.normal
      if (!term.tags.has('Adjective') || !jobs.has(toMasc(str.replace(/os$/, 'o'))) || !isSer.test(terms[i - 1].normal)) {
        continue
      }
      // 'es médica' - but 'es médico el informe', 'es técnico superior'
      const next = /[,;:.!?]/.test(term.post || '') ? undefined : terms[i + 1]
      if (next && (next.tags.has('Noun') || next.tags.has('Determiner') || next.tags.has('Adjective'))) {
        continue
      }
      // who is it? - 'ella', 'Marta', 'mi mujer' or 'mis hermanos' - and 'soy' or 'eres' is always someone
      const who = terms[i - 2]
      const isMe = /^(soy|eres|somos|sois)$/.test(terms[i - 1].normal)
      const isPerson = Boolean(who) && (they.test(who.normal) || who.tags.has('ProperNoun') || someone.has(who.normal.replace(/s$/, '')))
      // 'el problema es político', and a lone 'es político' may be either
      if (!isMe && !isPerson) {
        continue
      }
      term.tags.clear()
      setTag([term], /s$/.test(str) ? ['Noun', 'Plural'] : 'Noun', world, false, 'copula-job')
    }
  })
}

// a participle after 'estar' is a state, not an action - 'está roto', 'están abiertas', 'parece cansada'
// 'ha comido' and the passive 'fue construida por' stay verbs
const copulaParticiple = function (view) {
  const world = view.world
  const setTag = world.methods.one.setTag
  const lexicon = world.model.one.lexicon
  const isPerfecto = (str) => lexicon[str] === 'Perfecto'
  const isVerb = (inf) => lexicon.hasOwnProperty(inf) && [].concat(lexicon[inf]).includes('Infinitive')
  view.docs.forEach((terms) => {
    for (let i = 1; i < terms.length; i += 1) {
      const term = terms[i]
      const tags = term.tags
      const str = term.normal
      if (/\p{Lu}/u.test(term.text) || !looksParticiple.test(str)) {
        continue
      }
      // 'es amado por todos' - an adjective that is the participle of a verb, with someone who does it
      if (tags.has('Adjective')) {
        const by = terms[i + 1]
        const be = terms[i - 1]
        const isBe = be.tags.has('Copula') && !isEstar.test(be.normal)
        if (isBe && by && by.normal === 'por' && toInfinitives(str).some(isVerb) && !isReason(str, terms, i)) {
          tags.clear()
          setTag([term], ['Verb', 'Perfecto'], world, false, 'copula-passive')
        }
        continue
      }
      // is it a participle, or the feminine or plural of one?
      const known = isPerfecto(str) || (lexicon[str] === undefined && isPerfecto(toMasc(str)))
      // 'hinchada' - a word we don't know, that the suffix-guesser made a noun
      const guessed = lexicon[str] === undefined && lexicon[toMasc(str)] === undefined && /[aií]d[oa]s?$/.test(str) && tags.has('Noun')
      if (!known && !guessed) {
        continue
      }
      // look back over 'muy', 'tan', 'bastante'
      let n = i - 1
      while (n > 0 && terms[n].tags.has('Adverb')) {
        n -= 1
      }
      const verb = terms[n]
      const v = verb.normal
      const isCopula = verb.tags.has('Copula')
      if (!isCopula && !isParecer.test(v)) {
        continue
      }
      const next = terms[i + 1]
      // 'es comida italiana', 'son entradas'
      if (!isEstar.test(v) && things.has(str.replace(/s$/, ''))) {
        continue
      }
      // the passive voice - 'fue construida', 'es amado por todos'
      const hasAgent = Boolean(next) && next.normal === 'por' && !isReason(str, terms, i)
      const isPassive = isCopula && !isEstar.test(v) && (!describes.has(v) || hasAgent)
      const isPlural = str.endsWith('s')
      const isFemale = /as?$/.test(str)
      tags.clear()
      if (isPassive) {
        setTag([term], ['Verb', 'Perfecto'], world, false, 'copula-passive')
        continue
      }
      const out = ['Adjective', isPlural ? 'PluralAdjective' : 'SingularAdjective', isFemale ? 'FemaleAdjective' : 'MaleAdjective']
      setTag([term], out, world, false, 'copula-participle')
    }
  })
}

// 'mañana' is the morning after an article, and tomorrow otherwise - 'la mañana', 'vuelvo mañana'
const tagTomorrow = function (view) {
  const world = view.world
  const setTag = world.methods.one.setTag
  view.docs.forEach((terms) => {
    for (let i = 0; i < terms.length; i += 1) {
      const term = terms[i]
      if (term.normal !== 'mañana' || term.tags.has('Date')) {
        continue
      }
      const prev = terms[i - 1]
      if (prev && (prev.tags.has('Determiner') || prev.tags.has('Adjective') || prev.tags.has('Value'))) {
        continue
      }
      term.tags.clear()
      setTag([term], 'Date', world, false, 'tomorrow')
    }
  })
}

export { copulaParticiple, copulaJob, tagTomorrow }
export default copulaAdjective
