// lines that have been fixed, moved here from tests/_hmm/tagger.hmm.js by `pnpm spec:promote`
import test from 'tape'
import nlp from '../../_lib.js'
import { checkSpec } from 'compromise/shared'
nlp.plugin(checkSpec)
const here = '[tagger/spec] '

// one sentence per line, with one base tag for each term, then its english translation
// - every verb is Vb (auxiliaries, infinitives, participles and gerunds too), and a pronoun is a Noun
// - 'al' and 'del' are two terms (a + el, de + el) - {Prep,Det}
// - a verb with attached pronouns is one term - 'dámelo', 'lavarme' {Vb}
// - 'no' and 'nunca' are Negative
// - 'mi', 'tu', 'su', 'nuestro' are Poss - 'este', 'cada', 'mucho', 'todo' before a noun are Det
// - 'hoy', 'mañana', 'ayer', weekdays and months are Date
// - 'hola', 'gracias', 'adiós' are Expr
const spec = `
# at home
Me despierto a las siete. {Noun,Vb,Prep,Det,Val} # I wake up at seven.
Ella se ducha por la mañana. {Noun,Noun,Vb,Prep,Det,Noun} # She showers in the morning.
Desayunamos juntos en la cocina. {Vb,Adj,Prep,Det,Noun} # We have breakfast together in the kitchen.
Mi cama es cómoda. {Poss,Noun,Vb,Adj} # My bed is comfortable.
La cocina está limpia. {Det,Noun,Vb,Adj} # The kitchen is clean.
El salón es muy grande. {Det,Noun,Vb,Adv,Adj} # The living room is very big.
Cierras las ventanas. {Vb,Det,Noun} # You close the windows.
Él ordena su habitación. {Noun,Vb,Poss,Noun} # He tidies his room.
Limpio el baño cada semana. {Vb,Det,Noun,Det,Noun} # I clean the bathroom every week.
Vemos la televisión por la noche. {Vb,Det,Noun,Prep,Det,Noun} # We watch television at night.
El gato duerme debajo de la mesa. {Det,Noun,Vb,Adv,Prep,Det,Noun} # The cat sleeps under the table.
Lavo los platos. {Vb,Det,Noun} # I wash the dishes.
Ella enciende la lámpara. {Noun,Vb,Det,Noun} # She turns on the lamp.
Las llaves están sobre la mesa. {Det,Noun,Vb,Prep,Det,Noun} # The keys are on the table.
Mi madre riega las plantas. {Poss,Noun,Vb,Det,Noun} # My mother waters the plants.
El despertador suena demasiado temprano. {Det,Noun,Vb,Adv,Adv} # The alarm clock rings too early.
Dormimos bien aquí. {Vb,Adv,Adv} # We sleep well here.
Guardas tu ropa en el armario. {Vb,Poss,Noun,Prep,Det,Noun} # You keep your clothes in the wardrobe.
La puerta está abierta. {Det,Noun,Vb,Adj} # The door is open.
El jardín es pequeño pero bonito. {Det,Noun,Vb,Adj,Conj,Adj} # The garden is small but pretty.
Me lavo el pelo. {Noun,Vb,Det,Noun} # I wash my hair.
Él se cepilla los dientes. {Noun,Noun,Vb,Det,Noun} # He brushes his teeth.
Ella se viste rápidamente. {Noun,Noun,Vb,Adv} # She gets dressed quickly.
La nevera está vacía. {Det,Noun,Vb,Adj} # The fridge is empty.
Las paredes son blancas. {Det,Noun,Vb,Adj} # The walls are white.
Ellos pintan el techo. {Noun,Vb,Det,Noun} # They paint the ceiling.
El sofá es nuevo. {Det,Noun,Vb,Adj} # The sofa is new.
Hago la cama cada mañana. {Vb,Det,Noun,Det,Noun} # I make the bed every morning.
La calefacción funciona bien. {Det,Noun,Vb,Adv} # The heating works well.
Apagas la luz. {Vb,Det,Noun} # You turn off the light.
Alquilamos un piso pequeño. {Vb,Det,Noun,Adj} # We rent a small flat.
La escalera es estrecha. {Det,Noun,Vb,Adj} # The staircase is narrow.
El vecino llama a la puerta. {Det,Noun,Vb,Prep,Det,Noun} # The neighbour knocks on the door.
Mi padre arregla el grifo. {Poss,Noun,Vb,Det,Noun} # My father fixes the tap.
Me acuesto tarde. {Noun,Vb,Adv} # I go to bed late.

# food and cooking
Corto las cebollas. {Vb,Det,Noun} # I chop the onions.
Ella prepara una sopa. {Noun,Vb,Det,Noun} # She makes a soup.
El pan está fresco. {Det,Noun,Vb,Adj} # The bread is fresh.
Bebemos un zumo de naranja. {Vb,Det,Noun,Prep,Noun} # We drink an orange juice.
Él añade un poco de sal. {Noun,Vb,Det,Noun,Prep,Noun} # He adds a little salt.
La sopa está demasiado caliente. {Det,Noun,Vb,Adv,Adj} # The soup is too hot.
Te gusta el chocolate. {Noun,Vb,Det,Noun} # You like chocolate.
Los tomates están maduros. {Det,Noun,Vb,Adj} # The tomatoes are ripe.
Como una ensalada verde. {Vb,Det,Noun,Adj} # I eat a green salad.
Este queso es excelente. {Det,Noun,Vb,Adj} # This cheese is excellent.
Pedimos una pizza. {Vb,Det,Noun} # We order a pizza.
El camarero trae la carta. {Det,Noun,Vb,Det,Noun} # The waiter brings the menu.
Mezclo la harina y el azúcar. {Vb,Det,Noun,Conj,Det,Noun} # I mix the flour and the sugar.
El horno está caliente. {Det,Noun,Vb,Adj} # The oven is hot.
Ellos prueban el vino tinto. {Noun,Vb,Det,Noun,Adj} # They taste the red wine.
La carne se cocina lentamente. {Det,Noun,Noun,Vb,Adv} # The meat cooks slowly.
Tomas el café sin azúcar. {Vb,Det,Noun,Prep,Noun} # You drink coffee without sugar.
Ella compra fruta en el mercado. {Noun,Vb,Noun,Prep,Det,Noun} # She buys fruit at the market.
La comida estaba deliciosa. {Det,Noun,Vb,Adj} # The meal was delicious.
Tenemos mucha hambre. {Vb,Det,Noun} # We are very hungry.
Él pela las patatas. {Noun,Vb,Det,Noun} # He peels the potatoes.
La mantequilla se derrite en la sartén. {Det,Noun,Noun,Vb,Prep,Det,Noun} # The butter melts in the pan.
Prefiero el pescado. {Vb,Det,Noun} # I prefer fish.
La panadera vende pan caliente. {Det,Noun,Vb,Noun,Adj} # The baker sells warm bread.
Los niños adoran los helados. {Det,Noun,Vb,Det,Noun} # The children love ice cream.
Ella echa la leche en un vaso. {Noun,Vb,Det,Noun,Prep,Det,Noun} # She pours the milk into a glass.
El arroz está listo. {Det,Noun,Vb,Adj} # The rice is ready.
Cenamos a las nueve. {Vb,Prep,Det,Val} # We have dinner at nine.
Pones la mesa. {Vb,Det,Noun} # You set the table.
El cocinero saca el pastel del horno. {Det,Noun,Vb,Det,Noun,Prep,Det,Noun} # The cook takes the cake out of the oven.
Él come demasiado rápido. {Noun,Vb,Adv,Adv} # He eats too fast.
Las verduras son frescas. {Det,Noun,Vb,Adj} # The vegetables are fresh.
Bebo un vaso de agua. {Vb,Det,Noun,Prep,Noun} # I drink a glass of water.
El restaurante está lleno. {Det,Noun,Vb,Adj} # The restaurant is full.
Compartimos un postre. {Vb,Det,Noun} # We share a dessert.

# work
Trabajo en una oficina. {Vb,Prep,Det,Noun} # I work in an office.
Ella envía un correo. {Noun,Vb,Det,Noun} # She sends an email.
El director firma el contrato. {Det,Noun,Vb,Det,Noun} # The director signs the contract.
Tenemos una reunión importante. {Vb,Det,Noun,Adj} # We have an important meeting.
Él contesta el teléfono. {Noun,Vb,Det,Noun} # He answers the phone.
La secretaria imprime el documento. {Det,Noun,Vb,Det,Noun} # The secretary prints the document.
Escribes un informe. {Vb,Det,Noun} # You write a report.
Los empleados llegan temprano. {Det,Noun,Vb,Adv} # The employees arrive early.
Mi compañero está enfermo. {Poss,Noun,Vb,Adj} # My colleague is sick.
Ella busca un nuevo empleo. {Noun,Vb,Det,Adj,Noun} # She is looking for a new job.
La empresa contrata a diez personas. {Det,Noun,Vb,Prep,Val,Noun} # The company hires ten people.
Termino este proyecto mañana. {Vb,Det,Noun,Date} # I finish this project tomorrow.
El cliente espera una respuesta. {Det,Noun,Vb,Det,Noun} # The customer waits for an answer.
Firmamos los papeles. {Vb,Det,Noun} # We sign the papers.
Él gana un buen sueldo. {Noun,Vb,Det,Adj,Noun} # He earns a good salary.
El ordenador está roto. {Det,Noun,Vb,Adj} # The computer is broken.
Ella dirige un equipo pequeño. {Noun,Vb,Det,Noun,Adj} # She leads a small team.
Tomas un descanso. {Vb,Det,Noun} # You take a break.
El jefe habla con los obreros. {Det,Noun,Vb,Prep,Det,Noun} # The boss talks with the workers.
Las oficinas cierran el viernes. {Det,Noun,Vb,Det,Date} # The offices close on Friday.
Ordeno mis carpetas. {Vb,Poss,Noun} # I tidy my folders.
La fábrica produce coches. {Det,Noun,Vb,Noun} # The factory makes cars.
Él vende seguros. {Noun,Vb,Noun} # He sells insurance.
Ella tiene una entrevista el lunes. {Noun,Vb,Det,Noun,Det,Date} # She has an interview on Monday.
Trabajamos mucho esta semana. {Vb,Adv,Det,Noun} # We are working a lot this week.
El cartero reparte las cartas. {Det,Noun,Vb,Det,Noun} # The mail carrier delivers the letters.
La enfermera cuida a los enfermos. {Det,Noun,Vb,Prep,Det,Noun} # The nurse cares for the sick.
El panadero se levanta muy temprano. {Det,Noun,Noun,Vb,Adv,Adv} # The baker gets up very early.
Ellos construyen un edificio. {Noun,Vb,Det,Noun} # They are building a building.
La periodista hace una pregunta. {Det,Noun,Vb,Det,Noun} # The journalist asks a question.

# school
El alumno abre su cuaderno. {Det,Noun,Vb,Poss,Noun} # The pupil opens his notebook.
La maestra escribe en la pizarra. {Det,Noun,Vb,Prep,Det,Noun} # The teacher writes on the board.
Aprendemos una canción. {Vb,Det,Noun} # We are learning a song.
Haces tus deberes. {Vb,Poss,Noun} # You do your homework.
La clase empieza pronto. {Det,Noun,Vb,Adv} # The class starts soon.
Los alumnos levantan la mano. {Det,Noun,Vb,Det,Noun} # The pupils raise their hands.
Ella estudia medicina. {Noun,Vb,Noun} # She studies medicine.
Leo un capítulo cada noche. {Vb,Det,Noun,Det,Noun} # I read a chapter every night.
El examen es fácil. {Det,Noun,Vb,Adj} # The exam is easy.
Él siempre olvida su bolígrafo. {Noun,Adv,Vb,Poss,Noun} # He always forgets his pen.
La biblioteca es silenciosa. {Det,Noun,Vb,Adj} # The library is quiet.
Repasamos nuestras lecciones. {Vb,Poss,Noun} # We review our lessons.
El profesor corrige los exámenes. {Det,Noun,Vb,Det,Noun} # The teacher marks the exams.
Entiendes la regla. {Vb,Det,Noun} # You understand the rule.
Los niños dibujan un árbol. {Det,Noun,Vb,Det,Noun} # The children draw a tree.
Ella recita un poema. {Noun,Vb,Det,Noun} # She recites a poem.
Mi hijo aprende a leer. {Poss,Noun,Vb,Prep,Vb} # My son is learning to read.
La campana suena a mediodía. {Det,Noun,Vb,Prep,Noun} # The bell rings at noon.
Ellos juegan en el patio. {Noun,Vb,Prep,Det,Noun} # They play in the schoolyard.
Busco una palabra en el diccionario. {Vb,Det,Noun,Prep,Det,Noun} # I look up a word in the dictionary.
La escuela está cerrada en agosto. {Det,Noun,Vb,Adj,Prep,Date} # The school is closed in August.
Mi hija ama las matemáticas. {Poss,Noun,Vb,Det,Noun} # My daughter loves mathematics.
El director recibe a los padres. {Det,Noun,Vb,Prep,Det,Noun} # The principal welcomes the parents.
Escuchamos un cuento. {Vb,Det,Noun} # We listen to a story.
Haces una buena pregunta. {Vb,Det,Adj,Noun} # You ask a good question.
La estudiante toma apuntes. {Det,Noun,Vb,Noun} # The student takes notes.
Él aprueba el examen. {Noun,Vb,Det,Noun} # He passes the exam.
La lección es larga y difícil. {Det,Noun,Vb,Adj,Conj,Adj} # The lesson is long and difficult.
Los lápices están en la mochila. {Det,Noun,Vb,Prep,Det,Noun} # The pencils are in the backpack.
Ella habla tres idiomas. {Noun,Vb,Val,Noun} # She speaks three languages.

# travel and transport
Tomamos el tren a Sevilla. {Vb,Det,Noun,Prep,Noun} # We take the train to Seville.
El avión despega a mediodía. {Det,Noun,Vb,Prep,Noun} # The plane takes off at noon.
Ella compra un billete. {Noun,Vb,Det,Noun} # She buys a ticket.
El autobús llega tarde. {Det,Noun,Vb,Adv} # The bus arrives late.
Reservo una habitación. {Vb,Det,Noun} # I book a room.
Él conduce un coche viejo. {Noun,Vb,Det,Noun,Adj} # He drives an old car.
Los turistas visitan la catedral. {Det,Noun,Vb,Det,Noun} # The tourists visit the cathedral.
Llevas una maleta pesada. {Vb,Det,Noun,Adj} # You carry a heavy suitcase.
El barco sale del puerto. {Det,Noun,Vb,Prep,Det,Noun} # The boat leaves the harbour.
Cruzamos la frontera. {Vb,Det,Noun} # We cross the border.
La carretera es larga. {Det,Noun,Vb,Adj} # The road is long.
Ella viaja sola. {Noun,Vb,Adj} # She travels alone.
El metro está lleno. {Det,Noun,Vb,Adj} # The subway is full.
Ellos alquilan bicicletas. {Noun,Vb,Noun} # They rent bicycles.
Busco la estación. {Vb,Det,Noun} # I am looking for the station.
El hotel está cerca de la playa. {Det,Noun,Vb,Adv,Prep,Det,Noun} # The hotel is near the beach.
El conductor espera en la puerta. {Det,Noun,Vb,Prep,Det,Noun} # The driver waits at the door.
Caminamos hacia el pueblo. {Vb,Prep,Det,Noun} # We walk toward the village.
Muestras tu pasaporte. {Vb,Poss,Noun} # You show your passport.
El vuelo dura dos horas. {Det,Noun,Vb,Val,Noun} # The flight lasts two hours.
Ella toma un taxi. {Noun,Vb,Det,Noun} # She takes a taxi.
Los viajeros esperan en el andén. {Det,Noun,Vb,Prep,Det,Noun} # The travellers wait on the platform.
Él aparca su coche. {Noun,Vb,Poss,Noun} # He parks his car.
El mapa está en mi bolso. {Det,Noun,Vb,Prep,Poss,Noun} # The map is in my bag.
Viajamos a Italia este verano. {Vb,Prep,Noun,Det,Noun} # We are travelling to Italy this summer.
El guía habla inglés. {Det,Noun,Vb,Noun} # The guide speaks English.
Visito Roma en junio. {Vb,Noun,Prep,Date} # I am visiting Rome in June.
El camión bloquea la calle. {Det,Noun,Vb,Det,Noun} # The truck blocks the street.
Ellos llegan a Madrid esta noche. {Noun,Vb,Prep,Noun,Det,Noun} # They arrive in Madrid tonight.
El viaje es cansado. {Det,Noun,Vb,Adj} # The trip is tiring.

# weather and nature
Nieva desde esta mañana. {Vb,Prep,Det,Noun} # It has been snowing since this morning.
El cielo es azul. {Det,Noun,Vb,Adj} # The sky is blue.
Las nubes son grises. {Det,Noun,Vb,Adj} # The clouds are grey.
El viento es frío. {Det,Noun,Vb,Adj} # The wind is cold.
La lluvia cae sobre el tejado. {Det,Noun,Vb,Prep,Det,Noun} # The rain falls on the roof.
Hace buen tiempo hoy. {Vb,Adj,Noun,Date} # The weather is nice today.
La tormenta se acerca. {Det,Noun,Noun,Vb} # The storm is coming.
La luna brilla en el cielo. {Det,Noun,Vb,Prep,Det,Noun} # The moon shines in the sky.
Las hojas caen en otoño. {Det,Noun,Vb,Prep,Noun} # The leaves fall in autumn.
El sol sale temprano. {Det,Noun,Vb,Adv} # The sun rises early.
El río corre hacia el mar. {Det,Noun,Vb,Prep,Det,Noun} # The river runs toward the sea.
Las montañas son altas. {Det,Noun,Vb,Adj} # The mountains are high.
Un pájaro vuela en el cielo. {Det,Noun,Vb,Prep,Det,Noun} # A bird flies in the sky.
El bosque es oscuro. {Det,Noun,Vb,Adj} # The forest is dark.
Las estrellas brillan de noche. {Det,Noun,Vb,Prep,Noun} # The stars shine at night.
El lago está helado. {Det,Noun,Vb,Adj} # The lake is frozen.
Hace mucho calor en julio. {Vb,Det,Noun,Prep,Date} # It is very hot in July.
Las abejas buscan flores. {Det,Noun,Vb,Noun} # The bees look for flowers.
El jardinero planta rosas. {Det,Noun,Vb,Noun} # The gardener plants roses.
La hierba está mojada. {Det,Noun,Vb,Adj} # The grass is wet.
El mar está tranquilo esta mañana. {Det,Noun,Vb,Adj,Det,Noun} # The sea is calm this morning.
Las vacas duermen en el prado. {Det,Noun,Vb,Prep,Det,Noun} # The cows sleep in the meadow.
Una ardilla sube al árbol. {Det,Noun,Vb,Prep,Det,Noun} # A squirrel climbs the tree.
La niebla cubre el camino. {Det,Noun,Vb,Det,Noun} # The fog covers the road.
La tormenta llega mañana. {Det,Noun,Vb,Date} # The storm arrives tomorrow.
Los peces nadan en el río. {Det,Noun,Vb,Prep,Det,Noun} # The fish swim in the river.
La primavera es suave. {Det,Noun,Vb,Adj} # Spring is mild.
La nieve cubre los campos. {Det,Noun,Vb,Det,Noun} # The snow covers the fields.
Los árboles pierden sus hojas. {Det,Noun,Vb,Poss,Noun} # The trees lose their leaves.
El invierno es largo aquí. {Det,Noun,Vb,Adj,Adv} # Winter is long here.

# health and the body
Tengo mucha fiebre. {Vb,Det,Noun} # I have a high fever.
El médico examina al paciente. {Det,Noun,Vb,Prep,Det,Noun} # The doctor examines the patient.
Ella toma sus medicinas. {Noun,Vb,Poss,Noun} # She takes her medicine.
Él tose mucho. {Noun,Vb,Adv} # He coughs a lot.
Mi rodilla está hinchada. {Poss,Noun,Vb,Adj} # My knee is swollen.
Debes dormir más. {Vb,Vb,Adv} # You must sleep more.
El dentista cura una muela. {Det,Noun,Vb,Det,Noun} # The dentist treats a tooth.
Caminamos cada día. {Vb,Det,Noun} # We walk every day.
La farmacia está abierta. {Det,Noun,Vb,Adj} # The pharmacy is open.
Ella se siente mejor. {Noun,Noun,Vb,Adv} # She feels better.
Él tiene el brazo roto. {Noun,Vb,Det,Noun,Adj} # He has a broken arm.
Los niños están enfermos. {Det,Noun,Vb,Adj} # The children are sick.
Bebo mucha agua. {Vb,Det,Noun} # I drink a lot of water.
El enfermo se queda en la cama. {Det,Noun,Noun,Vb,Prep,Det,Noun} # The patient stays in bed.
Ella corre todas las mañanas. {Noun,Vb,Det,Det,Noun} # She runs every morning.
Mis ojos están cansados. {Poss,Noun,Vb,Adj} # My eyes are tired.
El cirujano opera mañana. {Det,Noun,Vb,Date} # The surgeon operates tomorrow.
Respiras lentamente. {Vb,Adv} # You breathe slowly.
Él lleva gafas redondas. {Noun,Vb,Noun,Adj} # He wears round glasses.
Me duele la espalda. {Noun,Vb,Det,Noun} # My back hurts.
Llamamos una ambulancia. {Vb,Det,Noun} # We call an ambulance.
El hospital es moderno. {Det,Noun,Vb,Adj} # The hospital is modern.
Ella tiene el pelo largo. {Noun,Vb,Det,Noun,Adj} # She has long hair.
Me lavo las manos. {Noun,Vb,Det,Noun} # I wash my hands.
El bebé llora por la noche. {Det,Noun,Vb,Prep,Det,Noun} # The baby cries at night.

# shopping and money
Ella se prueba una chaqueta negra. {Noun,Noun,Vb,Det,Noun,Adj} # She tries on a black jacket.
La tienda abre a las nueve. {Det,Noun,Vb,Prep,Det,Val} # The store opens at nine.
Pago con tarjeta. {Vb,Prep,Noun} # I pay by card.
Este pantalón es demasiado pequeño. {Det,Noun,Vb,Adv,Adj} # These pants are too small.
Compramos un regalo para Luis. {Vb,Det,Noun,Prep,Noun} # We are buying a gift for Luis.
El vendedor es amable. {Det,Noun,Vb,Adj} # The salesman is friendly.
Los precios suben cada año. {Det,Noun,Vb,Det,Noun} # Prices go up every year.
Buscas una camisa blanca. {Vb,Det,Noun,Adj} # You are looking for a white shirt.
Él cuenta su dinero. {Noun,Vb,Poss,Noun} # He counts his money.
La cajera devuelve el cambio. {Det,Noun,Vb,Det,Noun} # The cashier gives back the change.
Este reloj cuesta cien euros. {Det,Noun,Vb,Val,Noun} # This watch costs a hundred euros.
Quiero este abrigo gris. {Vb,Det,Noun,Adj} # I want this grey coat.
El mercado está lleno de gente. {Det,Noun,Vb,Adj,Prep,Noun} # The market is full of people.
Ella gasta demasiado. {Noun,Vb,Adv} # She spends too much.
Comparamos los precios. {Vb,Det,Noun} # We compare the prices.
La bolsa es muy pesada. {Det,Noun,Vb,Adv,Adj} # The bag is very heavy.
Ellos venden su casa. {Noun,Vb,Poss,Noun} # They are selling their house.
El banco cierra a mediodía. {Det,Noun,Vb,Prep,Noun} # The bank closes at noon.
Ahorras para un viaje. {Vb,Prep,Det,Noun} # You are saving for a trip.
El cliente pide un descuento. {Det,Noun,Vb,Det,Noun} # The customer asks for a discount.
Estas botas son caras. {Det,Noun,Vb,Adj} # These boots are expensive.
Llevo un jersey caliente. {Vb,Det,Noun,Adj} # I am wearing a warm sweater.
La tienda vende joyas. {Det,Noun,Vb,Noun} # The shop sells jewellery.
Él compra dos entradas. {Noun,Vb,Val,Noun} # He buys two tickets.
Las rebajas empiezan mañana. {Det,Noun,Vb,Date} # The sales start tomorrow.
Ella elige un vestido largo. {Noun,Vb,Det,Noun,Adj} # She picks a long dress.
El librero recomienda una novela. {Det,Noun,Vb,Det,Noun} # The bookseller recommends a novel.
Pagamos el alquiler. {Vb,Det,Noun} # We pay the rent.
Este libro cuesta diez euros. {Det,Noun,Vb,Val,Noun} # This book costs ten euros.
La factura es alta. {Det,Noun,Vb,Adj} # The bill is high.

# family and people
Mi hermana tiene dos hijos. {Poss,Noun,Vb,Val,Noun} # My sister has two children.
Mi tío vive en el campo. {Poss,Noun,Vb,Prep,Det,Noun} # My uncle lives in the countryside.
Mis primos llegan el sábado. {Poss,Noun,Vb,Det,Date} # My cousins arrive on Saturday.
Su tía es muy graciosa. {Poss,Noun,Vb,Adv,Adj} # His aunt is very funny.
El bebé sonríe a su madre. {Det,Noun,Vb,Prep,Poss,Noun} # The baby smiles at his mother.
Nuestros padres están orgullosos. {Poss,Noun,Vb,Adj} # Our parents are proud.
Tu hermano es más joven. {Poss,Noun,Vb,Adv,Adj} # Your brother is younger.
Ella se parece a su padre. {Noun,Noun,Vb,Prep,Poss,Noun} # She looks like her father.
Ellos se casan en mayo. {Noun,Noun,Vb,Prep,Date} # They are getting married in May.
Mi marido cocina bien. {Poss,Noun,Vb,Adv} # My husband cooks well.
Su mujer es médica. {Poss,Noun,Vb,Noun} # His wife is a doctor.
Los gemelos tienen ocho años. {Det,Noun,Vb,Val,Noun} # The twins are eight years old.
Mi sobrina canta en un coro. {Poss,Noun,Vb,Prep,Det,Noun} # My niece sings in a choir.
Invitamos a nuestros amigos. {Vb,Prep,Poss,Noun} # We invite our friends.
El niño ayuda a su padre. {Det,Noun,Vb,Prep,Poss,Noun} # The boy helps his father.
Tu hija es muy educada. {Poss,Noun,Vb,Adv,Adj} # Your daughter is very polite.
Llamo a mi madre. {Vb,Prep,Poss,Noun} # I call my mother.
Su hijo estudia en Londres. {Poss,Noun,Vb,Prep,Noun} # Their son studies in London.
Sofía besa a su marido. {Noun,Vb,Prep,Poss,Noun} # Sofía kisses her husband.
Los vecinos organizan una fiesta. {Det,Noun,Vb,Det,Noun} # The neighbours are throwing a party.
Mi sobrino es tímido. {Poss,Noun,Vb,Adj} # My nephew is shy.
Ella cuida a los niños esta noche. {Noun,Vb,Prep,Det,Noun,Det,Noun} # She is looking after the children tonight.
Pedro es un viejo amigo. {Noun,Vb,Det,Adj,Noun} # Pedro is an old friend.
Conoces a mi prima. {Vb,Prep,Poss,Noun} # You know my cousin.
El anciano camina despacio. {Det,Noun,Vb,Adv} # The old man walks slowly.
La niña ríe mucho. {Det,Noun,Vb,Adv} # The girl laughs a lot.
Somos una familia grande. {Vb,Det,Noun,Adj} # We are a big family.
Tomás llama a su hermana cada domingo. {Noun,Vb,Prep,Poss,Noun,Det,Date} # Tomás calls his sister every Sunday.
Mi abuela cuenta historias. {Poss,Noun,Vb,Noun} # My grandmother tells stories.
Carmen y Pablo son amigos. {Noun,Conj,Noun,Vb,Noun} # Carmen and Pablo are friends.

# around town
El ayuntamiento está cerrado hoy. {Det,Noun,Vb,Adj,Date} # The town hall is closed today.
El puente es muy antiguo. {Det,Noun,Vb,Adv,Adj} # The bridge is very old.
Vivimos en el centro. {Vb,Prep,Det,Noun} # We live downtown.
La calle es tranquila de noche. {Det,Noun,Vb,Adj,Prep,Noun} # The street is quiet at night.
Él cruza la plaza. {Noun,Vb,Det,Noun} # He crosses the square.
El cine pone una película italiana. {Det,Noun,Vb,Det,Noun,Adj} # The cinema is showing an Italian film.
Las tiendas cierran los domingos. {Det,Noun,Vb,Det,Date} # The stores close on Sundays.
Ella espera delante del banco. {Noun,Vb,Adv,Prep,Det,Noun} # She waits in front of the bank.
El parque está lleno de flores. {Det,Noun,Vb,Adj,Prep,Noun} # The park is full of flowers.
Paseo por el casco antiguo. {Vb,Prep,Det,Noun,Adj} # I stroll through the old town.
La policía detiene a un ladrón. {Det,Noun,Vb,Prep,Det,Noun} # The police arrest a thief.
Un museo abre en nuestro barrio. {Det,Noun,Vb,Prep,Poss,Noun} # A museum is opening in our neighbourhood.
Las calles son estrechas. {Det,Noun,Vb,Adj} # The streets are narrow.
El pueblo es tranquilo. {Det,Noun,Vb,Adj} # The village is peaceful.
Vives en un edificio alto. {Vb,Prep,Det,Noun,Adj} # You live in a tall building.
Las campanas suenan a mediodía. {Det,Noun,Vb,Prep,Noun} # The bells ring at noon.
El castillo domina el valle. {Det,Noun,Vb,Det,Noun} # The castle overlooks the valley.
Visitamos Barcelona en abril. {Vb,Noun,Prep,Date} # We are visiting Barcelona in April.
La fuente adorna la plaza. {Det,Noun,Vb,Det,Noun} # The fountain decorates the square.
Ellos construyen una escuela nueva. {Noun,Vb,Det,Noun,Adj} # They are building a new school.
El alcalde inaugura el estadio. {Det,Noun,Vb,Det,Noun} # The mayor opens the stadium.
La ciudad es ruidosa. {Det,Noun,Vb,Adj} # The city is noisy.
Ella trabaja en Valencia. {Noun,Vb,Prep,Noun} # She works in Valencia.
El mercado está cerca del río. {Det,Noun,Vb,Adv,Prep,Det,Noun} # The market is near the river.
Las aceras son anchas. {Det,Noun,Vb,Adj} # The sidewalks are wide.
Conozco bien este barrio. {Vb,Adv,Det,Noun} # I know this neighbourhood well.
Un café abre en la esquina. {Det,Noun,Vb,Prep,Det,Noun} # A café is opening on the corner.
México es un país grande. {Noun,Vb,Det,Noun,Adj} # Mexico is a big country.
España produce mucho aceite. {Noun,Vb,Det,Noun} # Spain produces a lot of oil.
Lima es la capital de Perú. {Noun,Vb,Det,Noun,Prep,Noun} # Lima is the capital of Peru.

# leisure, sport and culture
Jugamos al fútbol. {Vb,Prep,Det,Noun} # We play soccer.
Ella nada muy rápido. {Noun,Vb,Adv,Adv} # She swims very fast.
Él ve un partido en la televisión. {Noun,Vb,Det,Noun,Prep,Det,Noun} # He watches a game on television.
Leo el periódico. {Vb,Det,Noun} # I read the newspaper.
Escuchas la radio. {Vb,Det,Noun} # You listen to the radio.
Los niños hacen un castillo de arena. {Det,Noun,Vb,Det,Noun,Prep,Noun} # The children make a sandcastle.
Ella pinta un paisaje. {Noun,Vb,Det,Noun} # She paints a landscape.
El cantante tiene una voz bonita. {Det,Noun,Vb,Det,Noun,Adj} # The singer has a lovely voice.
Bailamos toda la noche. {Vb,Det,Det,Noun} # We dance all night.
Él juega a las cartas con sus amigos. {Noun,Vb,Prep,Det,Noun,Prep,Poss,Noun} # He plays cards with his friends.
La película es aburrida. {Det,Noun,Vb,Adj} # The movie is boring.
Saco muchas fotos. {Vb,Det,Noun} # I take a lot of photos.
El equipo gana a menudo. {Det,Noun,Vb,Prep,Adv} # The team often wins.
Ella corre un maratón. {Noun,Vb,Det,Noun} # She runs a marathon.
El concierto termina tarde. {Det,Noun,Vb,Adv} # The concert ends late.
Cantas una canción vieja. {Vb,Det,Noun,Adj} # You sing an old song.
Ellos pescan en el lago. {Noun,Vb,Prep,Det,Noun} # They fish in the lake.
Damos un paseo. {Vb,Det,Noun} # We go for a walk.
El jugador marca un gol. {Det,Noun,Vb,Det,Noun} # The player scores a goal.
Ella teje una bufanda. {Noun,Vb,Det,Noun} # She knits a scarf.
Colecciono sellos. {Vb,Noun} # I collect stamps.
El músico afina su guitarra. {Det,Noun,Vb,Poss,Noun} # The musician tunes his guitar.
Los espectadores aplauden. {Det,Noun,Vb} # The audience applauds.
Él escribe poemas. {Noun,Vb,Noun} # He writes poems.
Visitamos una exposición. {Vb,Det,Noun} # We visit an exhibition.
El teatro está lleno esta noche. {Det,Noun,Vb,Adj,Det,Noun} # The theatre is full tonight.
Lanzas la pelota. {Vb,Det,Noun} # You throw the ball.
El caballo salta la valla. {Det,Noun,Vb,Det,Noun} # The horse jumps the fence.
Toco la guitarra. {Vb,Det,Noun} # I play the guitar.
Esquiamos en febrero. {Vb,Prep,Date} # We ski in February.

# feelings and descriptions
Estoy contento. {Vb,Adj} # I am happy.
Ella está triste hoy. {Noun,Vb,Adj,Date} # She is sad today.
Él es muy amable. {Noun,Vb,Adv,Adj} # He is very kind.
Estamos cansados. {Vb,Adj} # We are tired.
Eres valiente. {Vb,Adj} # You are brave.
Los niños están alegres. {Det,Noun,Vb,Adj} # The children are cheerful.
Esta historia es verdadera. {Det,Noun,Vb,Adj} # This story is true.
El problema es sencillo. {Det,Noun,Vb,Adj} # The problem is simple.
Su respuesta es clara. {Poss,Noun,Vb,Adj} # Her answer is clear.
Mi perro es fiel. {Poss,Noun,Vb,Adj} # My dog is loyal.
La habitación es oscura. {Det,Noun,Vb,Adj} # The room is dark.
Esta película es divertida. {Det,Noun,Vb,Adj} # This movie is funny.
Ella parece preocupada. {Noun,Vb,Adj} # She seems worried.
Él está nervioso. {Noun,Vb,Adj} # He is nervous.
Las calles están vacías. {Det,Noun,Vb,Adj} # The streets are empty.
Tu idea es excelente. {Poss,Noun,Vb,Adj} # Your idea is excellent.
El té es amargo. {Det,Noun,Vb,Adj} # The tea is bitter.
La maleta es ligera. {Det,Noun,Vb,Adj} # The suitcase is light.
Ellos son muy ricos. {Noun,Vb,Adv,Adj} # They are very rich.
Esta silla es fuerte. {Det,Noun,Vb,Adj} # This chair is sturdy.
El camino es peligroso. {Det,Noun,Vb,Adj} # The path is dangerous.
Estoy seguro de mi respuesta. {Vb,Adj,Prep,Poss,Noun} # I am sure of my answer.
Ella está orgullosa de su hijo. {Noun,Vb,Adj,Prep,Poss,Noun} # She is proud of her son.
El cuchillo es afilado. {Det,Noun,Vb,Adj} # The knife is sharp.
Estamos listos. {Vb,Adj} # We are ready.
El agua está fría. {Det,Noun,Vb,Adj} # The water is cold.
El chico es alto y delgado. {Det,Noun,Vb,Adj,Conj,Adj} # The boy is tall and thin.
Esta música es suave. {Det,Noun,Vb,Adj} # This music is soft.
Mi abuelo es muy sabio. {Poss,Noun,Vb,Adv,Adj} # My grandfather is very wise.
La pregunta es difícil. {Det,Noun,Vb,Adj} # The question is difficult.

# past
Perdí mi cartera. {Vb,Poss,Noun} # I lost my wallet.
Ella vendió su coche. {Noun,Vb,Poss,Noun} # She sold her car.
Visitamos Roma el año pasado. {Vb,Noun,Det,Noun,Adj} # We visited Rome last year.
Llovió todo el día. {Vb,Det,Det,Noun} # It rained all day.
Dormiste bien. {Vb,Adv} # You slept well.
Ellos comieron en el restaurante. {Noun,Vb,Prep,Det,Noun} # They ate at the restaurant.
Ella salió esta mañana. {Noun,Vb,Det,Noun} # She left this morning.
Fuimos a la playa. {Vb,Prep,Det,Noun} # We went to the beach.
El tren llegó tarde. {Det,Noun,Vb,Adv} # The train arrived late.
Recibí una carta. {Vb,Det,Noun} # I received a letter.
Él escribió un libro. {Noun,Vb,Det,Noun} # He wrote a book.
Elegiste un buen vino. {Vb,Det,Adj,Noun} # You chose a good wine.
Ella vivía en Granada. {Noun,Vb,Prep,Noun} # She used to live in Granada.
Jugábamos en la calle. {Vb,Prep,Det,Noun} # We used to play in the street.
Hacía frío ayer. {Vb,Noun,Date} # It was cold yesterday.
He perdido las llaves. {Vb,Vb,Det,Noun} # I have lost the keys.
Ella ha comprado un libro. {Noun,Vb,Vb,Det,Noun} # She has bought a book.
Hemos visto esa película. {Vb,Vb,Det,Noun} # We have seen that movie.
Has comido bien. {Vb,Vb,Adv} # You have eaten well.
Ellos han llegado temprano. {Noun,Vb,Vb,Adv} # They have arrived early.
El niño ha roto un vaso. {Det,Noun,Vb,Vb,Det,Noun} # The boy has broken a glass.
Mi padre trabajó en una fábrica. {Poss,Noun,Vb,Prep,Det,Noun} # My father worked in a factory.
Compré pan esta mañana. {Vb,Noun,Det,Noun} # I bought bread this morning.
Los niños jugaron en el parque. {Det,Noun,Vb,Prep,Det,Noun} # The children played in the park.
Ella abrió la ventana. {Noun,Vb,Det,Noun} # She opened the window.
Vimos un partido ayer. {Vb,Det,Noun,Date} # We saw a game yesterday.
El perro corrió hacia la puerta. {Det,Noun,Vb,Prep,Det,Noun} # The dog ran toward the door.
Mi abuela nació en Cuba. {Poss,Noun,Vb,Prep,Noun} # My grandmother was born in Cuba.
Cenamos tarde anoche. {Vb,Adv,Adv} # We had dinner late last night.
Él olvidó su paraguas. {Noun,Vb,Poss,Noun} # He forgot his umbrella.
La tienda cerró el martes. {Det,Noun,Vb,Det,Date} # The store closed on Tuesday.
Estudié mucho para el examen. {Vb,Adv,Prep,Det,Noun} # I studied a lot for the exam.
Ellos bailaron toda la noche. {Noun,Vb,Det,Det,Noun} # They danced all night.
La película terminó a las diez. {Det,Noun,Vb,Prep,Det,Val} # The movie ended at ten.
Estaba cansado después del trabajo. {Vb,Adj,Adv,Prep,Det,Noun} # I was tired after work.

# future
Vendré mañana. {Vb,Date} # I will come tomorrow.
Ella llamará esta noche. {Noun,Vb,Det,Noun} # She will call tonight.
Compraremos una casa. {Vb,Det,Noun} # We will buy a house.
Hará sol el domingo. {Vb,Noun,Det,Date} # It will be sunny on Sunday.
Verás a tus amigos el sábado. {Vb,Prep,Poss,Noun,Det,Date} # You will see your friends on Saturday.
Ellos saldrán en enero. {Noun,Vb,Prep,Date} # They will leave in January.
Voy a comprar leche. {Vb,Prep,Vb,Noun} # I am going to buy milk.
Ella va a cantar esta noche. {Noun,Vb,Prep,Vb,Det,Noun} # She is going to sing tonight.
Vamos a comer fuera. {Vb,Prep,Vb,Adv} # We are going to eat out.
El médico vendrá pronto. {Det,Noun,Vb,Adv} # The doctor will come soon.
Viajaré a Chile en marzo. {Vb,Prep,Noun,Prep,Date} # I will travel to Chile in March.
Mi hermano estudiará derecho. {Poss,Noun,Vb,Noun} # My brother will study law.
Lloverá esta tarde. {Vb,Det,Noun} # It will rain this afternoon.
Te escribiré una carta. {Noun,Vb,Det,Noun} # I will write you a letter.
Los invitados llegarán pronto. {Det,Noun,Vb,Adv} # The guests will arrive soon.
Vas a perder el tren. {Vb,Prep,Vb,Det,Noun} # You are going to miss the train.
Abriremos la tienda a las ocho. {Vb,Det,Noun,Prep,Det,Val} # We will open the store at eight.
Ella tendrá un bebé en octubre. {Noun,Vb,Det,Noun,Prep,Date} # She will have a baby in October.
El curso empezará en septiembre. {Det,Noun,Vb,Prep,Date} # The course will start in September.
Van a pintar la casa. {Vb,Prep,Vb,Det,Noun} # They are going to paint the house.

# negation
No entiendo esta pregunta. {Negative,Vb,Det,Noun} # I do not understand this question.
Él no come carne. {Noun,Negative,Vb,Noun} # He does not eat meat.
No conozco esta ciudad. {Negative,Vb,Det,Noun} # I do not know this city.
Ella no trabaja los lunes. {Noun,Negative,Vb,Det,Date} # She does not work on Mondays.
No salimos esta noche. {Negative,Vb,Det,Noun} # We are not going out tonight.
No duermes bastante. {Negative,Vb,Adv} # You do not sleep enough.
Ellos nunca ven la televisión. {Noun,Negative,Vb,Det,Noun} # They never watch television.
La tienda no está abierta. {Det,Noun,Negative,Vb,Adj} # The store is not open.
No me gusta el café. {Negative,Noun,Vb,Det,Noun} # I do not like coffee.
El bebé no duerme. {Det,Noun,Negative,Vb} # The baby is not sleeping.
No tengo dinero. {Negative,Vb,Noun} # I have no money.
Mi hermano no habla inglés. {Poss,Noun,Negative,Vb,Noun} # My brother does not speak English.
No hay leche. {Negative,Vb,Noun} # There is no milk.
El tren no llega hoy. {Det,Noun,Negative,Vb,Date} # The train is not arriving today.
No puedo abrir la puerta. {Negative,Vb,Vb,Det,Noun} # I cannot open the door.
Ella no quiere bailar. {Noun,Negative,Vb,Vb} # She does not want to dance.
No vivimos lejos. {Negative,Vb,Adv} # We do not live far away.
Los niños no tienen sueño. {Det,Noun,Negative,Vb,Noun} # The children are not sleepy.
No encuentro mis gafas. {Negative,Vb,Poss,Noun} # I cannot find my glasses.
Él no sabe nadar. {Noun,Negative,Vb,Vb} # He does not know how to swim.
No compramos fruta ayer. {Negative,Vb,Noun,Date} # We did not buy fruit yesterday.
El perro no muerde. {Det,Noun,Negative,Vb} # The dog does not bite.
No es una buena idea. {Negative,Vb,Det,Adj,Noun} # It is not a good idea.
Nunca llego tarde. {Negative,Vb,Adv} # I never arrive late.
No he visto el mar. {Negative,Vb,Vb,Det,Noun} # I have not seen the sea.

# questions
¿Dónde está la biblioteca? {QuestionWord,Vb,Det,Noun} # Where is the library?
¿Dónde vives? {QuestionWord,Vb} # Where do you live?
¿Cuándo llega el tren? {QuestionWord,Vb,Det,Noun} # When does the train arrive?
¿Por qué estás triste? {Prep,QuestionWord,Vb,Adj} # Why are you sad?
¿Cómo está tu madre? {QuestionWord,Vb,Poss,Noun} # How is your mother?
¿Quién cuida a los niños? {QuestionWord,Vb,Prep,Det,Noun} # Who is looking after the children?
¿Cuánto cuesta este pan? {QuestionWord,Vb,Det,Noun} # How much is this bread?
¿Dónde están mis zapatos? {QuestionWord,Vb,Poss,Noun} # Where are my shoes?
¿Te gusta la música? {Noun,Vb,Det,Noun} # Do you like music?
¿Qué quieres comer? {QuestionWord,Vb,Vb} # What do you want to eat?
¿Cómo te llamas? {QuestionWord,Noun,Vb} # What is your name?
¿Quién es ese hombre? {QuestionWord,Vb,Det,Noun} # Who is that man?
¿Cuándo empieza la clase? {QuestionWord,Vb,Det,Noun} # When does the class start?
¿Qué hora es? {QuestionWord,Noun,Vb} # What time is it?
¿Tienes hermanos? {Vb,Noun} # Do you have siblings?
¿Hablas español? {Vb,Noun} # Do you speak Spanish?
¿Dónde trabaja tu padre? {QuestionWord,Vb,Poss,Noun} # Where does your father work?
¿Cuántos años tienes? {QuestionWord,Noun,Vb} # How old are you?
¿Qué lees? {QuestionWord,Vb} # What are you reading?
¿Cómo vas al trabajo? {QuestionWord,Vb,Prep,Det,Noun} # How do you get to work?
¿Quién tiene las llaves? {QuestionWord,Vb,Det,Noun} # Who has the keys?
¿Está abierta la farmacia? {Vb,Adj,Det,Noun} # Is the pharmacy open?
¿Cuándo es tu cumpleaños? {QuestionWord,Vb,Poss,Noun} # When is your birthday?
¿Qué compraste ayer? {QuestionWord,Vb,Date} # What did you buy yesterday?
¿Dónde compras el pan? {QuestionWord,Vb,Det,Noun} # Where do you buy bread?
¿Vienes a la fiesta? {Vb,Prep,Det,Noun} # Are you coming to the party?
¿Cómo se llama tu perro? {QuestionWord,Noun,Vb,Poss,Noun} # What is your dog called?
¿Quieres un café? {Vb,Det,Noun} # Do you want a coffee?
¿Cuál es tu color favorito? {QuestionWord,Vb,Poss,Noun,Adj} # What is your favourite colour?
Hola, ¿cómo estás? {Expr,QuestionWord,Vb} # Hello, how are you?

# imperatives and expressions
Cierra la puerta. {Vb,Det,Noun} # Close the door.
Abre la ventana, por favor. {Vb,Det,Noun,Prep,Noun} # Open the window, please.
Dame tu dirección. {Vb,Poss,Noun} # Give me your address.
No toques ese cuadro. {Negative,Vb,Det,Noun} # Do not touch that painting.
Ven aquí. {Vb,Adv} # Come here.
Escucha la canción. {Vb,Det,Noun} # Listen to the song.
Espera un momento. {Vb,Det,Noun} # Wait a moment.
Siéntate en la silla. {Vb,Prep,Det,Noun} # Sit down on the chair.
Lávate las manos. {Vb,Det,Noun} # Wash your hands.
Come despacio. {Vb,Adv} # Eat slowly.
Habla más alto. {Vb,Adv,Adv} # Speak louder.
Llama a tu madre. {Vb,Prep,Poss,Noun} # Call your mother.
Apaga la televisión. {Vb,Det,Noun} # Turn off the television.
Compra pan y leche. {Vb,Noun,Conj,Noun} # Buy bread and milk.
No corras en la calle. {Negative,Vb,Prep,Det,Noun} # Do not run in the street.
Mira el cielo. {Vb,Det,Noun} # Look at the sky.
Trae tu libro. {Vb,Poss,Noun} # Bring your book.
Pasa la sal. {Vb,Det,Noun} # Pass the salt.
Escribe tu nombre aquí. {Vb,Poss,Noun,Adv} # Write your name here.
Ten cuidado. {Vb,Noun} # Be careful.
Gracias por tu ayuda. {Expr,Prep,Poss,Noun} # Thank you for your help.
Muchas gracias. {Det,Expr} # Thank you very much.
Adiós, hasta mañana. {Expr,Prep,Date} # Goodbye, see you tomorrow.
Buenos días, señora. {Adj,Noun,Noun} # Good morning, madam.
Feliz cumpleaños. {Adj,Noun} # Happy birthday.

# ===== level 2: slightly longer sentences =====

# at home
La vecina simpática riega las flores rojas del balcón cada mañana. {Det,Noun,Adj,Vb,Det,Noun,Adj,Prep,Det,Noun,Det,Noun} # The friendly neighbour waters the red flowers on the balcony every morning.
Mi abuelo siempre lee el periódico en su sillón favorito. {Poss,Noun,Adv,Vb,Det,Noun,Prep,Poss,Noun,Adj} # My grandfather always reads the newspaper in his favourite armchair.
Los niños pequeños están jugando tranquilamente en la alfombra del salón. {Det,Noun,Adj,Vb,Vb,Adv,Prep,Det,Noun,Prep,Det,Noun} # The small children are playing quietly on the living-room rug.
Tengo que planchar tres camisas antes de la cena. {Vb,Conj,Vb,Val,Noun,Adv,Prep,Det,Noun} # I have to iron three shirts before dinner.
Ella colgó un espejo redondo encima de la chimenea. {Noun,Vb,Det,Noun,Adj,Adv,Prep,Det,Noun} # She hung a round mirror above the fireplace.
Vamos a pintar las paredes del dormitorio de color azul. {Vb,Prep,Vb,Det,Noun,Prep,Det,Noun,Prep,Noun,Adj} # We are going to paint the bedroom walls blue.
El perro viejo duerme siempre cerca de la estufa caliente. {Det,Noun,Adj,Vb,Adv,Adv,Prep,Det,Noun,Adj} # The old dog always sleeps near the warm stove.
Mi hermana menor guardó sus juguetes en una caja grande. {Poss,Noun,Adj,Vb,Poss,Noun,Prep,Det,Noun,Adj} # My younger sister put her toys away in a big box.
Cuando llueve, cerramos todas las ventanas de la casa. {Conj,Vb,Vb,Det,Det,Noun,Prep,Det,Noun} # When it rains, we close all the windows in the house.
El técnico arregló la lavadora rota en menos de una hora. {Det,Noun,Vb,Det,Noun,Adj,Prep,Adv,Prep,Det,Noun} # The technician fixed the broken washing machine in less than an hour.
Hemos comprado una mesa nueva para el comedor. {Vb,Vb,Det,Noun,Adj,Prep,Det,Noun} # We have bought a new table for the dining room.
La sábana limpia huele a jabón y lavanda. {Det,Noun,Adj,Vb,Prep,Noun,Conj,Noun} # The clean sheet smells of soap and lavender.
Mi padre está colocando los libros en la estantería alta. {Poss,Noun,Vb,Vb,Det,Noun,Prep,Det,Noun,Adj} # My father is putting the books on the tall bookshelf.
Barro el suelo de la cocina después de cada comida. {Vb,Det,Noun,Prep,Det,Noun,Adv,Prep,Det,Noun} # I sweep the kitchen floor after every meal.
El sótano oscuro está lleno de cajas viejas y polvo. {Det,Noun,Adj,Vb,Adj,Prep,Noun,Adj,Conj,Noun} # The dark basement is full of old boxes and dust.
Ella quiere cambiar las cortinas porque son demasiado oscuras. {Noun,Vb,Vb,Det,Noun,Conj,Vb,Adv,Adj} # She wants to change the curtains because they are too dark.
Los vecinos de arriba hacen mucho ruido por la noche. {Det,Noun,Prep,Adv,Vb,Det,Noun,Prep,Det,Noun} # The upstairs neighbours make a lot of noise at night.
Puse las toallas húmedas en el cesto de la ropa sucia. {Vb,Det,Noun,Adj,Prep,Det,Noun,Prep,Det,Noun,Adj} # I put the damp towels in the dirty-laundry basket.
El reloj antiguo del pasillo ya no funciona. {Det,Noun,Adj,Prep,Det,Noun,Adv,Negative,Vb} # The old clock in the hallway no longer works.
Mi tía prepara la habitación de invitados para nosotros. {Poss,Noun,Vb,Det,Noun,Prep,Noun,Prep,Noun} # My aunt is preparing the guest room for us.
Subimos lentamente la escalera estrecha hasta el desván. {Vb,Adv,Det,Noun,Adj,Prep,Det,Noun} # We slowly climbed the narrow staircase up to the attic.
La bombilla del baño se fundió ayer por la tarde. {Det,Noun,Prep,Det,Noun,Noun,Vb,Date,Prep,Det,Noun} # The bathroom light bulb blew yesterday afternoon.
Él dobló la manta gruesa y la dejó sobre la cama. {Noun,Vb,Det,Noun,Adj,Conj,Noun,Vb,Prep,Det,Noun} # He folded the thick blanket and left it on the bed.
Necesitamos una llave nueva para la puerta del garaje. {Vb,Det,Noun,Adj,Prep,Det,Noun,Prep,Det,Noun} # We need a new key for the garage door.
El gato gris se esconde debajo del sofá cuando hay visitas. {Det,Noun,Adj,Noun,Vb,Adv,Prep,Det,Noun,Conj,Vb,Noun} # The grey cat hides under the sofa when there are visitors.

# food and cooking
El cocinero joven corta las verduras frescas con un cuchillo afilado. {Det,Noun,Adj,Vb,Det,Noun,Adj,Prep,Det,Noun,Adj} # The young cook chops the fresh vegetables with a sharp knife.
Mi abuela hornea galletas de mantequilla todos los domingos. {Poss,Noun,Vb,Noun,Prep,Noun,Det,Det,Date} # My grandmother bakes butter biscuits every Sunday.
Queremos probar el pescado asado con patatas y limón. {Vb,Vb,Det,Noun,Adj,Prep,Noun,Conj,Noun} # We want to try the grilled fish with potatoes and lemon.
La camarera amable nos trajo dos vasos de agua fría. {Det,Noun,Adj,Noun,Vb,Val,Noun,Prep,Noun,Adj} # The kind waitress brought us two glasses of cold water.
Estoy preparando una ensalada grande para la cena de esta noche. {Vb,Vb,Det,Noun,Adj,Prep,Det,Noun,Prep,Det,Noun} # I am making a big salad for tonight's dinner.
El pan recién horneado huele muy bien. {Det,Noun,Adv,Adj,Vb,Adv,Adv} # The freshly baked bread smells very good.
Añade una cucharada de azúcar y mezcla la masa lentamente. {Vb,Det,Noun,Prep,Noun,Conj,Vb,Det,Noun,Adv} # Add a spoonful of sugar and mix the dough slowly.
Los tomates maduros del huerto son más dulces que estas naranjas. {Det,Noun,Adj,Prep,Det,Noun,Vb,Adv,Adj,Conj,Det,Noun} # The ripe tomatoes from the vegetable garden are sweeter than these oranges.
Mi hermano acaba de freír tres huevos en la sartén. {Poss,Noun,Vb,Prep,Vb,Val,Noun,Prep,Det,Noun} # My brother has just fried three eggs in the pan.
Compramos queso curado y aceitunas verdes en la tienda del barrio. {Vb,Noun,Adj,Conj,Noun,Adj,Prep,Det,Noun,Prep,Det,Noun} # We bought cured cheese and green olives at the neighbourhood shop.
La sopa caliente de pollo me sentó muy bien. {Det,Noun,Adj,Prep,Noun,Noun,Vb,Adv,Adv} # The hot chicken soup did me a lot of good.
Ella pidió un café con leche y una tostada con mermelada. {Noun,Vb,Det,Noun,Prep,Noun,Conj,Det,Noun,Prep,Noun} # She ordered a coffee with milk and a piece of toast with jam.
Si tienes hambre, puedes comer un plátano o una manzana. {Condition,Vb,Noun,Vb,Vb,Det,Noun,Conj,Det,Noun} # If you are hungry, you can eat a banana or an apple.
El restaurante italiano de la esquina sirve una pasta excelente. {Det,Noun,Adj,Prep,Det,Noun,Vb,Det,Noun,Adj} # The Italian restaurant on the corner serves excellent pasta.
Guardé el resto del arroz en un recipiente de cristal. {Vb,Det,Noun,Prep,Det,Noun,Prep,Det,Noun,Prep,Noun} # I put the rest of the rice in a glass container.
Los invitados comieron despacio y hablaron durante toda la cena. {Det,Noun,Vb,Adv,Conj,Vb,Prep,Det,Det,Noun} # The guests ate slowly and talked throughout the dinner.
Voy a hervir agua para preparar una infusión de menta. {Vb,Prep,Vb,Noun,Prep,Vb,Det,Noun,Prep,Noun} # I am going to boil water to make a mint tea.
La carne estaba tierna, pero la salsa tenía demasiada pimienta. {Det,Noun,Vb,Adj,Conj,Det,Noun,Vb,Det,Noun} # The meat was tender, but the sauce had too much pepper.
Mi madre siempre pela las zanahorias antes de cocinarlas. {Poss,Noun,Adv,Vb,Det,Noun,Adv,Prep,Vb} # My mother always peels the carrots before cooking them.
El frutero vende fresas rojas y melocotones jugosos en verano. {Det,Noun,Vb,Noun,Adj,Conj,Noun,Adj,Prep,Noun} # The greengrocer sells red strawberries and juicy peaches in summer.
Hemos reservado una mesa para cuatro personas a las nueve. {Vb,Vb,Det,Noun,Prep,Val,Noun,Prep,Det,Val} # We have booked a table for four people at nine.
El niño no quiere comer espinacas porque le parecen amargas. {Det,Noun,Negative,Vb,Vb,Noun,Conj,Noun,Vb,Adj} # The boy does not want to eat spinach because he finds it bitter.
Ella batió los huevos con un tenedor y añadió harina. {Noun,Vb,Det,Noun,Prep,Det,Noun,Conj,Vb,Noun} # She beat the eggs with a fork and added flour.
El postre que preparó tu prima estaba delicioso. {Det,Noun,Noun,Vb,Poss,Noun,Vb,Adj} # The dessert that your cousin made was delicious.
Bebimos un zumo natural de naranja en la terraza soleada. {Vb,Det,Noun,Adj,Prep,Noun,Prep,Det,Noun,Adj} # We drank a fresh orange juice on the sunny terrace.

# work
La nueva jefa organizó una reunión larga con todo el equipo. {Det,Adj,Noun,Vb,Det,Noun,Adj,Prep,Det,Det,Noun} # The new boss organised a long meeting with the whole team.
Tengo que entregar el informe completo antes del viernes. {Vb,Conj,Vb,Det,Noun,Adj,Adv,Prep,Det,Date} # I have to hand in the full report before Friday.
El ingeniero joven está diseñando un puente moderno para la ciudad. {Det,Noun,Adj,Vb,Vb,Det,Noun,Adj,Prep,Det,Noun} # The young engineer is designing a modern bridge for the city.
Mi compañera de oficina siempre llega diez minutos tarde. {Poss,Noun,Prep,Noun,Adv,Vb,Val,Noun,Adv} # My office colleague always arrives ten minutes late.
Los obreros cansados descansaron un rato bajo la sombra. {Det,Noun,Adj,Vb,Det,Noun,Prep,Det,Noun} # The tired workers rested for a while in the shade.
Ella envió un mensaje urgente a todos los clientes importantes. {Noun,Vb,Det,Noun,Adj,Prep,Det,Det,Noun,Adj} # She sent an urgent message to all the important clients.
El abogado revisó cuidadosamente cada página del contrato. {Det,Noun,Vb,Adv,Det,Noun,Prep,Det,Noun} # The lawyer carefully checked every page of the contract.
Vamos a contratar a dos programadores con mucha experiencia. {Vb,Prep,Vb,Prep,Val,Noun,Prep,Det,Noun} # We are going to hire two programmers with a lot of experience.
La enfermera amable atiende a los pacientes mayores con paciencia. {Det,Noun,Adj,Vb,Prep,Det,Noun,Adj,Prep,Noun} # The kind nurse looks after the elderly patients patiently.
He terminado la presentación, pero todavía necesito corregir algunos errores. {Vb,Vb,Det,Noun,Conj,Adv,Vb,Vb,Det,Noun} # I have finished the presentation, but I still need to correct some mistakes.
El camionero conduce muchas horas por carreteras largas y vacías. {Det,Noun,Vb,Det,Noun,Prep,Noun,Adj,Conj,Adj} # The lorry driver drives many hours along long, empty roads.
Mi primo trabaja en una fábrica pequeña de muebles. {Poss,Noun,Vb,Prep,Det,Noun,Adj,Prep,Noun} # My cousin works in a small furniture factory.
La empresa abrirá una oficina nueva en el centro en enero. {Det,Noun,Vb,Det,Noun,Adj,Prep,Det,Noun,Prep,Date} # The company will open a new office downtown in January.
El electricista instaló cables nuevos en todo el edificio. {Det,Noun,Vb,Noun,Adj,Prep,Det,Det,Noun} # The electrician installed new cables throughout the building.
Cuando termina su turno, el vigilante cierra todas las puertas. {Conj,Vb,Poss,Noun,Det,Noun,Vb,Det,Det,Noun} # When his shift ends, the guard locks all the doors.
La periodista entrevistó al alcalde durante casi una hora. {Det,Noun,Vb,Prep,Det,Noun,Prep,Adv,Det,Noun} # The journalist interviewed the mayor for almost an hour.
Nuestro equipo ganó un premio importante el año pasado. {Poss,Noun,Vb,Det,Noun,Adj,Det,Noun,Adj} # Our team won an important prize last year.
El contable revisa las facturas pendientes al final del mes. {Det,Noun,Vb,Det,Noun,Adj,Prep,Det,Noun,Prep,Det,Noun} # The accountant checks the outstanding invoices at the end of the month.
Ella quiere pedir un aumento porque trabaja muchas horas extra. {Noun,Vb,Vb,Det,Noun,Conj,Vb,Det,Noun,Adj} # She wants to ask for a raise because she works a lot of overtime.
Los bomberos valientes apagaron el incendio en pocos minutos. {Det,Noun,Adj,Vb,Det,Noun,Prep,Det,Noun} # The brave firefighters put out the fire in a few minutes.
El carpintero que arregló la ventana cobró muy poco. {Det,Noun,Noun,Vb,Det,Noun,Vb,Adv,Adv} # The carpenter who fixed the window charged very little.
Estamos buscando un diseñador creativo para nuestra página web. {Vb,Vb,Det,Noun,Adj,Prep,Poss,Noun,Noun} # We are looking for a creative designer for our website.
La directora firmó los documentos y los guardó en un cajón. {Det,Noun,Vb,Det,Noun,Conj,Noun,Vb,Prep,Det,Noun} # The director signed the documents and put them in a drawer.
Mi hermano empezó a trabajar en un banco hace dos años. {Poss,Noun,Vb,Prep,Vb,Prep,Det,Noun,Vb,Val,Noun} # My brother started working at a bank two years ago.
El granjero recoge los huevos frescos antes del amanecer. {Det,Noun,Vb,Det,Noun,Adj,Adv,Prep,Det,Noun} # The farmer collects the fresh eggs before dawn.

# school
La profesora paciente explicó el problema difícil dos veces. {Det,Noun,Adj,Vb,Det,Noun,Adj,Val,Noun} # The patient teacher explained the difficult problem twice.
Los alumnos nuevos escuchan atentamente la lección de historia. {Det,Noun,Adj,Vb,Adv,Det,Noun,Prep,Noun} # The new pupils listen attentively to the history lesson.
Tengo que estudiar mucho para el examen de química. {Vb,Conj,Vb,Adv,Prep,Det,Noun,Prep,Noun} # I have to study a lot for the chemistry exam.
Mi hija pequeña ya sabe escribir su nombre completo. {Poss,Noun,Adj,Adv,Vb,Vb,Poss,Noun,Adj} # My little daughter already knows how to write her full name.
El niño tímido levantó la mano y respondió correctamente. {Det,Noun,Adj,Vb,Det,Noun,Conj,Vb,Adv} # The shy boy raised his hand and answered correctly.
Estamos leyendo una novela corta en la clase de literatura. {Vb,Vb,Det,Noun,Adj,Prep,Det,Noun,Prep,Noun} # We are reading a short novel in literature class.
La biblioteca del colegio tiene muchos libros antiguos e interesantes. {Det,Noun,Prep,Det,Noun,Vb,Det,Noun,Adj,Conj,Adj} # The school library has many old and interesting books.
Los estudiantes entregaron sus trabajos antes del recreo. {Det,Noun,Vb,Poss,Noun,Adv,Prep,Det,Noun} # The students handed in their assignments before break.
Ella quiere aprender alemán porque va a vivir en Berlín. {Noun,Vb,Vb,Noun,Conj,Vb,Prep,Vb,Prep,Noun} # She wants to learn German because she is going to live in Berlin.
El maestro dibujó un mapa grande en la pizarra blanca. {Det,Noun,Vb,Det,Noun,Adj,Prep,Det,Noun,Adj} # The teacher drew a big map on the whiteboard.
Mi mochila pesa mucho porque llevo cinco cuadernos. {Poss,Noun,Vb,Adv,Conj,Vb,Val,Noun} # My backpack is very heavy because I am carrying five notebooks.
Los niños cantaron una canción alegre durante la fiesta escolar. {Det,Noun,Vb,Det,Noun,Adj,Prep,Det,Noun,Adj} # The children sang a cheerful song during the school party.
Si repasas tus apuntes cada día, aprobarás el curso. {Condition,Vb,Poss,Noun,Det,Noun,Vb,Det,Noun} # If you review your notes every day, you will pass the course.
La directora habló con los padres del alumno enfermo. {Det,Noun,Vb,Prep,Det,Noun,Prep,Det,Noun,Adj} # The headteacher spoke with the sick pupil's parents.
He olvidado mi calculadora en el aula de matemáticas. {Vb,Vb,Poss,Noun,Prep,Det,Noun,Prep,Noun} # I have left my calculator in the maths classroom.
El examen final fue más fácil que la prueba de ayer. {Det,Noun,Adj,Vb,Adv,Adj,Conj,Det,Noun,Prep,Date} # The final exam was easier than yesterday's test.
Nuestro profesor de música toca muy bien el violín. {Poss,Noun,Prep,Noun,Vb,Adv,Adv,Det,Noun} # Our music teacher plays the violin very well.
Los alumnos mayores ayudan a sus compañeros con la lectura. {Det,Noun,Adj,Vb,Prep,Poss,Noun,Prep,Det,Noun} # The older pupils help their classmates with reading.
Ella subrayó las palabras importantes con un lápiz rojo. {Noun,Vb,Det,Noun,Adj,Prep,Det,Noun,Adj} # She underlined the important words with a red pencil.
El patio del colegio está vacío durante las vacaciones. {Det,Noun,Prep,Det,Noun,Vb,Adj,Prep,Det,Noun} # The school playground is empty during the holidays.
Tuvimos que repetir el experimento porque el resultado era extraño. {Vb,Conj,Vb,Det,Noun,Conj,Det,Noun,Vb,Adj} # We had to repeat the experiment because the result was strange.
La chica que se sienta delante de mí dibuja muy bien. {Det,Noun,Noun,Noun,Vb,Adv,Prep,Noun,Vb,Adv,Adv} # The girl who sits in front of me draws very well.
Mañana visitaremos un museo de ciencias con toda la clase. {Date,Vb,Det,Noun,Prep,Noun,Prep,Det,Det,Noun} # Tomorrow we will visit a science museum with the whole class.
El niño escribió una carta larga a su abuela. {Det,Noun,Vb,Det,Noun,Adj,Prep,Poss,Noun} # The boy wrote a long letter to his grandmother.
Los exámenes de junio empiezan la próxima semana. {Det,Noun,Prep,Date,Vb,Det,Adj,Noun} # The June exams start next week.

# travel and transport
El tren rápido salió de la estación central con veinte minutos de retraso. {Det,Noun,Adj,Vb,Prep,Det,Noun,Adj,Prep,Val,Noun,Prep,Noun} # The fast train left the central station twenty minutes late.
Vamos a alquilar un coche pequeño para recorrer la costa. {Vb,Prep,Vb,Det,Noun,Adj,Prep,Vb,Det,Noun} # We are going to rent a small car to travel along the coast.
La azafata amable nos ofreció una manta y una almohada. {Det,Noun,Adj,Noun,Vb,Det,Noun,Conj,Det,Noun} # The kind flight attendant offered us a blanket and a pillow.
Los turistas cansados buscaban un hotel barato cerca del puerto. {Det,Noun,Adj,Vb,Det,Noun,Adj,Adv,Prep,Det,Noun} # The tired tourists were looking for a cheap hotel near the harbour.
He perdido mi pasaporte y tengo que ir a la embajada. {Vb,Vb,Poss,Noun,Conj,Vb,Conj,Vb,Prep,Det,Noun} # I have lost my passport and I have to go to the embassy.
El autobús nocturno llega al aeropuerto en cuarenta minutos. {Det,Noun,Adj,Vb,Prep,Det,Noun,Prep,Val,Noun} # The night bus gets to the airport in forty minutes.
Caminamos por un sendero estrecho hasta la cima de la montaña. {Vb,Prep,Det,Noun,Adj,Prep,Det,Noun,Prep,Det,Noun} # We walked along a narrow path up to the top of the mountain.
Mi maleta azul no cabe en el maletero del taxi. {Poss,Noun,Adj,Negative,Vb,Prep,Det,Noun,Prep,Det,Noun} # My blue suitcase does not fit in the taxi's boot.
Ella compró dos billetes de ida y vuelta para Granada. {Noun,Vb,Val,Noun,Prep,Noun,Conj,Noun,Prep,Noun} # She bought two return tickets to Granada.
El barco blanco cruzó lentamente el río ancho. {Det,Noun,Adj,Vb,Adv,Det,Noun,Adj} # The white boat slowly crossed the wide river.
Cuando llegamos a la playa, el sol ya se ponía. {Conj,Vb,Prep,Det,Noun,Det,Noun,Adv,Noun,Vb} # When we got to the beach, the sun was already setting.
Los viajeros esperaban pacientemente en el andén frío. {Det,Noun,Vb,Adv,Prep,Det,Noun,Adj} # The travellers were waiting patiently on the cold platform.
Queremos visitar un pueblo antiguo que está en las montañas. {Vb,Vb,Det,Noun,Adj,Noun,Vb,Prep,Det,Noun} # We want to visit an old village that is in the mountains.
El conductor amable nos indicó el camino hacia la catedral. {Det,Noun,Adj,Noun,Vb,Det,Noun,Prep,Det,Noun} # The kind driver showed us the way to the cathedral.
Hicimos muchas fotos del paisaje durante el viaje en tren. {Vb,Det,Noun,Prep,Det,Noun,Prep,Det,Noun,Prep,Noun} # We took many photos of the scenery during the train journey.
La carretera vieja atraviesa un bosque denso de pinos. {Det,Noun,Adj,Vb,Det,Noun,Adj,Prep,Noun} # The old road goes through a dense pine forest.
Mi tío viaja a Argentina cada invierno para ver a su familia. {Poss,Noun,Vb,Prep,Noun,Det,Noun,Prep,Vb,Prep,Poss,Noun} # My uncle travels to Argentina every winter to see his family.
El avión aterrizó suavemente aunque había mucha niebla. {Det,Noun,Vb,Adv,Conj,Vb,Det,Noun} # The plane landed smoothly although there was a lot of fog.
Dormimos en una cabaña pequeña cerca del lago. {Vb,Prep,Det,Noun,Adj,Adv,Prep,Det,Noun} # We slept in a small cabin near the lake.
El guía local nos contó la historia de la muralla antigua. {Det,Noun,Adj,Noun,Vb,Det,Noun,Prep,Det,Noun,Adj} # The local guide told us the history of the old city wall.
Tienes que mostrar tu tarjeta de embarque en la puerta. {Vb,Conj,Vb,Poss,Noun,Prep,Noun,Prep,Det,Noun} # You have to show your boarding pass at the gate.
Los ciclistas subieron la colina empinada sin parar. {Det,Noun,Vb,Det,Noun,Adj,Prep,Vb} # The cyclists climbed the steep hill without stopping.
La estación de metro más cercana está detrás del teatro. {Det,Noun,Prep,Noun,Adv,Adj,Vb,Adv,Prep,Det,Noun} # The nearest metro station is behind the theatre.
Reservamos una habitación doble con vistas al mar. {Vb,Det,Noun,Adj,Prep,Noun,Prep,Det,Noun} # We booked a double room with sea views.
El ferry sale del puerto dos veces al día. {Det,Noun,Vb,Prep,Det,Noun,Val,Noun,Prep,Det,Noun} # The ferry leaves the harbour twice a day.

# weather and nature
Una tormenta fuerte derribó varios árboles viejos del parque. {Det,Noun,Adj,Vb,Det,Noun,Adj,Prep,Det,Noun} # A strong storm knocked down several old trees in the park.
El viento helado soplaba con fuerza desde el norte. {Det,Noun,Adj,Vb,Prep,Noun,Prep,Det,Noun} # The icy wind was blowing hard from the north.
Las hojas secas caen lentamente sobre el camino húmedo. {Det,Noun,Adj,Vb,Adv,Prep,Det,Noun,Adj} # The dry leaves fall slowly onto the damp path.
Está nevando mucho y las carreteras están cerradas. {Vb,Vb,Adv,Conj,Det,Noun,Vb,Adj} # It is snowing heavily and the roads are closed.
El río tranquilo refleja las nubes blancas del cielo. {Det,Noun,Adj,Vb,Det,Noun,Adj,Prep,Det,Noun} # The calm river reflects the white clouds in the sky.
Los pájaros pequeños construyen sus nidos en las ramas altas. {Det,Noun,Adj,Vb,Poss,Noun,Prep,Det,Noun,Adj} # The small birds build their nests in the high branches.
Después de la lluvia apareció un arcoíris enorme. {Adv,Prep,Det,Noun,Vb,Det,Noun,Adj} # After the rain a huge rainbow appeared.
El campesino siembra trigo en un campo amplio y llano. {Det,Noun,Vb,Noun,Prep,Det,Noun,Adj,Conj,Adj} # The farmer sows wheat in a wide, flat field.
Las ovejas blancas pastan tranquilamente en la ladera verde. {Det,Noun,Adj,Vb,Adv,Prep,Det,Noun,Adj} # The white sheep graze peacefully on the green hillside.
Mañana lloverá en el norte, pero hará sol en el sur. {Date,Vb,Prep,Det,Noun,Conj,Vb,Noun,Prep,Det,Noun} # Tomorrow it will rain in the north, but it will be sunny in the south.
Un zorro rojo cruzó rápidamente el sendero del bosque. {Det,Noun,Adj,Vb,Adv,Det,Noun,Prep,Det,Noun} # A red fox quickly crossed the forest path.
La niebla espesa cubría todo el valle por la mañana. {Det,Noun,Adj,Vb,Det,Det,Noun,Prep,Det,Noun} # The thick fog covered the whole valley in the morning.
Cuando sale el sol, las flores abren sus pétalos. {Conj,Vb,Det,Noun,Det,Noun,Vb,Poss,Noun} # When the sun comes out, the flowers open their petals.
El lago profundo está rodeado de montañas nevadas. {Det,Noun,Adj,Vb,Adj,Prep,Noun,Adj} # The deep lake is surrounded by snowy mountains.
Las abejas vuelan de flor en flor durante la primavera. {Det,Noun,Vb,Prep,Noun,Prep,Noun,Prep,Det,Noun} # The bees fly from flower to flower during spring.
El verano pasado hizo mucho calor en toda la región. {Det,Noun,Adj,Vb,Det,Noun,Prep,Det,Det,Noun} # Last summer it was very hot across the whole region.
Un águila grande volaba en círculos sobre el acantilado. {Det,Noun,Adj,Vb,Prep,Noun,Prep,Det,Noun} # A large eagle was flying in circles above the cliff.
Las olas altas golpeaban las rocas negras de la costa. {Det,Noun,Adj,Vb,Det,Noun,Adj,Prep,Det,Noun} # The high waves were hitting the black rocks of the coast.
El jardinero cortó el césped y regó los rosales. {Det,Noun,Vb,Det,Noun,Conj,Vb,Det,Noun} # The gardener mowed the lawn and watered the rose bushes.
La nieve blanda cubrió los tejados durante la noche. {Det,Noun,Adj,Vb,Det,Noun,Prep,Det,Noun} # The soft snow covered the rooftops during the night.
Si el cielo está despejado, veremos muchas estrellas. {Condition,Det,Noun,Vb,Adj,Vb,Det,Noun} # If the sky is clear, we will see many stars.
Los caballos salvajes corrían libremente por la pradera. {Det,Noun,Adj,Vb,Adv,Prep,Det,Noun} # The wild horses were running freely across the meadow.
El otoño trae días cortos y noches frías. {Det,Noun,Vb,Noun,Adj,Conj,Noun,Adj} # Autumn brings short days and cold nights.
Una rana verde saltó al estanque del jardín. {Det,Noun,Adj,Vb,Prep,Det,Noun,Prep,Det,Noun} # A green frog jumped into the garden pond.
El sol brillante calentaba la arena fina de la playa. {Det,Noun,Adj,Vb,Det,Noun,Adj,Prep,Det,Noun} # The bright sun was warming the fine sand of the beach.

# health and the body
El médico joven examinó cuidadosamente la garganta del niño. {Det,Noun,Adj,Vb,Adv,Det,Noun,Prep,Det,Noun} # The young doctor carefully examined the boy's throat.
Tengo que tomar estas pastillas tres veces al día. {Vb,Conj,Vb,Det,Noun,Val,Noun,Prep,Det,Noun} # I have to take these pills three times a day.
Mi abuela camina despacio porque le duele la rodilla izquierda. {Poss,Noun,Vb,Adv,Conj,Noun,Vb,Det,Noun,Adj} # My grandmother walks slowly because her left knee hurts.
La enfermera me puso una venda limpia en el brazo. {Det,Noun,Noun,Vb,Det,Noun,Adj,Prep,Det,Noun} # The nurse put a clean bandage on my arm.
Él se rompió una pierna mientras esquiaba en los Pirineos. {Noun,Noun,Vb,Det,Noun,Conj,Vb,Prep,Det,Noun} # He broke a leg while skiing in the Pyrenees.
Estoy bebiendo mucha agua porque tengo fiebre alta. {Vb,Vb,Det,Noun,Conj,Vb,Noun,Adj} # I am drinking a lot of water because I have a high fever.
El dentista amable me sacó una muela sin dolor. {Det,Noun,Adj,Noun,Vb,Det,Noun,Prep,Noun} # The kind dentist pulled out one of my molars painlessly.
Ella hace ejercicio suave cada mañana para cuidar su espalda. {Noun,Vb,Noun,Adj,Det,Noun,Prep,Vb,Poss,Noun} # She does gentle exercise every morning to look after her back.
Los pacientes esperan tranquilamente en una sala amplia y luminosa. {Det,Noun,Vb,Adv,Prep,Det,Noun,Adj,Conj,Adj} # The patients wait calmly in a spacious, bright room.
Me corté un dedo con un cuchillo de cocina. {Noun,Vb,Det,Noun,Prep,Det,Noun,Prep,Noun} # I cut a finger with a kitchen knife.
El cirujano operó al paciente durante cuatro horas. {Det,Noun,Vb,Prep,Det,Noun,Prep,Val,Noun} # The surgeon operated on the patient for four hours.
Mi hermano tose mucho y tiene la nariz tapada. {Poss,Noun,Vb,Adv,Conj,Vb,Det,Noun,Adj} # My brother coughs a lot and has a blocked nose.
Debes descansar varios días si quieres recuperarte pronto. {Vb,Vb,Det,Noun,Condition,Vb,Vb,Adv} # You must rest for several days if you want to recover soon.
La farmacia de guardia está abierta toda la noche. {Det,Noun,Prep,Noun,Vb,Adj,Det,Det,Noun} # The duty pharmacy is open all night.
El niño lloraba porque tenía un dolor fuerte de oídos. {Det,Noun,Vb,Conj,Vb,Det,Noun,Adj,Prep,Noun} # The boy was crying because he had a bad earache.
Ella lleva gafas nuevas porque no veía bien de lejos. {Noun,Vb,Noun,Adj,Conj,Negative,Vb,Adv,Prep,Adv} # She wears new glasses because she could not see well at a distance.
He dormido muy poco y me siento bastante cansado. {Vb,Vb,Adv,Adv,Conj,Noun,Vb,Adv,Adj} # I have slept very little and I feel quite tired.
El doctor me recomendó comer mucha fruta y poca sal. {Det,Noun,Noun,Vb,Vb,Det,Noun,Conj,Det,Noun} # The doctor advised me to eat a lot of fruit and little salt.
Mi padre dejó de fumar hace más de diez años. {Poss,Noun,Vb,Prep,Vb,Vb,Adv,Prep,Val,Noun} # My father quit smoking more than ten years ago.
La herida pequeña se curó en pocos días. {Det,Noun,Adj,Noun,Vb,Prep,Det,Noun} # The small wound healed in a few days.
Tenemos que lavarnos las manos antes de cada comida. {Vb,Conj,Vb,Det,Noun,Adv,Prep,Det,Noun} # We have to wash our hands before every meal.
El anciano respira con dificultad cuando sube escaleras. {Det,Noun,Vb,Prep,Noun,Conj,Vb,Noun} # The old man breathes with difficulty when he climbs stairs.
Ella se tomó la temperatura con un termómetro digital. {Noun,Noun,Vb,Det,Noun,Prep,Det,Noun,Adj} # She took her temperature with a digital thermometer.
Los médicos del hospital trabajan muchas horas seguidas. {Det,Noun,Prep,Det,Noun,Vb,Det,Noun,Adj} # The hospital doctors work many hours in a row.
Me duele mucho la cabeza desde esta mañana. {Noun,Vb,Adv,Det,Noun,Prep,Det,Noun} # My head has been hurting a lot since this morning.

# shopping and money
La dependienta amable me enseñó varios vestidos elegantes. {Det,Noun,Adj,Noun,Vb,Det,Noun,Adj} # The kind shop assistant showed me several elegant dresses.
Quiero comprar unos zapatos cómodos para caminar por la ciudad. {Vb,Vb,Det,Noun,Adj,Prep,Vb,Prep,Det,Noun} # I want to buy some comfortable shoes for walking around the city.
El supermercado nuevo tiene precios más bajos que la tienda vieja. {Det,Noun,Adj,Vb,Noun,Adv,Adj,Conj,Det,Noun,Adj} # The new supermarket has lower prices than the old shop.
Pagamos la cuenta con una tarjeta de crédito. {Vb,Det,Noun,Prep,Det,Noun,Prep,Noun} # We paid the bill with a credit card.
Ella devolvió la chaqueta porque era demasiado estrecha. {Noun,Vb,Det,Noun,Conj,Vb,Adv,Adj} # She returned the jacket because it was too tight.
Mi madre compara los precios antes de elegir un producto. {Poss,Noun,Vb,Det,Noun,Adv,Prep,Vb,Det,Noun} # My mother compares prices before choosing a product.
El vendedor nos ofreció un descuento pequeño en la bicicleta. {Det,Noun,Noun,Vb,Det,Noun,Adj,Prep,Det,Noun} # The salesman offered us a small discount on the bicycle.
He ahorrado bastante dinero para comprar un ordenador portátil. {Vb,Vb,Det,Noun,Prep,Vb,Det,Noun,Adj} # I have saved enough money to buy a laptop.
Las rebajas de invierno empiezan el siete de enero. {Det,Noun,Prep,Noun,Vb,Det,Val,Prep,Date} # The winter sales start on the seventh of January.
Compré un regalo bonito para el cumpleaños de mi sobrina. {Vb,Det,Noun,Adj,Prep,Det,Noun,Prep,Poss,Noun} # I bought a nice present for my niece's birthday.
El mercado de los sábados vende frutas baratas y flores frescas. {Det,Noun,Prep,Det,Date,Vb,Noun,Adj,Conj,Noun,Adj} # The Saturday market sells cheap fruit and fresh flowers.
Necesito cambiar estos pantalones por una talla más grande. {Vb,Vb,Det,Noun,Prep,Det,Noun,Adv,Adj} # I need to exchange these trousers for a bigger size.
La cajera contó las monedas y me dio el recibo. {Det,Noun,Vb,Det,Noun,Conj,Noun,Vb,Det,Noun} # The cashier counted the coins and gave me the receipt.
Los juguetes de madera cuestan más que los juguetes de plástico. {Det,Noun,Prep,Noun,Vb,Adv,Conj,Det,Noun,Prep,Noun} # Wooden toys cost more than plastic toys.
Vamos a vender nuestro coche viejo porque gasta mucha gasolina. {Vb,Prep,Vb,Poss,Noun,Adj,Conj,Vb,Det,Noun} # We are going to sell our old car because it uses a lot of petrol.
El anillo de oro que vimos ayer costaba una fortuna. {Det,Noun,Prep,Noun,Noun,Vb,Date,Vb,Det,Noun} # The gold ring that we saw yesterday cost a fortune.
Ella guarda sus ahorros en una cuenta del banco. {Noun,Vb,Poss,Noun,Prep,Det,Noun,Prep,Det,Noun} # She keeps her savings in a bank account.
Si compras dos camisetas, recibes un pañuelo gratis. {Condition,Vb,Val,Noun,Vb,Det,Noun,Adj} # If you buy two T-shirts, you get a free scarf.
El librero envolvió la novela en papel de regalo. {Det,Noun,Vb,Det,Noun,Prep,Noun,Prep,Noun} # The bookseller wrapped the novel in gift paper.
Mi hermana gastó todo su sueldo en ropa y maquillaje. {Poss,Noun,Vb,Det,Poss,Noun,Prep,Noun,Conj,Noun} # My sister spent her whole salary on clothes and make-up.
La zapatería de la plaza cierra a las ocho. {Det,Noun,Prep,Det,Noun,Vb,Prep,Det,Val} # The shoe shop on the square closes at eight.
Encontramos una lámpara preciosa en una tienda de antigüedades. {Vb,Det,Noun,Adj,Prep,Det,Noun,Prep,Noun} # We found a lovely lamp in an antique shop.
El cliente enfadado pidió hablar con el encargado. {Det,Noun,Adj,Vb,Vb,Prep,Det,Noun} # The angry customer asked to speak to the manager.
Estos guantes de lana son suaves y muy calientes. {Det,Noun,Prep,Noun,Vb,Adj,Conj,Adv,Adj} # These woollen gloves are soft and very warm.
Tuvimos que pedir un préstamo para pagar la reforma. {Vb,Conj,Vb,Det,Noun,Prep,Vb,Det,Noun} # We had to take out a loan to pay for the renovation.

# family and people
Mi abuela cariñosa nos cuenta historias antiguas de su infancia. {Poss,Noun,Adj,Noun,Vb,Noun,Adj,Prep,Poss,Noun} # My loving grandmother tells us old stories from her childhood.
El bebé recién nacido duerme casi todo el día. {Det,Noun,Adv,Adj,Vb,Adv,Det,Det,Noun} # The newborn baby sleeps almost all day.
Mis primos mayores viven en un piso pequeño del centro. {Poss,Noun,Adj,Vb,Prep,Det,Noun,Adj,Prep,Det,Noun} # My older cousins live in a small flat downtown.
Ella está esperando a su novio en la puerta del cine. {Noun,Vb,Vb,Prep,Poss,Noun,Prep,Det,Noun,Prep,Det,Noun} # She is waiting for her boyfriend at the cinema door.
Nuestros padres celebraron su aniversario con una cena especial. {Poss,Noun,Vb,Poss,Noun,Prep,Det,Noun,Adj} # Our parents celebrated their anniversary with a special dinner.
El niño travieso escondió las gafas de su abuelo. {Det,Noun,Adj,Vb,Det,Noun,Prep,Poss,Noun} # The naughty boy hid his grandfather's glasses.
Mi cuñada simpática trabaja de enfermera en un hospital grande. {Poss,Noun,Adj,Vb,Prep,Noun,Prep,Det,Noun,Adj} # My friendly sister-in-law works as a nurse in a big hospital.
Los gemelos se parecen mucho, pero tienen caracteres distintos. {Det,Noun,Noun,Vb,Adv,Conj,Vb,Noun,Adj} # The twins look very alike, but they have different characters.
Voy a llamar a mi madrina para felicitarla. {Vb,Prep,Vb,Prep,Poss,Noun,Prep,Vb} # I am going to call my godmother to congratulate her.
Su marido es más alto que su hermano menor. {Poss,Noun,Vb,Adv,Adj,Conj,Poss,Noun,Adj} # Her husband is taller than his younger brother.
La familia entera se reunió alrededor de la mesa grande. {Det,Noun,Adj,Noun,Vb,Adv,Prep,Det,Noun,Adj} # The whole family gathered around the big table.
Mi sobrino pequeño aprendió a caminar la semana pasada. {Poss,Noun,Adj,Vb,Prep,Vb,Det,Noun,Adj} # My little nephew learned to walk last week.
Cuando éramos niños, jugábamos en la calle hasta tarde. {Conj,Vb,Noun,Vb,Prep,Det,Noun,Prep,Adv} # When we were children, we used to play in the street until late.
El hombre que vive enfrente es un músico famoso. {Det,Noun,Noun,Vb,Adv,Vb,Det,Noun,Adj} # The man who lives opposite is a famous musician.
Mis abuelos se casaron muy jóvenes en un pueblo pequeño. {Poss,Noun,Noun,Vb,Adv,Adj,Prep,Det,Noun,Adj} # My grandparents got married very young in a small village.
Ella cuida a su padre enfermo con mucho cariño. {Noun,Vb,Prep,Poss,Noun,Adj,Prep,Det,Noun} # She looks after her sick father with great affection.
Los invitados trajeron regalos bonitos para los novios. {Det,Noun,Vb,Noun,Adj,Prep,Det,Noun} # The guests brought nice presents for the bride and groom.
Mi mejor amiga se mudó a otra ciudad el mes pasado. {Poss,Adj,Noun,Noun,Vb,Prep,Det,Noun,Det,Noun,Adj} # My best friend moved to another city last month.
El anciano amable saluda a todos los vecinos del barrio. {Det,Noun,Adj,Vb,Prep,Det,Det,Noun,Prep,Det,Noun} # The kind old man greets all the neighbours in the area.
Tengo tres hermanas mayores y un hermano pequeño. {Vb,Val,Noun,Adj,Conj,Det,Noun,Adj} # I have three older sisters and a little brother.
Su hija estudia medicina porque quiere ayudar a la gente. {Poss,Noun,Vb,Noun,Conj,Vb,Vb,Prep,Det,Noun} # Their daughter studies medicine because she wants to help people.
Los niños abrazaron a su tía cuando llegó de viaje. {Det,Noun,Vb,Prep,Poss,Noun,Conj,Vb,Prep,Noun} # The children hugged their aunt when she got back from her trip.
Mi suegro arregla relojes antiguos en su taller pequeño. {Poss,Noun,Vb,Noun,Adj,Prep,Poss,Noun,Adj} # My father-in-law repairs old clocks in his small workshop.
La joven pareja acaba de comprar su propia casa. {Det,Adj,Noun,Vb,Prep,Vb,Poss,Adj,Noun} # The young couple has just bought their own house.
Nos gusta pasar las tardes de domingo con nuestros nietos. {Noun,Vb,Vb,Det,Noun,Prep,Date,Prep,Poss,Noun} # We like to spend Sunday afternoons with our grandchildren.

# around town and leisure
El ayuntamiento construyó un parque infantil detrás de la biblioteca. {Det,Noun,Vb,Det,Noun,Adj,Adv,Prep,Det,Noun} # The town council built a playground behind the library.
Los jóvenes del barrio juegan al baloncesto cada tarde. {Det,Noun,Prep,Det,Noun,Vb,Prep,Det,Noun,Det,Noun} # The young people of the neighbourhood play basketball every afternoon.
Fuimos al teatro para ver una comedia muy divertida. {Vb,Prep,Det,Noun,Prep,Vb,Det,Noun,Adv,Adj} # We went to the theatre to see a very funny comedy.
La orquesta municipal tocó una melodía suave en la plaza. {Det,Noun,Adj,Vb,Det,Noun,Adj,Prep,Det,Noun} # The municipal orchestra played a gentle melody in the square.
Mi equipo favorito perdió el partido en el último minuto. {Poss,Noun,Adj,Vb,Det,Noun,Prep,Det,Adj,Noun} # My favourite team lost the match in the last minute.
Ella pinta cuadros pequeños con colores vivos y alegres. {Noun,Vb,Noun,Adj,Prep,Noun,Adj,Conj,Adj} # She paints small pictures in bright, cheerful colours.
El cine antiguo de la avenida proyecta películas clásicas. {Det,Noun,Adj,Prep,Det,Noun,Vb,Noun,Adj} # The old cinema on the avenue shows classic films.
Estamos aprendiendo a bailar salsa en una academia nueva. {Vb,Vb,Prep,Vb,Noun,Prep,Det,Noun,Adj} # We are learning to dance salsa at a new academy.
Los pescadores salieron temprano en sus barcas pequeñas. {Det,Noun,Vb,Adv,Prep,Poss,Noun,Adj} # The fishermen set out early in their small boats.
Mi abuelo juega al ajedrez con sus amigos en el parque. {Poss,Noun,Vb,Prep,Det,Noun,Prep,Poss,Noun,Prep,Det,Noun} # My grandfather plays chess with his friends in the park.
La calle principal estaba llena de gente durante las fiestas. {Det,Noun,Adj,Vb,Adj,Prep,Noun,Prep,Det,Noun} # The main street was full of people during the festivities.
Vamos a nadar en la piscina cubierta porque hace frío. {Vb,Prep,Vb,Prep,Det,Noun,Adj,Conj,Vb,Noun} # We are going to swim in the indoor pool because it is cold.
El museo de arte moderno abre gratis los domingos. {Det,Noun,Prep,Noun,Adj,Vb,Adv,Det,Date} # The modern art museum opens for free on Sundays.
Los niños montaron en bicicleta por un carril ancho y seguro. {Det,Noun,Vb,Prep,Noun,Prep,Det,Noun,Adj,Conj,Adj} # The children rode their bikes along a wide, safe lane.
He leído tres novelas policíacas durante las vacaciones. {Vb,Vb,Val,Noun,Adj,Prep,Det,Noun} # I have read three crime novels during the holidays.
La panadería que está cerca de la iglesia vende pasteles deliciosos. {Det,Noun,Noun,Vb,Adv,Prep,Det,Noun,Vb,Noun,Adj} # The bakery that is near the church sells delicious cakes.
Ella toca la guitarra y canta canciones tradicionales. {Noun,Vb,Det,Noun,Conj,Vb,Noun,Adj} # She plays the guitar and sings traditional songs.
El estadio nuevo tiene asientos cómodos para muchos aficionados. {Det,Noun,Adj,Vb,Noun,Adj,Prep,Det,Noun} # The new stadium has comfortable seats for many fans.
Paseamos tranquilamente por el casco antiguo de la ciudad. {Vb,Adv,Prep,Det,Noun,Adj,Prep,Det,Noun} # We strolled calmly through the old quarter of the city.
Los domingos por la tarde vemos una película en casa. {Det,Date,Prep,Det,Noun,Vb,Det,Noun,Prep,Noun} # On Sunday afternoons we watch a film at home.
El fotógrafo sacó retratos preciosos de la boda. {Det,Noun,Vb,Noun,Adj,Prep,Det,Noun} # The photographer took lovely portraits of the wedding.
Mi hermana corre diez kilómetros cada sábado por la mañana. {Poss,Noun,Vb,Val,Noun,Det,Date,Prep,Det,Noun} # My sister runs ten kilometres every Saturday morning.
La fuente antigua de la plaza está rodeada de palomas. {Det,Noun,Adj,Prep,Det,Noun,Vb,Adj,Prep,Noun} # The old fountain in the square is surrounded by pigeons.
Queremos escalar una montaña alta el próximo verano. {Vb,Vb,Det,Noun,Adj,Det,Adj,Noun} # We want to climb a high mountain next summer.
El mercado cubierto huele a especias y pescado fresco. {Det,Noun,Adj,Vb,Prep,Noun,Conj,Noun,Adj} # The covered market smells of spices and fresh fish.
`

test('tagger-spec:', function (t) {
  nlp.assertSpec(t, spec, here)
  t.end()
})
