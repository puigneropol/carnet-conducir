// Contenido del Permiso B (DGT, normas vigentes en 2026).
// Teoría: [título, explicación, truco]. Pregunta: [enunciado, [opciones], índice correcta, por qué].
const TEMAS = [
{ id: "permiso", ico: "🪪", t: "Permiso, puntos y papeles", teoria: [
  ["Qué conduces con el B", "Turismos de hasta 3.500 kg y 9 plazas como máximo (conductor incluido). Puedes llevar un remolque ligero de hasta 750 kg, o uno mayor si el conjunto no pasa de 3.500 kg.", "B = 3.500 kg y 9 plazas. Remolque: 750 kg."],
  ["Motos con el B", "Con 3 años de antigüedad en el B puedes llevar motos de hasta 125 cc y 11 kW en España.", "3 años · 125 cc."],
  ["Puntos", "Empiezas con 8 puntos. Si en 2 años no pierdes ninguno, pasas a 12. Con buena conducta puedes llegar a 15. Con 0 puntos pierdes el permiso.", "Novato 8 → 12 a los 2 años sin multas."],
  ["Conductor novel", "Durante el primer año debes llevar la placa «L» detrás. Durante 2 años tu tasa de alcohol máxima es más baja (0,15 mg/l en aire).", "L un año. Alcohol reducido dos años."],
  ["Papeles", "Debes llevar el permiso de conducción y la documentación del vehículo (permiso de circulación y tarjeta ITV). Vale llevarlos en la app miDGT. El seguro es obligatorio, pero no hace falta llevar el recibo.", "Permiso + papeles del coche, en papel o en miDGT."],
  ["Validez e ITV", "El permiso B se renueva cada 10 años hasta los 65; después, cada 5. Un turismo particular pasa la primera ITV a los 4 años, después cada 2 años y, a partir de los 10, cada año.", "ITV: 4 → cada 2 → a los 10, anual."]
], q: [
  ["¿Cuántos puntos tiene un conductor que acaba de obtener su primer permiso?", ["8", "12", "15"], 0, "Los noveles empiezan con 8 puntos y pasan a 12 si en 2 años no pierden ninguno."],
  ["¿Qué masa máxima autorizada puede tener un turismo para conducirlo con el permiso B?", ["3.500 kg", "4.250 kg", "2.500 kg"], 0, "El permiso B cubre vehículos de hasta 3.500 kg de MMA."],
  ["¿Cuántas plazas, como máximo, puede tener un vehículo conducido con el permiso B?", ["9, incluido el conductor", "9, sin contar al conductor", "7, incluido el conductor"], 0, "Hasta 9 plazas contando la del conductor."],
  ["Con el permiso B, ¿qué remolque puedes llevar siempre?", ["Uno de hasta 750 kg de MMA", "Uno de hasta 1.500 kg de MMA", "Ninguno, necesitas el permiso BE"], 0, "Remolque ligero de hasta 750 kg; uno mayor solo si el conjunto no supera 3.500 kg."],
  ["¿Durante cuánto tiempo debe llevar la placa «L» un conductor novel?", ["El primer año", "Los dos primeros años", "Los seis primeros meses"], 0, "La «L» es obligatoria durante el primer año."],
  ["¿Cada cuánto se renueva el permiso B de una persona de 40 años?", ["Cada 10 años", "Cada 5 años", "Cada 2 años"], 0, "Cada 10 años hasta los 65; después, cada 5."],
  ["¿Es obligatorio llevar en el coche el recibo del seguro?", ["No, pero el vehículo debe estar asegurado", "Sí, siempre en papel", "Solo en viajes al extranjero"], 0, "El seguro se comprueba en el registro (FIVA). No hace falta llevar el recibo."],
  ["¿Puedes llevar el permiso de conducción en el móvil?", ["Sí, con la app oficial miDGT", "No, solo vale el documento físico", "Sí, con una foto del permiso"], 0, "La app miDGT tiene la misma validez. Una foto no vale."],
  ["Un turismo particular nuevo, ¿cuándo pasa su primera ITV?", ["A los 4 años", "Al año", "A los 2 años"], 0, "Primera ITV a los 4 años, luego cada 2 y desde los 10 años, cada año."],
  ["Un turismo particular con 12 años de antigüedad, ¿cada cuánto pasa la ITV?", ["Cada año", "Cada 2 años", "Cada 4 años"], 0, "A partir de los 10 años, la ITV es anual."],
  ["¿Qué ocurre si te quedas con 0 puntos?", ["Pierdes la vigencia del permiso", "Te ponen una multa de 200 €", "Vuelves a tener 8 puntos"], 0, "Con 0 puntos el permiso pierde su vigencia y tendrás que hacer un curso y un examen."],
  ["Con el permiso B, ¿qué motos puedes llevar tras 3 años de antigüedad?", ["Hasta 125 cc y 11 kW", "Cualquier moto", "Hasta 250 cc"], 0, "Tras 3 años con el B, motos de hasta 125 cc y 11 kW, solo en España."],
  ["¿Cuál es el máximo de puntos que puede llegar a tener un conductor?", ["15", "12", "20"], 0, "Con buena conducta mantenida se puede llegar a 15 puntos."]
]},
{ id: "velocidad", ico: "⏱️", t: "Velocidad", teoria: [
  ["Autopista y autovía", "Turismos y motos: máximo 120 km/h. Mínimo: 60 km/h (la mitad de la genérica).", "120 arriba, 60 abajo."],
  ["Carretera convencional", "Turismos y motos: 90 km/h. Ya no se pueden superar 20 km/h para adelantar (se eliminó en 2022).", "Convencional = 90, sin excepción al adelantar."],
  ["Ciudad", "20 km/h en calles con calzada y acera al mismo nivel. 30 km/h en calles de un carril por sentido. 50 km/h en calles de dos o más carriles por sentido.", "20 – 30 – 50: plataforma única, un carril, dos carriles."],
  ["Adaptar la velocidad", "El límite es el máximo, no la recomendación. Debes ir más despacio con lluvia, niebla, poca visibilidad, cerca de colegios, con peatones o en estrechamientos.", "Puedes ir a 50 en un 90 y ser lo correcto."],
  ["Cuándo es delito", "Superar en más de 60 km/h el límite en ciudad o en más de 80 km/h fuera de ciudad es delito (cárcel, multa o trabajos comunitarios).", "+60 en ciudad, +80 en carretera = juzgado."]
], q: [
  ["¿Cuál es la velocidad máxima de un turismo en autopista?", ["120 km/h", "130 km/h", "100 km/h"], 0, "120 km/h en autopistas y autovías para turismos y motos."],
  ["¿Cuál es la velocidad máxima de un turismo en una carretera convencional?", ["90 km/h", "100 km/h", "80 km/h"], 0, "Desde 2019 el máximo en convencionales es 90 km/h."],
  ["En una calle con un solo carril por sentido, ¿a qué velocidad máxima puedes circular?", ["30 km/h", "50 km/h", "40 km/h"], 0, "Calles de un carril por sentido: 30 km/h."],
  ["En una calle donde la acera y la calzada están al mismo nivel, ¿cuál es el límite?", ["20 km/h", "30 km/h", "10 km/h"], 0, "Plataforma única: 20 km/h."],
  ["En una avenida con dos carriles por sentido, ¿cuál es el límite genérico?", ["50 km/h", "30 km/h", "60 km/h"], 0, "Dos o más carriles por sentido: 50 km/h."],
  ["¿Cuál es la velocidad mínima en autopista para un turismo?", ["60 km/h", "40 km/h", "80 km/h"], 0, "No se puede circular por debajo de la mitad de la genérica: 60 km/h."],
  ["Para adelantar en una carretera convencional, ¿puedes superar el límite en 20 km/h?", ["No, esa excepción ya no existe", "Sí, siempre", "Sí, solo a turismos"], 0, "Se eliminó en marzo de 2022."],
  ["¿A partir de qué exceso es delito circular en una autovía limitada a 120?", ["A más de 200 km/h (80 por encima)", "A más de 160 km/h", "A más de 180 km/h"], 0, "Fuera de poblado es delito superar el límite en más de 80 km/h."],
  ["¿A partir de qué velocidad es delito en una calle limitada a 50 km/h?", ["A más de 110 km/h", "A más de 90 km/h", "A más de 130 km/h"], 0, "En vía urbana es delito superar el límite en más de 60 km/h."],
  ["Llueve con fuerza en una carretera limitada a 90. ¿Qué haces?", ["Reducir la velocidad aunque el límite sea 90", "Ir a 90, que es lo permitido", "Ir a 70, que es lo obligatorio con lluvia"], 0, "Debes adaptar la velocidad a las condiciones; no hay una cifra fija para la lluvia."],
  ["La velocidad máxima de una señal, ¿qué indica?", ["El máximo permitido, no la velocidad recomendada", "La velocidad a la que hay que ir", "Una recomendación"], 0, "El límite es un techo; puedes y a veces debes ir más despacio."],
  ["En una travesía (carretera que atraviesa un pueblo) sin señal específica, ¿qué límite rige?", ["El de vía urbana", "90 km/h", "70 km/h"], 0, "Una travesía es vía urbana: se aplican los límites urbanos."]
]},
{ id: "senales", ico: "🚦", t: "Señales", teoria: [
  ["Orden de prioridad", "1) Agentes. 2) Señales circunstanciales (conos, obras, paneles variables). 3) Semáforos. 4) Señales verticales. 5) Marcas viales en el suelo.", "Agente > obras > semáforo > señal > pintura."],
  ["Formas", "Triángulo con borde rojo: peligro. Círculo con borde rojo: prohibición. Círculo azul: obligación. Cuadrado o rectángulo azul: información.", "Triángulo avisa, rojo prohíbe, azul obliga."],
  ["STOP y Ceda el paso", "STOP (octógono rojo): detenerte siempre en la línea, aunque no venga nadie. Ceda el paso (triángulo invertido): solo frenas si viene alguien.", "STOP = parar sí o sí."],
  ["Semáforos", "Rojo: no pasar. Ámbar fijo: detenerte, salvo que no puedas hacerlo con seguridad. Ámbar intermitente: pasar con precaución y cediendo el paso. Rojo intermitente (pasos a nivel, puentes): prohibido pasar.", "Ámbar fijo = para si puedes."],
  ["Agentes", "Brazo levantado: detenerse todos los que se acercan. Brazos extendidos en cruz: detenerse los que vienen de frente y por detrás del agente.", "Brazo arriba = todos quietos."],
  ["Marcas viales", "Línea continua: no se puede pisar ni cruzar. Discontinua: sí. Línea de detención continua: obliga a parar (STOP). Línea discontinua transversal: ceda el paso.", "Continua = muro pintado."]
], q: [
  ["Un agente te indica que pases, pero el semáforo está en rojo. ¿Qué haces?", ["Pasar, obedeciendo al agente", "Esperar al verde", "Parar y luego pasar"], 0, "Las indicaciones de los agentes prevalecen sobre todo lo demás."],
  ["Hay obras con conos que marcan un desvío y la línea del suelo indica otra cosa. ¿Qué sigues?", ["Los conos y la señalización de obras", "Las marcas del suelo", "Lo que prefieras"], 0, "La señalización circunstancial prevalece sobre semáforos, señales y marcas."],
  ["¿Qué indica una señal triangular con borde rojo?", ["Peligro", "Prohibición", "Obligación"], 0, "Los triángulos con borde rojo avisan de un peligro."],
  ["¿Qué indica una señal circular con fondo azul?", ["Obligación", "Prohibición", "Peligro"], 0, "Los círculos azules obligan a algo (dirección, velocidad mínima…)."],
  ["Ante una señal de STOP en la que no viene nadie, ¿debes detenerte?", ["Sí, siempre", "No, si la visibilidad es buena", "Solo de noche"], 0, "El STOP obliga a detenerse siempre."],
  ["Un semáforo cambia a ámbar fijo cuando estás tan cerca que no puedes frenar con seguridad. ¿Qué haces?", ["Pasar con precaución", "Frenar en seco", "Acelerar para pasar rápido"], 0, "El ámbar obliga a parar, salvo que no puedas hacerlo con seguridad."],
  ["¿Qué significa un semáforo en ámbar intermitente?", ["Pasar con precaución, cediendo el paso", "Prohibido pasar", "Que se va a poner verde"], 0, "Ámbar intermitente: precaución y ceder el paso."],
  ["Un agente levanta el brazo verticalmente. ¿Qué significa?", ["Deben detenerse todos los que se aproximan", "Solo deben parar los de frente", "Que aceleres"], 0, "Brazo en alto: atención, alto para todos los que se acercan."],
  ["Un agente tiene los brazos extendidos en cruz y te acercas por su frente. ¿Qué haces?", ["Detenerte", "Pasar", "Girar a la derecha"], 0, "Paran quienes llegan de frente o por detrás del agente."],
  ["¿Puedes pisar una línea longitudinal continua para adelantar?", ["No", "Sí, si no viene nadie", "Sí, si el adelantado va muy lento"], 0, "La línea continua no se puede cruzar ni pisar (salvo excepciones como adelantar ciclistas con visibilidad)."],
  ["Una línea transversal discontinua en el suelo indica…", ["Ceda el paso", "STOP", "Paso de peatones"], 0, "Discontinua transversal = ceda el paso; continua = STOP."],
  ["¿Qué forma tiene la señal de STOP?", ["Octogonal", "Triangular", "Circular"], 0, "Es la única señal octogonal: se reconoce incluso por detrás."],
  ["Un semáforo en rojo intermitente en un paso a nivel significa…", ["Prohibido pasar", "Pasar con precaución", "Que el tren ya ha pasado"], 0, "Rojo intermitente en pasos a nivel o puentes móviles: prohibido pasar."],
  ["¿Qué prevalece, un semáforo o una señal vertical de STOP en el mismo cruce?", ["El semáforo", "La señal de STOP", "Ninguno"], 0, "Los semáforos prevalecen sobre las señales verticales. Si el semáforo se apaga, rige el STOP."]
]},
{ id: "prioridad", ico: "↔️", t: "Prioridad y glorietas", teoria: [
  ["Cruce sin señales", "Tiene preferencia quien viene por tu derecha. Excepciones: los vehículos que ya están en una glorieta, los que circulan por vía asfaltada frente a una sin asfaltar y los que van sobre raíles.", "Sin señales: la derecha manda."],
  ["Glorietas", "Tienen preferencia los que ya circulan por dentro. Para salir, colócate con tiempo en el carril de la derecha e indica con el intermitente.", "Dentro manda. Sales desde la derecha."],
  ["Peatones", "Tienen prioridad en pasos de peatones, y también cuando giras para entrar en otra calle y ellos están cruzando aunque no haya paso.", "Al girar, el peatón que cruza pasa primero."],
  ["Ciclistas", "Tienen prioridad cuando circulan por su carril bici o arcén y tú giras cruzando su trayectoria, y cuando van en grupo y el primero ya ha entrado en el cruce.", "Grupo de ciclistas = un solo vehículo."],
  ["Vehículos prioritarios", "Ambulancias, bomberos y policía con luz azul y sirena tienen preferencia. Facilítales el paso apartándote a la derecha o parando si hace falta.", "Luz + sirena: apártate a la derecha."],
  ["Estrechamientos", "Si hay señal, tiene prioridad quien ella indica. Si no, pasa primero quien haya entrado antes. En pendiente, tiene prioridad el que sube (salvo que haya apartadero en su lado).", "En cuesta pasa el que sube."]
], q: [
  ["En un cruce sin señalizar, ¿quién tiene preferencia?", ["El que viene por la derecha", "El que viene por la izquierda", "El que va más rápido"], 0, "Sin señales, preferencia del que se aproxima por la derecha."],
  ["Vas a entrar en una glorieta y un coche circula por dentro, por tu izquierda. ¿Quién pasa primero?", ["El que ya está dentro", "Tú, porque vienes por su derecha", "El que vaya más rápido"], 0, "En glorietas tienen preferencia los que ya están circulando dentro."],
  ["¿Desde qué carril debes salir de una glorieta?", ["Desde el carril de la derecha", "Desde cualquiera", "Desde el de la izquierda"], 0, "Colócate en el carril exterior antes de llegar a la salida."],
  ["Giras a la derecha y un peatón cruza la calle a la que vas a entrar, sin paso de peatones. ¿Quién pasa?", ["El peatón", "Tú", "Quien llegue primero"], 0, "Al girar, los peatones que cruzan la calzada tienen prioridad."],
  ["Giras a la derecha y un ciclista circula recto por el carril bici que vas a cruzar. ¿Quién pasa?", ["El ciclista", "Tú", "Quien vaya más rápido"], 0, "El ciclista por su carril tiene prioridad cuando cruzas su trayectoria."],
  ["Un grupo de ciclistas entra en un cruce y el primero ya ha pasado. ¿Qué haces?", ["Esperar a que pase todo el grupo", "Pasar entre ellos", "Pitar para que paren"], 0, "El grupo se considera una única unidad a efectos de prioridad."],
  ["Oyes la sirena de una ambulancia con luces azules detrás de ti. ¿Qué haces?", ["Facilitar el paso apartándote a la derecha", "Acelerar para ir delante", "Frenar en seco en tu carril"], 0, "Facilita el paso, sin maniobras bruscas; detente si es necesario."],
  ["En un estrechamiento sin señalizar en una pendiente, ¿quién tiene preferencia?", ["El que sube", "El que baja", "El más grande"], 0, "En tramos de gran pendiente tiene preferencia el que sube."],
  ["En un estrechamiento sin señal y en llano, ¿quién pasa primero?", ["El que haya entrado antes", "El que viene por la derecha", "El que va más rápido"], 0, "Sin señal, pasa quien entró primero en el estrechamiento."],
  ["Sales de un camino de tierra a una carretera asfaltada. ¿Quién tiene preferencia?", ["Los de la carretera asfaltada", "Tú, si vienes por la derecha", "Nadie"], 0, "Los vehículos por vía pavimentada tienen preferencia sobre los de vía sin pavimentar."],
  ["Un peatón espera junto a un paso de peatones sin semáforo. ¿Qué haces?", ["Detenerte y dejarle cruzar", "Pasar, porque aún no ha pisado la calzada", "Pitar para avisarle"], 0, "Debes facilitarle el paso: tiene prioridad en el paso de peatones."],
  ["Sales de un garaje a la calle. ¿Quién tiene prioridad?", ["Los que circulan por la calle", "Tú, si vienes por la derecha", "Quien llegue primero"], 0, "Al salir de un garaje o propiedad privada cedes el paso a todos."]
]},
{ id: "adelantar", ico: "⏩", t: "Adelantamientos", teoria: [
  ["Por dónde", "Se adelanta por la izquierda. Por la derecha, solo si el de delante va a girar a la izquierda y lo ha indicado, o en ciudad con varios carriles, o en atascos de carriles paralelos.", "Izquierda, salvo que el otro gire a la izquierda."],
  ["Cuándo no", "Prohibido en curvas y cambios de rasante sin visibilidad, en pasos de peatones, en intersecciones (con excepciones), en pasos a nivel y en túneles con un solo carril por sentido.", "Si no ves, no adelantas."],
  ["Ciclistas", "Deja al menos 1,5 m de separación lateral. Puedes invadir el sentido contrario aunque haya línea continua si tienes visibilidad. Si hay más de un carril en tu sentido, cambia por completo de carril.", "1,5 m, aunque pises la continua."],
  ["Si te adelantan", "Ciñe a la derecha y no aumentes la velocidad. Si el que adelanta tiene problemas, facilita la maniobra.", "Te adelantan: no aceleres."],
  ["La maniobra", "Mira retrovisores, indica con el intermitente, adelanta sin entorpecer y vuelve a tu carril cuando veas al adelantado en el retrovisor interior.", "Vuelves cuando lo ves en el espejo de dentro."]
], q: [
  ["¿Por qué lado se adelanta normalmente?", ["Por la izquierda", "Por la derecha", "Por cualquiera"], 0, "La regla general es adelantar por la izquierda."],
  ["El coche de delante señala que gira a la izquierda y se coloca a ese lado. ¿Puedes adelantarlo por la derecha?", ["Sí", "No, nunca", "Solo en autopista"], 0, "Es una de las excepciones permitidas."],
  ["¿Qué separación lateral mínima debes dejar al adelantar a un ciclista?", ["1,5 metros", "1 metro", "50 centímetros"], 0, "Mínimo 1,5 m al adelantar a ciclistas o ciclomotores."],
  ["Para adelantar a un ciclista con línea continua y buena visibilidad, ¿puedes invadir el carril contrario?", ["Sí, si no hay peligro", "No, nunca", "Solo si el ciclista te lo indica"], 0, "Se permite para dejar 1,5 m de separación cuando hay visibilidad."],
  ["Te están adelantando. ¿Qué debes hacer?", ["Ceñirte a la derecha sin aumentar la velocidad", "Acelerar para que acabe antes", "Frenar bruscamente"], 0, "No aceleres y facilita la maniobra."],
  ["¿Está permitido adelantar en un cambio de rasante sin visibilidad?", ["No", "Sí, si vas rápido", "Sí, si tocas el claxon"], 0, "Prohibido en curvas y cambios de rasante de visibilidad reducida."],
  ["¿Puedes adelantar justo en un paso de peatones?", ["No", "Sí, si no hay peatones", "Sí, en ciudad"], 0, "Está prohibido adelantar en pasos de peatones señalizados."],
  ["¿Cuándo vuelves a tu carril tras adelantar?", ["Cuando ves al adelantado en el retrovisor interior", "En cuanto lo rebasas", "Cuando él te ráfaguee"], 0, "Así sabes que hay distancia suficiente."],
  ["En un túnel con un solo carril por sentido, ¿puedes adelantar?", ["No", "Sí, con precaución", "Sí, si la línea es discontinua y hay visibilidad"], 0, "Prohibido en túneles con un solo carril por sentido."],
  ["En una autovía con dos carriles, adelantas a un ciclista que va por el arcén. ¿Qué haces?", ["Cambiar por completo al carril izquierdo", "Pasar pegado a la línea del arcén", "Tocar el claxon y pasar"], 0, "Con más de un carril por sentido debes cambiar de carril completamente."],
  ["Antes de iniciar un adelantamiento debes asegurarte de…", ["Que nadie te está adelantando a ti", "Que el de delante te deja pasar", "Que vas al límite de velocidad"], 0, "No puedes empezar a adelantar si alguien detrás ya ha iniciado un adelantamiento."]
]},
{ id: "maniobras", ico: "🅿️", t: "Maniobras, parada y aparcar", teoria: [
  ["Antes de cualquier maniobra", "Retrovisores, ángulo muerto, intermitente con antelación y ejecutar. Apaga el intermitente al acabar.", "Mirar – señalizar – maniobrar."],
  ["Marcha atrás", "Solo como maniobra complementaria, como máximo 15 metros y sin cruzar intersecciones. Prohibida en autopistas y autovías.", "Atrás: máx. 15 m."],
  ["Cambio de sentido", "Elige un lugar donde no estorbes ni pongas en peligro. Prohibido en curvas y rasantes sin visibilidad, túneles, pasos a nivel y autopistas.", "Si no ves, no giras."],
  ["Parar y estacionar", "Parada: inmovilización de menos de 2 minutos sin que el conductor abandone el vehículo. Más tiempo o salir del coche: es estacionamiento.", "Parada = menos de 2 min y tú dentro."],
  ["Dónde no", "Prohibido estacionar en doble fila, pasos de peatones, carriles bus, curvas sin visibilidad, vados, sobre la acera y en paradas de transporte público.", "Doble fila: nunca, ni un minuto."]
], q: [
  ["¿Cuál es la distancia máxima que puedes recorrer marcha atrás?", ["15 metros", "50 metros", "5 metros"], 0, "Como máximo 15 m y sin invadir un cruce."],
  ["¿Está permitido circular marcha atrás en una autovía si te has pasado la salida?", ["No, sigue a la siguiente salida", "Sí, por el arcén", "Sí, con las luces de emergencia"], 0, "Prohibido en autopistas y autovías: continúa hasta la siguiente salida."],
  ["Te detienes 1 minuto para que baje un pasajero, sin salir del coche. ¿Qué es?", ["Una parada", "Un estacionamiento", "Una detención"], 0, "Menos de 2 minutos sin que el conductor salga = parada."],
  ["Paras 1 minuto pero sales del coche para entrar en una tienda. ¿Qué es?", ["Un estacionamiento", "Una parada", "Una detención"], 0, "Si el conductor abandona el vehículo ya es estacionamiento."],
  ["¿Está permitido parar en doble fila?", ["No", "Sí, menos de 2 minutos", "Sí, con los warning"], 0, "La doble fila está prohibida, también para parar."],
  ["¿Qué orden es correcto antes de cambiar de carril?", ["Mirar retrovisores, señalizar y cambiar", "Señalizar, cambiar y mirar", "Cambiar y luego señalizar"], 0, "Primero observar, luego avisar, luego maniobrar."],
  ["¿Dónde puedes hacer un cambio de sentido?", ["Donde no pongas en peligro ni entorpezcas a otros", "En cualquier curva", "En un túnel si no hay tráfico"], 0, "Prohibido donde falte visibilidad o en túneles y autopistas."],
  ["Al estacionar en una calle en pendiente hacia abajo, ¿cómo dejas las ruedas?", ["Giradas hacia el bordillo", "Rectas", "Giradas hacia la calzada"], 0, "Si el coche se suelta, el bordillo lo frena."],
  ["Al abrir la puerta del coche en la calle, ¿qué debes hacer?", ["Comprobar que no viene nadie, ciclistas incluidos", "Abrir rápido para molestar menos", "Nada especial"], 0, "Abrir sin mirar es una causa frecuente de accidentes con ciclistas. Truco: ábrela con la mano contraria."],
  ["¿Dónde está prohibido estacionar?", ["En un carril reservado al autobús", "En una zona azul pagando", "En un parking"], 0, "Los carriles bus y las paradas de transporte están prohibidos."],
  ["¿Qué es el ángulo muerto?", ["La zona que no ves por los retrovisores", "Un tipo de curva", "Una zona de aparcamiento"], 0, "Gira la cabeza para comprobarlo antes de cambiar de carril."]
]},
{ id: "luces", ico: "💡", t: "Luces y avisos", teoria: [
  ["Luces de cruce", "Las «cortas». Obligatorias de noche, en túneles y con poca visibilidad. Las motos las llevan encendidas siempre, también de día.", "Túnel = cortas, siempre."],
  ["Luces de carretera", "Las «largas». Fuera de ciudad, de noche, si no deslumbras. Cámbialas a cortas al cruzarte con alguien o al ir detrás de otro vehículo.", "Viene alguien = cortas."],
  ["Antiniebla", "Delantera: niebla, lluvia, nieve o humo, y en tramos estrechos con curvas. Trasera: solo con niebla densa, lluvia o nieve muy intensas. Apágala cuando mejore la visibilidad: deslumbra.", "Antiniebla trasera = solo cuando casi no se ve."],
  ["Si te deslumbran", "Reduce la velocidad y mira hacia el borde derecho de la calzada. No respondas con las largas.", "Deslumbrado: mira a la derecha."],
  ["Claxon", "En ciudad solo para evitar un accidente. Fuera de ciudad también para avisar de que vas a adelantar. Los warning (emergencia) se usan para señalar un vehículo inmovilizado o un peligro.", "Ciudad: claxon solo para evitar accidentes."],
  ["Baliza V-16", "Desde el 1 de enero de 2026 los triángulos ya no valen: es obligatoria la baliza V-16 conectada. Se coloca en el techo sin salir del coche. Si sales en vía interurbana, ponte el chaleco reflectante.", "2026: V-16 en el techo, adiós triángulos."]
], q: [
  ["¿Qué luces son obligatorias en un túnel de día?", ["Las de cruce", "Las de posición", "Ninguna si está iluminado"], 0, "En túneles son obligatorias las luces de cruce."],
  ["Circulas de noche con las largas y se acerca un coche de frente. ¿Qué haces?", ["Poner las de cruce", "Mantener las largas", "Apagar todas las luces"], 0, "Cámbialas para no deslumbrar."],
  ["¿Cuándo usas la luz antiniebla trasera?", ["Con niebla densa o lluvia o nieve muy intensas", "Siempre que llueva", "De noche en carretera"], 0, "Solo con condiciones muy desfavorables; si no, deslumbra."],
  ["Te deslumbra un coche de frente. ¿Dónde miras?", ["Al borde derecho de la calzada", "A sus faros", "Al centro de la carretera"], 0, "Mira a la derecha y reduce la velocidad."],
  ["En ciudad, ¿cuándo puedes usar el claxon?", ["Para evitar un accidente", "Para saludar", "Para avisar de que el semáforo está en verde"], 0, "En vía urbana solo para evitar un accidente."],
  ["¿Qué dispositivo debes usar desde 2026 para señalizar una avería en carretera?", ["La baliza V-16 conectada", "Dos triángulos", "Un triángulo"], 0, "Desde el 1/1/2026 la V-16 conectada sustituye a los triángulos."],
  ["¿Dónde se coloca la baliza V-16?", ["En el techo del vehículo", "50 metros detrás del coche", "En el arcén delante del coche"], 0, "Se pone en el techo, sin necesidad de salir y caminar por la vía."],
  ["Bajas del coche por una avería en una carretera. ¿Qué es obligatorio?", ["Llevar puesto el chaleco reflectante", "Llevar casco", "Nada"], 0, "El chaleco es obligatorio al salir en vía interurbana."],
  ["¿Las motos deben llevar luces de día?", ["Sí, la de cruce siempre", "Solo en carretera", "No"], 0, "Las motocicletas circulan siempre con luz de cruce."],
  ["Vas detrás de otro coche de noche en carretera. ¿Qué luces llevas?", ["Las de cruce", "Las de carretera", "Las antiniebla traseras"], 0, "Las largas deslumbrarían al de delante por los retrovisores."],
  ["¿Cuándo debes encender las luces de emergencia (warning)?", ["Si tu vehículo está inmovilizado en la calzada o arcén", "Para aparcar en doble fila", "Cuando llueve"], 0, "Sirven para advertir de un vehículo detenido o un peligro."]
]},
{ id: "autopista", ico: "🛣️", t: "Autopistas y autovías", teoria: [
  ["Entrar", "Usa el carril de aceleración para alcanzar la velocidad del tráfico, señaliza y cede el paso a los que ya circulan. Si no hay hueco, espera al final del carril.", "Aceleras en tu carril; los de dentro mandan."],
  ["Circular", "Por el carril derecho; los otros son para adelantar. En ciudad, si hay varios carriles por sentido, puedes usar el que mejor convenga a tu destino.", "Derecha por defecto."],
  ["Salir", "Señaliza con antelación y reduce la velocidad en el carril de desaceleración, no antes. Si te pasas la salida, sigue hasta la siguiente.", "Frenas en el carril de salida."],
  ["Prohibido", "Marcha atrás, cambio de sentido, parar y estacionar (salvo emergencia), bicicletas en autopista, ciclomotores y patinetes.", "Autopista: solo hacia delante."],
  ["Conductor en sentido contrario", "Si ves un coche que viene de frente por tu calzada: reduce la velocidad, ciñe a la derecha y llama al 112.", "Kamikaze: derecha, despacio, 112."]
], q: [
  ["¿Para qué sirve el carril de aceleración?", ["Para alcanzar la velocidad del tráfico antes de incorporarte", "Para adelantar", "Para parar"], 0, "Te permite entrar a una velocidad similar a la de los demás."],
  ["Al incorporarte a una autovía, ¿quién tiene preferencia?", ["Los que ya circulan por ella", "Tú", "El que va más rápido"], 0, "Debes ceder el paso a los que circulan por la calzada."],
  ["¿Por qué carril circulas normalmente en una autovía con tres carriles?", ["Por el de la derecha", "Por el central", "Por el izquierdo"], 0, "Los demás carriles son para adelantar."],
  ["¿Dónde debes reducir la velocidad para salir de la autopista?", ["En el carril de desaceleración", "En el carril principal, antes de la salida", "En el arcén"], 0, "Frenar en el carril principal pone en peligro a los de detrás."],
  ["Te has pasado tu salida en la autopista. ¿Qué haces?", ["Seguir hasta la siguiente salida", "Parar en el arcén y volver marcha atrás", "Cruzar la mediana"], 0, "Nunca marcha atrás ni cambio de sentido en autopista."],
  ["¿Pueden circular bicicletas por una autovía?", ["Sí, por el arcén, si no está prohibido y el ciclista es mayor de 14 años", "No, nunca", "Sí, por cualquier carril"], 0, "En autovías sí (arcén, +14 años) salvo señal; en autopistas no."],
  ["¿Pueden circular patinetes eléctricos por autovía?", ["No", "Sí, por el arcén", "Sí, con casco"], 0, "Los vehículos de movilidad personal tienen prohibidas las vías interurbanas."],
  ["Ves un vehículo que circula en sentido contrario por tu calzada. ¿Qué haces?", ["Reducir la velocidad, ceñirte a la derecha y avisar al 112", "Hacer ráfagas y mantener el carril izquierdo", "Frenar en seco en tu carril"], 0, "El kamikaze suele ir por el carril que él cree el derecho: tu izquierdo."],
  ["¿Puedes parar en el arcén de una autopista para hablar por teléfono?", ["No, solo en caso de emergencia", "Sí, con los warning", "Sí, unos minutos"], 0, "Parar y estacionar están prohibidos salvo emergencia."],
  ["No hay hueco al final del carril de aceleración. ¿Qué haces?", ["Detenerte al final del carril y esperar", "Entrar de todas formas", "Ir por el arcén"], 0, "Si no puedes incorporarte con seguridad, espera."],
  ["¿Qué diferencia una autopista de una autovía?", ["La autopista no tiene accesos a propiedades colindantes", "La autovía tiene un límite de 100 km/h", "La autopista siempre es de peaje"], 0, "Ambas tienen el mismo límite; la autopista tiene requisitos de acceso más estrictos."]
]},
{ id: "alcohol", ico: "🍷", t: "Alcohol, drogas y fatiga", teoria: [
  ["Tasas máximas", "General: 0,5 g/l en sangre o 0,25 mg/l en aire espirado. Noveles (2 primeros años) y profesionales: 0,3 g/l en sangre o 0,15 mg/l en aire.", "Aire: 0,25 general · 0,15 novel."],
  ["Sanciones", "De 0,25 a 0,50 mg/l en aire: 500 € y 4 puntos. Más de 0,50: 1.000 € y 6 puntos. Más de 0,60 mg/l en aire es delito.", "0,60 en aire = juzgado."],
  ["Solo el tiempo", "El cuerpo elimina el alcohol lentamente. El café, la ducha fría o comer no reducen la tasa.", "Café no, solo tiempo."],
  ["Drogas", "Tolerancia cero: cualquier presencia de drogas en el organismo se sanciona con 1.000 € y 6 puntos.", "Drogas: cero."],
  ["Medicamentos", "Si la caja lleva el pictograma de un coche dentro de un triángulo rojo, puede afectar a la conducción. Lee el prospecto y consulta al médico.", "Cochecito en el envase = cuidado."],
  ["Fatiga y sueño", "Descansa cada 2 horas o 200 km. Bostezos, picor de ojos o cambios de postura son avisos. Si tienes sueño, para: la única solución es dormir.", "2 horas o 200 km."]
], q: [
  ["¿Cuál es la tasa máxima de alcohol en aire espirado de un conductor general?", ["0,25 mg/l", "0,50 mg/l", "0,15 mg/l"], 0, "General: 0,25 mg/l en aire (0,5 g/l en sangre)."],
  ["¿Y la de un conductor novel con menos de 2 años de permiso?", ["0,15 mg/l en aire", "0,25 mg/l en aire", "0,00 mg/l"], 0, "Noveles y profesionales: 0,15 mg/l en aire (0,3 g/l en sangre)."],
  ["¿Cuál es la tasa máxima de alcohol en sangre para un conductor general?", ["0,5 g/l", "0,3 g/l", "0,8 g/l"], 0, "0,5 g/l en sangre equivale a 0,25 mg/l en aire."],
  ["¿A partir de qué tasa en aire es delito conducir?", ["Más de 0,60 mg/l", "Más de 0,25 mg/l", "Más de 0,40 mg/l"], 0, "Superar 0,60 mg/l en aire (1,2 g/l en sangre) es delito."],
  ["¿Qué ayuda a eliminar el alcohol del cuerpo?", ["Solo el paso del tiempo", "Un café cargado", "Una ducha fría"], 0, "Ningún remedio acelera la eliminación."],
  ["Das positivo en drogas en un control. ¿Qué sanción te corresponde?", ["1.000 € y 6 puntos", "200 € y sin puntos", "500 € y 2 puntos"], 0, "Tolerancia cero: 1.000 € y 6 puntos."],
  ["Un medicamento lleva un pictograma de un coche dentro de un triángulo rojo. Significa que…", ["Puede afectar a la conducción", "Es seguro para conducir", "Está prohibido conducir durante un mes"], 0, "Consulta al médico o al farmacéutico antes de conducir."],
  ["¿Cada cuánto conviene descansar en un viaje largo?", ["Cada 2 horas o 200 km", "Cada 4 horas", "Solo cuando tengas sueño"], 0, "La DGT recomienda parar cada 2 horas o 200 km."],
  ["Empiezas a bostezar y a notar los ojos pesados al volante. ¿Qué haces?", ["Parar en un lugar seguro y descansar", "Abrir la ventanilla y seguir", "Subir el volumen de la música"], 0, "Las ventanillas y la música no evitan el microsueño."],
  ["¿Puedes negarte a hacer la prueba de alcoholemia?", ["No, negarse es delito", "Sí, si no has bebido", "Sí, pagando una multa leve"], 0, "Negarse a la prueba es un delito contra la seguridad vial."],
  ["El alcohol, ¿cómo afecta a la percepción del riesgo?", ["Hace que lo subestimes", "Te hace más prudente", "No le afecta"], 0, "Produce falsa sensación de seguridad y aumenta el tiempo de reacción."],
  ["Comer antes de beber alcohol…", ["Retrasa la absorción, pero no evita que te afecte", "Impide que el alcohol suba", "Reduce la tasa a cero"], 0, "Solo ralentiza el paso a la sangre."]
]},
{ id: "seguridad", ico: "🔒", t: "Cinturón, niños y móvil", teoria: [
  ["Cinturón", "Obligatorio para todos los ocupantes, delante y detrás, en ciudad y carretera. No llevarlo: 200 € y 4 puntos. También para embarazadas (la banda inferior bajo el vientre).", "Todos, siempre, también detrás."],
  ["Niños", "Los menores de 1,35 m deben ir en un sistema de retención infantil adecuado y, en general, en los asientos traseros. Si una silla a contramarcha va delante, desactiva el airbag.", "Menos de 1,35 m = silla y detrás."],
  ["Reposacabezas", "Su parte superior debe quedar a la altura de la parte superior de la cabeza. Evita lesiones en el cuello en un golpe por detrás.", "Reposacabezas alto, no en la nuca."],
  ["Móvil", "Sujetar el móvil con la mano mientras conduces: 200 € y 6 puntos. Solo se permite el manos libres sin auriculares ni cascos. Manipular el GPS en marcha también está prohibido.", "Móvil en la mano = 6 puntos."],
  ["Airbag", "Complementa al cinturón; sin cinturón el airbag puede lesionarte. Siéntate a una distancia adecuada del volante.", "Airbag sin cinturón = peligro."]
], q: [
  ["¿Es obligatorio el cinturón en los asientos traseros en ciudad?", ["Sí", "No", "Solo de noche"], 0, "Es obligatorio para todos los ocupantes y en todas las vías."],
  ["¿Qué sanción conlleva no llevar el cinturón?", ["200 € y 4 puntos", "100 € sin puntos", "500 € y 6 puntos"], 0, "Desde 2022 se retiran 4 puntos."],
  ["¿Por debajo de qué estatura un niño debe ir en sistema de retención infantil?", ["1,35 m", "1,50 m", "1,20 m"], 0, "Menores de 1,35 m: sistema de retención adecuado a su talla y peso."],
  ["Llevas una silla de bebé a contramarcha en el asiento delantero. ¿Qué debes hacer?", ["Desactivar el airbag del acompañante", "Nada", "Desactivar todos los airbags"], 0, "El airbag podría golpear la silla y causar lesiones graves."],
  ["¿A qué altura debe estar el reposacabezas?", ["Su parte superior a la altura de la parte superior de la cabeza", "A la altura del cuello", "Lo más bajo posible"], 0, "Así sujeta la cabeza en un impacto trasero."],
  ["¿Qué sanción supone conducir sujetando el móvil con la mano?", ["200 € y 6 puntos", "100 € y 2 puntos", "Solo una advertencia"], 0, "Es una de las infracciones más castigadas: 6 puntos."],
  ["¿Puedes hablar por teléfono con auriculares mientras conduces?", ["No", "Sí, si son inalámbricos", "Sí, solo uno"], 0, "Los auriculares están prohibidos. Solo manos libres sin auriculares."],
  ["Una mujer embarazada, ¿está obligada a usar el cinturón?", ["Sí, con la banda inferior por debajo del vientre", "No, está exenta", "Solo en carretera"], 0, "Bien colocado protege a la madre y al bebé."],
  ["¿Puedes programar el navegador mientras conduces?", ["No, hazlo con el coche detenido", "Sí, en recta", "Sí, a menos de 50 km/h"], 0, "Manipular dispositivos en marcha está prohibido."],
  ["El airbag, ¿sustituye al cinturón?", ["No, lo complementa", "Sí, en los asientos delanteros", "Sí, en ciudad"], 0, "Sin cinturón, el cuerpo se proyecta contra el airbag y puede lesionarse."],
  ["¿Quién es responsable de que un niño menor viaje con el cinturón o silla?", ["El conductor", "El propio niño", "Sus padres, aunque no conduzcan"], 0, "El conductor responde de los menores que transporta."]
]},
{ id: "accidente", ico: "🚑", t: "Accidentes y primeros auxilios", teoria: [
  ["P.A.S.", "Proteger, Avisar, Socorrer. Primero protege la zona (warning, V-16, chaleco), después avisa al 112 y luego ayuda.", "PAS: proteger → avisar → socorrer."],
  ["Qué decir al 112", "Lugar exacto (vía, kilómetro, sentido), número de heridos, su estado y si hay peligros (fuego, mercancías peligrosas).", "Dónde, cuántos, cómo."],
  ["No mover", "No muevas a un herido salvo peligro inminente (fuego, atropello). A un motorista no le quites el casco. No des comida ni bebida.", "Herido: quieto. Casco: puesto."],
  ["Hemorragias", "Presiona directamente la herida con un paño limpio. El torniquete solo como último recurso.", "Sangra → aprieta fuerte."],
  ["Obligación de auxilio", "Si estás implicado o presencias un accidente debes auxiliar. No hacerlo puede ser delito de omisión del deber de socorro.", "Ayudar es obligatorio."]
], q: [
  ["¿Qué significa P.A.S.?", ["Proteger, Avisar, Socorrer", "Parar, Ayudar, Salir", "Prevenir, Atender, Sanar"], 0, "Es el orden de actuación ante un accidente."],
  ["Llegas el primero a un accidente. ¿Qué haces antes de nada?", ["Proteger la zona para evitar otro accidente", "Sacar a los heridos de los coches", "Llamar a la familia"], 0, "Proteger es el primer paso."],
  ["¿A qué número llamas en caso de accidente?", ["112", "091", "010"], 0, "El 112 coordina todos los servicios de emergencia."],
  ["Un motorista herido está consciente con el casco puesto. ¿Se lo quitas?", ["No", "Sí, para que respire mejor", "Sí, si te lo pide"], 0, "Quitarlo puede agravar una lesión de columna."],
  ["¿Cuándo puedes mover a un herido?", ["Solo si hay un peligro inminente, como fuego", "Siempre, para ponerlo cómodo", "Cuando tenga frío"], 0, "Moverlo puede agravar lesiones."],
  ["Un herido te pide agua. ¿Qué haces?", ["No darle nada de beber", "Darle agua", "Darle algo con azúcar"], 0, "Podría necesitar cirugía o atragantarse."],
  ["Un herido sangra mucho por un brazo. ¿Qué haces primero?", ["Presionar directamente sobre la herida", "Hacer un torniquete", "Levantarle las piernas"], 0, "La compresión directa detiene la mayoría de hemorragias."],
  ["¿Qué información das al llamar al 112?", ["Lugar exacto, número de heridos y su estado", "Solo tu nombre", "La matrícula de los coches"], 0, "El lugar es lo más importante para que lleguen pronto."],
  ["Presencias un accidente con heridos y te vas sin ayudar. Puede ser…", ["Un delito de omisión del deber de socorro", "Solo una falta leve", "Nada, si no estabas implicado"], 0, "Hay obligación de auxiliar."],
  ["Un herido está inconsciente pero respira. ¿Cómo lo colocas si no sospechas lesión de columna?", ["En posición lateral de seguridad", "Boca arriba con la cabeza levantada", "Sentado"], 0, "Evita que se ahogue con su lengua o vómito."]
]},
{ id: "mecanica", ico: "🔧", t: "Coche, neumáticos y frenos", teoria: [
  ["Neumáticos", "Profundidad mínima del dibujo: 1,6 mm. Comprueba la presión en frío, al menos una vez al mes. Poca presión: más consumo, desgaste en los bordes y peor agarre.", "1,6 mm y presión en frío."],
  ["Testigos del cuadro", "Rojo: peligro, para cuanto antes. Ámbar: aviso, revisa pronto. Verde o azul: un sistema está funcionando.", "Rojo = para. Ámbar = revisa."],
  ["Frenos", "Con ABS, frena a fondo y mantén pisado: podrás seguir girando el volante. En bajadas largas usa el freno motor (marcha corta) para no calentar los frenos.", "ABS: pisa a fondo y gira."],
  ["Líquidos", "Comprueba el aceite con el motor parado y en llano. No abras el depósito del refrigerante con el motor caliente: puede quemarte.", "Refrigerante caliente: no tocar."],
  ["Aquaplaning", "Si las ruedas pierden contacto con el agua: no frenes de golpe, levanta el pie del acelerador y sujeta firme el volante.", "Aquaplaning: suelta el pie, volante recto."]
], q: [
  ["¿Cuál es la profundidad mínima legal del dibujo de los neumáticos?", ["1,6 mm", "3 mm", "0,5 mm"], 0, "Por debajo de 1,6 mm el neumático no es legal."],
  ["¿Cuándo debes comprobar la presión de los neumáticos?", ["En frío", "Después de un viaje largo", "Con el coche en marcha"], 0, "En caliente la presión sube y la medida es engañosa."],
  ["Una presión de neumáticos baja provoca…", ["Más consumo y desgaste en los bordes", "Menos consumo", "Mejor frenada"], 0, "Además empeora la estabilidad."],
  ["Se enciende un testigo rojo en el cuadro. ¿Qué haces?", ["Detenerte en cuanto puedas con seguridad", "Seguir hasta el próximo taller", "Ignorarlo si el coche va bien"], 0, "El rojo indica avería grave o peligro."],
  ["¿Cómo frenas en una emergencia con un coche con ABS?", ["Pisando a fondo y manteniendo el pedal", "Pisando y soltando repetidamente", "Con el freno de mano"], 0, "El ABS ya modula la frenada; tú solo pisa fuerte y dirige."],
  ["¿Qué ventaja tiene el ABS?", ["Permite girar el volante mientras frenas a fondo", "Reduce siempre la distancia de frenado a la mitad", "Evita el aquaplaning"], 0, "Evita el bloqueo de las ruedas y mantiene la dirección."],
  ["En una bajada larga y pronunciada, ¿cómo controlas la velocidad?", ["Con una marcha corta (freno motor)", "Solo con el pedal de freno", "En punto muerto"], 0, "Abusar del freno lo calienta y pierde eficacia."],
  ["El coche entra en aquaplaning. ¿Qué haces?", ["Levantar el pie del acelerador y sujetar el volante firme", "Frenar a fondo", "Girar bruscamente"], 0, "Deja que el coche recupere el contacto con el asfalto."],
  ["¿Cuándo debes comprobar el nivel del aceite?", ["Con el motor parado y el coche en llano", "Con el motor en marcha", "En una cuesta"], 0, "Así la lectura de la varilla es correcta."],
  ["¿Por qué no abres el depósito del refrigerante en caliente?", ["El líquido está a presión y puede quemarte", "Porque se congela", "Porque se derrama el aceite"], 0, "Espera a que el motor se enfríe."],
  ["Los neumáticos se desgastan más por un lado. Puede deberse a…", ["Una mala alineación de la dirección", "Conducir de noche", "El tipo de combustible"], 0, "Revisa la alineación y la presión."]
]},
{ id: "distancias", ico: "📏", t: "Distancias y frenado", teoria: [
  ["Distancia de seguridad", "Deja al menos 2 segundos con el vehículo de delante: cuando pase por un punto fijo, cuenta «uno, dos»; si llegas antes, vas demasiado cerca. Con lluvia, el doble.", "Cuenta dos segundos (con lluvia, cuatro)."],
  ["Distancia de detención", "Es la suma de la distancia que recorres mientras reaccionas (casi 1 segundo) y la de frenado.", "Detención = reacción + frenado."],
  ["La velocidad multiplica", "Si duplicas la velocidad, la distancia de frenado se multiplica por cuatro.", "Doble de velocidad = cuatro veces más frenada."],
  ["Túneles", "En túneles, los turismos deben dejar al menos 100 metros o 4 segundos con el de delante.", "Túnel: 100 m o 4 s."],
  ["Lo que alarga el frenado", "Lluvia, hielo, neumáticos gastados, frenos en mal estado, carga y pendiente bajando. El alcohol, la fatiga y el móvil alargan el tiempo de reacción.", "Agua, hielo, cansancio y móvil: más metros."]
], q: [
  ["¿Qué distancia de seguridad mínima recomienda la regla práctica?", ["2 segundos", "1 segundo", "10 metros"], 0, "Al menos 2 segundos con buen tiempo."],
  ["La distancia de detención es…", ["La de reacción más la de frenado", "Solo la de frenado", "La distancia de seguridad"], 0, "Incluye lo que recorres antes de empezar a frenar."],
  ["Si circulas al doble de velocidad, la distancia de frenado…", ["Se multiplica por cuatro", "Se duplica", "Es la misma"], 0, "Crece con el cuadrado de la velocidad."],
  ["¿Qué distancia mínima debe dejar un turismo en un túnel?", ["100 metros o 4 segundos", "50 metros o 2 segundos", "200 metros"], 0, "Es la norma específica para túneles."],
  ["Con lluvia, ¿cómo debe ser la distancia de seguridad?", ["Mayor, aproximadamente el doble", "La misma", "Menor, porque se va más despacio"], 0, "En mojado se tarda más en frenar."],
  ["¿Cuánto dura aproximadamente el tiempo de reacción de un conductor atento?", ["Cerca de 1 segundo", "5 segundos", "Una décima"], 0, "Unos 0,75 a 1 segundo, y aumenta con alcohol, fatiga o distracciones."],
  ["Mirar el móvil 2 segundos a 120 km/h supone recorrer a ciegas unos…", ["66 metros", "20 metros", "10 metros"], 0, "A 120 km/h recorres unos 33 metros por segundo."],
  ["¿Qué factor alarga el tiempo de reacción?", ["La fatiga", "Unos buenos neumáticos", "El ABS"], 0, "Fatiga, alcohol, drogas y distracciones lo alargan."],
  ["El coche que te sigue va demasiado pegado. ¿Qué haces?", ["Aumentar tu distancia con el de delante", "Frenar de golpe para avisarle", "Acelerar"], 0, "Así tendrás más margen para frenar suave si es necesario."],
  ["Llevas el coche muy cargado. La distancia de frenado…", ["Aumenta", "Disminuye", "No cambia"], 0, "Más masa = más energía que disipar."]
]},
{ id: "clima", ico: "🌧️", t: "Lluvia, niebla, nieve y noche", teoria: [
  ["Lluvia", "Las primeras gotas son las más peligrosas: mezclan el agua con el polvo y el aceite del asfalto. Reduce la velocidad y aumenta la distancia.", "Primeras gotas = pista de jabón."],
  ["Niebla", "Luces de cruce y antiniebla. Guíate por las marcas de la derecha de la calzada y aumenta mucho la distancia. Nunca te detengas en la calzada.", "Niebla: cortas + antiniebla + línea derecha."],
  ["Nieve y hielo", "Marchas largas, aceleraciones y frenadas suaves. Las cadenas van en las ruedas motrices. El hielo es más probable en puentes y zonas de sombra.", "Nieve: suave y en marcha larga."],
  ["Viento lateral", "Sujeta firme el volante, sobre todo al salir de túneles, en puentes o al adelantar camiones.", "Viento: manos firmes."],
  ["Noche", "Se ve menos y se calcula peor la distancia. Limpia faros y cristales y reduce la velocidad para poder frenar dentro de la zona iluminada.", "De noche, frena en lo que ves."]
], q: [
  ["¿Cuándo es más resbaladiza la calzada con lluvia?", ["Al empezar a llover", "Tras horas de lluvia", "Cuando deja de llover"], 0, "El agua se mezcla con el polvo y los restos de aceite."],
  ["Con niebla densa, ¿cómo te orientas?", ["Por las marcas viales de la derecha", "Siguiendo de cerca al coche de delante", "Por la línea central"], 0, "Seguir las luces de otro coche reduce mucho tu margen."],
  ["¿En qué ruedas se colocan las cadenas?", ["En las motrices", "En las traseras siempre", "En las cuatro siempre"], 0, "Van en las ruedas que transmiten la fuerza."],
  ["Con nieve, ¿cómo conduces?", ["En marchas largas y con suavidad", "En primera y acelerando fuerte", "Frenando a menudo con fuerza"], 0, "Las marchas largas evitan que patinen las ruedas."],
  ["¿Dónde es más probable encontrar hielo?", ["En puentes y zonas de sombra", "En rectas soleadas", "En túneles"], 0, "Se enfrían antes y tardan más en deshelar."],
  ["Al adelantar a un camión con fuerte viento lateral…", ["Sujetas el volante con firmeza", "Sueltas una mano", "Aceleras al máximo"], 0, "Al salir de su protección notarás un golpe de viento."],
  ["De noche, ¿cómo debe ser tu velocidad?", ["Que te permita detenerte dentro de la zona iluminada", "La misma que de día", "La máxima permitida para pasar menos tiempo"], 0, "Si no, frenarías hacia algo que aún no ves."],
  ["Con niebla densa, ¿puedes detenerte en la calzada?", ["No, sal de ella por completo si necesitas parar", "Sí, con los warning", "Sí, en el carril derecho"], 0, "Detenerse en la calzada con niebla causa alcances en cadena."],
  ["¿Qué luces llevas con niebla?", ["Las de cruce y antiniebla", "Las de carretera", "Solo las de posición"], 0, "Las largas rebotan en la niebla y te deslumbran."],
  ["Las ventanillas se empañan por dentro. ¿Qué haces?", ["Usar el aire acondicionado o el desempañador", "Limpiarlas con la mano en marcha", "Bajar la velocidad y seguir sin ver"], 0, "El aire acondicionado seca el aire y desempaña rápido."]
]},
{ id: "eficiente", ico: "🌱", t: "Conducción eficiente y entorno", teoria: [
  ["Marchas", "Arranca en primera y cambia pronto: en gasolina, entre 2.000 y 2.500 rpm; en diésel, entre 1.500 y 2.000 rpm. Circula en la marcha más larga posible.", "Cambia pronto, marcha larga."],
  ["Anticipar", "Mira lejos, deja distancia y levanta el pie antes de frenar: con una marcha engranada y sin acelerar, el coche no gasta combustible.", "Mirar lejos ahorra."],
  ["Lo que gasta", "Neumáticos con poca presión, la baca o el portaequipajes del techo, las ventanillas abiertas a alta velocidad y llevar peso inútil.", "Baca vacía = gasto lleno."],
  ["Etiquetas DGT", "0 (azul): eléctricos. ECO: híbridos y gas. C (verde) y B (amarilla): combustión según antigüedad. Determinan el acceso a zonas de bajas emisiones.", "0 · ECO · C · B."],
  ["Usuarios vulnerables", "Peatones, ciclistas, motoristas, niños y mayores. Ante ellos: más distancia, menos velocidad y nada de prisas.", "Más débil = más cuidado."]
], q: [
  ["En un coche de gasolina, ¿cuándo conviene cambiar de marcha para ahorrar?", ["Entre 2.000 y 2.500 rpm", "A 4.000 rpm", "A 1.000 rpm"], 0, "En diésel, entre 1.500 y 2.000 rpm."],
  ["¿Qué marcha ahorra más combustible?", ["La más larga posible para la velocidad", "La más corta", "Punto muerto"], 0, "Menos revoluciones = menos consumo."],
  ["Bajar una cuesta con una marcha engranada y sin acelerar…", ["No consume combustible en la mayoría de coches modernos", "Consume más que en punto muerto", "Daña el motor"], 0, "La inyección se corta; en punto muerto sí consume (y pierdes control)."],
  ["¿Qué etiqueta llevan los vehículos eléctricos?", ["0 (azul)", "ECO", "C (verde)"], 0, "Los eléctricos puros llevan la etiqueta 0."],
  ["Llevar la baca vacía en el techo…", ["Aumenta el consumo", "No afecta", "Reduce el consumo"], 0, "Empeora la aerodinámica: quítala si no la usas."],
  ["¿Qué ayuda más a ahorrar combustible?", ["Anticiparse y circular con suavidad", "Acelerar y frenar a menudo", "Circular en marchas cortas"], 0, "La conducción suave y anticipada es la más eficiente."],
  ["¿Quiénes son usuarios vulnerables de la vía?", ["Peatones, ciclistas y motoristas", "Conductores de camión", "Conductores de autobús"], 0, "Son los que sufren las peores lesiones en un accidente."],
  ["Ves a una persona mayor cruzando lentamente fuera del paso de peatones. ¿Qué haces?", ["Reducir la velocidad y extremar la precaución", "Pitar para que se dé prisa", "Pasar por detrás sin frenar"], 0, "Ante usuarios vulnerables, prudencia siempre."],
  ["Ves un balón que sale a la calzada entre coches aparcados. ¿Qué esperas?", ["Que salga un niño detrás", "Nada, es solo un balón", "Que pase un ciclista"], 0, "Anticípate y prepárate para frenar."],
  ["Dejar el motor en marcha parado durante mucho tiempo…", ["Gasta combustible y contamina sin necesidad", "Ahorra combustible al arrancar", "Es obligatorio"], 0, "Si vas a estar parado más de un minuto, apágalo."]
]}
];
