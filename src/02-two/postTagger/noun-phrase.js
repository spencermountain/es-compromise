import { subjects, tenses, persons } from '../preTagger/compute/3rd-pass/homograph-verb.js'

// the lexicon learns its words one at a time, so a word that is two things gets one tag -
//  'médico' is an adjective, 'empleo' is a verb, 'cierra' is a name, 'pesada' is nothing.
// here, the words around it choose the tag.

// adjectives that go before their noun - 'un buen sueldo', 'una nueva idea'
const prenominal = new Set(
  'buen,buena,buenos,buenas,mal,mala,malos,malas,gran,grandes,nuevo,nueva,nuevos,nuevas,viejo,vieja,viejos,viejas,pequeño,pequeña,pequeños,pequeñas,primer,tercer,último,última,últimos,últimas,único,única,mejor,mejores,peor,peores,mayor,mayores,menor,menores,mismo,misma,mismos,mismas,propio,propia,propios,propias,cierto,cierta,ciertos,ciertas,joven,jóvenes,antiguo,antigua,antiguos,antiguas,simple,simples,pobre,pobres,largo,larga,largos,largas,breve,breves,bello,bella,hermoso,hermosa,próximo,próxima,próximos,próximas,supuesto,supuesta,famoso,famosa,famosos,famosas,enorme,enormes,diferentes,diversos,diversas,numerosos,numerosas,varios,varias'.split(',')
)
// determiners that are a pronoun as often - 'todos contentos', 'ambos altos'
const loose = new Set(['todo', 'toda', 'todos', 'todas', 'ambos', 'ambas', 'lo'])
// 'los veo felices' - the adjective is about them
const pluralClitics = new Set(['los', 'las', 'nos', 'os', 'les'])
// participles that are things, more often - 'hora punta', 'la zona entrada'
const things = new Set('comida,bebida,entrada,salida,llegada,herida,mirada,medida,partida,caída,subida,bajada,jugada,llamada,parada'.split(','))
// things that you have, or that it makes - 'hace frío', 'tengo sueño', 'ten cuidado'
const sensations = new Set('frío,calor,cuidado,miedo,sueño,daño,fresco'.split(','))
const sensationVerbs = new Set('tener,hacer,dar,sentir,pasar'.split(','))
// a language is a thing - 'habla español', 'en inglés'
const languages = new Set('español,castellano,inglés,francés,alemán,italiano,portugués,chino,japonés,ruso,árabe,catalán,griego,latín,coreano,holandés,sueco,polaco,turco,hebreo'.split(','))
const languageVerbs = new Set('hablar,aprender,estudiar,entender,enseñar,saber,escribir,leer,traducir'.split(','))
// short commands, that the verb-lookup does not know
const commands = { ten: 'tener', tened: 'tener', haz: 'hacer', da: 'dar', dad: 'dar' }
// the few nouns that are a form of an '-er' or '-ir' verb - 'toma parte', 'pide recibo'
const erNouns = new Set('parte,partes,recibo,recibos,vista,vistas,vuelta,vueltas,salida,salidas,subida,subidas,bebida,bebidas,comida,comidas,medida,medidas,sorbo,sorbos,debe'.split(','))
const wishes = /^(esper|rueg|rog|dese|quier|quis|pid|ped|suplic)/
const looksParticiple = /([aií]d|t|ch|s)[oa]s?$/
const nonFinite = ['Infinitive', 'Gerund', 'Perfecto', 'Participle']
// prepositions that lead to a thing, and never to a verb-form - 'de [viaje]', 'con [fuerza]', 'sin [regalo]'
// ('según dice', 'hasta llegó' and 'desde hace' do)
const nounPreps = new Set('de,con,sin,en,a,para,por,sobre,contra,entre,tras,ante,durante,mediante,hacia,bajo'.split(','))
// .. but these verbs do follow one - 'desde hace', 'para hacía', 'por hay'
const prepVerbs = new Set('hace,hacía,hizo,hay,había,hubo'.split(','))
// words for how much, and the ending of the thing they count - 'mucho [ruido]', 'varios [vestidos]', 'demasiada [fuerza]'
const amounts = {}
// ('come mucho bebe poco' - so only an '-o', here)
'mucho,poco,tanto,demasiado,cuánto,algún,ningún'.split(',').forEach((w) => (amounts[w] = /o$/))
'mucha,poca,tanta,demasiada,cuánta,alguna,ninguna'.split(',').forEach((w) => (amounts[w] = /[ae]$/))
'muchos,pocos,tantos,demasiados,cuántos,algunos,varios,unos,ambos'.split(',').forEach((w) => (amounts[w] = /[oe]s$/))
'muchas,pocas,tantas,demasiadas,cuántas,algunas,varias,unas,ambas'.split(',').forEach((w) => (amounts[w] = /[ae]s$/))
// 'el [primer] piso', 'el [tercer] regalo' - these two are only ever before their noun
const shortOrdinals = new Set(['primer', 'tercer'])
// set-phrases that say how - 'de nuevo', 'en serio', 'por cierto', 'de pequeño'
const howPhrases = new Set('nuevo,pronto,repente,inmediato,último,cierto,completo,serio,general,absoluto,particular,especial,concreto,vano,salvo,separado,igual,común,claro,breve,definitiva,total,veras,seguro,fijo,lleno,pleno,sobra,antiguo,joven,pequeño,pequeña,niño,niña,mayor,viejo,vieja,listo,tonto,bueno,malo,raro,interesante'.split(','))
// 'algo de [bueno]', 'nada de [particular]'
const partitives = new Set('algo,nada,poco,mucho,qué,tiene,tienen,más,menos'.split(','))
// words that join two of a kind - 'largas y [vacías]', 'especias y [pescado]'
const joins = new Set(['y', 'e', 'o', 'u', 'ni'])
// words for how-much, that an adjective follows - 'tan [limpia]', 'muy [seca]'
const degrees = new Set('tan,muy,más,menos,bastante,demasiado,realmente,sumamente,extremadamente,totalmente,completamente'.split(','))
// .. and these go before a verb as well - 'casi llega', 'poco trabaja'
const looseDegrees = new Set('casi,poco,algo,bien'.split(','))
// pronouns that go in front of a verb - 'la familia entera [se] reunió'
const preVerb = new Set(['se', 'me', 'te', 'nos', 'os', 'le', 'les', 'lo', 'no'])
// forms of 'haber', before their participle - 'he [dormido]'
const isHaber = /^(he|has|ha|hemos|habéis|han|hab[ií]a(s|n|mos|is)?|habr[áé](s|n|is)?|habremos|habría(s|n|mos|is)?|hub[eo]|hubiste|hubimos|hubieron|haya(s|n|mos)?|hubiera(s|n)?|hubiese(s|n)?|haber|habiendo)$/
// nouns that end like the other gender - 'la mano', 'el día'
const oddGender = new Set('mano,manos,foto,fotos,moto,motos,radio,radios,día,días,mapa,mapas,problema,problemas,tema,temas,sistema,sistemas,idioma,idiomas,clima,climas,programa,programas,planeta,planetas,sofá,sofás,poema,poemas,drama,dramas,agua,aula,alma,hambre'.split(','))
// endings that describe - 'una colina [empinada]', 'novelas [policíacas]'
const describes = /([aií]d[oa]s?|[oó]s[oa]s?|iv[oa]s?|[ií]ac[oa]s?|ales|ares|antes|entes|bles|iles)$/
// the endings of the present-tense, for a verb that we do not know
const endings = { first: /o$/, second: /[ae]s$/, third: /[ae]$/, firstPlural: /[aei]mos$/, secondPlural: /[áéí]is$/, thirdPlural: /[ae]n$/ }

