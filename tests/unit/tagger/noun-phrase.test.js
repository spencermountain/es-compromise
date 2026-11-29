import test from 'tape'
import nlp from '../../_lib.js'
const here = '[noun-phrase] '

test('tags from the words nearby:', function (t) {
  const arr = [
    // 'por' is a reason, after a word for what someone is like
    ['Es conocido por su música.', '#Copula #Adjective #Preposition #Possessive #Noun'],
    ['Es admirada por ser valiente.', '#Copula #Adjective #Preposition #Infinitive #Adjective'],
    // .. and the one who does it, in a passive
    ['Es conocido por todos.', '#Copula #Verb #Preposition .'],
    ['Es amado por todos.', '#Copula #Verb #Preposition .'],
    ['Fue construida por los romanos.', '#Copula #Verb #Preposition #Determiner #Noun'],
    // a job is a noun, when it is said of a person
    ['Su mujer es médica.', '#Possessive #Noun #Copula #Noun'],
    ['Ella es médica.', '#Pronoun #Copula #Noun'],
    ['Soy médico.', '#Copula #Noun'],
    ['Mis hermanos son músicos.', '#Possessive #Noun #Copula #Noun'],
    ['El informe es médico.', '#Determiner #Noun #Copula #Adjective'],
    ['El problema es político.', '#Determiner #Noun #Copula #Adjective'],
    // a dropped 'que' leaves two verbs
    ['Creo viene mañana.', '#Verb #Verb #Date'],
    ['Dice tiene hambre.', '#Verb #Verb #Noun'],
    ['Espero tengas suerte.', '#Verb #Verb #Noun'],
    // .. but these are things
    ['Toma apuntes.', '#Verb #Noun'],
    ['Busca trabajo.', '#Verb #Noun'],
    ['Pide ayuda.', '#Verb #Noun'],
    // a noun that we know is not a verb, after a subject
    ['Ella padre de dos hijos.', '#Pronoun #Noun #Preposition #Value #Noun'],
    ['Él aparca su coche.', '#Pronoun #Verb #Possessive #Noun'],
    // 'este' is the thing itself, before a verb
    ['Este come mucho.', '#Pronoun #Verb #Adverb'],
    ['Esta es mi casa.', '#Pronoun #Copula #Possessive #Noun'],
    ['Este libro es bueno.', '#Determiner #Noun #Copula #Adjective'],
    ['Esta compra es cara.', '#Determiner #Noun #Copula #Adjective'],
    // a verb-form that describes the noun before it
    ['Recogemos cerezas maduras.', '#Verb #Noun #Adjective'],
    ['Quiero agua limpia.', '#Verb #Noun #Adjective'],
    ['El niño limpia la mesa.', '#Determiner #Noun #Verb #Determiner #Noun'],
    ['Dice que la niña limpia.', '#Verb #Conjunction #Determiner #Noun #Verb'],
    // an adjective after 'estar', and an adverb
    ['La botella está casi vacía.', '#Determiner #Noun #Copula #Adverb #Adjective'],
    // a small adverb
    ['El niño llora bajito.', '#Determiner #Noun #Verb #Adverb'],
    ['Habla despacito.', '#Verb #Adverb'],
    // a verb that we do not know, between a noun-phrase and its object
    ['El panadero hornea pan fresco.', '#Determiner #Noun #Verb #Noun #Adjective'],
    ['Una persona clave en el equipo.', '#Determiner #Noun #Noun #Preposition #Determiner #Noun'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    const doc = nlp(str)
    t.ok(doc.has('^' + match + '$'), here + str)
  })
  t.end()
})

