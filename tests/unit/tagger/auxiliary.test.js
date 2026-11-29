import test from 'tape'
import nlp from '../../_lib.js'
const here = '[auxiliary] '

// a '{seguir/verb}' in a match is any form of the verb -
// the tagger uses these to find a verb that only helps the one after it
test('verb-periphrasis:', function (t) {
  const arr = [
    // alcanzar a + infinitive
    ['Alcanzó a ver el mar.', '#Auxiliary a #Infinitive #Determiner #Noun'],
    // comenzar a + infinitive
    ['Comenzó a cantar.', '#Auxiliary a #Infinitive'],
    ['Comenzaremos a trabajar mañana.', '#Auxiliary a #Infinitive #Date'],
    // echar a + infinitive
    ['Echó a correr.', '#Auxiliary a #Infinitive'],
    // resultar + infinitive
    ['Resultó ser falso.', '#Auxiliary #Infinitive #Adjective'],
    // haber de + infinitive
    ['He de salir pronto.', '#Auxiliary #Preposition #Infinitive #Adverb'],
    // parar de + infinitive
    ['Paró de llover.', '#Auxiliary #Preposition #Infinitive'],
    // acabar de + infinitive
    ['Acabo de comer.', '#Auxiliary #Preposition #Infinitive'],
    ['Acababan de llegar.', '#Auxiliary #Preposition #Infinitive'],
    // quedar en + infinitive
    ['Quedamos en salir mañana.', '#Auxiliary #Preposition #Infinitive #Date'],
    // seguir + gerund
    ['Sigue lloviendo.', '#Auxiliary #Gerund'],
    ['Seguimos esperando.', '#Auxiliary #Gerund'],
    // estar + gerund
    ['Ella está comiendo.', '#Pronoun #Auxiliary #Gerund'],
    ['Estuvieron bailando.', '#Auxiliary #Gerund'],
    // andar + gerund
    ['Anda diciendo mentiras.', '#Auxiliary #Gerund #Noun'],
    // poder + infinitive
    ['No pudieron venir.', '#Negative #Auxiliary #Infinitive'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    const doc = nlp(str)
    t.ok(doc.has('^' + match + '$'), here + str)
  })
  t.end()
})

// the same verbs, doing their own work
test('not a periphrasis:', function (t) {
  const arr = [
    ['Ando cansado.', '#Auxiliary'],
    ['Vuelvo a casa.', '#Auxiliary'],
    ['Echó la carta al buzón.', '#Auxiliary'],
    ['Quedamos en el bar.', '#Auxiliary'],
    ['Acabo el trabajo.', '#Auxiliary'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    t.notOk(nlp(str).has(match), here + str)
  })
  // the 'de' and the 'en' are still prepositions
  t.ok(nlp('Paró de llover.').match('#Verb [de] #Verb', 0).has('#Preposition'), here + 'de')
  t.ok(nlp('Quedamos en salir.').match('#Verb [en] #Verb', 0).has('#Preposition'), here + 'en')
  t.equal(nlp('Paró de llover.').match('#Auxiliary').text(), 'Paró', here + 'only the verb')
  t.end()
})
