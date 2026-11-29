import test from 'tape'
import nlp from '../_lib.js'
import { checkSpec } from 'compromise/shared'
nlp.plugin(checkSpec)
const here = '[hmm/tagger] '

// one sentence per line, with one base tag for each term, then its english translation
// - every verb is Vb (auxiliaries, infinitives, participles and gerunds too), and a pronoun is a Noun
// - 'al' and 'del' are two terms (a + el, de + el) - {Prep,Det}
// - a verb with attached pronouns is one term - 'dámelo', 'lavarme' {Vb}
// - 'no' and 'nunca' are Negative
// - 'mi', 'tu', 'su', 'nuestro' are Poss - 'este', 'cada', 'mucho', 'todo' before a noun are Det
// - 'hoy', 'mañana', 'ayer', weekdays and months are Date
// - 'hola', 'gracias', 'adiós' are Expr
const spec = `
`

test('tagger:', function (t) {
  nlp.assertSpec(t, spec, here)
  t.end()
})