test('longer noun-phrases:', function (t) {
  const arr = [
    // a verb-form after a preposition is a thing
    ['Salimos de viaje.', '#Verb #Preposition #Noun'],
    ['Empuja con fuerza.', '#Verb #Preposition #Noun'],
    ['Un reloj de oro.', '#Determiner #Noun #Preposition #Noun'],
    ['Llegó con retraso.', '#Verb #Preposition #Noun'],
    ['Papel de regalo.', '#Noun #Preposition #Noun'],
    ['Acaba de llegar.', '#Verb #Preposition #Infinitive'],
    ['Vivo aquí desde hace dos años.', '. #Adverb #Preposition #Verb #Value #Noun'],
    // .. and after a number, or an amount
    ['Compré cinco cuadernos.', '#Verb #Value #Noun'],
    ['Trajo dos vasos.', '#Verb #Value #Noun'],
    ['Hacen mucho ruido.', '#Verb #Determiner #Noun'],
    ['Tiene demasiada fuerza.', '#Verb #Determiner #Noun'],
    ['Vive en el tercer piso.', '#Verb #Preposition #Determiner #Value #Noun'],
    ['El segundo canta mejor.', '#Determiner #Value #Verb #Adverb'],
    ['Come mucho y bebe poco.', '#Verb #Adverb #Conjunction #Verb #Adverb'],
    ['A las tres comes con nosotros.', '#Preposition #Determiner #Value #Verb #Preposition #Pronoun'],
    // one more thing, after 'y'
    ['Huele a ajo y pescado fresco.', '#Verb #Preposition #Noun #Conjunction #Noun #Adjective'],
    ['He comido carne y bebido vino.', '#Auxiliary #Verb #Noun #Conjunction #Verb #Noun'],
    // a participle after 'haber' is the verb
    ['He dormido muy poco.', '#Auxiliary #Verb #Adverb #Adverb'],
    ['Un niño dormido.', '#Determiner #Noun #Adjective'],
    // a word that describes the noun before it
    ['La toalla limpia huele bien.', '#Determiner #Noun #Adjective #Verb #Adverb'],
    ['La clase entera se rió.', '#Determiner #Noun #Adjective #Pronoun #Verb'],
    ['Vimos calles largas y vacías.', '#Verb #Noun #Adjective #Conjunction #Adjective'],
    ['Una cuesta empinada.', '#Determiner #Noun #Adjective'],
    ['Una terraza soleada.', '#Determiner #Noun #Adjective'],
    ['Leo novelas policíacas.', '#Verb #Noun #Adjective'],
    ['Vimos caballos salvajes.', '#Verb #Noun #Adjective'],
    ['Trabaja horas extra.', '#Verb #Noun #Adjective'],
    ['El pan recién horneado.', '#Determiner #Noun #Adverb #Adjective'],
    ['Un bebé recién nacido.', '#Determiner #Noun #Adverb #Adjective'],
    ['Arregló la lavadora rota.', '#Verb #Determiner #Noun #Adjective'],
    // a thing, that the adjective-list had
    ['Un examen de química.', '#Determiner #Noun #Preposition #Noun'],
    ['Una bolsa de plástico.', '#Determiner #Noun #Preposition #Noun'],
    ['Un bosque de pinos.', '#Determiner #Noun #Preposition #Noun'],
    ['Instaló cables nuevos.', '#Verb #Noun #Adjective'],
    ['Pinta cuadros pequeños.', '#Verb #Noun #Adjective'],
    ['Una página web.', '#Determiner #Noun #Noun'],
    ['Tiene grandes amigos.', '#Verb #Adjective #Noun'],
    ['Lo hizo de nuevo.', '#Pronoun #Verb #Preposition #Adverb'],
    ['No tiene nada de particular.', '#Negative #Verb . #Preposition #Adjective'],
    // an adverb, and its 'de'
    ['Llegó antes de la cena.', '#Verb #Adverb #Preposition #Determiner #Noun'],
    ['Corre alrededor de la casa.', '#Verb #Adverb #Preposition #Determiner #Noun'],
    ['Llegó antes.', '#Verb #Adverb'],
    // a form of an adjective, that is the only verb
    ['El camarero joven corta el pan.', '#Determiner #Noun #Adjective #Verb #Determiner #Noun'],
    ['Lleva una falda corta.', '#Verb #Determiner #Noun #Adjective'],
    // one more command, after 'y'
    ['Añade sal y mezcla la masa.', '#Verb #Noun #Conjunction #Verb #Determiner #Noun'],
    ['Compra harina y fruta la semana próxima.', '#Verb #Noun #Conjunction #Noun #Determiner #Noun #Adjective'],
    // 'bajo' and 'gratis' and 'tarde'
    ['Esperan bajo la lluvia.', '#Verb #Preposition #Determiner #Noun'],
    ['El precio es más bajo el lunes.', '#Determiner #Noun #Copula #Adverb #Adjective #Determiner #Noun'],
    ['El museo abre gratis.', '#Determiner #Noun #Verb #Adverb'],
    ['Un regalo gratis.', '#Determiner #Noun #Adjective'],
    ['Viene por la tarde.', '#Verb #Preposition #Determiner #Noun'],
    ['Llega tarde.', '#Verb #Adverb'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    const doc = nlp(str)
    t.ok(doc.has('^' + match + '$'), here + str)
  })
  t.end()
})