const has = (term, tag) => Boolean(term) && term.tags.has(tag)
const hasPunct = (term) => /[,;:.!?]/.test(term.post || '')
const isLower = (term) => !/\p{Lu}/u.test(term.text || '')
const isFinite = (term) => has(term, 'Verb') && !nonFinite.some((tag) => term.tags.has(tag))
// a verb with its own meaning - not 'ha', 'puede', 'es'
const isFull = (term) => isFinite(term) && !has(term, 'Auxiliary') && !has(term, 'Modal') && !has(term, 'Copula')
// a form that is also the shape of a noun - 'empleo', 'pregunta', 'apuntes'
const isMood = (term) => has(term, 'PresentTense') || has(term, 'Subjunctive') || has(term, 'Imperative')
const isDet = (term) => has(term, 'Determiner') && !has(term, 'Pronoun')
const isNoun = (term) => has(term, 'Noun') && !has(term, 'Pronoun')
const isPlural = (str) => /[sx]$/.test(str)
const toMasc = (str) => str.replace(/(as|os|a)$/, 'o')
// 'el compra' - 'el' and 'un' want an '-o', or an '-e'
const mismatch = (det, str) => /^(el|un|este|ese|aquel|algún|ningún)$/.test(det) && /as?$/.test(str)
// 'una casa [bonita]', 'los vasos [rotos]' - the same number, and not the other gender
const agreesWith = function (noun, str) {
  if (isPlural(noun) !== isPlural(str)) {
    return false
  }
  if (oddGender.has(noun)) {
    return true
  }
  const a = noun.replace(/s$/, '')
  const b = str.replace(/s$/, '')
  return !((/a$/.test(a) && /o$/.test(b)) || (/o$/.test(a) && /a$/.test(b)))
}

