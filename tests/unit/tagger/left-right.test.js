import test from 'tape'
import nlp from '../../_lib.js'
import { compile } from '../../../src/02-two/leftRight/_lib.js'
const here = '[left-right] '
nlp.verbose(false)

// rules for one word - ./src/02-two/leftRight/by-word.js
test('by-word:', function (t) {
  const arr = [
    ['viene a menudo', 'a #Adverb'],
    ['un menudo problema', 'un #Adjective problema'],
    ['lo hizo de nuevo', 'de #Adverb'],
    ['un coche nuevo', 'coche #Adjective'],
    ['por último, el postre', 'por #Adverb'],
    ['hablo en serio', 'en #Adverb'],
    ['es un hombre serio', 'hombre #Adjective'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    t.equal(nlp(str).has(match), true, here + `'${str}' has ${match}`)
  })
  t.end()
})

test('by-word, more:', function (t) {
  const arr = [
    ['el sobre está en la mesa', 'el #Noun está'],
    ['sobre la mesa', '^#Preposition'],
    ['la cerca del jardín', 'la #Noun'],
    ['vive cerca de aquí', 'vive #Adverb'],
    ['la era digital', 'la #Noun digital'],
    ['era tarde', '^#Copula'],
    ['sin duda es cierto', 'sin #Noun'],
    ['estoy de acuerdo', 'de #Noun'],
    ['cambio de idea', 'de #Noun'],
    ['se para en la esquina', 'se #Verb'],
    ['es para ti', 'es #Preposition'],
    ['espero que entre', 'que #Verb'],
    ['entre ellos', '^#Preposition'],
    ['bajo la mesa hay un gato', '^#Preposition'],
    ['yo bajo la escalera', 'yo #Verb'],
    ['debido a la lluvia', '^#Preposition a'],
    ['el lunes pasado', 'lunes #Adjective'],
    ['ha pasado mucho', 'ha #Verb'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    t.equal(nlp(str).has(match), true, here + `'${str}' has ${match}`)
  })
  t.end()
})

// each of these fails without its rule
test('proven rules:', function (t) {
  const arr = [
    ['tiene buena vista', 'buena #Noun'],
    ['en medio de la calle', 'en #Noun de'],
    ['en cuanto llegue', 'cuanto #Subjunctive'],
    ['cuando vuelva te llamo', 'cuando #Subjunctive'],
    ['llegue temprano', '^#Imperative'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    t.equal(nlp(str).has(match), true, here + `'${str}' has ${match}`)
  })
  t.end()
})

// rules for a tag - ./src/02-two/leftRight/by-tag.js
test('by-tag:', function (t) {
  const arr = [
    ['llegó por la tarde', 'la #Noun'],
    ['llegó tarde', 'llegó #Adverb'],
    ['prefiero el rojo', 'el #Noun'],
    ['el final de la calle', 'el #Noun de'],
    ['el final del día', 'el #Noun de'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    t.equal(nlp(str).has(match), true, here + `'${str}' has ${match}`)
  })
  t.end()
})

test('a broken rule throws:', function (t) {
  const rule = compile({ 'foo|bar': ['^a _ (b|#Noun)$ -> #Adverb | !#Adjective'] }).bar[0]
  t.deepEqual(rule.actions, [{ tag: 'Adverb' }, { unTag: 'Adjective' }], here + 'actions')
  t.equal(rule.start, 1, here + 'start')
  t.equal(rule.end, 1, here + 'end')
  t.throws(() => compile({ foo: ['a _ #Adverb'] }), here + 'no arrow')
  t.throws(() => compile({ foo: ['a b _ -> #Adverb'] }), here + 'two words before')
  t.throws(() => compile({ foo: ['a -> #Adverb'] }), here + 'no target')
  t.throws(() => compile({ foo: ['a _ -> Adverb'] }), here + 'no hash')
  t.end()
})