test('a relative que:', function (t) {
  const arr = [
    // after a thing, it stands for that thing
    ['El libro que compré es caro.', '#Determiner #Noun #Pronoun #Verb #Copula #Adjective'],
    ['La chica que se sienta allí canta.', '#Determiner #Noun #Pronoun #Pronoun #Verb #Adverb #Verb'],
    ['Un pueblo antiguo que está lejos.', '#Determiner #Noun #Adjective #Pronoun #Copula #Adverb'],
    ['Lo que dices es verdad.', '#Pronoun #Pronoun #Verb #Copula #Noun'],
    ['Creo que el niño que canta es mi primo.', '#Verb #Conjunction #Determiner #Noun #Pronoun #Verb #Copula #Possessive #Noun'],
    // .. but these join two statements
    ['Dice que viene mañana.', '#Verb #Conjunction #Verb #Date'],
    ['Dice a su madre que viene mañana.', '#Verb #Preposition #Possessive #Noun #Conjunction #Verb #Date'],
    ['Tengo que salir.', '#Verb #Conjunction #Infinitive'],
    ['Tiene más libros que yo.', '#Verb #Adverb #Noun #Conjunction #Pronoun'],
    ['Es una lástima que no vengas.', '#Copula #Determiner #Noun #Conjunction #Negative #Verb'],
    ['Espero que tengas suerte.', '#Verb #Conjunction #Verb #Noun'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    const doc = nlp(str)
    t.ok(doc.has('^' + match + '$'), here + str)
  })
  t.end()
})

test('an adjective, after a word for how-much:', function (t) {
  const arr = [
    // 'tan', 'muy' and 'más' do not go before a verb
    ['Nunca habíamos visto una playa tan limpia y vacía.', '#Negative #Auxiliary #Verb #Determiner #Noun #Adverb #Adjective #Conjunction #Adjective'],
    ['Una casa muy limpia.', '#Determiner #Noun #Adverb #Adjective'],
    ['Tengo la ropa muy seca.', '#Verb #Determiner #Noun #Adverb #Adjective'],
    ['Compró una camisa menos cara.', '#Verb #Determiner #Noun #Adverb #Adjective'],
    ['Es una calle bastante larga y seca.', '#Copula #Determiner #Noun #Adverb #Adjective #Conjunction #Adjective'],
    // 'casi' does, so it needs a thing or a verb before it
    ['La mesa quedó casi limpia.', '#Determiner #Noun #Verb #Adverb #Adjective'],
    ['Él casi limpia.', '#Pronoun #Adverb #Verb'],
    // .. and a verb has its own things after it
    ['Ella más limpia la casa.', '#Pronoun #Adverb #Verb #Determiner #Noun'],
    ['Ella limpia y vacía la casa.', '#Pronoun #Verb #Conjunction #Verb #Determiner #Noun'],
    ['Hace más frío hoy.', '#Verb #Adverb #Noun #Date'],
    ['Quiero más agua.', '#Verb #Adverb #Noun'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    const doc = nlp(str)
    t.ok(doc.has('^' + match + '$'), here + str)
  })
  t.end()
})

test('por qué:', function (t) {
  const arr = [
    // 'por' is its own word, and 'qué' asks
    ['¿Por qué estás triste?', '#Preposition #QuestionWord #Copula #Adjective'],
    ['No sé por qué llora.', '#Negative #Verb #Preposition #QuestionWord #Verb'],
    ['¿Qué quieres?', '#QuestionWord #Verb'],
    // .. and 'nunca' stays a negative
    ['Nunca llego tarde.', '#Negative #Verb #Adverb'],
  ]
  arr.forEach(function (a) {
    const [str, match] = a
    const doc = nlp(str)
    t.ok(doc.has('^' + match + '$'), here + str)
  })
  t.end()
})