const nounPhrase = function (view) {
  const world = view.world
  const { setTag } = world.methods.one
  const { looksPlural, transform } = world.methods.two
  const lexicon = world.model.one.lexicon
  const isVerb = (inf) => lexicon.hasOwnProperty(inf) && [].concat(lexicon[inf]).includes('Infinitive')
  const isPerfecto = (str) => lexicon.hasOwnProperty(str) && lexicon[str] === 'Perfecto'

  // a form of an adjective that we know - 'rojas', 'cara'
  const { fromFemale, fromFemalePlural, toSingular } = transform.adjective
  const isAdj = (w) => lexicon.hasOwnProperty(w) && lexicon[w] === 'Adjective'
  const isAdjForm = (w) => isAdj(w) || isAdj(toSingular(w, lexicon)) || (/as?$/.test(w) && isAdj(w.endsWith('s') ? fromFemalePlural(w, lexicon) : fromFemale(w, lexicon)))
  // 'hacía' -> 'hacer'
  const rootOf = function (term) {
    if (term.tags.has('Infinitive')) {
      return term.normal
    }
    const found = transform.verb.lookup(term.normal, { isVerb, known: true })
    return found ? found.root : commands[term.normal] || null
  }
  const toNoun = function (term, reason) {
    term.tags.clear()
    setTag([term], looksPlural(term.normal) ? ['Noun', 'Plural'] : 'Noun', world, false, reason)
  }
  const toAdjective = function (term, reason) {
    const str = term.normal
    const out = ['Adjective', isPlural(str) ? 'PluralAdjective' : 'SingularAdjective']
    if (/[oa]s?$/.test(str)) {
      out.push(/as?$/.test(str) ? 'FemaleAdjective' : 'MaleAdjective')
    }
    term.tags.clear()
    setTag([term], out, world, false, reason)
  }

  view.docs.forEach((terms) => {
    // the word after this one, in the same clause
    const after = (i) => (hasPunct(terms[i]) ? undefined : terms[i + 1])
    const before = (i) => (i > 0 && !hasPunct(terms[i - 1]) ? terms[i - 1] : undefined)

    // is there a form of 'haber', earlier in this clause? - 'he comido carne y [bebido] vino'
    const hasHaber = function (i) {
      for (let n = i - 1; n >= 0 && !hasPunct(terms[n]); n -= 1) {
        if (isHaber.test(terms[n].normal)) {
          return true
        }
      }
      return false
    }
    // 0. a verb-form after a preposition, a number, or an amount - where a verb can not go
    for (let i = 1; i < terms.length; i += 1) {
      const term = terms[i]
      const str = term.normal
      const prev = before(i)
      if (!prev || !has(term, 'Verb') || !isLower(term) || term.implicit !== undefined) {
        continue
      }
      // 'he [dormido] poco' - a participle after 'haber' is always the verb
      if (has(term, 'Auxiliary') || has(term, 'Copula') || has(term, 'Modal') || has(term, 'Gerund') || prepVerbs.has(str)) {
        continue
      }
      const isPart = has(term, 'Perfecto')
      const isForm = isMood(term) || isPart
      const next = after(i)
      // 'cinco [cuadernos]', 'dos [vasos]' - but 'a las tres comes'
      if (has(prev, 'Cardinal') && /s$/.test(str) && !/(mos|[aeiáéí]is)$/.test(str)) {
        const isTime = i > 2 && /^las?$/.test(terms[i - 2].normal) && terms[i - 3].normal === 'a'
        if (!isTime) {
          toNoun(term, 'number-noun')
          continue
        }
      }
      if (!isForm || has(term, 'Infinitive') || has(term, 'Reflexive') || /(n|mos|is)$/.test(str)) {
        continue
      }
      // 'el tercer [piso]', 'el segundo [regalo]' - but 'el segundo canta'
      if (has(prev, 'Ordinal') && (shortOrdinals.has(prev.normal) || (/o$/.test(prev.normal) && /o$/.test(str)))) {
        toNoun(term, 'ordinal-noun')
        continue
      }
      // 'mucho [ruido]', 'varios [vestidos]', 'demasiada [fuerza]'
      if (amounts.hasOwnProperty(prev.normal) && amounts[prev.normal].test(str) && !hasHaber(i)) {
        toNoun(term, 'amount-noun')
        continue
      }
      // 'de [viaje]', 'con [fuerza]', 'tarjeta de [embarque]' - a preposition takes a thing, or an infinitive
      if (has(prev, 'Preposition') && nounPreps.has(prev.normal) && prev.implicit === undefined) {
        // 'se para', 'yo bajo' and 'que entre' are verbs themselves
        toNoun(term, 'preposition-noun')
        continue
      }
      // 'especias y [pescado] fresco' - one more thing, after 'y'
      if (isPart && joins.has(prev.normal) && i > 1 && isNoun(terms[i - 2]) && !hasPunct(terms[i - 2]) && !hasHaber(i) && !has(next, 'Preposition')) {
        toNoun(term, 'noun-and-noun')
        continue
      }
      // 'la sábana [limpia] huele', 'la familia [entera] se reunió' - a verb comes next, so this one describes
      if (i > 1 && isNoun(prev) && !has(prev, 'ProperNoun') && has(term, 'PresentTense') && has(term, 'ThirdPerson') && isAdjForm(str) && agreesWith(prev.normal, str)) {
        let n = i + 1
        while (terms[n] && preVerb.has(terms[n].normal) && !hasPunct(terms[n - 1])) {
          n += 1
        }
        const verb = hasPunct(terms[n - 1]) ? undefined : terms[n]
        if (isFinite(verb) && !has(verb, 'SecondPerson') && isLower(verb)) {
          toAdjective(term, 'noun-adjective-verb')
          continue
        }
      }
    }

    // 1. a verb-form, where only a noun can go
    for (let i = 1; i < terms.length; i += 1) {
      const term = terms[i]
      const str = term.normal
      if (!isFull(term) || !isMood(term) || !isLower(term) || /(n|mos|is)$/.test(str)) {
        continue
      }
      const prev = before(i)
      // 'un nuevo [empleo]', 'una buena [pregunta]' - but 'el rico compra casas'
      if (has(prev, 'Adjective') && i > 1 && isDet(terms[i - 2]) && !loose.has(terms[i - 2].normal)) {
        const det = terms[i - 2].implicit || terms[i - 2].normal
        const lead = before(i - 2)
        // is it the object of something? - 'busca un nuevo empleo', 'con una buena idea'
        const isObject = isFinite(lead) || has(lead, 'Preposition')
        const agrees = isPlural(det) === isPlural(str) && !mismatch(det, str)
        // 'la pequeña cocina está limpia' - but 'la rica compra casas'
        const follow = after(i)
        const hasVerb = has(follow, 'Copula') || has(follow, 'Auxiliary') || (isFinite(follow) && !has(follow, 'SecondPerson'))
        if (agrees && (isObject || prenominal.has(prev.normal) || hasVerb)) {
          toNoun(term, 'det-adj-noun')
          continue
        }
      }
      // 'toma [apuntes]', 'busca [trabajo]', 'pide [ayuda]' - two verbs in a row have nothing between them
      // (but a wish can drop its 'que', before a subjunctive - 'espero tengas suerte')
      const isWish = wishes.test(prev ? prev.normal : '') && !has(term, 'PresentTense')
      if (isFull(prev) && !has(prev, 'Imperative') && !isWish && (has(term, 'PresentTense') || isPlural(str))) {
        // a dropped 'que' - 'creo [viene] mañana', 'dice [tiene] hambre'
        // the nouns are forms of an '-ar' verb - 'trabajo', 'compra', 'apuntes' - and '-er' and '-ir' verbs have few
        const inf = rootOf(term) || ''
        if (/[eií]r$/.test(inf) && !erNouns.has(str)) {
          continue
        }
        toNoun(term, 'verb-verb-noun')
      }
    }

    for (let i = 0; i < terms.length; i += 1) {
      const term = terms[i]
      const str = term.normal
      const prev = before(i)
      const next = after(i)

      if (prev && isLower(term) && term.implicit === undefined) {
        // 'he [dormido] poco', 'había ya [terminado]' - after 'haber', it is the verb
        if (/[aií]do$|[tsc]h?o$/.test(str) && !isFinite(term) && !has(term, 'Infinitive') && (has(term, 'Adjective') || has(term, 'Noun') || has(term, 'Perfecto'))) {
          let n = i - 1
          while (n > 0 && (has(terms[n], 'Adverb') || has(terms[n], 'Negative')) && !hasPunct(terms[n])) {
            n -= 1
          }
          const aux = terms[n]
          const known = isPerfecto(str) || has(term, 'Adjective') || /[aií]do$/.test(str)
          if (known && !has(term, 'Perfecto') && !hasPunct(aux) && isHaber.test(aux.normal) && has(aux, 'Verb') && !isDet(prev)) {
            term.tags.clear()
            setTag([term], ['Verb', 'Perfecto'], world, false, 'haber-participle')
            continue
          }
        }
        // 'el pan recién [horneado]', 'un bebé recién [nacido]' - 'recién' is only before a participle
        if (prev.normal === 'recién' && looksParticiple.test(str) && !has(term, 'Adjective')) {
          toAdjective(term, 'recién-participle')
          continue
        }
      }

      // 2. 'el banco [cierra] a mediodía' - a name has a capital letter
      if ((has(term, 'FirstName') || has(term, 'LastName')) && isLower(term) && term.implicit === undefined && str.length > 2) {
        const found = transform.verb.lookup(str, { isVerb, known: true, tenses: Object.keys(tenses) })
        const hit = found ? found.hits.find((o) => o.person === 'third') || found.hits[0] : null
        if (hit) {
          term.tags.clear()
          setTag([term], ['Verb', tenses[hit.tense], persons[hit.person]], world, false, 'lowercase-name-verb')
          continue
        }
        // 'las flores [rojas]'
        if (isNoun(prev) && isAdjForm(str)) {
          toAdjective(term, 'lowercase-name-adjective')
          continue
        }
      }

      // 3. 'él [aparca] su coche' - a word that we do not know, between a subject and its object
      if (prev && next && subjects.hasOwnProperty(prev.normal) && isNoun(term) && isLower(term) && !lexicon.hasOwnProperty(str)) {
        const person = subjects[prev.normal]
        // 'ella [aparca] en la calle' - but a noun has its 'de' - 'ella, madre de dos hijos'
        const isObject = isDet(next) || (has(next, 'Preposition') && !/^del?$/.test(next.normal)) || has(next, 'Value')
        if (isObject && endings[person].test(str) && !has(term, 'Date')) {
          term.tags.clear()
          setTag([term], ['Verb', 'PresentTense', persons[person]], world, false, 'subject-unknown-verb')
          continue
        }
      }

      if (!isLower(term)) {
        continue
      }

      // 3b. 'el panadero [hornea] pan' - a word that we do not know, between a noun-phrase and its object
      if (isNoun(prev) && next && i >= 2 && isNoun(term) && !lexicon.hasOwnProperty(str) && isDet(terms[i - 2]) && !hasPunct(terms[i - 2])) {
        const lead = before(i - 2)
        const isStart = !lead || has(lead, 'Conjunction') || has(lead, 'Date') || has(lead, 'Adverb')
        // 'los niños [pintan]', 'el niño [pinta]'
        const ending = isPlural(prev.normal) ? endings.thirdPlural : endings.third
        const isObject = isDet(next) || (isNoun(next) && !has(next, 'Pronoun')) || has(next, 'Value')
        const hasVerb = terms.some((t) => isFinite(t) || has(t, 'Infinitive'))
        if (isStart && isObject && !hasVerb && ending.test(str) && !/(ción|sión|dad|tad|aje|ista|ura|eza|ancia|encia|ería|mente)s?$/.test(str)) {
          term.tags.clear()
          setTag([term], ['Verb', 'PresentTense', isPlural(prev.normal) ? 'ThirdPersonPlural' : 'ThirdPerson'], world, false, 'noun-unknown-verb')
          continue
        }
      }

      // 3c. 'cerezas [maduras]', 'una botella [vacía]' - a verb-form that is the form of an adjective, too
      if (isNoun(prev) && !has(prev, 'Pronoun') && !has(prev, 'ProperNoun') && isFull(term) && has(term, 'PresentTense') && isAdjForm(str)) {
        // 'las cosas [claras]' - a 'tú' verb has no plural before it
        const isPair = isPlural(prev.normal) && has(term, 'SecondPerson')
        // 'quiero agua [limpia]' - there is a verb already, and nothing for this one to do
        let done = false
        for (let n = i - 1; n >= 0 && !hasPunct(terms[n]) && !has(terms[n], 'Conjunction'); n -= 1) {
          done = done || isFinite(terms[n])
        }
        const isLast = !next || has(next, 'Conjunction') || has(next, 'Preposition')
        const agrees = !isPlural(prev.normal) && !isPlural(str) && /a$/.test(prev.normal) === /a$/.test(str)
        if (isPair || (done && isLast && agrees)) {
          toAdjective(term, 'noun-verb-adjective')
          continue
        }
      }
      // 3c2. 'una playa tan [limpia]', 'muy [seca]' - a word for how-much, before the form of an adjective
      // ('menos [cara]' is a thing, in the lexicon - but 'hace más [frío]' is one)
      const isNamed = isNoun(term) && (!has(term, 'ProperNoun') || /^[a-zñáéíóú]/.test(term.text)) && degrees.has(prev?.normal) && !sensations.has(str)
      if (prev && ((isFull(term) && has(term, 'PresentTense')) || isNamed) && isAdjForm(str) && (degrees.has(prev.normal) || looseDegrees.has(prev.normal))) {
        const before2 = before(i - 1)
        // 'más [limpia] la casa' - a verb has its own things after it
        const isLast = !next || has(next, 'Conjunction') || has(next, 'Preposition')
        // 'él casi [limpia]' - these ones go before a verb, too
        const isSure = degrees.has(prev.normal) || (before2 && ((isNoun(before2) && !has(before2, 'Pronoun')) || has(before2, 'Verb')))
        // 'ella más [limpia] y ordena' - a subject wants its verb
        const hasSubject = before2 && has(before2, 'Pronoun') && subjects.hasOwnProperty(before2.normal)
        if (isLast && isSure && !hasSubject) {
          toAdjective(term, 'degree-adjective')
          continue
        }
      }
      // 3d. 'largas y [vacías]', 'tan limpia y [vacía]' - one more adjective, after 'y'
      if (prev && joins.has(prev.normal) && i > 1 && has(terms[i - 2], 'Adjective') && !hasPunct(terms[i - 2]) && isFull(term) && has(term, 'PresentTense') && isAdjForm(str)) {
        const first = terms[i - 2].normal
        // 'es alta y [canta] bien' - a verb has its own things after it
        const isLast = !next || has(next, 'Preposition') || has(next, 'Conjunction')
        if (isLast && isPlural(first) === isPlural(str) && agreesWith(first, str)) {
          toAdjective(term, 'adjective-and-adjective')
          continue
        }
      }
      // 3e. 'el cocinero joven [corta] las verduras' - a form of an adjective, that is the only verb this clause could have
      if (has(term, 'Adjective') && !has(term, 'Value') && next && i > 1 && (isDet(next) || has(next, 'Possessive')) && !loose.has(next.normal)) {
        // 'el cocinero [corta]', 'el cocinero joven [corta]'
        let subject = isNoun(prev) ? prev : null
        if (!subject && has(prev, 'Adjective') && isNoun(before(i - 1))) {
          subject = terms[i - 2]
        }
        const hasVerb = terms.some((t) => isFinite(t) || has(t, 'Infinitive') || has(t, 'Gerund'))
        if (subject && !has(subject, 'ProperNoun') && !hasVerb && isDet(terms[terms.indexOf(subject) - 1])) {
          const found = transform.verb.lookup(str, { isVerb, known: true, tenses: ['present'] })
          const want = isPlural(subject.normal) ? 'thirdPlural' : 'third'
          if (found && found.hits.some((o) => o.person === want)) {
            term.tags.clear()
            setTag([term], ['Verb', 'PresentTense', persons[want]], world, false, 'noun-adjective-verb')
            continue
          }
        }
      }
      // 3f. 'añade azúcar y [mezcla] la masa' - one more command, after 'y'
      if (prev && joins.has(prev.normal) && isNoun(term) && next && (isDet(next) || has(next, 'Possessive')) && isFull(terms[0]) && !has(terms[0], 'PastTense')) {
        const lead = terms[0]
        const hasSubject = terms.slice(0, i).some((t) => has(t, 'Pronoun') && subjects.hasOwnProperty(t.normal))
        const found = hasSubject ? null : transform.verb.lookup(str, { isVerb, known: true, tenses: ['present'] })
        // 'compra pan y [corta] el queso' - the same person as the first one
        const person = ['third', 'second', 'first', 'firstPlural', 'thirdPlural'].find((p) => has(lead, persons[p]))
        const isOne = (t) => isFinite(t) && t !== lead
        if (found && person && found.hits.some((o) => o.person === person) && !terms.slice(i + 1).some(isOne) && !terms.slice(1, i).some(isOne)) {
          term.tags.clear()
          setTag([term], ['Verb', 'PresentTense', persons[person]], world, false, 'verb-and-verb')
          continue
        }
      }

      // 'hace [frío]', 'habla muy bien [español]', 'estudia [derecho]' - a noun, after the verb that takes it
      const isLanguage = languages.has(str) || str === 'derecho'
      if ((sensations.has(str) || isLanguage) && !isNoun(term) && !isNoun(next)) {
        let n = i - 1
        while (n > 0 && has(terms[n], 'Adverb') && !hasPunct(terms[n])) {
          n -= 1
        }
        const verb = n >= 0 && !hasPunct(terms[n]) ? terms[n] : undefined
        const inf = has(verb, 'Verb') ? rootOf(verb) : null
        let takes = languageVerbs.has(inf)
        if (sensations.has(str)) {
          takes = sensationVerbs.has(inf)
        } else if (str === 'derecho') {
          takes = inf === 'estudiar'
        }
        if (takes || (languages.has(str) && verb && verb.normal === 'en')) {
          toNoun(term, 'verb-thing')
          continue
        }
      }

      // 4. 'el brazo [roto]', 'una maleta [pesada]', 'el año [pasado]' - a participle that describes its noun
      if (isNoun(prev) && !has(prev, 'ProperNoun') && looksParticiple.test(str) && !has(term, 'Adjective') && !things.has(str.replace(/s$/, ''))) {
        // the lexicon has 'pesado', and a suffix guessed at 'pesadas'
        const isForm = (isNoun(term) || has(term, 'Verb')) && !lexicon.hasOwnProperty(str) && isPerfecto(toMasc(str))
        const known = (has(term, 'Perfecto') && isPerfecto(str)) || isForm
        // 'tres casas pintadas' - not 'las casas pintado'
        if (known && isPlural(prev.normal) === isPlural(str)) {
          toAdjective(term, 'noun-participle')
          continue
        }
      }
      // 4b. 'una colina [empinada]', 'novelas [policíacas]' - a word that we do not know, that agrees with its noun
      if (isNoun(prev) && !has(prev, 'ProperNoun') && !has(prev, 'Date') && isNoun(term) && !has(term, 'ProperNoun') && term.implicit === undefined) {
        const unknown = !lexicon.hasOwnProperty(str) && !lexicon.hasOwnProperty(toMasc(str)) && !lexicon.hasOwnProperty(str.replace(/e?s$/, ''))
        // 'casas [soleadas]' - two plurals with one ending are a noun, and what it is like
        const isPair = isPlural(str) && isPlural(prev.normal) && /[ao]s$/.test(str) && str.slice(-2) === prev.normal.slice(-2)
        const isThing = things.has(str.replace(/s$/, '')) || /(ción|sión|dad|tad|aje|ista|ura|eza|ancia|encia|ería)s?$/.test(str)
        if (unknown && !isThing && agreesWith(prev.normal, str) && (describes.test(str) || isPair) && !isNoun(next)) {
          toAdjective(term, 'noun-unknown-adjective')
          continue
        }
      }

      if (!has(term, 'Adjective') || has(term, 'Value')) {
        continue
      }

      // 5. 'vende [seguros]', 'tienes [hermanos]' - a plural can not describe the one who does it
      const isSingular = has(prev, 'FirstPerson') || has(prev, 'SecondPerson') || has(prev, 'ThirdPerson')
      // 'instaló [cables] nuevos en' - but 'tiene grandes amigos'
      const describesNext = has(next, 'Adjective') && (prenominal.has(str) || isNoun(after(i + 1)) || has(after(i + 1), 'Adjective'))
      if (isFull(prev) && isSingular && has(term, 'PluralAdjective') && !isNoun(next) && !describesNext) {
        const lead = before(i - 1)
        if (!(lead && pluralClitics.has(lead.normal))) {
          toNoun(term, 'verb-plural-noun')
          continue
        }
      }

      // 6. 'el [médico] llega', 'mi [hermano]', 'dos [amigos]' - with nothing after it to describe
      let isLead = (isDet(prev) && !loose.has(prev.normal)) || (has(prev, 'Cardinal') && isPlural(str))
      // 'la [lavadora] rota', 'un [crédito] abierto' - the second word is the one that describes
      if (isLead && isNoun(next) && isLower(next) && !prenominal.has(str) && lexicon[next.normal] !== 'Noun' && !isNoun(after(i + 1))) {
        const word = next.normal
        if (isAdjForm(word) || (!lexicon.hasOwnProperty(word) && isPerfecto(toMasc(word)) && !things.has(word.replace(/s$/, '')))) {
          toNoun(term, 'det-noun-adj')
          toAdjective(next, 'det-noun-adj')
          continue
        }
      }
      // 'un examen de [química]', 'juguetes de [plástico]' - a preposition wants a thing - but 'de nuevo', 'algo de bueno'
      if (!isLead && has(prev, 'Preposition') && /^(de|con|sin)$/.test(prev.normal) && prev.implicit === undefined && !howPhrases.has(str) && !prenominal.has(str)) {
        const lead = before(i - 1)
        isLead = !(lead && (partitives.has(lead.normal) || has(lead, 'Copula') || has(lead, 'Adjective')))
      }
      if (!isLead || isNoun(next)) {
        continue
      }
      if (has(next, 'Adjective') && !has(next, 'Value')) {
        // 'el pequeño gran [hombre]'
        const third = after(i + 1)
        if (isNoun(third) || has(third, 'Adjective')) {
          continue
        }
        // 'un gran [amigo]' - but 'un [edificio] alto'
        if (prenominal.has(str)) {
          toNoun(next, 'det-adj-noun')
          continue
        }
      }
      toNoun(term, 'det-noun')
    }
  })
}

