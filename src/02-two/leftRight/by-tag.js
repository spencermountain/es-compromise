// rules for any word that has this tag, by the word or tag on either side of it.
// '_' is our word - '#Determiner _ $ -> #Noun' means 'after a Determiner, at the end of the clause, tag this as a Noun'
// the syntax is in ./README.md
export default {
  '#Adjective': [
    // el [rojo], los [ricos] - an adjective with nothing to describe
    '#Determiner _ $ -> #Noun',
    // el [final] de, lo [bueno] del
    '#Determiner _ (de|del) -> #Noun',
  ],
  '#Adverb': [
    // la [tarde], el [bien]
    '#Determiner _ $ -> #Noun',
  ],

  '#Imperative': [
    // 'en cuanto [llegue]', 'cuando [vuelva]' - a subjunctive, and no command
    '(cuanto|cuando|aunque|mientras|quizás|ojalá) _ -> !#Imperative | #Subjunctive',
  ],
}