// words that compare two things - 'más libros que yo', 'el mismo coche que tú'
const compares = new Set('más,menos,tan,tanto,tanta,tantos,tantas,mismo,misma,mismos,mismas,igual,iguales,mejor,mejores,peor,peores,mayor,mayores,menor,menores,otro,otra,otros,otras'.split(','))
// nouns that take a whole statement - 'es una lástima que', 'el hecho de que', 'cada vez que'
const statements = new Set('lástima,pena,verdad,suerte,hora,vez,veces,caso,forma,manera,modo,condición,hecho,impresión,sensación,duda,miedo,esperanza,posibilidad,señal,ganas,cuenta,cuidado,gracias'.split(','))
// verbs that tell someone something - 'dice a su madre que viene'
const tells = /^(di[cgj]|dir[áéí]|dec[ií]|cuent|cont[aóé]|explic|promet|avis|record|recuerd|asegur|jur|confes|anunci|inform|coment|adviert|advirt|advert|pid|ped[ií]|rueg|rog|escrib|contest|respond|repit|repet|grit|indic|garantiz)/
const theOnes = new Set(['el', 'la', 'los', 'las', 'lo'])

// 'el postre [que] preparó', 'un pueblo antiguo [que] está lejos' - after a thing, 'que' stands for that thing
// 'dice que viene', 'más alto que yo' and 'tengo que ir' are still conjunctions
const relativeQue = function (view) {
  const world = view.world
  const { setTag } = world.methods.one
  view.docs.forEach((terms) => {
    for (let i = 1; i < terms.length - 1; i += 1) {
      const term = terms[i]
      if (term.normal !== 'que' || !has(term, 'Conjunction') || hasPunct(term)) {
        continue
      }
      const prev = terms[i - 1]
      // 'el pueblo que', 'el pueblo antiguo que', 'los que vienen'
      let head = null
      if (isNoun(prev) && !has(prev, 'ProperNoun')) {
        head = i - 1
      } else if (has(prev, 'Adjective') && !hasPunct(terms[i - 2] || prev) && isNoun(terms[i - 2])) {
        head = i - 2
      } else if (theOnes.has(prev.normal) && !hasPunct(prev)) {
        head = i - 1
      }
      if (head === null || statements.has(terms[head].normal)) {
        continue
      }
      // look back over the words of this thing, for the verb that takes it
      let isRelative = true
      for (let n = head; n >= 0; n -= 1) {
        const t = terms[n]
        if (n < head && hasPunct(t)) {
          break
        }
        // 'tiene más libros que yo'
        if (compares.has(t.normal)) {
          isRelative = false
          break
        }
        if (has(t, 'Verb') && !has(t, 'Perfecto')) {
          // 'dijo a su madre que', 'le contó al niño que'
          const toSomeone = terms.slice(n + 1, head).some((o) => o.normal === 'a' || o.normal === 'al')
          const clitic = terms[n - 1] ? /^(le|les|me|te|nos|os|se)$/.test(terms[n - 1].normal) : false
          if (tells.test(t.normal) && (toSomeone || clitic)) {
            isRelative = false
          }
          break
        }
      }
      if (isRelative) {
        term.tags.clear()
        setTag([term], 'Pronoun', world, false, 'relative-que')
      }
    }
  })
}

export { relativeQue }
export default nounPhrase
