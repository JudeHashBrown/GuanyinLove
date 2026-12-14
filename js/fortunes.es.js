/**
 * Colección de origen del Oráculo de Guanyin (versión en español).
 *
 * Traducción al español de las interpretaciones en inglés basadas en la
 * referencia de 100 suertes del Templo Wujia Longcheng:
 * https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=list
 *
 * Esta versión incluye las 100 suertes.
 */
'use strict';

const FORTUNES_DB = [
{
  id: 1,
  title: "Lot 1",
  poem: "El cielo se abre y la tierra se despliega, formando un lazo de buena fortuna;\nEl día y la hora son propicios, y todo está completo.\nSacar esta suerte no es cosa pequeña;\nLos leales y rectos son llamados por el soberano.",
  meaning: "La imagen es Pangu abriendo por primera vez el cielo y la tierra. Esta suerte considera favorables todos los asuntos.",
  explanation: "La señal llega con rapidez. Si el año aún no ha llegado a su temporada, el pincel de Guanyin te avisa por adelantado.",
  interpretation: "Las condiciones se presentan inusualmente alineadas para un nuevo comienzo. La capacidad unida a la lealtad y la integridad puede atraer reconocimiento, apoyo y un papel protagónico.",
  advice: {
    Love: "La suerte favorece una conexión que se acerca o que ya es mutua; una iniciativa clara y sincera puede ayudar a que la relación avance hacia un compromiso.",
    Career: "Este se presenta como un buen momento para postularte, emprender o buscar un ascenso, siempre que tu capacidad y tu conducta respalden la oportunidad.",
    Wealth: "Las inversiones, el comercio y los negocios de propiedades se ven favorables, pero confirma los términos en lugar de tratar el presagio como una garantía."
  },
  reflection: "¿Qué oportunidad está lista para un primer paso honesto?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250099082"
},
{
  id: 2,
  title: "Lot 2",
  poem: "La ballena, aún sin transformarse, permanece en el río;\nTodavía no le es permitido alzarse de las olas azules.\nUn día su forma se volverá magnífica;\nEntonces un solo salto la llevará a través de la Puerta de Yu.",
  meaning: "La imagen es una ballena aún sin transformar. Avanzar o retroceder debe esperar el momento adecuado.",
  explanation: "Soporta lo que se pueda soportar y ten paciencia. Espera a que llegue el momento; el logro sigue siendo posible.",
  interpretation: "El asunto no está maduro todavía, pero se describe con gran potencial una vez que lleguen el crecimiento y el momento necesarios. Esperar aquí significa fortalecer las condiciones que aún faltan.",
  advice: {
    Love: "No presiones a alguien que no está interesado ni apresures un matrimonio o una reconciliación; da tiempo a que maduren los sentimientos y las condiciones.",
    Career: "Un puesto, ascenso, examen o proyecto puede ser prematuro, así que construye habilidad, experiencia y fuerza operativa antes de intentarlo de nuevo.",
    Wealth: "La suerte aconseja esperar a que pase un mercado débil y mejorar el negocio o el activo antes de buscar un rendimiento."
  },
  reflection: "¿Qué condición que te falta puedes fortalecer mientras esperas?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250098849"
},
{
  id: 3,
  title: "Lot 3",
  poem: "A través del viento y la lluvia vas y vuelves,\nTrabajando sin descanso como una golondrina.\nCarga barro y construye su nido,\nPero al final el nido vuelve a ser barro.",
  meaning: "La imagen es abrirse paso a través del viento y la lluvia. Los asuntos consumen pensamiento y esfuerzo.",
  explanation: "Se intentan mil planes de la mañana a la noche, y aun así nadie espera que el asunto termine sin resultado.",
  interpretation: "El nido de barro de la golondrina retrata un trabajo que al final vuelve a su punto de partida. Es poco probable que el esfuerzo repetido de la misma forma produzca una ganancia duradera.",
  advice: {
    Love: "Aléjate de la búsqueda unilateral o de los intentos repetidos de restaurar un lazo que no responde, y haz espacio para una vida más tranquila o una nueva conexión.",
    Career: "Si buscar o construir no ha dado resultado, mejora la habilidad o el método central en lugar de simplemente añadir más esfuerzo.",
    Wealth: "La suerte anticipa poca ganancia neta y advierte especialmente contra pedir prestado, ya que la deuda y los intereses pueden consumir cualquier retorno."
  },
  reflection: "¿Qué esfuerzo repetido solo te está devolviendo al mismo punto?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250097857"
},
{
  id: 4,
  title: "Lot 4",
  poem: "El espejo de flores, roto, vuelve a estar entero;\nUna mujer busca marido de nuevo, y un hombre se vuelve a casar.\nDesde ahora el hogar se renueva,\nCon bendición añadida, rango, hijos y descendencia.",
  meaning: "La imagen es un espejo roto que vuelve a quedar entero. La finalización es propicia.",
  explanation: "Lavar arena hasta volverla oro, y montar dragón y tigre. Aunque cuesta esfuerzo, hay recompensa dentro.",
  interpretation: "Lo que se perdió, se separó o no dio fruto se muestra capaz de recuperarse. La suerte vincula repetidamente el mejor resultado con un segundo intento después de una ruptura o un fracaso anterior.",
  advice: {
    Love: "La reconciliación o un nuevo matrimonio son posibles; usa empatía y una conducta más firme para que el lazo restaurado no repita la primera ruptura.",
    Career: "Un contratiempo no tiene por qué ser definitivo, y un esfuerzo reconstruido puede ir mejor; sigue cumpliendo tus deberes y relaciones mientras preparas el próximo intento.",
    Wealth: "La fuente describe pérdida antes de ganancia y sugiere que retrasar una transacción de propiedad puede ser más favorable que forzarla ahora."
  },
  reflection: "¿Qué podrías reconstruir con más sabiduría después de un primer tropiezo?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250096654"
},
{
  id: 5,
  title: "Lot 5",
  poem: "Una azada rompe la tierra en busca de un manantial;\nEl esfuerzo diligente busca encontrarlo primero.\nSin pretenderlo, encuentras a un verdadero compañero;\nJuntos tomados de la mano, se elevan al cielo azul.",
  meaning: "La imagen es cavar en busca de un manantial: los asuntos son difíciles al principio y más fáciles después.",
  explanation: "Lo que el corazón espera ahora puede buscarse. En cada plan, trabaja desde el suelo bajo tus pies.",
  interpretation: "Se necesita esfuerzo práctico, pero la búsqueda ansiosa o forzada puede ir en contra del resultado deseado. Una persona afín inesperada puede convertirse en un compañero importante, tanto en el amor como en el trabajo.",
  advice: {
    Love: "No fuerces los tiempos; un encuentro casual puede dar más frutos, mientras que un vínculo existente debe desarrollarse con paciencia y de forma práctica.",
    Career: "Trabaja con constancia sin exigir ganancias rápidas, y valora a un socio compatible cuyas metas y conducta encajen con las tuyas.",
    Wealth: "Mantén la cabeza fría en inversiones, negocios o una venta; la presión y la fijación en un resultado inmediato pueden ser contraproducentes."
  },
  reflection: "¿Dónde ayudaría más el esfuerzo constante que la búsqueda urgente?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250095348"
},
{
  id: 6,
  title: "Lot 6",
  poem: "Arrojarse desde el acantilado para alimentar aves y conejos,\nSolo una persona verdaderamente grande podría hacerlo.\nUn sacrificio así es difícil de encontrar de nuevo;\nEn ningún lugar bajo el cielo hay otra persona así.",
  meaning: "La imagen es entregarse para alimentar a las aves y los conejos al pie del acantilado. La suerte considera propicio el sacrificio voluntario.",
  explanation: "Vive con sencillez y mantente incorrupto. Espera un momento más favorable, y ejerce la autoridad con cuidado.",
  interpretation: "La suerte elogia una disposición poco común a darse por los demás. También dice que los tiempos difíciles revelan una capacidad excepcional y muestran quién es un verdadero amigo.",
  advice: {
    Love: "Ofrece cuidado práctico, y juzga el compromiso a largo plazo después de que la relación haya enfrentado una dificultad real y no solo tiempos fáciles.",
    Career: "Un período deprimido o inestable puede revelar oportunidades, pero la fuente dice que el éxito depende de una capacidad lo bastante fuerte para enfrentar la crisis.",
    Wealth: "La suerte favorece el juicio independiente cuando los mercados están en apuros en lugar de seguir a la multitud compradora; la volatilidad sigue exigiendo cautela."
  },
  reflection: "¿Qué puedes aportar genuinamente cuando las circunstancias se complican?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250094113"
},
{
  id: 7,
  title: "Lot 7",
  poem: "Apresurándote y esforzándote a través de peligro tras peligro,\nArrastrándote por agua y barro, luego cruzando montañas.\nAún considerando otro lugar para un uso distinto,\nA través de mil pueblos y diez mil millas, sin poder volver.",
  meaning: "La imagen es quedar atascado en barro y agua. La nota tradicional dice, sin embargo, que una conducta recta es muy propicia.",
  explanation: "Avanzar puede traer algo, pero retroceder es difícil. Mantente en lo establecido y no apuntes demasiado alto.",
  interpretation: "La suerte describe un viaje largo y pesado en el que moverse cuesta caro y volver es difícil. Aconseja metas modestas y pensar con cuidado antes de emprender otra ruta.",
  advice: {
    Love: "No fuerces una relación agotadora ni te apresures a sustituirla después de una separación; deja que la situación actual se asiente.",
    Career: "Los cambios repetidos pueden no crear estabilidad, así que establece un trabajo sólido y credibilidad desde el principio antes de buscar otro movimiento.",
    Wealth: "La fuente advierte contra sostener una posición débil solo por esperanza; si aparece una ganancia planeada, considera tomarla en lugar de suponer que una espera larga debe mejorar."
  },
  reflection: "¿Qué carga está haciendo más difícil cada siguiente paso?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250093292"
},
{
  id: 8,
  title: "Lot 8",
  poem: "Antiguos pinos y cipreses fueron cuidados a través de años fríos;\nLa lluvia, la nieve, el viento y la escarcha no pudieron destruirlos.\nUn día serán de gran utilidad,\nConvirtiéndose en vigas de logro y honor.",
  meaning: "La imagen es una arboleda floreciente de pinos y cipreses. Una conducta recta es muy propicia.",
  explanation: "Incluso el terreno llano encuentra viento y escarcha. Las viejas afinidades siguen su curso; los campos y los gusanos de seda maduran, y el hogar prospera.",
  interpretation: "Los árboles viejos representan una meta que requiere años de cultivo y pruebas repetidas. Se espera resistencia antes de que la capacidad sea apta para un uso mayor.",
  advice: {
    Love: "Una relación en dificultades puede requerir un largo período de paciencia y reparación antes de que su rumbo quede claro.",
    Career: "Trata el trabajo como un largo aprendizaje; las pruebas repetidas, la práctica y la buena conducta son el camino descrito hacia la distinción.",
    Wealth: "La suerte presenta la inversión, el negocio y la propiedad como asuntos de largo plazo, sin prometer un resultado rápido."
  },
  reflection: "¿Qué estás dispuesta a cultivar a lo largo de más de una temporada?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250092956"
},
{
  id: 9,
  title: "Lot 9",
  poem: "Te has esforzado por preguntar qué hay en mi corazón;\nEste pensamiento es mejor decírtelo con claridad.\nLa terraza espiritual es brillante como un espejo,\nJusto como la luna clara en el centro del cielo.",
  meaning: "La imagen es la luna brillante en lo alto. La rectitud se considera muy propicia.",
  explanation: "Mantén el corazón recto; la razón es ordenada y la ley es amplia. El cielo no tiene intención egoísta, así que no des por sentadas las condiciones favorables.",
  interpretation: "La suerte dirige la pregunta de vuelta hacia un examen honesto de ti misma. Una respuesta clara comienza al ver con precisión tus propios motivos, condiciones, capacidad y responsabilidad.",
  advice: {
    Love: "Evalúa tu preparación y tu compatibilidad con honestidad; si una ruptura involucró tu propia falta, reconócela y discúlpate antes de buscar una reparación.",
    Career: "Construye verdadera experiencia y gestiona según principios sólidos, ya que aquí el reconocimiento, el ascenso o el éxito competitivo están ligados a la capacidad.",
    Wealth: "Elige activos con fundamentos sólidos y sigue las reglas legítimas del mercado en lugar de confiar en atajos."
  },
  reflection: "¿Qué se vuelve claro cuando examinas tu propia parte sin excusas?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250091188"
},
{
  id: 10,
  title: "Lot 10",
  poem: "Un tesoro sin precio está guardado dentro del gabinete,\nY sin embargo buscas solo en lugares lejanos.\nEs como llevar una lámpara para buscar fuego;\nMejor guardar las cosas y ahorrarle al corazón el trabajo.",
  meaning: "La imagen es llevar una lámpara mientras se busca fuego. Los asuntos esperan la oportunidad adecuada para completarse.",
  explanation: "Cuando se encuentra la oportunidad, ¿qué no se puede lograr? La promesa ilimitada de la primavera parece estar presente ante tus ojos.",
  interpretation: "El tesoro buscado se describe como ya presente en casa o dentro de ti misma. Nota y usa lo que está cerca antes de agotarte en una búsqueda hacia afuera.",
  advice: {
    Love: "Busca entre personas conocidas y en tu entorno cotidiano, y dale a una relación presente una oportunidad justa antes de buscar más lejos.",
    Career: "Desarrolla las fortalezas de tu trabajo actual y tu entorno local en lugar de asumir que el éxito debe encontrarse en otro lugar.",
    Wealth: "Si ya tienes suficiente, la suerte aconseja contra la especulación innecesaria; compra propiedad para uso real, no solo para perseguir ganancias."
  },
  reflection: "¿Qué recurso útil ya está cerca de ti?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250090418"
},
{
  id: 11,
  title: "Lot 11",
  poem: "Buscas un buen asunto y la alegría es extraordinaria;\nAmigos y familiares ayudan con afán por un tiempo.\nAl final el buen asunto se logra,\nMientras un benefactor te lleva a un lugar de benefactores.",
  meaning: "La imagen es recibir bendición a través de la desgracia. Los planes y proyectos se consideran favorables.",
  explanation: "Aparece un obstáculo, pero el asunto termina a salvo. En los asuntos prácticos, un benefactor ofrece apoyo.",
  interpretation: "Un accidente, una dificultad o un cambio pueden crear inesperadamente una ventaja. La suerte enfatiza las presentaciones, las recomendaciones y la ayuda oportuna de otras personas.",
  advice: {
    Love: "Una conexión puede llegar a través de un incidente o una presentación, y los amigos o la familia también pueden ayudar en una búsqueda o reconciliación.",
    Career: "Una recomendación puede mejorar una búsqueda de empleo, mientras que las condiciones cambiantes y apoyos con experiencia pueden ayudar a un proyecto o ascenso.",
    Wealth: "Una guía útil puede mejorar una inversión, un negocio o un trato de propiedad, pero verifica tanto al asesor como la transacción por ti misma."
  },
  reflection: "¿Quién puede ofrecerte ayuda informada con el obstáculo que tienes delante?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250089158"
},
{
  id: 12,
  title: "Lot 12",
  poem: "Cuando la adversidad llega a su extremo, la prosperidad es debida;\nDesde ahora emerges de la oscuridad y el polvo.\nSi llegan buenas noticias en tiempo de Tigre o Conejo,\nLa resolución firme traerá armonía a los asuntos.",
  meaning: "La imagen es la desgracia que se va y la bendición que llega. Los asuntos son difíciles primero y favorables después.",
  explanation: "El cáñamo se trabaja hasta volverse hilo. Aunque haya habido lágrimas, mira el asunto con claridad; la bendición puede surgir a través de la adversidad.",
  interpretation: "Un largo estancamiento se muestra comenzando a moverse, especialmente en el período del Tigre o el Conejo o en los primeros dos meses lunares. La resolución todavía pide una intención clara y esfuerzo continuo.",
  advice: {
    Love: "La fuente favorece el compromiso después de que un vínculo haya sobrevivido al conflicto y se haya recuperado, en lugar de antes de que haya sido puesto a prueba.",
    Career: "Un trabajo o proyecto puede pasar por una fase de apertura oscura o difícil antes de que mejoren las perspectivas; la primavera temprana se menciona como un período útil para un esfuerzo renovado.",
    Wealth: "Los resultados pasados pueden haber sido débiles, pero la suerte señala un giro en los primeros dos meses lunares; actúa solo cuando los hechos actuales también respalden el plan."
  },
  reflection: "¿Qué intención firme te ayudará a aprovechar bien un período que mejora?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250088638"
},
{
  id: 13,
  title: "Lot 13",
  poem: "Desde la infancia, nacido en una casa rica y honorable,\nTodo lo que ven los ojos es rico y espléndido.\nEl gobernante otorga una bolsa de rango con pez dorado;\nLa fama por los cuatro mares es motivo de orgullo.",
  meaning: "La imagen es el paso por la Puerta del Dragón. El cambio se considera muy propicio.",
  explanation: "Un prisionero encuentra perdón, el enfermo encuentra un buen médico, la Puerta del Dragón se abre, y un nombre llega a la capital imperial.",
  interpretation: "Un camino que en general ha ido bien puede encontrar un cuello de botella y luego superarlo con ayuda capaz. La suerte dice que la integridad y una conducta honorable son necesarias si el reconocimiento creciente ha de perdurar.",
  advice: {
    Love: "El panorama es favorable, pero la familiaridad no debe volverse descuido; conserva el respeto y los límites apropiados al reparar o profundizar el vínculo.",
    Career: "El trabajo puede organizarse o un obstáculo puede superarse, permitiendo que una empresa sólida o un historial de logros se conozca más ampliamente.",
    Wealth: "La fuente describe que una posesión atrapada, mercancía sin vender o un trato de propiedad estancado vuelven a moverse; trata eso como una oportunidad para evaluar, no como ganancia asegurada."
  },
  reflection: "¿Cómo puedes recibir el reconocimiento sin relajar tus estándares?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250087324"
},
{
  id: 14,
  title: "Lot 14",
  poem: "Como una grulla inmortal que deja su jaula,\nLiberada de las ataduras, pasa por todas partes.\nNorte, sur, este y oeste no tienen obstrucción;\nPuedes elevarte directamente al cielo más alto.",
  meaning: "La imagen es una grulla inmortal que deja su jaula. Los asuntos son difíciles primero y favorables después.",
  explanation: "Sigue al corazón sin ansiedad; el camino está abierto. Muévete con libertad y a gusto, como un inmortal.",
  interpretation: "La jaula representa un período de dificultad o restricción que ahora se está abriendo. Una vez liberada, la capacidad antes oculta puede usarse de forma más plena y visible.",
  advice: {
    Love: "Busca una conexión armoniosa, nueva o existente; si un vínculo anterior se sentía sobre todo como un confinamiento, la suerte favorece avanzar hacia una nueva posibilidad.",
    Career: "Después de un período difícil, tus capacidades pueden encontrar espacio para desplegarse, haciendo de este un momento propicio para mostrarlas por completo.",
    Wealth: "Una inversión, negocio o asunto de propiedad restringido se muestra mejorando, pero juzga la oportunidad por la evidencia presente antes de expandirte."
  },
  reflection: "¿Qué se vuelve posible cuando se elimina una antigua restricción?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250086597"
},
{
  id: 15,
  title: "Lot 15",
  poem: "Las palabras burlonas de otro son las más difíciles de tragar;\nDe repente el peligro y el problema llegan a la puerta.\nEl huevo está roto, el nido vacío, sin lugar donde alojarse;\nDebes serenar y proteger profundamente tu corazón.",
  meaning: "La imagen es un huevo roto y un nido vacío. Mantente en lo establecido y espera el momento adecuado.",
  explanation: "Si se incurre en resentimiento, ¿cuándo puede repararse? El buen consejo no se cree, y al final la mente está agotada.",
  interpretation: "La suerte advierte que las discusiones, los insultos y la negativa a escuchar consejo pueden convertir un problema pequeño en una gran pérdida. La contención y una mente serena son más seguras que responder a la provocación.",
  advice: {
    Love: "Usa palabras amables, buena voluntad y una conducta considerada; no dejes que una discusión se convierta en la causa de una ruptura mayor.",
    Career: "La competencia o el conflicto pueden herir a todos los involucrados, así que retírate de una contienda destructiva y espera en lugar de intensificarla.",
    Wealth: "No entres por una mala noticia, no acumules exceso de inventario en un mercado pobre, ni fuerces una transacción de propiedad mientras las condiciones sigan débiles."
  },
  reflection: "¿Qué provocación se responde mejor con contención?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250085448"
},
{
  id: 16,
  title: "Lot 16",
  poem: "Una frente fruncida y pensamientos ansiosos se despejan en un instante;\nA través de nubes cercanas, aparece el sol.\nComo una pieza de jade tirada en el barro,\nUn artesano hábil la levanta del polvo.",
  meaning: "La imagen es jade en el barro. Encontrarse con una persona perspicaz o útil es propicio.",
  explanation: "En la ganancia no hay pérdida, y dentro de la pérdida hay beneficio. Los mezquinos encuentran adversidad; los de principios encuentran fortuna fluida.",
  interpretation: "La confusión o un cuello de botella pueden despejarse cuando un experto identifica la capacidad valiosa o el hecho crucial que estaba oculto. Haz visibles tus verdaderas fortalezas mientras actúas con honor.",
  advice: {
    Love: "Una casamentera o un acercamiento respetuoso puede revelar una buena pareja; un malentendido puede aliviarse cuando reconoces lo que es sólido en la otra persona.",
    Career: "Muestra con claridad tu habilidad más fuerte y busca un mentor o especialista perspicaz que pueda ayudarte a eliminar el obstáculo inmediato.",
    Wealth: "Usa métodos legítimos, crédito sólido y trato honesto; la suerte advierte que la especulación y el ocultamiento son el lado perdedor."
  },
  reflection: "¿Qué cualidad valiosa necesita que la persona adecuada la reconozca?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250084030"
},
{
  id: 17,
  title: "Lot 17",
  poem: "No escuches el chismorreo ocioso sobre lo correcto y lo incorrecto;\nMañana y tarde, es mejor recitar el nombre de Buda.\nSi las mentiras se toman por verdad,\n¿Cómo puede un pastel pintado saciar el hambre?",
  meaning: "La imagen es un pastel pintado usado para saciar el hambre. En todos los asuntos, la apariencia pesa más que la sustancia.",
  explanation: "Con un corazón inquieto, hasta leer escrituras es en vano. Como un pastel pintado, la cosa no se puede comer.",
  interpretation: "El chisme, las promesas y las ganancias aparentes pueden no tener nada real detrás. La suerte presenta la decepción repetida como una llamada al arrepentimiento, la disciplina ética, la práctica espiritual y las buenas obras, en lugar de seguir persiguiendo apariencias.",
  advice: {
    Love: "No persigas un vínculo que existe sobre todo en palabras ni busques un reencuentro después de que la misma promesa haya fallado repetidamente en volverse real.",
    Career: "Una oferta, resultado, ascenso o ganancia proyectada puede desvanecerse, así que exige pruebas y fortalece tu propia conducta y preparación.",
    Wealth: "La suerte aconseja no invertir ahora e insiste en un trato de propiedad honesto; las ganancias visibles en papel no son lo mismo que el dinero realmente recibido."
  },
  reflection: "¿Qué se ve prometedor pero aún no ha mostrado sustancia real?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250083059"
},
{
  id: 18,
  title: "Lot 18",
  poem: "El cuervo dorado se hunde en el oeste mientras el conejo de la luna se alza en el este;\nEl día y la noche han girado desde la antigüedad hasta ahora.\nLos practicantes budistas y taoístas no encuentran nada desfavorable;\nEl erudito, el campesino, el artesano y el comerciante hallan cada uno satisfacción.",
  meaning: "La imagen es la luna brillante que se alza en el este. Los asuntos se muestran avanzando según el propio deseo.",
  explanation: "El corazón está libre de problemas, y el trabajo da fruto. Como una flecha en el arco, una vez soltada, da en el blanco.",
  interpretation: "La suerte lee la luna que se alza como un giro hacia cualidades yin: receptivas, interiores, reflexivas y orientadas al servicio. Tradicionalmente asocia el giro favorable con las mujeres, los roles de apoyo, el cultivo interior y el trabajo que satisface a las personas más que la mera exhibición material.",
  advice: {
    Love: "La fuente favorece que una mujer, o la pareja más receptiva, tome la iniciativa; las relaciones nuevas, en desarrollo y reconciliadas se muestran todas de forma positiva.",
    Career: "El servicio, el trabajo intelectual, el tacto, el aprendizaje y la calidad interior se enfatizan más que el rango o la autoridad externa.",
    Wealth: "Para la inversión, cultiva la constancia; para el negocio o la propiedad, mejora el servicio y la confianza de la otra parte en lugar de centrarte solo en la ganancia material."
  },
  reflection: "¿Qué cualidad silenciosa o interior mejoraría el resultado?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250082245"
},
{
  id: 19,
  title: "Lot 19",
  poem: "Cuando un bote se lanza en la cabecera de rápidos veloces,\n¿Qué se puede hacer mientras vientos salvajes levantan olas?\nEspera hasta que las olas estén quietas y el viento haya cesado;\nEntonces el bote cargado puede volver con firmeza y pasar sin peligro.",
  meaning: "La imagen es un bote que viaja por rápidos veloces. Mantente en lo establecido y espera el momento adecuado.",
  explanation: "Un bote en aguas turbulentas está en peligro y debe esperar. Si preguntas por un plan, búscalo cuando llegue su momento.",
  interpretation: "Las condiciones actuales se muestran peligrosas y poco adecuadas para la acción inmediata. Más allá de esperar a que pase la perturbación, la suerte pregunta repetidamente si la persona, la posición, el método y el propósito realmente encajan entre sí.",
  advice: {
    Love: "No persigas solo porque existe atracción; reconsidera la compatibilidad y posterga el matrimonio o la reconciliación si el ajuste subyacente es pobre.",
    Career: "Elige un trabajo o proyecto que se ajuste a tus verdaderas habilidades e intereses, y empareja a las personas con roles donde puedan complementarse.",
    Wealth: "Tanto el momento como la idoneidad importan: elige un activo o propiedad para un propósito claro que entiendas, y no entres a ciegas durante la turbulencia."
  },
  reflection: "¿Qué debe calmarse o encajar mejor antes de que avances?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250081237"
},
{
  id: 20,
  title: "Lot 20",
  poem: "Tras largas lluvias de primavera, disfruta del primer cielo despejado;\nEl conejo de jade y el cuervo dorado brillan poco a poco.\nLos viejos asuntos se resuelven y los nuevos tienen éxito;\nPronto saltas a las islas de los inmortales.",
  meaning: "La imagen es el primer despeje tras una larga lluvia. Los asuntos se muestran avanzando según el propio deseo.",
  explanation: "Está presente la protección divina y budista: el problema no trae peligro duradero, el camino es seguro, y el viaje termina en un regreso honrado.",
  interpretation: "Un período turbio o difícil comienza a despejarse. Relaciones, mercados, causas y resultados inciertos pueden volverse más fáciles de distinguir, permitiendo que un asunto viejo se cierre y uno nuevo se mueva.",
  advice: {
    Love: "La larga soledad o el malentendido pueden levantarse, pero la suerte advierte por separado contra perseguir un interés mal emparejado o revivir una ruptura arraigada en una gran incompatibilidad.",
    Career: "Los esfuerzos persistentes en el trabajo o el negocio se muestran volviéndose más claros y productivos después de un largo período de incertidumbre.",
    Wealth: "Una inversión, negocio o asunto de propiedad estancado por mucho tiempo puede mejorar o encontrar comprador; confirma que el aparente despeje esté respaldado por hechos actuales."
  },
  reflection: "¿Qué puedes ver ahora con claridad que la incertidumbre anterior ocultaba?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250080554"
},
{
  id: 21,
  title: "Lot 21",
  poem: "La unión de yin y yang finalmente sigue al cielo;\nQue las mujeres se casen y los hombres tomen esposa no es accidental.\nMira al Dragón y la Serpiente comenzar a moverse;\nUn sueño de osos trae la alegría del reencuentro.",
  meaning: "La imagen es yin y yang uniéndose en su forma apropiada. La armonía y la unión se consideran muy propicias.",
  explanation: "Los planes concuerdan con el corazón; el matrimonio y el embarazo favorecen a un hijo. Los recursos aumentan, con beneficio añadido a los campos y los gusanos de seda.",
  interpretation: "Dos partes antes separadas o mal emparejadas se muestran moviéndose hacia el equilibrio. Los años, meses o días del Dragón y la Serpiente, especialmente el tercer y cuarto mes lunar, se nombran como el período tradicional de giro.",
  advice: {
    Love: "Un encuentro, compromiso o reconciliación es favorecido cuando ambas partes actúan con bondad; el tercer y cuarto mes lunar reciben un énfasis especial.",
    Career: "Puede aparecer un trabajo más adecuado para ti, mientras que personas u operaciones tensas pueden comenzar a cooperar con más fluidez.",
    Wealth: "Un cambio en ganancias y pérdidas puede llegar cerca del período del Dragón o la Serpiente, pero la suerte deja la decisión de comprar o vender a tu propio juicio."
  },
  reflection: "¿Qué dos partes necesitan ser llevadas a un equilibrio genuino?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250079502"
},
{
  id: 22,
  title: "Lot 22",
  poem: "Los campos en todas direcciones están resecos y secos;\nTras la larga sequía, de repente llegan tres días de lluvia.\nFlores, frutos, pastos y brotes quedan todos renovados;\nSolo entonces se sabe que una lluvia vale mil piezas de oro.",
  meaning: "La imagen es la lluvia dulce que llega durante la sequía. El rescate aparece en medio de la dificultad.",
  explanation: "Los campos y los gusanos de seda rinden el doble de la cosecha; los planes son adecuados, la enfermedad encuentra buena medicina, y el viajero pronto regresa.",
  interpretation: "Un asunto que lleva mucho tiempo atribulado finalmente recibe alivio. La suerte trata esto como una oportunidad rara que debe usarse y cuidarse para que el asunto pueda salir por completo de la dificultad.",
  advice: {
    Love: "Valora una conexión ganada con esfuerzo, atempera las expectativas idealizadas, y dale un cuidado leal y de largo plazo en lugar de mirar hacia otro lado ante la primera decepción.",
    Career: "Un trabajo, proyecto, concurso o ascenso puede finalmente ofrecer una apertura después de la dificultad; prepárate para aprovecharla por completo y persistir en el trabajo restante.",
    Wealth: "Una recuperación o una oportunidad de transacción puede aparecer después de malos resultados, pero evalúala con cuidado en lugar de asumir que todo cambio bienvenido es igual de valioso."
  },
  reflection: "¿Cómo aprovecharás bien un momento raro de alivio?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250078832"
},
{
  id: 23,
  title: "Lot 23",
  poem: "Deseas trepar por la canela inmortal en el palacio de la luna;\n¿Por qué temer que la puerta del cielo no se abra?\nLas noticias sobre tus planes son favorables;\nUna persona eminente las trae sobre la cresta.",
  meaning: "La imagen es alcanzar la canela inmortal. Una persona útil o eminente está presente en cada asunto.",
  explanation: "Los comerciantes ganan beneficio y los viajeros no enfrentan peligro. La enfermedad se asienta, el litigio avanza, y se puede actuar.",
  interpretation: "Una vez obtenida la habilidad clave, la cualificación o el punto crucial, la aparente puerta no tiene por qué permanecer cerrada. La capacidad real y la ayuda bien dirigida son la base del panorama favorable.",
  advice: {
    Love: "Buenas condiciones personales pueden atraer una presentación; usa respeto y calidez, y aborda la causa real si buscas una reconciliación.",
    Career: "Desarrolla y demuestra una especialidad útil, ya que la suerte trata la competencia y la ayuda oportuna como las claves del trabajo y el logro.",
    Wealth: "La inversión exige habilidad, mientras que el negocio y los tratos de propiedad dependen de la confianza, la reputación y las relaciones útiles, no solo de la suerte."
  },
  reflection: "¿Qué habilidad clave o hecho abriría la puerta actual?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250077166"
},
{
  id: 24,
  title: "Lot 24",
  poem: "No se forma ni un buen vecino ni un hogar asentado;\nLa esperanza de burbuja de agua de un necio es como una flor caída.\nSi pides el favor de un gobernante, poca ayuda puede obtenerse;\nAl final los asuntos se enredan como el cáñamo.",
  meaning: "La imagen es una persona necia que pierde la virtud. Mantente en lo establecido y espera el momento adecuado.",
  explanation: "No chismees sobre lo correcto y lo incorrecto, y maneja el asunto con cuidado. Un corazón recto y una razón sólida ayudan a evitar el peligro.",
  interpretation: "Un plan sin condiciones básicas, buena conducta o atención a los principios se vuelve confuso y difícil de completar. La fuente dice que repares el fundamento antes de esperar apoyo o resultados.",
  advice: {
    Love: "Mejora primero tu propia conducta y la calidad de la interacción; si el conflicto repetido causó la separación, corrige ese patrón antes de buscar una reparación o un nuevo vínculo.",
    Career: "Busca trabajo legítimo y opera un proyecto según reglas éticas y prácticas, ya que los atajos o las obligaciones rotas se muestran como la causa del problema.",
    Wealth: "Sigue principios establecidos de inversión y negocio, y aborda las decisiones de propiedad racionalmente; ignorar las reglas se retrata llevando a la pérdida."
  },
  reflection: "¿Qué condición básica debe repararse antes de que el plan mayor funcione?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250076253"
},
{
  id: 25,
  title: "Lot 25",
  poem: "Después de pasar por peligro tras peligro,\nDesde ahora no necesitas enfrentar el mismo daño otra vez.\nUn corazón amplio naturalmente encuentra un plan de corazón amplio;\nUna persona eminente aparece y protege la obra sagrada.",
  meaning: "La imagen es un corazón amplio que encuentra su propio plan. Las personas útiles llevan los asuntos a su finalización.",
  explanation: "Hay razón de tu lado en el litigio, la enfermedad encuentra recuperación, los planes de ir y venir pueden buscarse, y un pozo seco encuentra un manantial.",
  interpretation: "El asunto ha sobrevivido a crisis repetidas y ahora puede volverse más estable. Una mente generosa y despejada puede encontrar un camino; si tu propio conocimiento es insuficiente, la suerte aconseja consultar a alguien más sabio o con más experiencia.",
  advice: {
    Love: "Después de una decepción o separación repetida, una nueva presentación o una reconciliación cuidadosa puede ir mejor cuando se aborda con tolerancia y consejo informado.",
    Career: "Un proyecto puede estabilizarse después de crisis tempranas, y el consejo de un mentor, consultor o predecesor experimentado puede ser útil.",
    Wealth: "Las pérdidas pasadas o los tratos estancados no tienen por qué dictar el próximo resultado, pero apóyate en una guía verificada y experimentada en lugar de simplemente esperar un giro."
  },
  reflection: "¿Qué consejo más sabio te ayudaría a dejar atrás una crisis repetida?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250075316"
},
{
  id: 26,
  title: "Lot 26",
  poem: "Los informes transmitidos de arriba y de abajo son todos vacíos;\nDesde el horizonte llega una carta.\nLa carta me promete rango y logro,\nY aun así, aunque espere toda una vida, no hay nada.",
  meaning: "La imagen es reputación vacía. Los asuntos contienen más apariencia que sustancia, así que es mejor mantenerse en lo establecido.",
  explanation: "Día tras día el corazón está molesto, y no se encuentra descanso. Si se buscan rango y fama, se alzan solo en el vacío.",
  interpretation: "Las buenas noticias o el éxito aparente pueden crear esperanza y luego desvanecerse antes de volverse reales. La suerte aconseja manejo cuidadoso y mayor disciplina ética para que lo ganado no se pierda.",
  advice: {
    Love: "Un mensaje, atracción, promesa o reconciliación propuesta puede resultar insustancial; espera una acción constante antes de confiar en ella.",
    Career: "Una oferta, pronóstico, resultado o ascenso impresionante puede no materializarse, así que confirma cada compromiso y mantén una alternativa estable.",
    Wealth: "Las ganancias en papel, las ventas prometedoras y el beneficio de propiedad proyectado no cuentan hasta que se concretan; no comprometas dinero solo por un anuncio."
  },
  reflection: "¿Qué evidencia convertiría un mensaje prometedor en algo real?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250074652"
},
{
  id: 27,
  title: "Lot 27",
  poem: "Cada plan y cada uso trae otro giro;\nMirando atrás y dudando adelante, no te atreves a actuar.\nCuando llegue el momento, un benefactor ayuda de forma natural;\nTras murallas de plata y baluartes de hierro, puedes vivir con seguridad.",
  meaning: "La imagen es un muro que se alza sobre una base firme. En todos los asuntos, un benefactor ofrece dirección.",
  explanation: "Lo viejo se vuelve nuevo, y una flor de invierno encuentra la primavera. La antigua obstrucción da paso a la satisfacción.",
  interpretation: "Los intentos repetidos han producido vacilación, pero el consejo a tiempo puede resolver la incertidumbre. El destino que retrata la suerte no es la emoción, sino una posición más sólida y estable.",
  advice: {
    Love: "Las presentaciones o la mediación pueden ayudar a que un vínculo sobreviva separaciones repetidas y se vuelva más asentado; no confundas cada fluctuación con el resultado final.",
    Career: "Persiste a través de los reveses, y usa la guía de alguien experimentado al elegir un trabajo, hacer un cambio o buscar un ascenso.",
    Wealth: "Los mercados y las negociaciones pueden revertirse más de una vez antes de que sea posible la ganancia o el cierre de una propiedad; maneja cada giro en lugar de asumir el resultado."
  },
  reflection: "¿El consejo firme de quién podría resolver tu vacilación actual?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250073998"
},
{
  id: 28,
  title: "Lot 28",
  poem: "La luna del este se alza en perfecta belleza;\nEn un momento, las nubes cubren la mitad de su rostro.\nNo digas que la plenitud debe permanecer disminuida;\nLa parte que falta está destinada a volver a completarse.",
  meaning: "La imagen es la luna oscurecida por las nubes. Esperar el momento adecuado es propicio.",
  explanation: "Nubes a la deriva cubren la luna. No permanezcas en la duda; cuando las nubes se retiren, el asunto se aclara.",
  interpretation: "Un asunto sólido ha encontrado una obstrucción repentina, pero la suerte lo trata como temporal y potencialmente solucionable. Pon atención en identificar y eliminar el obstáculo en lugar de asignar culpas.",
  advice: {
    Love: "Usa el ingenio práctico para conocer gente o resolver una dificultad manejable en un vínculo existente, en lugar de tratar la obstrucción como permanente.",
    Career: "Un trabajo, proyecto, competencia o ascenso puede encontrar una barrera específica; resuélvela donde estás antes de decidir que se necesita un cambio completo.",
    Wealth: "Analiza la complicación en una inversión o transacción y abórdala directamente; un trato de propiedad retrasado puede todavía cerrarse después de reveses."
  },
  reflection: "¿Qué obstáculo específico está proyectando la sombra actual?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250072508"
},
{
  id: 29,
  title: "Lot 29",
  poem: "Cuando el resplandor de la espada preciosa deja su funda,\nNo debería volver a acumular polvo dentro.\nUn benefactor la levanta con mano propia;\nPuede proteger a quien la porta y ganar el respeto de muchos.",
  meaning: "La imagen es una espada preciosa que deja su funda. Un benefactor señala el camino en todos los asuntos.",
  explanation: "La espada preciosa deja su funda y brilla por diez mil millas. Con la guía de un benefactor, el problema inoportuno se mantiene alejado.",
  interpretation: "La espada representa a una persona, capacidad o cosa de alta calidad que ha permanecido invisible. Una vez que entra a la vista y es reconocida por la persona adecuada, su valor finalmente puede ponerse en uso.",
  advice: {
    Love: "Este se presenta como un momento favorable para ser vista, aceptar una presentación, buscar a una persona adecuada o llevar un vínculo establecido hacia el matrimonio.",
    Career: "Saca a la luz una capacidad antes oculta; el reconocimiento y el apoyo pueden ayudar a que el trabajo o el desempeño competitivo superen un antiguo estancamiento.",
    Wealth: "Los resultados débiles del pasado o una venta estancada pueden mejorar a medida que vuelve la atención, pero usa la apertura con cuidado en lugar de tratar el reconocimiento como ganancia certera."
  },
  reflection: "¿Qué capacidad valiosa está lista para salir de su funda?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250071150"
},
{
  id: 30,
  title: "Lot 30",
  poem: "Te insto a no buscar esto en otra persona;\nComo una grulla en vuelo, puede dispararse una flecha oculta.\nSi vas a recoger leña, una serpiente yace en la hierba;\nSu mordedura venenosa de verdad sería motivo de preocupación.",
  meaning: "La imagen es permanecer en el lugar propio. Mantente en lo establecido y espera el momento adecuado.",
  explanation: "Cierra la boca y guarda la lengua; no te entrometas en el asunto ajeno. Si la conciencia carga una falta, acabará dañándote.",
  interpretation: "La suerte advierte que el camino propuesto puede ocultar engaño, ataque o una trampa. Avanzar se retrata como peligroso, mientras que la contención, la discreción y la retirada ofrecen mayor seguridad.",
  advice: {
    Love: "Mantente alerta al engaño o al afecto insincero; este no se presenta como un buen momento para perseguir, profundizar o reavivar el vínculo.",
    Career: "Un trabajo o proyecto puede contener explotación, competencia oculta o promesas rotas, así que investiga con cuidado y pospón si el riesgo no puede resolverse.",
    Wealth: "La inversión y el comercio se muestran expuestos a trampas y compromisos poco fiables; retrasa las transacciones mayores en lugar de forzar un trato."
  },
  reflection: "¿Qué riesgo oculto necesita investigarse antes de que te muevas?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250070600"
},
{
  id: 31,
  title: "Lot 31",
  poem: "Siéntate tranquila a gusto sin nada urgente;\nCome cuando tengas hambre y acuéstate cuando estés cansada.\nDeja a un lado cuerpo y mente, y no te apresures;\nEntonces la calamidad y el problema no necesitan ser invitados.",
  meaning: "La imagen es permanecer en paz con lo establecido. Esperar el momento adecuado es propicio.",
  explanation: "Mantén el curso antiguo y permanece en paz, tan despreocupada como un inmortal. Espera directamente a que llegue el momento; entonces los asuntos pueden volverse enteros.",
  interpretation: "El curso más seguro es hacer el trabajo necesario, dejar de lado el chisme y la interferencia innecesaria, y evitar crear problemas mediante la acción inquieta. El momento o el nivel de preparación aún no es suficiente para un gran impulso.",
  advice: {
    Love: "No apresures la llegada, el matrimonio o la reconciliación; deja que una persona interesada se acerque y dale tiempo a un vínculo existente para madurar.",
    Career: "Una dirección laboral, proyecto, competencia o ascenso aún no está listo, así que mantén el trabajo actual y espera sin forzar la expansión.",
    Wealth: "El mercado y la demanda de propiedad se describen como tranquilos; mantente conservadora y espera en lugar de perseguir retornos inmediatos."
  },
  reflection: "¿Qué problema puede evitarse si dejas que el momento madure?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250069852"
},
{
  id: 32,
  title: "Lot 32",
  poem: "El camino adelante está tenue, y el asunto invita a la duda;\n¿Quién sabe que hay jade oculto en la piedra?\nUn día un artesano hábil la corta y la abre con claridad;\nSolo entonces se revela el raro jade verde interior.",
  meaning: "La imagen es cortar piedra y descubrir jade. El esfuerzo aplicado trae éxito.",
  explanation: "El tesoro está dentro de la piedra, esperando la mano que ayuda del artesano. Una vez que se aclara, se puede actuar con libertad.",
  interpretation: "La perspectiva se ve incierta, pero la suerte dice que contiene un valor considerable sin desarrollar. Un experto perspicaz puede ayudar a identificar el potencial y el trabajo necesario para revelarlo.",
  advice: {
    Love: "Una presentación o una mirada más perceptiva puede revelar a una persona adecuada; si el vínculo está tenso, expresa calidez y recuerda lo bueno de la otra persona.",
    Career: "Muestra tu habilidad oculta y busca a alguien capaz de reconocerla, ya sea para contratación, desarrollo, competencia o ascenso.",
    Wealth: "El valor puede permanecer sin reconocer por un tiempo; en el negocio y la propiedad, mantén la calidad y la reputación mientras esperas a un comprador perspicaz."
  },
  reflection: "¿Qué potencial oculto necesita examen experto y trabajo paciente?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250068561"
},
{
  id: 33,
  title: "Lot 33",
  poem: "Una piedra oculta hermoso jade dentro de su corazón;\nUna vez mostrado el lugar, ¿por qué buscarlo en otra parte?\nEspera hasta que una persona eminente venga a analizarlo;\nSerena el corazón, y luego calma más aún.",
  meaning: "La imagen es buscar jade oculto dentro. Los asuntos pueden esperar el momento adecuado.",
  explanation: "El oro y el jade están guardados dentro; no hay necesidad de buscar afuera. Cuando un benefactor da dirección, no hace falta esfuerzo agotador.",
  interpretation: "Lo que necesitas puede existir ya dentro de ti misma, de tu entorno o de una situación de apariencia ordinaria. Si no puedes identificarlo, una guía informada puede aclarar el recurso oculto.",
  advice: {
    Love: "Mira primero a un viejo conocido o a la pareja que ya tienes al lado, y aprecia las fortalezas en lugar de fijarte solo en los defectos.",
    Career: "Usa tu propia especialidad y las oportunidades locales; el reconocimiento de una persona superior o una mirada nueva al personal existente puede revelar el mejor camino.",
    Wealth: "Comienza con tus medios reales y evita perseguir ganancias que no necesitas; para el comercio, enfatiza la calidad real y usa un intermediario con conocimiento."
  },
  reflection: "¿Qué estás buscando afuera que tal vez ya esté a tu alcance?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250067674"
},
{
  id: 34,
  title: "Lot 34",
  poem: "En público o en privado, actúa con cortesía, justicia y respeto;\nQue tu palabra sea leal y buena, y tu escucha perceptiva.\nEl corazón de abajo comprende todas las cosas con profundidad,\nBrillante como el sol de pie en el centro del cielo.",
  meaning: "La imagen es el sol rojo brillando directamente arriba. Los asuntos se muestran avanzando según el propio deseo.",
  explanation: "No hay problema en el corazón, y el agua de otoño está clara. No permanezcas en la duda; el asunto se une de forma natural.",
  interpretation: "La cortesía, el respeto, la integridad y la disposición a escuchar un buen consejo son la base del resultado favorable. Cuando la conducta deja la conciencia clara, disminuyen la confusión y el conflicto evitable.",
  advice: {
    Love: "Construye un buen vínculo a través de una conducta digna, cuidado genuino, respeto y atención al punto de vista de la otra persona.",
    Career: "La presentación, el habla, el servicio, la reputación y las buenas relaciones humanas son centrales para encontrar trabajo o hacer crecer una empresa.",
    Wealth: "La suerte advierte que la codicia puede frustrar la inversión; la calidad honesta, el trato confiable y las expectativas de ganancia modestas respaldan el comercio o una venta de propiedad."
  },
  reflection: "¿Qué acto de cortesía o integridad haría más claro el próximo paso?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250066958"
},
{
  id: 35,
  title: "The Thirty-Fifth Lot",
  poem: "Restaura tu vestimenta y tu gorro, renovando la vieja manera del hogar.\nSe dice que no se ganó mérito, y sin embargo el mérito está ahí.\nBarre las espinas que obstruyen el camino.\nCuando tres personas conversan, el asunto llega a un acuerdo.",
  meaning: "Esta es la imagen de restaurar el antiguo orden de un hogar; el cambio es muy favorable.",
  explanation: "No te preocupes ni dudes. Llegará un momento oportuno. Para el camino que viene, un cambio es adecuado.",
  interpretation: "Reagrúpate y recupera tu fuerza. Reforma lo que es débil, elimina obstáculos y consulta a las personas involucradas; el propósito compartido le da al proyecto sus mejores perspectivas.",
  advice: {
    Love: "Renueva tus hábitos y tu enfoque en lugar de repetir el mismo patrón; una versión más considerada de ti misma puede ayudar a una relación a comenzar, profundizar o repararse.",
    Career: "Aclara tu ambición, preséntate con cuidado, fortalece tus habilidades y vuelve a lanzarte con una forma de trabajar revisada.",
    Wealth: "Revisa el activo o el negocio, reconsidera la estrategia, elimina obstáculos prácticos y mejora lo que realmente ven los compradores o clientes antes de comprometer más dinero."
  },
  reflection: "¿Qué hábito u obstáculo pasado de moda debería despejarse antes de pedirle a otros que se unan a ti?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250065240"
},
{
  id: 36,
  title: "The Thirty-Sixth Lot",
  poem: "La enfermedad y el litigio pasados no deben molestarte.\nEn un lugar favorable, los recursos todavía pueden buscarse.\nComo un mono atado ahora liberado de su cadena,\nPuedes regresar a la cueva inmortal y vagar a tu gusto.",
  meaning: "Esta es la imagen de un mono liberado de su cadena; los asuntos son difíciles al principio y más fáciles después.",
  explanation: "Suelta la carga de tu corazón y ponte a gusto. Cuando llegue el momento, el camino se abre en una vía principal.",
  interpretation: "Esta suerte retrata el confinamiento como temporal. Sigue usando tus capacidades donde estás, calma la preocupación innecesaria, y prepárate para moverte cuando las restricciones realmente se aflojen.",
  advice: {
    Love: "Si estás soltera, valora la libertad que tienes ahora. Después de una ruptura difícil, la suerte aconseja contra forzar una reunión; usa el intervalo para recuperarte y vivir plenamente.",
    Career: "Un período de calma no necesita llenarse con solicitudes frenéticas o expansión. Descansa, observa las condiciones, y vuelve con energía cuando aparezca una apertura viable.",
    Wealth: "No reacciones por pánico ante fondos atados o un mercado tranquilo. Reevalúa con paciencia y espera condiciones más claras en lugar de forzar una venta o expansión."
  },
  reflection: "¿Qué podrías dejar de cargar mientras esperas a que se levante la verdadera restricción?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250064316"
},
{
  id: 37,
  title: "The Thirty-Seventh Lot",
  poem: "Si deseas seguridad y un tiempo más estable,\nUna vela al viento no está bien colocada.\nRecógela y siéntate dentro del salón profundo,\nPara que su luz se salve del temblor y encuentre quietud.",
  meaning: "Esta es la imagen de una vela sacudida por el viento; la cautela hace los asuntos más favorables.",
  explanation: "Asiéntate en un lugar tranquilo. Espera el orden y el momento correctos. Provocar problemas no trae bendición; mantenerse en el curso establecido es lo adecuado.",
  interpretation: "La posición actual se perturba con facilidad, como una llama expuesta al viento. Reduce la exposición, conserva la fuerza, y favorece la defensa paciente sobre un nuevo impulso.",
  advice: {
    Love: "Si la atención o la persecución están enfriando una relación tensa, haz una pausa y aprende lo que la otra persona necesita. No apresures el compromiso ni la reconciliación mientras el vínculo siga inestable.",
    Career: "Este es un momento para fortalecer la capacidad y preservar una posición viable, no para forzar un lanzamiento, un ascenso o un gran movimiento.",
    Wealth: "Mantente conservadora en un mercado volátil, evita una expansión de negocio frágil, y espera antes de una transacción de propiedad cuyas condiciones aún no son sólidas."
  },
  reflection: "¿Dónde protegería más una menor exposición y más paciencia lo que todavía tiene vida?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250063244"
},
{
  id: 38,
  title: "The Thirty-Eighth Lot",
  poem: "Cuando la luna brillante como espejo se alza de su funda,\nNube y niebla cortan su luz en oscura confusión.\nEspera con calma a que las nubes flotantes se dispersen.\nUn cambio adecuado puede dejar que la esperanza se persiga de nuevo.",
  meaning: "Esta es la imagen de nubes y niebla cubriendo la luna; mantente en lo establecido y espera el momento.",
  explanation: "La luna está oscurecida por nube y niebla. Lo inconcluso no debe forzarse todavía; mantente firme.",
  interpretation: "Un obstáculo ha interrumpido algo que parecía listo para comenzar. Espera a que la obstrucción pase, o revisa la forma en que procedes, antes de retomar el proyecto.",
  advice: {
    Love: "No presiones por una respuesta mientras las condiciones están nubladas. Deja que el obstáculo se aclare, y luego reconsidera tu propio enfoque.",
    Career: "Retrasa un gran impulso mientras la situación no esté clara; usa la pausa para identificar el bloqueo y preparar un método más viable.",
    Wealth: "Este no se presenta como un buen momento para invertir. Espera a que pasen las condiciones adversas, revisa la estrategia o el modelo de negocio, y mejora la presentación de una propiedad antes de buscar un trato."
  },
  reflection: "¿Es este un problema que necesita tiempo para aclararse, o un método que necesita cambiar?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250062062"
},
{
  id: 39,
  title: "The Thirty-Ninth Lot",
  poem: "Las noticias del confín del cielo son difíciles de abrir.\nNo dejes que los pensamientos ansiosos impulsen una búsqueda forzada.\nSi mueles una piedra esperando hacer un espejo,\nTu espíritu se agota, ¿y cuándo terminará el trabajo?",
  meaning: "Esta es la imagen de permanecer calmada y constante; los resultados esperados son insustanciales.",
  explanation: "Mil planes desperdiciarían el esfuerzo. Es mejor mantenerse en el curso antiguo y no perseguir esto con dolor.",
  interpretation: "Moler piedra no hará un espejo: el método actual no puede producir el resultado deseado. Deja de confundir más esfuerzo con progreso y reconsidera la meta misma.",
  advice: {
    Love: "El vínculo deseado no está disponible por la fuerza. Retírate de la búsqueda unilateral y no gastes más de ti misma tratando de reclamar lo que no se devuelve libremente.",
    Career: "Si el esfuerzo repetido no trae avance, pausa esa ruta, corrige lo que está dentro de tu conducta, y reconsidera la meta o el método.",
    Wealth: "No persigas retornos mientras el enfoque siga perdiendo dinero. Protege el capital, evita una venta o plan de negocio que no responde, y espera hechos que justifiquen un nuevo rumbo."
  },
  reflection: "¿Qué estás tratando de crear con un método que no puede producirlo?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250061746"
},
{
  id: 40,
  title: "The Fortieth Lot",
  poem: "El sol rojo se hunde en el oeste mientras la luna se alza en el este.\nEl yin crece mientras el yang retrocede: dos formas que cambian.\nSi una mujer recibe esta señal,\nLa bendición y el sustento aumentan a su satisfacción.",
  meaning: "Esta es la imagen del yin creciendo mientras el yang retrocede; los asuntos son difíciles al principio y más fáciles después.",
  explanation: "El lado yin favorece a las mujeres y no a los hombres. Al buscar un resultado, la dificultad precede al beneficio.",
  interpretation: "En el simbolismo tradicional de la suerte, la influencia se desplaza hacia el yin. La receptividad, la firmeza interior, la suavidad y la capacidad de dejar que otra parte lidere son más útiles ahora que la fuerza.",
  advice: {
    Love: "Deja que la pareja más receptiva tome la iniciativa después de la tensión inicial. En el marco con género de la fuente, se anima a la mujer a hablar con claridad sobre el cortejo, el matrimonio o la reparación.",
    Career: "Desarrolla y muestra tus fortalezas interiores, trata a la gente con calidez, y evita tratar de dominar el proceso; la sustancia y la compostura importan más.",
    Wealth: "El autocontrol, el trato honesto y una manera acogedora respaldan decisiones de inversión y negocio más sólidas; no dependas solo del impulso."
  },
  reflection: "¿Dónde podría funcionar mejor la receptividad y la firmeza interior que tratar de mantener el control?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250060207"
},
{
  id: 41,
  title: "The Forty-First Lot",
  poem: "Recuerda que no todo lo atractivo es bueno.\nPuede ser como tomar a un ladrón por tu propio hijo.\nNo codicies la pequeña dulzura ante tus ojos,\nPues más tarde puede volver como sufrimiento.",
  meaning: "Esta es la imagen de confundir a un ladrón con el propio hijo; el asunto no es adecuado, así que espera.",
  explanation: "Confía solo en lo que es sólido, y no tomes la decisión equivocada. Aunque el discernimiento cuesta esfuerzo, no lo descuides.",
  interpretation: "No confundas el placer inmediato con el beneficio duradero ni confundas la conducta dañina con lo bueno. La suerte advierte tanto contra sobornar a otros como contra dejarse comprar por ellos.",
  advice: {
    Love: "Mira más allá de la atracción y del deseo de establecerte rápido. Examina la probable realidad diaria, y no reabras una separación solo para escapar de estar sola.",
    Career: "Elige un rol o proyecto por sus condiciones a largo plazo, no por su recompensa o estatus inmediato; un rango mayor también puede traer cargas que no quieres.",
    Wealth: "Un mercado eufórico puede nublar el juicio. Rechaza la especulación, los incentivos y la ganancia de corto plazo que ignoran el costo total."
  },
  reflection: "¿Qué se ve dulce ahora pero podría pedir un precio inaceptable después?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250059865"
},
{
  id: 42,
  title: "The Forty-Second Lot",
  poem: "Preguntas por la gracia cuyo sustento no tiene límite.\nLa oración y los ritos se responden sin parcialidad.\nTodos los seres con sentimiento pueden recibir su uso,\nCompartiendo beneficio y alegría en una medida completa.",
  meaning: "Esta es la imagen del cielo extendiendo su gracia; los proyectos pueden llevarse a término.",
  explanation: "El soberano del cielo concede favor; no lo olvides de principio a fin. Mantén una práctica regular de reverencia y oración.",
  interpretation: "La fuente une la oración sincera con la conducta desinteresada. Busca lo que beneficia más que a ti misma, y deja que la equidad y el servicio guíen lo que haces.",
  advice: {
    Love: "Aborda un vínculo nuevo, que profundiza o que se repara con preocupación sincera por el bien de la otra persona, no solo por tu resultado deseado.",
    Career: "Trae un espíritu de contribución a una búsqueda de empleo o empresa, combinando esfuerzo sincero con la práctica espiritual que sea significativa para ti.",
    Wealth: "La ganancia privada por sí sola no es la medida aquí. Favorece el trato justo, los márgenes modestos, y las transacciones que sirvan a ambas partes, en lugar de tratar la oración como una promesa de ganancia."
  },
  reflection: "¿Cómo podría el resultado que buscas convertirse también en un beneficio genuino para otros?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250058531"
},
{
  id: 43,
  title: "The Forty-Third Lot",
  poem: "El cielo y la tierra se comunican, y todas las cosas se renuevan.\nCada una toma su forma y color, regocijándose en sí misma.\nLas miríadas de apariencias se vuelven todas vívidas.\nCada asunto encuentra armonía y contento.",
  meaning: "Esta es la imagen del cielo y la tierra encontrándose en armonía; pueden encontrarse personas útiles.",
  explanation: "El cielo da vida a todas las cosas. Los planes pueden avanzar, respaldados por la buena conducta mientras crece la influencia favorable.",
  interpretation: "Dos partes que parecían separadas ahora pueden trabajar juntas. Avanza un paso práctico a la vez, aporta tu propio trabajo, y recibe cooperación sin volverte complaciente.",
  advice: {
    Love: "No dejes que circunstancias modestas te hagan descartar la compatibilidad. Construye el vínculo poco a poco, y enfrenta la tensión con consideración hacia ambas partes.",
    Career: "Persigue el trabajo paso a paso, confiando en el esfuerzo y la integridad; el progreso es más fuerte cuando las condiciones favorables no debilitan tus estándares.",
    Wealth: "Favorece las posiciones pacientes de largo plazo y las relaciones constantes con clientes. Incluso una propiedad modesta puede encontrar comprador cuando el ajuste es correcto."
  },
  reflection: "¿Qué dos partes podrían crear algo nuevo trabajando en genuina armonía?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250057575"
},
{
  id: 44,
  title: "The Forty-Fourth Lot",
  poem: "Al encontrarte con un igual en el tablero de ajedrez, mantén oculto tu diseño.\nNegro y blanco permanecen sin decidir en el tablero.\nSi quieres saber quién gana al final,\nQuien mueve primero debe asegurar la ventaja.",
  meaning: "Esta es la imagen de encontrarse con un oponente igual en el ajedrez; los asuntos comienzan de forma favorable.",
  explanation: "Buscar un buen resultado es como jugar ajedrez. Para decidir el desenlace, mueve primero sin vacilación descuidada.",
  interpretation: "Con un oponente bien emparejado, el éxito depende de la observación, la adaptación y evitar errores innecesarios. Estudia el factor decisivo antes de comprometer tu movimiento.",
  advice: {
    Love: "Conoce el temperamento, los antecedentes y la compatibilidad de la otra persona antes de revelarlo todo o planear el matrimonio; la separación puede revelar un desajuste real.",
    Career: "Presenta tus fortalezas genuinas, repara tus debilidades, y no dejes pasar una buena apertura. El progreso requiere tanto preparación como tacto.",
    Wealth: "Una transacción puede depender de una condición clave. Identifícala mediante investigación y revisión de riesgos, en lugar de tratar un movimiento rápido como una victoria garantizada."
  },
  reflection: "¿Qué dato único mejoraría más tu próximo movimiento?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250056035"
},
{
  id: 45,
  title: "The Forty-Fifth Lot",
  poem: "La suavidad naturalmente supera a la dureza.\nUn hogar que acumula bondad encuentra gran bendición.\nSi alguien recibe esta señal,\nEs como encontrar néctar precioso cuando está sediento.",
  meaning: "Esta es la imagen de bendiciones acumuladas en la puerta del hogar; esperar el momento adecuado es favorable.",
  explanation: "El cielo y la tierra responden de forma poco común. La protección divina acompaña a la virtud y la bendición que se han cultivado.",
  interpretation: "Encuentra la fuerza con suavidad, no con más fuerza. La conducta amable, la humildad y la paciencia son los medios prácticos que esta suerte enfatiza.",
  advice: {
    Love: "Usa ternura, elogios sinceros y humildad. Donde sea apropiada la reparación, la calidez paciente es más útil que el orgullo herido.",
    Career: "Habla con tacto, preséntate con cuidado, y maneja los obstáculos sin agresión; la habilidad silenciosa puede lograr más que un empuje fuerte.",
    Wealth: "Conecta la prosperidad con la generosidad y los tratos respetuosos. El servicio cortés y la negociación paciente importan más que afirmar que la virtud garantiza la ganancia."
  },
  reflection: "¿Dónde podría una respuesta más suave lograr lo que la presión no ha logrado?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250055214"
},
{
  id: 46,
  title: "The Forty-Sixth Lot",
  poem: "Te insto a soportar y mantener tu antiguo sustento.\nMantén firme el cuerpo y la mente; no escuches consejo torcido.\nEspera hasta que alguien preste un toque ligero de ayuda,\nY los árboles marchitos en todo el jardín florecerán de nuevo.",
  meaning: "Esta es la imagen de un árbol marchito floreciendo; el asunto tiene su propio camino hacia la finalización.",
  explanation: "Mantén el curso antiguo y permanece quieta. El asunto puede resolverse; el movimiento precipitado trae problemas, mientras la quietud evita faltas.",
  interpretation: "Preserva lo que es sólido hasta que aparezca un catalizador genuino o una presentación útil. Este es un período para la firmeza, no para forzar la vida de vuelta a una situación dormida.",
  advice: {
    Love: "Deja que las presentaciones y el tiempo hagan su trabajo. No persigas lo que claramente no es tuyo; atesora un vínculo existente y usa calidez, no presión, si está tenso.",
    Career: "Continúa con firmeza durante un período escaso y mantente receptiva a una referencia confiable. Una apertura posterior puede importar más que el movimiento inquieto ahora.",
    Wealth: "No abandones un plan sólido solo porque esté en una fase difícil. Reevalúa con calma, y reconoce que una venta puede requerir el intermediario o la presentación correctos."
  },
  reflection: "¿Qué vale la pena preservar en silencio hasta que llegue la ayuda adecuada?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250054274"
},
{
  id: 47,
  title: "The Forty-Seventh Lot",
  poem: "Flores añadidas al brocado hacen los colores más brillantes.\nCuando llega la fortuna, el sustento y el movimiento traen doble alegría.\nNo te preguntes por qué el reconocimiento ha llegado tarde.\nUn éxito puede llevar tu nombre por los cuatro mares.",
  meaning: "Esta es la imagen de la bendición y el sustento llegando juntos; los asuntos son muy favorables.",
  explanation: "Un hijo tiene a ambos padres. Observa el momento y espera la celebración; una meta de toda la vida puede cumplirse, aunque el destino fija su temporada.",
  interpretation: "La imagen central de la suerte es la alegría añadida a una base ya fuerte. Enfatiza especialmente el logro tardío: la reputación y el trabajo paciente pueden madurar más tarde en lugar de rápidamente.",
  advice: {
    Love: "No trates el retraso como fracaso. Cuando aparezca una buena oportunidad de encontrarte, comprometerte o reparar, actúa sin vacilación innecesaria y mantén las pequeñas riñas en proporción.",
    Career: "Una larga búsqueda o años de trabajo constante pueden construir hacia el reconocimiento. Sigue cultivando un buen nombre en lugar de medir el camino solo por los resultados tempranos.",
    Wealth: "Usa un horizonte largo para invertir, hacer negocios o propiedad, recordando que la paciencia sola no puede garantizar un precio o retorno alto."
  },
  reflection: "¿Qué fortaleza largamente desarrollada podría finalmente estar lista para dar fruto visible?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250053025"
},
{
  id: 48,
  title: "The Forty-Eighth Lot",
  poem: "Cuando llega el otoño, el pájaro kun se transforma en gran peng.\nSe eleva en plenitud, ascendiendo sin restricción.\nAtraviesa directo más allá de diez mil millas de cielo nublado.\nNingún pájaro ordinario puede igualarlo.",
  meaning: "Esta es la imagen del kun transformándose en el peng; un gran ascenso sigue al cambio.",
  explanation: "El kun se vuelve el peng, más allá de las demás aves. Arranca la canela fragante, y la bendición y el sustento aumentan.",
  interpretation: "Lo que parece poco notable ahora puede contener la capacidad para un desarrollo mucho mayor. Sigue construyendo con paciencia y deja que la escala siga a la preparación en lugar de la exhibición vacía.",
  advice: {
    Love: "Permite que un vínculo crezca más allá de su forma actual sin exigir un resultado grandioso antes de que se hayan desarrollado la confianza y la preparación.",
    Career: "Los ideales altos pueden prolongar una búsqueda de empleo, pero la preparación disciplinada puede respaldar una expansión posterior. Construye hacia el rol mayor en lugar de solo imaginarlo.",
    Wealth: "Toma una visión a largo plazo, mantén una conducta sólida, y evita abandonar un plan considerado a medio camino. En propiedad, la fijación de precios realista importa para que un trato pueda cerrarse."
  },
  reflection: "¿Qué preparación haría sostenible un rol futuro más grande?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250052862"
},
{
  id: 49,
  title: "The Forty-Ninth Lot",
  poem: "Los planes para todos los asuntos son como agua congelada en hielo.\n¿Por qué sufrir a través de ellos por tacañería o codicia?\nEs mejor sentarse tranquila con un corazón asentado,\nY esperar sin duda al cambio necesario.",
  meaning: "Esta es la imagen del agua congelándose en hielo; la incertidumbre pide mantenerse en el curso establecido.",
  explanation: "El agua se congela en hielo, y el hielo se derrite de vuelta en agua. Los planes pueden pasar por este ciclo antes de que las condiciones realmente cambien.",
  interpretation: "La situación se ha vuelto más rígida y difícil. No dejes que la codicia fuerce el movimiento; espera a que las condiciones y la verdad del asunto se aclaren antes de actuar de nuevo.",
  advice: {
    Love: "El cortejo o el compromiso se retrasan en un período frío. Espera condiciones más cálidas; donde la reparación sea mutua, la calidez paciente puede ayudar a descongelar la distancia.",
    Career: "Una búsqueda de empleo o una empresa pueden permanecer estancadas hasta que mejore el clima más amplio. Mantente preparada sin forzar una apertura que no existe.",
    Wealth: "No persigas ganancia en un mercado congelado. Preserva la flexibilidad, pausa una transacción que no responde, y resiste usar la generosidad como si garantizara suerte financiera."
  },
  reflection: "¿Qué decisión puede esperar hasta que la situación sea lo bastante fluida para responder?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250051709"
},
{
  id: 50,
  title: "The Fiftieth Lot",
  poem: "A través de los cinco lagos y los cuatro mares, los barcos pueden viajar.\nAlza la vela en alto y sostén firme el timón.\nFavorecida por un viento de cola, ve adonde te lleve.\nUn barco lleno de tesoro trae contento.",
  meaning: "Esta es la imagen de navegar con un viento de cola; los asuntos avanzan con fluidez y favorablemente.",
  explanation: "Está a gusto y sin prisa; la fuerza excesiva es innecesaria. Los recursos y el sustento son abundantes, dando motivo de satisfacción.",
  interpretation: "Las condiciones favorables respaldan un movimiento amplio, pero el timón todavía importa. Expande sin abandonar el principio, porque el éxito puede debilitar la disciplina si se da por sentado.",
  advice: {
    Love: "Deja que la conexión se desarrolle naturalmente a través de la distancia o las circunstancias, respetando los deseos de la otra persona y evitando la terquedad.",
    Career: "Busca ampliamente, trabaja con responsabilidad, y conserva tus principios a medida que crece la oportunidad; las personas útiles pueden fortalecer un ascenso o proyecto.",
    Wealth: "Diversifica el riesgo y usa reglas claras de entrada y salida. El marketing amplio puede ayudar al negocio o la propiedad, pero un viento favorable no es permiso para ignorar los límites."
  },
  reflection: "¿Qué principio debe seguir siendo tu timón mientras las condiciones son favorables?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250050622"
},
{
  id: 51,
  title: "The Fifty-First Lot",
  poem: "Al inicio del verano los días se alargan.\nTodos están afligidos por el calor poco común.\nEl cielo comprende la angustia de la gente\nY envía una brisa fragante de vez en cuando para traer frescor.",
  meaning: "Esta es la imagen de una brisa refrescante bajo el cielo de verano; los planes son firmes.",
  explanation: "No vaciles sobre avanzar o retroceder. El momento adecuado llega por sí mismo, así que las esperanzas que persigues no necesitan causar ansiedad.",
  interpretation: "El alivio puede llegar a través de una ayuda que todavía no es visible. Recibe con gratitud la asistencia de un benefactor sincero, mientras continúas el esfuerzo que hace útil esa ayuda.",
  advice: {
    Love: "Un encuentro, presentación o mediación puede aliviar la soledad o el conflicto. Reconoce la apertura, pero deja que la elección mutua determine lo que sigue.",
    Career: "Combina el trabajo constante con apertura a la referencia o el apoyo. La práctica espiritual puede ofrecer compostura, pero no reemplaza la preparación.",
    Wealth: "Los resultados siguen parcialmente fuera de tu control. Usa un servicio al cliente ético y términos de transacción sólidos en lugar de suponer que la ayuda favorable garantiza una ganancia."
  },
  reflection: "¿Qué forma tranquila de ayuda podrías estar lista para notar y recibir?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250049775"
},
{
  id: 52,
  title: "The Fifty-Second Lot",
  poem: "Atrapar la luna en el agua desperdicia tu trabajo.\nTodo ese trabajo se gasta, y sin embargo nada se gana.\nNo confíes en el chisme ocioso y las palabras imprudentes.\nEl esfuerzo mal aplicado hace difícil alcanzar la meta.",
  meaning: "Esta es la imagen de atrapar la luna en el agua; lo que se intenta no llega a completarse.",
  explanation: "No creas informes falsos. Desperdician el esfuerzo y perturban la mente. Las condiciones en casa son desfavorables, así que no actúes de forma precipitada.",
  interpretation: "Lo deseado puede verse pero no puede asirse con los medios presentes. Responde a la persuasión externa con razón; una ayuda cualificada puede revelar una manera de convertir la apariencia en algo práctico.",
  advice: {
    Love: "La suerte trata esta búsqueda como probable de terminar vacía y aconseja aceptar una ruptura en lugar de gastar más de tu juventud en ella.",
    Career: "Si la misma búsqueda o empresa sigue inaccesible, deja de seguir rumores, mejora tu conducta y relaciones, y busca una ruta más concreta.",
    Wealth: "No confundas una imagen atractiva con un retorno alcanzable. Protege los ahorros, evita un trato de propiedad inviable, y construye confianza real con los clientes en lugar de perseguir habladurías."
  },
  reflection: "¿Estás persiguiendo lo real, o solo su reflejo?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250048158"
},
{
  id: 53,
  title: "The Fifty-Third Lot",
  poem: "Un tiempo de frustración se convierte en plenitud.\nEl canto del dragón y el rugido del tigre se responden mutuamente.\nUn camino a través de las nubes azules finalmente se alcanza.\nEl reconocimiento prometido puede esperarse todavía.",
  meaning: "Esta es la imagen del dragón y el tigre sonando juntos; los asuntos se mueven con concordia y hay esperanza.",
  explanation: "Cuando se te diga ir, ve; cuando se te dirija a seguir, procede. Un paso se abre por sí solo, y el final puede traer beneficio.",
  interpretation: "Un contratiempo puede convertirse en la fuerza que desarrolla coraje y capacidad. Cuando aparece una apertura genuina, enfréntala directamente en lugar de dejar que la dificultad anterior decida el futuro.",
  advice: {
    Love: "Una decepción temprana no tiene por qué definir el vínculo. Enfrenta la dificultad con honestidad y observa si ambas personas pueden usarla para construir un compromiso más fuerte.",
    Career: "Trata un obstáculo como información y entrenamiento. Si el camino subyacente sigue siendo sólido, continúa con coraje y un método viable.",
    Wealth: "La adversidad puede crear oportunidad, pero los precios bajos no garantizan una ganancia posterior. Combina el coraje con la diligencia debida, los límites de riesgo y la capacidad de esperar."
  },
  reflection: "¿Cómo podría este contratiempo convertirse en un entrenamiento útil en lugar de un veredicto final?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250047967"
},
{
  id: 54,
  title: "The Fifty-Fourth Lot",
  poem: "Un tesoro ganado en un sueño desaparece al despertar.\nLo que se cuenta de la montaña de la bruja es solo ilusión.\nSi preguntas por matrimonio, enfermedad o litigio,\nBuscar otro camino es el curso adecuado.",
  meaning: "Esta es la imagen de ganar tesoro en un sueño; las apariencias son muchas, pero la sustancia es escasa.",
  explanation: "Como la luna en el agua, la imagen cambia de longitud pero no puede poseerse. Las circunstancias tienen sus límites; el argumento no puede volver sólido lo irreal.",
  interpretation: "El resultado deseado parece presente pero no puede obtenerse por esta ruta. No te sacrifiques por una apariencia hermosa; busca otro camino práctico hacia adelante.",
  advice: {
    Love: "Aléjate de una búsqueda que existe sobre todo en la esperanza, y deja espacio para una relación con sentimiento mutuo real.",
    Career: "Cambia la dirección de una búsqueda de empleo improductiva. Para este proyecto, un trabajo asalariado puede ser más adecuado que cargar con todo el peso de la propiedad.",
    Wealth: "Las promesas de riqueza repentina pueden evaporarse. Busca otra ruta financiera, y no compres propiedad asumiendo que debe generar ganancia."
  },
  reflection: "¿Qué posibilidad atractiva desaparece cuando la pones a prueba contra la realidad práctica?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250046602"
},
{
  id: 55,
  title: "The Fifty-Fifth Lot",
  poem: "Un padre digno pasa su camino al hijo, y el hijo al nieto.\nLa ropa y el sustento son abundantes, y el hogar es rico.\nEn salones honrados, la gente vive feliz.\nComen cuando tienen hambre y duermen cuando están cansados.",
  meaning: "Esta es la imagen de unir tramos de bambú para guiar el agua de manantial; los planes y las esperanzas son favorables.",
  explanation: "La virtud ancestral cobija a las generaciones posteriores con bendición y sustento, trayendo honor y abundancia al hogar.",
  interpretation: "Una tradición familiar sólida, un hogar cálido y una buena conducta heredada forman el apoyo en esta suerte. Continúa esas virtudes en lugar de tratar la comodidad como un derecho.",
  advice: {
    Love: "Haz saber tu interés sin ostentación, respeta el consejo de la familia al planear el matrimonio, y usa la tolerancia en lugar del orgullo durante pequeñas disputas.",
    Career: "Apóyate en tradiciones sólidas, relaciones de confianza y el conocimiento ya disponible en tu hogar o comunidad.",
    Wealth: "Usa el conocimiento y las redes establecidas con responsabilidad, y comparte la abundancia genuina a través de causas útiles; la herencia o las conexiones son apoyo, no una garantía de éxito."
  },
  reflection: "¿Qué valor heredado merece transmitirse en lugar de solo disfrutarse?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250045410"
},
{
  id: 56,
  title: "The Fifty-Sixth Lot",
  poem: "El barranco es estrecho, sus piedras ásperas, y el agua ruidosa.\nImpulsar el bote con la pértiga requiere fuerza y arriesga lesión.\nLa ruta apunta hacia el río ancho más adelante,\nDonde el viento está quieto y la marea nivelada, y el esfuerzo puede aliviarse.",
  meaning: "Esta es la imagen de un bote en un arroyo estrecho; los asuntos son difíciles al principio y más fáciles después.",
  explanation: "En los bajíos rocosos, impulsar el bote es difícil. Una vez dirigido al río que viene, el viento y la vela pueden moverse con fluidez.",
  interpretation: "No permanezcas confinada a un canal que exige un esfuerzo peligroso. Consulta a las personas involucradas, toma guía de la experiencia, y rechaza los atajos tentadores hasta que la turbulencia se haya asentado.",
  advice: {
    Love: "Pide perspectiva a una persona experimentada y confiable. Investiga con cuidado una nueva pareja, y habla del compromiso con la familia en lugar de decidir sola.",
    Career: "Busca consejo de personas que conocen la ruta, especialmente cuando una oferta se vea inusualmente tentadora. Un plan sólido importa más que forzar el obstáculo inmediato.",
    Wealth: "Investiga el mercado, consulta experiencia cualificada, y no dejes que las aparentes gangas o las ganancias rápidas te arrastren a un canal costoso."
  },
  reflection: "¿Quién comprende lo bastante bien el canal más amplio para ayudarte a salir de este estrecho?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250044383"
},
{
  id: 57,
  title: "The Fifty-Seventh Lot",
  poem: "Deja que lo correcto e incorrecto ocioso pase por tus oídos como el viento.\nLa buena ropa y el sustento se sostienen bajo el sol de mediodía.\nDeberías recordar la experiencia de años pasados.\nTu comprensión entonces coincidirá con la mía.",
  meaning: "Esta es la imagen de un niño que ve a su madre; los asuntos son favorables cuando aparecen personas útiles.",
  explanation: "El avance y los planes son muy favorables. Procede con sinceridad total, y el florecimiento puede seguir.",
  interpretation: "No bailes al ritmo de cada rumor. Valora la vida estable ya presente, recuerda lo que la experiencia ha enseñado, y acepta el apoyo confiable de la familia, los amigos o una figura mayor.",
  advice: {
    Love: "La calidez y la familiaridad pueden sostener un vínculo, incluso cuando hay demasiado chisme. No agrandes cada comentario o rumor de terceros; usa palabras amables para reparar riñas innecesarias.",
    Career: "Un contacto útil o un supervisor protector puede ofrecer apoyo. Mantén tu propio juicio firme en lugar de seguir los murmullos del trabajo.",
    Wealth: "Conténtate con provisión adecuada, acepta ingresos modestos y estables, y no negocies ni gastes según habladurías."
  },
  reflection: "¿Qué lección antigua puede evitar que los rumores de hoy te saquen de curso?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250043026"
},
{
  id: 58,
  title: "The Fifty-Eighth Lot",
  poem: "Recuerda el consejo leal y las palabras bien intencionadas.\nNo busques algún oficio distinto en otra parte.\nTe insto a mantener tu antiguo sustento.\nElimina el resto, y hay poco motivo de preocupación.",
  meaning: "Esta es la imagen de mantener el propio sustento establecido; no actúes de forma precipitada.",
  explanation: "Quédate donde puedas quedarte y sigue el camino antiguo. Aprende algo nuevo revisando lo conocido; ¿por qué buscar otro camino?",
  interpretation: "Favorece la sustancia práctica sobre la vanidad. Escucha el consejo honesto aunque sea incómodo, resiste la tentación halagadora, y sigue trabajando fielmente con lo que ha demostrado ser sólido.",
  advice: {
    Love: "Juzga a una pareja por lealtad, bondad e integridad en lugar de estatus o riqueza. Usa el mismo estándar al decidir si comprometerte o reconciliarte.",
    Career: "Se favorece el camino más cercano o establecido. Aplica el consejo experimentado y no compitas por un cambio solo porque otro lugar se vea más impresionante.",
    Wealth: "Procede con cautela, obedece reglas de transacción sólidas, y mantén el negocio dentro de sus límites apropiados. No dejes un plan probado por una promesa más deslumbrante."
  },
  reflection: "¿Qué consejo honesto has resistido porque un camino más halagador se veía más brillante?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250042898"
},
{
  id: 59,
  title: "The Fifty-Ninth Lot",
  poem: "Subes directo a una torre alta para esconderte,\nY sin embargo espinas y matorrales la rodean por todos lados.\n¿Quién sabía que la creación lo había dispuesto así?\nLa plenitud se convierte en cambio en decepción.",
  meaning: "Esta es la imagen de mantenerse en el curso ordinario y esperar el momento; mantente en lo establecido.",
  explanation: "Como alguien aturdido por la bebida, deberías mantener el camino antiguo. Espera hasta que llegue el momento, y evita añadir falta o daño.",
  interpretation: "Evitar no elimina las consecuencias. Enfrenta la parte que te corresponde, corrige la conducta dañina, reduce la exposición, y usa la acción ética en lugar del ocultamiento para dar forma a lo que viene.",
  advice: {
    Love: "Este no es un momento favorable para forzar una pareja. Una búsqueda puede llevar al conflicto, y después de la separación la suerte favorece la autoexaminación sobre la búsqueda renovada.",
    Career: "Una búsqueda o empresa difícil pide corrección y contención. Si las pérdidas continúan, retirarse puede reducir el daño mejor que mantener las apariencias.",
    Wealth: "La fuente advierte de pérdidas en inversión y negocios. Evita nueva exposición, limita el daño en una venta deficiente, y no trates la práctica moral como una garantía de recuperación."
  },
  reflection: "¿Qué consecuencia necesita enfrentarse directamente en lugar de esconderse de ella?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250041098"
},
{
  id: 60,
  title: "The Sixtieth Lot",
  poem: "Cargar leña para apagar un fuego hace más humo.\nLas llamas consumen tres mil mundos y luego mil más.\nSi preguntas por planes, proyectos, ir o venir,\nEs mejor recogerte a ti misma y dejar de preocupar el asunto.",
  meaning: "Esta es la imagen de cargar leña para apagar un fuego; mantenerse en el curso antiguo es más favorable.",
  explanation: "Por muchos que sean los planes, un momento puede terminarlos. Asienta tu corazón y mantente firme; solo entonces puede disminuir la preocupación.",
  interpretation: "El método actual está alimentando el problema y puede extender el daño más allá de su punto de partida. Detén el ciclo, cálmate, y examina si el enfoque opuesto sería más útil.",
  advice: {
    Love: "No busques una relación solo para escapar de la soledad, presiones a una persona que no está dispuesta, fuerces el avance, o persigas culpas después de una traición. Más presión puede profundizar el dolor.",
    Career: "Una mente serena y un método cambiado son esenciales. No respondas a malos resultados con más esfuerzo ciego ni busques el ascenso a través del mismo comportamiento ineficaz.",
    Wealth: "El fuerte deseo de ganancia puede empeorar el juicio. Pausa en lugar de promediar hacia abajo en una idea fallida, reconsidera el método del negocio, y evita forzar una transacción de propiedad."
  },
  reflection: "¿Qué remedio intentado está en realidad alimentando el problema?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250040170"
},
{
  id: 61,
  title: "The Sixty-First Lot",
  poem: "De día, recita poesía; bajo la luna, canta.\nHaz tu papel en la reunión y ríe con soltura.\nEn el lugar del encuentro, poco puede permanecer oculto.\nLas voces se unen en aplauso y un estribillo resonante.",
  meaning: "Esta es la imagen de personas felices disfrutando entre sí; los asuntos son muy favorables.",
  explanation: "Una persona agraciada está en la casa, cantando poemas y canciones. La alegría llena el lugar, y el disfrute sencillo es suficiente.",
  interpretation: "La suerte asocia un buen resultado con el optimismo y la buena conducta. Encuentra a la gente con apertura, ofrece cortesía y disfrute, y deja que incluso un papel modesto contribuya al conjunto.",
  advice: {
    Love: "Saluda a la gente con calidez, acércate entre encuentros, y haz invitaciones relajadas. Un vínculo existente puede ser adecuado para el compromiso cuando las dos vidas realmente encajan.",
    Career: "Preséntate de forma pulcra y cortés, y construye el trabajo alrededor del servicio respetuoso. Tratar bien a clientes y colegas es parte del resultado.",
    Wealth: "Una bienvenida alegre respalda los negocios y la negociación, pero el optimismo no sustituye la diligencia debida. Deja que la generosidad siga siendo voluntaria, no un trato por retornos."
  },
  reflection: "¿Cómo podrían los buenos modales y el disfrute genuino mejorar el próximo encuentro?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250039318"
},
{
  id: 62,
  title: "The Sixty-Second Lot",
  poem: "Del alba al ocaso, confía en el apoyo de Buda.\nAunque se encuentre el peligro, no necesita convertirse en desastre.\nSi un benefactor viene a guiarte hacia adelante,\nEntonces la bendición y el sustento pueden seguir juntos.",
  meaning: "Esta es la imagen de mantenerse en el curso antiguo con seguridad; los asuntos mejoran cuando aparece una persona útil.",
  explanation: "Permanece firme. Un nombre puede darse a conocer en todas direcciones; comenzar de nuevo puede revelar lo bueno dentro de lo que parecía peligroso.",
  interpretation: "Cuando aparece la dificultad, mantente firme en lugar de actuar precipitadamente. Un benefactor, mentor o práctica espiritual puede ayudar a revelar una ruta más segura hacia una vida renovada.",
  advice: {
    Love: "Espera a través del obstáculo actual y mantente abierta a una presentación o mediadora confiable antes de presionar por el cortejo, el matrimonio o la reconciliación.",
    Career: "Preserva tu posición mientras buscas a una guía capaz, una referencia u otro apoyo. Una empresa difícil puede necesitar tiempo y ayuda externa para respirar de nuevo.",
    Wealth: "Si los fondos están atrapados o el negocio está tenso, busca asistencia cualificada antes de actuar. La ayuda puede mejorar las decisiones, pero ni un benefactor ni la oración garantizan la recuperación."
  },
  reflection: "¿Qué tipo de guía te ayudaría a moverte sin convertir la dificultad en peligro?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250038878"
},
{
  id: 63,
  title: "The Sixty-Third Lot",
  poem: "Una aguja se perdió de un bote en días pasados.\nHoy todavía la buscas en el mar.\nAunque pudiera encontrarse la aguja original,\nCostaría gran trabajo y turbación de mente.",
  meaning: "Esta es la imagen de buscar una aguja en el mar; los asuntos consumen pensamiento y trabajo.",
  explanation: "La bendición es la base del sustento, y el sustento puede sembrar más bendición. El punto es simple: procede con cuidado y contención.",
  interpretation: "Una pequeña cosa perdida puede exigir un esfuerzo desproporcionado a su valor. Suelta donde puedas, mantén el problema menor en perspectiva, y reserva energía para el camino mayor.",
  advice: {
    Love: "No dejes que una pequeña dificultad eclipse todo el vínculo. Después de una ruptura, sopesa si la recuperación justificaría el costo emocional antes de intentarlo de nuevo.",
    Career: "Continúa en el camino principal a pesar de pequeños contratiempos. Competir por un título menor o cambiar de rumbo puede costar más atención de la que devuelve.",
    Wealth: "No persigas una pérdida antigua solo porque todavía te molesta. Compara el esfuerzo y el riesgo de la transacción con la ganancia modesta que realmente pueda estar disponible."
  },
  reflection: "¿Qué pequeña recuperación está exigiendo más energía de la que vale?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250037748"
},
{
  id: 64,
  title: "The Sixty-Fourth Lot",
  poem: "Un pez de escamas doradas nada en las olas azul verdosas,\nRodeado en secreto por redes por todos lados.\nNo puede idear ninguna forma de girar y escapar.\nEn la puerta de los manantiales de abajo, se lamenta sola.",
  meaning: "Esta es la imagen de un pez atrapado en una red; la vigilancia y la prevención son apropiadas.",
  explanation: "Viviendo entre el polvo del mundo, la desgracia puede llegar sin esperarla. Nota con anticipación y protégete de antemano para evitar el desastre.",
  interpretation: "Una posición libre y favorable puede quedar cercada por una trampa externa. La prevención importa más que nada: inspecciona los compromisos temprano, porque escapar se vuelve difícil una vez que todo lado está atado.",
  advice: {
    Love: "Evita un vínculo que te atrapa en un enredo sin resolver. Si ya has escapado de una separación dolorosa, no regreses sin evidencia clara de cambio.",
    Career: "Examina trabajos, ascensos y proyectos en busca de restricciones ocultas antes de entrar. Un movimiento prestigioso todavía puede volverse confinante.",
    Wealth: "La suerte aconseja no entrar en una inversión o compra de propiedad que pudiera bloquear los fondos. Mantén el negocio conservador y comprende los términos de salida de antemano."
  },
  reflection: "¿Qué compromiso necesita un plan de salida antes de que entres en él?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250036243"
},
{
  id: 65,
  title: "The Sixty-Fifth Lot",
  poem: "La felicidad presente aún no es la verdadera felicidad.\n¿El peligro es peligroso, y la seguridad es segura?\n¿Por qué cortar tu propia carne solo para hacer una herida?\nEs mejor mantener tu lugar y esperar el momento del retorno.",
  meaning: "Esta es la imagen de cortar carne y hacer una herida; mantente en el curso antiguo y espera.",
  explanation: "Sabe cuándo parar, y para; sabe cuándo ensanchar el corazón, y está a gusto. Cortar la propia carne solo trae el mismo dolor.",
  interpretation: "No resuelvas una carencia creando otra. Lo que parece alivio inmediato puede llevar daño oculto; detén la respuesta de parche y espera en lugar de moverte de una herida a la siguiente.",
  advice: {
    Love: "Una nueva pareja, un compromiso más cercano o un viejo vínculo reavivado puede parecer que cura la soledad presente mientras preserva el problema subyacente. Mira más allá del primer alivio.",
    Career: "Un trabajo, proyecto o ascenso atractivo puede exigir un precio no visible al principio. Cuenta el costo total antes de dejar una posición más segura.",
    Wealth: "Una ganancia aparente puede ocultar una pérdida. Da un paso atrás frente a la inversión o idea de negocio, investiga una propiedad con cuidado, y evita mover dinero solo para cubrir otro vacío."
  },
  reflection: "¿Estás sanando el problema, o moviendo la herida a otro lugar?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250035496"
},
{
  id: 66,
  title: "The Sixty-Sixth Lot",
  poem: "En un camino peligroso, caballo y viajero van lejos.\nUna oveja apartada de su rebaño es acorralada por un tigre.\nEn un bajío peligroso, un bote encuentra viento y olas que lo vuelcan.\nAl final de la primavera, las flores marchitas sufren la escarcha que cae.",
  meaning: "Esta es la imagen de las intenciones volviéndose obstruidas; espera el momento.",
  explanation: "Permanece quieta y asentada. Mantente dentro de tus límites propios y evita la preocupación innecesaria; no persigas esperanzas vacías, sino vive a gusto.",
  interpretation: "Varias condiciones débiles han llegado juntas, dejando poco margen de maniobra. No añadas exposición; mantente quieta, protege lo esencial, y deja que pase el intervalo difícil.",
  advice: {
    Love: "Las condiciones para un vínculo nuevo o existente son pobres, y seguir persiguiendo es poco probable que ayude. Si la separación ya está en marcha, la suerte aconseja dejar ir este apego.",
    Career: "Tanto tu preparación personal como el mercado más amplio necesitan fortalecerse. Evita forzar un trabajo, ascenso, proyecto o movimiento hasta que una de esas condiciones mejore materialmente.",
    Wealth: "No esperes ganancia cuando tanto tu capacidad como el mercado están débiles. Evita nuevas inversiones o compras de propiedad y mantén un negocio problemático a la defensiva."
  },
  reflection: "¿Qué recurso esencial necesita protección hasta que mejoren las condiciones que te rodean?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250034214"
},
{
  id: 67,
  title: "The Sixty-Seventh Lot",
  poem: "Una balanza dorada pesa tan equilibrada como tu corazón.\nNada se reduce o aumenta, se hace pesado o ligero.\nPorque tu naturaleza de toda la vida es recta,\nAun sin letras, los principios de la justicia son claros.",
  meaning: "Esta es la imagen de un corazón equilibrado y recto; los asuntos permanecen estables y muy favorables.",
  explanation: "Mantén el corazón equilibrado y honesto, y maneja bien las relaciones humanas. Permanece dentro de tu papel adecuado, y todo bajo el cielo está en paz.",
  interpretation: "Esta suerte vincula el logro con la constancia, el trabajo silencioso, la equidad y la honestidad simple. La profundidad en un proyecto importa más que el movimiento inquieto o el discurso elaborado.",
  advice: {
    Love: "Favorece la devoción constante y la compatibilidad natural sobre la exhibición. Un vínculo de larga data puede estar listo para profundizar, y la reparación requiere la misma constancia de ambas personas.",
    Career: "Trabaja de forma práctica, profundiza en un área de experiencia, y deja que un historial de servicio honesto construya reconocimiento con el tiempo.",
    Wealth: "Usa un horizonte largo solo para activos que entiendas y puedas sostener con prudencia. La especialización y el negocio constante pueden respaldar retornos graduales, pero la duración por sí sola no ofrece garantía."
  },
  reflection: "¿Dónde te serviría mejor la constancia y la medida justa que otro cambio?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250033852"
},
{
  id: 68,
  title: "The Sixty-Eighth Lot",
  poem: "La alegría y la bendición llenan la puerta de tu hogar;\nUna casa que hace el bien se vuelve brillante y próspera.\nEl matrimonio, la cosecha y cada plan avanzan;\nAun la enfermedad encuentra el remedio adecuado y se alivia.",
  meaning: "La imagen es la cálida primavera tardía, cuando cien flores se abren por sí solas. La bondad trae bendición al hogar.",
  explanation: "No vaciles. Aparecen personas útiles, y los asuntos avanzan con fluidez.",
  interpretation: "Esta suerte vincula la buena fortuna duradera con un hogar y una vida construidos sobre la bondad. Las puertas se abren con más facilidad ahora, y el apoyo tiende a llegar cuando se necesita.",
  advice: {
    Love: "Un momento favorable para el compromiso o los planes familiares. Deja que la calidez y la generosidad guíen.",
    Career: "Hay apoyos cerca de ti. Da un paso adelante y acepta la ayuda o el reconocimiento.",
    Wealth: "Se favorecen las ganancias constantes. Mantén los acuerdos claros y comparte parte de tu buena fortuna."
  },
  reflection: "¿Qué bondad has sembrado que ahora está lista para florecer?"
},
{
  id: 69,
  title: "The Sixty-Ninth Lot",
  poem: "En invierno, una rama de ciruelo se alza en la cresta de la montaña;\nSus hojas caen y sus ramitas se secan, pero nunca se quiebra.\nUna vez que llega la noticia de la primavera cálida,\nFlorecerá de nuevo, primera entre todas las flores.",
  meaning: "La imagen es una flor de ciruelo invernal que espera la primavera y entonces florece antes que las demás.",
  explanation: "Lo que parece vacío no está vacío. Espera a que la temporada cambie; las cosas van mejor un poco después.",
  interpretation: "Estás en una temporada fría y desnuda, pero tus raíces están vivas. Esta suerte promete una segunda floración, a menudo después de un contratiempo, siempre que no te rindas durante la espera.",
  advice: {
    Love: "Una segunda oportunidad o un vínculo renovado es posible, pero necesita tiempo. No lo apresures en la temporada fría.",
    Career: "Mantén tu posición durante el período lento. El reconocimiento llega después, y puede ser fuerte.",
    Wealth: "Sé cuidadosa con el dinero por ahora y espera un mejor momento antes de expandirte."
  },
  reflection: "¿Qué en ti sigue vivo, incluso en este invierno?"
},
{
  id: 70,
  title: "The Seventieth Lot",
  poem: "Mañana tras mañana, como una abeja recogiendo flores,\nVuelas al suroeste, y luego al este.\nCuando la primavera termina y las flores se marchitan, nada queda por encontrar,\nY aun así el corazón sigue volando el mismo camino de siempre.",
  meaning: "La imagen es una abeja ocupada que sigue volando de flor en flor. El ajetreo cansa el cuerpo y el corazón.",
  explanation: "El movimiento constante trae poco. Estar quieta es mejor que seguir maquinando ahora.",
  interpretation: "Mucho esfuerzo está saliendo en todas direcciones, pero la temporada que lo hacía valioso está terminando. Esta suerte te pide detener un patrón antiguo que ya no trae nada de vuelta.",
  advice: {
    Love: "Una conexión inquieta o errante puede no durar. Busca firmeza en lugar de emoción.",
    Career: "Correr tras muchas cosas a la vez te está agotando. Elige una y deja ir el resto.",
    Wealth: "El gasto y los esfuerzos dispersos pueden llevar a pérdidas. Pausa los tratos nuevos y protege lo que tienes."
  },
  reflection: "¿Qué camino antiguo sigues volando, aunque las flores ya se hayan ido?"
},
{
  id: 71,
  title: "The Seventy-First Lot",
  poem: "¿Quién sabía que el dragón azul bajaría al camino transitado?\nUna mujer de antaño se casó por segunda vez.\nEs como poner dos flechas en un solo arco;\nSé cuidadosa antes de decidirte por el caballo del dragón.",
  meaning: "La imagen es un arco sosteniendo dos flechas. Las cosas llegan de dos en dos, y lo que estaba separado puede unirse de nuevo.",
  explanation: "Los eventos repetidos están fijados por el cielo. Protégete y espera el momento adecuado; una segunda unión puede ser buena.",
  interpretation: "Esta suerte habla de segundas oportunidades y elecciones divididas. Algo puede suceder dos veces, o puedes enfrentar dos caminos a la vez. Muévete con cuidado, y un vínculo renovado o un segundo intento todavía pueden salir bien.",
  advice: {
    Love: "Es posible una segunda relación o un reencuentro. Sé honesta sobre el pasado antes de avanzar.",
    Career: "Puede que tengas dos opciones. Evita el conflicto y el chisme, y elige una con cuidado.",
    Wealth: "El dinero exige esfuerzo extra ahora. Vigila de cerca los acuerdos y evita duplicar tu riesgo."
  },
  reflection: "Si solo pudieras quedarte con una de tus dos flechas, ¿cuál sería?"
},
{
  id: 72,
  title: "The Seventy-Second Lot",
  poem: "Para criar abejas, debes querer su miel,\nPero temes el aguijón al final de la cola.\nPuede parecer que hay otro camino ante ti,\nY sin embargo en la oscuridad es profundo como un bosque de espinas.",
  meaning: "La imagen es recolectar miel de las abejas: algo dulce que viene con un aguijón.",
  explanation: "Mira de cerca y no fuerces las cosas. Lo que quieres puede costar más esfuerzo del que parece.",
  interpretation: "Esta suerte advierte que una recompensa tentadora tiene un precio oculto. Un atajo que parece abierto puede llevar a las espinas. Ve despacio, revisa los detalles, y no presiones por lo que no llegará con facilidad.",
  advice: {
    Love: "La atracción puede venir con dolor. Tómate el tiempo para conocer a la persona antes de ir más profundo.",
    Career: "Un camino tentador puede ocultar problemas. Revisa los detalles y evita forzar el resultado.",
    Wealth: "La ganancia puede verse dulce pero conllevar riesgo. Sé cautelosa y lee la letra pequeña."
  },
  reflection: "¿Qué cosa dulce estás buscando, y cuál es su aguijón?"
},
{
  id: 73,
  title: "The Seventy-Third Lot",
  poem: "Cuando llega la primavera, truena y cien criaturas se agitan;\nSe dan vuelta y trepan fuera del barro.\nAhora sabes ir y venir con libertad;\nEn una sola mañana, puedes convertirte en dragón.",
  meaning: "La imagen es el trueno de primavera despertando a toda criatura dormida. Un cambio repentino te eleva.",
  explanation: "El trueno ha sonado y el momento ha cambiado. El ir y el venir van bien, y aparecen personas útiles.",
  interpretation: "Un largo período latente está terminando. Esta suerte habla de un momento de despertar, un giro de la fortuna que te permite levantarte de un lugar bajo. Actúa cuando suene el trueno.",
  advice: {
    Love: "Una relación puede cobrar vida o comenzar con energía. Déjate ver.",
    Career: "Un avance está cerca. Prepárate ahora para poder moverte cuando llegue la apertura.",
    Wealth: "La primavera trae mejor suerte en el dinero. Pueden aparecer buenos socios o patrocinadores."
  },
  reflection: "¿Qué está listo para despertar en ti?"
},
{
  id: 74,
  title: "The Seventy-Fourth Lot",
  poem: "Como una paloma que vuela sola a la jaula,\nDeseas dar vuelta, pero no encuentras salida.\nSur, norte, este y oeste, es difícil salir;\nEsta suerte teme un arrepentimiento sin fin.",
  meaning: "La imagen es un pájaro que ha caminado hacia una trampa. Muchas direcciones están bloqueadas.",
  explanation: "Es difícil salir en cualquier dirección. Mucho es vacío, poco es real.",
  interpretation: "Esta es una suerte de sentirse atrapada, a menudo en una situación en la que entraste tú misma. Luchar más fuerte no abrirá la jaula. Mantén la calma, evita nuevos compromisos, y espera ayuda o un cambio en las condiciones.",
  advice: {
    Love: "Una relación puede sentirse confinante o dolorosa. No hagas un gran compromiso ahora.",
    Career: "Las opciones se sienten bloqueadas. Evita nuevos proyectos y protege tu posición.",
    Wealth: "Pérdidas y malos tratos son probables. Evita nuevas inversiones y prestar dinero."
  },
  reflection: "¿Por dónde entraste, y qué pequeña puerta podría todavía llevar afuera?"
},
{
  id: 75,
  title: "The Seventy-Fifth Lot",
  poem: "Es justo como cargar un tigre sobre una montaña alta,\nTemblando de miedo, tu coraje vuelto hielo.\nY sin embargo antes de darte cuenta, las cosas salen bien;\nAun así, debes proteger tu propia seguridad.",
  meaning: "La imagen es cruzar el peligro con miedo en el corazón. El camino es duro, pero hay una salida.",
  explanation: "Hay temores sobre temores y obstáculos por delante, y sin embargo un buen resultado puede llegar inesperadamente. Protégete.",
  interpretation: "Esta suerte describe un tramo de camino aterrador. No promete facilidad, pero dice que puedes salir adelante si te mantienes cuidadosa. No tomes riesgos extra mientras cargas algo pesado.",
  advice: {
    Love: "El amor puede sentirse tenso o incierto. Ve despacio y protégete.",
    Career: "Un pasaje aterrador en el trabajo puede terminar bien. Sé cuidadosa y no tomes atajos.",
    Wealth: "Sé cautelosa con el dinero. Evita los tratos de los que no estés segura."
  },
  reflection: "¿Qué cosa pesada estás cargando, y cómo podrías cargarla con más seguridad?"
},
{
  id: 76,
  title: "The Seventy-Sixth Lot",
  poem: "Peces y dragones nadan juntos, iguales en sus esperanzas;\nEspera con paciencia en el estanque profundo hasta que fluya la fortuna.\nEntonces una mañana, sin aviso, tu cabeza se alza sobre el agua;\nUn salto a través de la Puerta de Yu te lleva al palacio del dragón.",
  meaning: "La imagen es un pez aún sin transformar, esperando en aguas profundas su momento.",
  explanation: "Aun con una buena base, debes esperar el momento adecuado. Mantente reservada y no actúes de forma precipitada.",
  interpretation: "Estás entre muchas con esperanzas similares, y el cambio todavía no ha llegado. Esta suerte pide paciencia y preparación constante, prometiendo un ascenso repentino cuando llegue el momento.",
  advice: {
    Love: "El amor puede llegar más tarde de lo que esperas. Mantén el corazón abierto y paciente.",
    Career: "Sigue construyendo en silencio. Cuando llegue el momento, puede llegar todo de golpe.",
    Wealth: "El dinero crece despacio ahora. Mantente firme y espera un mejor momento."
  },
  reflection: "¿Cómo puedes volverte más fuerte mientras esperas en las aguas profundas?"
},
{
  id: 77,
  title: "The Seventy-Seventh Lot",
  poem: "En un sueño hablas de gran riqueza;\nLa fama llega flotando desde más allá de las nubes, todo vacío.\nEl agua está lejos, las montañas distantes, difícil de confiar;\nSolo cuando un ayudante señale el camino sonreirás.",
  meaning: "La imagen es encontrar tesoro en un sueño. Mucho de lo que esperas aún no es real.",
  explanation: "Hablar de un sueño sigue siendo un sueño. Espera un buen momento y una guía que te muestre el camino.",
  interpretation: "Esta suerte advierte con suavidad que algunas promesas son más esperanza que sustancia. Lo que está lejos es difícil de verificar. No cuentes con lo que no puedes ver, y busca a alguien confiable que te guíe.",
  advice: {
    Love: "Algunos sentimientos pueden ser más fantasía que realidad. Busca lo que es real y constante.",
    Career: "Las grandes promesas pueden ser vacías. Consigue consejo de alguien en quien confíes antes de actuar.",
    Wealth: "La ganancia puede ser imaginada más que real. Evita tratos que no puedas verificar."
  },
  reflection: "¿Qué esperanza necesita un paso real y práctico antes de que puedas confiar en ella?"
},
{
  id: 78,
  title: "The Seventy-Eighth Lot",
  poem: "Agua fría, aún no hervida en vapor;\nNi fría ni caliente, sino agradablemente tibia.\nPuedes viajar por todo el mundo sin problema,\nPorque llevas cien habilidades dentro de ti.",
  meaning: "La imagen es el agua en el punto justo de calidez. El equilibrio y la capacidad te llevan adelante.",
  explanation: "Como un prisionero indultado o un enfermo que encuentra buen médico, las cosas se abren. Los planes y deseos avanzan con fluidez.",
  interpretation: "Esta suerte elogia el equilibrio y la capacidad real. No necesitas extremos. Porque tienes habilidades y un temperamento firme, muchos caminos están abiertos para ti ahora.",
  advice: {
    Love: "Se favorece una relación calmada y equilibrada. La calidez constante importa más que el fuego.",
    Career: "Tus habilidades son tu fortaleza. Úsalas, y se abrirán puertas.",
    Wealth: "Los asuntos de dinero avanzan con fluidez. El esfuerzo constante trae buenos resultados."
  },
  reflection: "¿Cuál de tus habilidades podría abrirte una puerta justo ahora?"
},
{
  id: 79,
  title: "The Seventy-Ninth Lot",
  poem: "Hiciste una promesa en tu necesidad, pidiendo que te mantuvieran a salvo;\nAhora estás a salvo, pero la promesa aún no se ha pagado.\nNo olvides las palabras verdaderas del sabio;\nLa gracia del cielo es brillante; no la tomes a la ligera.",
  meaning: "La imagen es una promesa hecha en un momento difícil y luego olvidada. Confía en lo que es real, no en lo que es vacío.",
  explanation: "No te apresures. Cumple las promesas que hiciste, y no des las bendiciones por sentadas.",
  interpretation: "Esta suerte te recuerda honrar los compromisos, especialmente los hechos cuando tenías miedo. La gratitud y el seguimiento mantienen la buena fortuna firme. Evita las palabras vacías y quédate con lo sólido.",
  advice: {
    Love: "Cumple las promesas que hiciste en el amor. La confianza se construye con el seguimiento.",
    Career: "Mantente dentro de tu papel y termina lo que te comprometiste a hacer.",
    Wealth: "Mantén los asuntos de dinero modestos y honestos. No te excedas."
  },
  reflection: "¿Hay una promesa que hiciste y que todavía te espera?"
},
{
  id: 80,
  title: "The Eightieth Lot",
  poem: "Subiste directo a la montaña para aprender los caminos de los inmortales,\nSin saber que un día el emperador te llamaría.\nEl sol y la luna brillan sobre ti desde un cielo claro;\nCon un corazón recto, tu nombre recorrerá los cuatro mares.",
  meaning: "La imagen es un ayudante que te guía hacia arriba. El reconocimiento viene de un corazón honesto.",
  explanation: "Lo que comienza bien termina bien. No vagues de un lado a otro; el apoyo volverá una y otra vez.",
  interpretation: "Esta suerte habla de un reconocimiento inesperado. Mientras trabajas en silencio en ti misma, alguien se da cuenta. Mantente honesta y enfocada, y las cosas buenas se reúnen a tu alrededor.",
  advice: {
    Love: "Se favorece una buena pareja. La honestidad atrae a la persona correcta.",
    Career: "Puede llegar un reconocimiento inesperado o un llamado. Sigue trabajando con integridad.",
    Wealth: "Los asuntos de dinero van bien. Mantente enfocada en lugar de perseguir cada oportunidad."
  },
  reflection: "¿Qué trabajo honesto estás haciendo que alguien pueda notar pronto?"
},
{
  id: 81,
  title: "The Eighty-First Lot",
  poem: "Las hojas del árbol wutong caen; el otoño casi termina;\nEl viajero vuelve a casa, flotando como una nube.\nAgradece que el cielo preste su fuerza;\nUn viento favorable lleva el bote a casa, lleno de tesoro.",
  meaning: "La imagen es las hojas de otoño cayendo mientras un viajero regresa a casa. Lo que empieza difícil termina bien.",
  explanation: "Lo que tu corazón realmente busca, el cielo lo apoyará. Los planes pueden avanzar.",
  interpretation: "Esta suerte describe un regreso tardío pero bueno. Después de una larga temporada fuera o un tramo difícil, un viento favorable finalmente te ayuda a llegar a casa con algo valioso. Mal al principio, bien al final.",
  advice: {
    Love: "Alguien puede regresar, o una relación puede asentarse en armonía después de un tiempo difícil.",
    Career: "Los planes pueden avanzar ahora. El éxito tardío sigue siendo éxito.",
    Wealth: "Las ganancias pueden llegar más tarde en la temporada. La paciencia trae un buen retorno."
  },
  reflection: "¿Qué estás trayendo a casa de esta larga temporada?"
},
{
  id: 82,
  title: "The Eighty-Second Lot",
  poem: "Llamas ardientes saltan hacia el cielo,\nY sin embargo en medio del fuego crece un loto.\nAl final no resulta dañado;\nTodavía saca hojas y echa raíces y ramas.",
  meaning: "La imagen es un loto que crece del barro y el fuego. Se ve peligroso pero no eres destruida.",
  explanation: "Aunque te encuentres con el peligro, no resultas realmente dañada. Aparecen ayudantes en el camino.",
  interpretation: "Esta suerte muestra una dificultad que se ve peor de lo que es. Puedes enfrentar calor, conflicto o presión, pero algo en ti sigue creciendo. Ten cuidado, evita a la gente mezquina, y confía en tu resiliencia.",
  advice: {
    Love: "El amor puede enfrentar obstáculos o tensión. Mantén la calma y protege lo bueno.",
    Career: "La presión es alta, y algunas personas pueden causar problemas. Mantén la cabeza baja y sigue trabajando.",
    Wealth: "El dinero requiere trabajo duro ahora. Evita socios riesgosos y nuevas apuestas."
  },
  reflection: "¿Qué sigue creciendo en ti, incluso en el calor?"
},
{
  id: 83,
  title: "The Eighty-Third Lot",
  poem: "Como la luna en la tercera, cuarta o quinta noche,\nMedio ahí y medio ausente, aún no redonda.\nEspera hasta la brillante noche quince,\nY la luz estará en todas partes, llena en todas partes.",
  meaning: "La imagen es una luna creciente que todavía no está llena. Las cosas estarán completas a su tiempo.",
  explanation: "Mantén lo que tienes y espera el momento adecuado. Todo va bien cuando la luna está llena.",
  interpretation: "Esta suerte dice que tu situación está incompleta por ahora, no fracasada. Como la luna, está creciendo hacia la plenitud. La paciencia es el trabajo principal, y el tiempo hará el resto.",
  advice: {
    Love: "Una relación puede estar a medio formar. Dale tiempo para volverse completa.",
    Career: "Las cosas aún no están completas. Espera el momento adecuado antes de grandes movimientos.",
    Wealth: "Mantén el dinero estable y paciente por ahora."
  },
  reflection: "¿Qué está medio lleno en tu vida y solo necesita más tiempo?"
},
{
  id: 84,
  title: "The Eighty-Fourth Lot",
  poem: "Perder tu virtud por el bien de un nombre, ¿de qué sirve eso?\nTemo que la buena suerte pueda volverse mala.\nEbria, no sabes adónde vas,\nSoñando difusamente a la sombra de los pinos verdes.",
  meaning: "La imagen es un pez fuera del agua fría. Falta algo bueno, y moverse ahora no es sabio.",
  explanation: "Hasta la buena fortuna puede cambiar. No actúes de forma precipitada ni te muevas ahora.",
  interpretation: "Esta suerte advierte contra perseguir la reputación o el placer a costa de tu integridad. Las cosas que se ven bien pueden agriarse, y el juicio nublado lleva por mal camino. Mantente sobria, mantente honesta, y evita los grandes cambios.",
  advice: {
    Love: "Ten cuidado con una relación que nubla tu juicio. No te apresures al compromiso.",
    Career: "No cambies tus valores por un estatus. Evita movimientos riesgosos o cambios de trabajo ahora.",
    Wealth: "Los planes de dinero pueden fallar. Evita la especulación y las grandes compras."
  },
  reflection: "¿Dónde podrías estar cambiando algo real por algo que solo se ve bien?"
},
{
  id: 85,
  title: "The Eighty-Fifth Lot",
  poem: "Las nubes se abren del camino de la montaña por delante;\nTodas las cosas dan la vuelta, y la luna está llena de nuevo.\nSi despiertas del sueño de los libros y el estudio,\nUn ayudante guiará tus pasos a la terraza alta.",
  meaning: "La imagen es flores floreciendo de nuevo al final de la primavera. El éxito puede llegar tarde, pero llega.",
  explanation: "Lo viejo puede florecer de nuevo, y la primavera tardía puede volver a florecer. Las cosas cambian para mejor más adelante.",
  interpretation: "Esta suerte habla de un giro tardío hacia lo mejor. La niebla se levanta, y alguien te ayuda a subir. Te pide despertar de viejas ideas y tomar pasos prácticos, y promete que el éxito tardío sigue siendo real.",
  advice: {
    Love: "El amor puede llegar más tarde en la vida o después de una larga espera. Mantente abierta.",
    Career: "Pon esfuerzo constante. Un mentor puede elevarte más tarde.",
    Wealth: "El dinero llega con esfuerzo, y puede llegar más tarde de lo esperado."
  },
  reflection: "¿De qué viejo sueño necesitas despertar para que un nuevo paso pueda comenzar?"
},
{
  id: 86,
  title: "The Eighty-Sixth Lot",
  poem: "La primavera llega y las flores florecen sobre la terraza bajo el sol;\nDesde diez mil millas de distancia, los carros traen tesoro.\nSi puedes cabalgar las tres grandes olas en la Puerta de Yu,\nSerá como un trueno en terreno llano.",
  meaning: "La imagen es ser recibida en la corte. Una de las mejores suertes: los deseos se cumplen.",
  explanation: "Como el pobre que encuentra tesoro, tus esperanzas coinciden con tu corazón. Gran fortuna y gran ganancia.",
  interpretation: "Esta es una de las suertes más favorables. El esfuerzo y el momento se unen, y el éxito puede llegar con una fuerza sorprendente. Avanza con confianza.",
  advice: {
    Love: "Un momento muy favorable para el amor y el compromiso.",
    Career: "Un gran salto es posible: exámenes, ascensos y nuevos roles son favorables.",
    Wealth: "La suerte en el dinero es fuerte. Aun así mantente cuidadosa con los detalles."
  },
  reflection: "Si este fuera tu momento, ¿qué darías un paso adelante para hacer?"
},
{
  id: 87,
  title: "The Eighty-Seventh Lot",
  poem: "A mitad de la cresta, el sol se hunde detrás de las colinas;\nLos acantilados escarpados y las rocas aún no son seguros.\nMira hacia el cielo en busca de protección,\nY todavía vives en tiempos de paz.",
  meaning: "La imagen es cernir arena y encontrar oro. Se necesita esfuerzo, pero hay ayuda.",
  explanation: "Trabaja duro, y algo de valor aparece. Hay personas útiles presentes.",
  interpretation: "Estás en medio de una subida difícil con la luz menguando. Esta suerte no dice que el peligro haya desaparecido, pero dice que estás protegida y aún a salvo. Sigue adelante con cuidado, y tu esfuerzo encontrará algo real.",
  advice: {
    Love: "El amor tiene algunos obstáculos. Sé paciente y constante.",
    Career: "El trabajo es agotador y el camino es empinado. Sigue con cuidado, y llegará el apoyo.",
    Wealth: "El dinero requiere esfuerzo. Sé cuidadosa y no te apresures."
  },
  reflection: "¿Qué oro podrías encontrar si sigues cerniendo un poco más?"
},
{
  id: 88,
  title: "The Eighty-Eighth Lot",
  poem: "Un tigre tallado en madera está de pie en la puerta;\nSe ve feroz, pero no puede herir a nadie.\nClaramente se dice que no hay nada que temer,\nY sin embargo la preocupación, la duda y el miedo llenan tu corazón.",
  meaning: "La imagen es un tigre de madera: aterrador por fuera, inofensivo por dentro.",
  explanation: "Es un susto con poco detrás. Hacer el bien ahora trae mejores días más adelante.",
  interpretation: "Esta suerte dice que mucho de lo que temes no es tan peligroso como parece. Tu ansiedad puede ser mayor que la amenaza real. Aun así, evita las discusiones y ten cuidado con la gente que habla demasiado.",
  advice: {
    Love: "La preocupación puede estar dañando una relación más que los hechos. Habla con apertura.",
    Career: "Una amenaza en el trabajo puede ser más ruido que daño. Evita el chisme y mantén la calma.",
    Wealth: "No dejes que el miedo te empuje a decisiones de dinero precipitadas. Mantente firme."
  },
  reflection: "¿El tigre en tu puerta es real, o está tallado en madera?"
},
{
  id: 89,
  title: "The Eighty-Ninth Lot",
  poem: "Yendo y viniendo, tus planes están grandemente bendecidos;\nComo jade impecable oculto dentro de una piedra.\nSi un ayudante viene a señalar el camino,\nEncontrarás el tesoro, y la alegría brillará.",
  meaning: "La imagen es una gema preciosa oculta en piedra áspera. Algo valioso espera ser encontrado.",
  explanation: "Con una guía, el tesoro sale. Las cosas van como tu corazón desea.",
  interpretation: "Esta suerte dice que hay valor real en tu situación, aunque todavía esté oculto. Con el ayudante o la perspectiva correctos, sale a la luz. Un momento favorable para planes y asociaciones.",
  advice: {
    Love: "Una buena pareja puede estar más cerca de lo que piensas. Mira debajo de la superficie.",
    Career: "Un mentor o socio puede ayudar a revelar tus fortalezas. Acepta la guía.",
    Wealth: "La suerte en el dinero es buena, especialmente con el consejo correcto."
  },
  reflection: "¿Qué jade oculto podría alguien ayudarte a ver?"
},
{
  id: 90,
  title: "The Ninetieth Lot",
  poem: "De repente, las buenas noticias vuelan hacia el cielo;\nUn bote vuelve a casa cargado de tesoro del Monte Tai.\nSi preguntas si el camino por delante va bien,\nTodavía hay ayudantes por delante que te empujan hacia adelante.",
  meaning: "La imagen es el éxito y el reconocimiento llegando. La alegría y las bendiciones aumentan.",
  explanation: "Si preguntas por el éxito, los ayudantes ya están por delante. Avanza.",
  interpretation: "Esta suerte trae buenas noticias e impulso. La ayuda no está solo detrás de ti, también está delante. Un momento favorable para actuar sobre tus planes.",
  advice: {
    Love: "Son probables las buenas noticias en el amor. Un momento favorable para avanzar.",
    Career: "Se favorece el éxito y el reconocimiento. Sigue adelante; los ayudantes están por delante.",
    Wealth: "La suerte en el dinero es fuerte. Aun así maneja los detalles con cuidado."
  },
  reflection: "¿Qué buena noticia estás lista para recibir?"
},
{
  id: 91,
  title: "The Ninety-First Lot",
  poem: "Tu frente preocupada se suaviza y te destacas entre la multitud;\nEl camino por delante cambia, trayendo alegría y riqueza.\nUn gran camino se abre tan ancho como el cielo;\nLo que sea que emprendas satisfará tu corazón.",
  meaning: "La imagen es un camino claro abriéndose por delante. Un momento de perspectivas brillantes.",
  explanation: "Hay un camino, y puedes avanzar por él.",
  interpretation: "La preocupación da paso a la apertura. Esta suerte dice que el camino por delante es ancho y claro, y los planes honestos irán bien. Camina hacia adelante.",
  advice: {
    Love: "Un momento feliz y abierto para el amor.",
    Career: "El camino está completamente abierto. Adelante con tus planes.",
    Wealth: "El dinero y las ganancias son favorables."
  },
  reflection: "Ahora que el camino está abierto, ¿hacia dónde quieres caminar?"
},
{
  id: 92,
  title: "The Ninety-Second Lot",
  poem: "Desde la infancia trabajaste como comerciante, haciendo tus propios planes;\nLa riqueza y las bendiciones llegan en plenitud sin que las persigas.\nSi buscas algo solo para ti,\nSales como erudito y vuelves como campeón.",
  meaning: "La imagen es el esfuerzo constante desde una edad temprana. Lo que construiste despacio ahora da frutos.",
  explanation: "De pequeño a grande, sin obstáculos. Trabaja con diligencia y frugalidad, y no hay nada de qué preocuparse.",
  interpretation: "Esta suerte recompensa el esfuerzo largo y constante. Las habilidades y los hábitos construidos durante muchos años ahora traen un éxito que se siente casi sin esfuerzo. Un muy buen momento para metas personales.",
  advice: {
    Love: "Un buen momento para el compromiso y formar una familia.",
    Career: "Tu largo esfuerzo da frutos. Se favorecen las metas personales y los exámenes.",
    Wealth: "El negocio constante y honesto trae buenos resultados."
  },
  reflection: "¿Qué has estado construyendo en silencio durante años?"
},
{
  id: 93,
  title: "The Ninety-Third Lot",
  poem: "Las plumas del fénix están empapadas por la lluvia;\nPor ahora hasta los pequeños gorriones lo intimidan.\nPero un día las nubes se despejarán,\nY alisarás tus plumas y te levantarás de nuevo.",
  meaning: "La imagen es un fénix atrapado en la lluvia. Una grandeza es tratada mal por un tiempo.",
  explanation: "La gente pequeña puede tener la ventaja por ahora. Mantente reservada y espera a que el momento cambie.",
  interpretation: "Puede que estés siendo subestimada o empujada ahora mismo. Esta suerte dice que es temporal. No pelees cada pequeña batalla. Protege tu dignidad y espera a que se despejen las nubes.",
  advice: {
    Love: "El amor puede retrasarse o malinterpretarse. No persigas; sé paciente.",
    Career: "Otros pueden estar avanzando injustamente. Mantente firme; tu momento llegará.",
    Wealth: "Mantén el dinero estable. Espera antes de hacer movimientos."
  },
  reflection: "¿Cómo puedes proteger tu dignidad hasta que la lluvia se detenga?"
},
{
  id: 94,
  title: "The Ninety-Fourth Lot",
  poem: "Una buena persona no debería actuar como una mezquina;\nSi resbalas, seguirán muchas discusiones.\nUna cítara necesita un verdadero amigo que entienda su música;\nMantén tus costumbres habituales en silencio, y estarás bien.",
  meaning: "La imagen es una música buscando al único amigo que verdaderamente escucha. Encuentra a quienes te comprenden.",
  explanation: "Solo con un verdadero amigo puedes compartir tu corazón. Mantente fuera de los asuntos de otros.",
  interpretation: "Esta suerte advierte contra dejarte arrastrar a un conflicto mezquino o actuar en contra de tu carácter. Los errores ahora pueden traer disputas. Comparte tu corazón solo con quienes de verdad te comprenden, y mantén una rutina tranquila y constante.",
  advice: {
    Love: "Busca a alguien que de verdad te comprenda. No apresures el amor.",
    Career: "Evita la política de oficina y el chisme. Mantente discretamente confiable.",
    Wealth: "Sé cuidadosa con el dinero. Espera antes de los tratos."
  },
  reflection: "¿Quién escucha de verdad tu música?"
},
{
  id: 95,
  title: "The Ninety-Fifth Lot",
  poem: "Tu ambición y tu buen nombre descansan en este mismo día;\nNo te quejes de que el precio sea alto o el fundamento débil.\nCuando escuches al gallo dorado traerte la noticia,\nEl dinero, la fortuna y la bendición llegarán a ti.",
  meaning: "La imagen es la ambición convirtiéndose en un nombre. El esfuerzo y la resolución traen resultados.",
  explanation: "Con una voluntad fuerte y trabajo constante, no es demasiado tarde. Cuando llame el gallo dorado, la alegría seguirá.",
  interpretation: "Esta suerte alienta el compromiso. No vaciles porque el costo parezca alto. Trabaja con constancia, y las buenas noticias, como el canto de un gallo al amanecer, llegarán.",
  advice: {
    Love: "El compromiso en el amor puede tomar un poco más de tiempo, pero puede llegar.",
    Career: "Tu esfuerzo importa ahora. No te rindas porque se sienta costoso.",
    Wealth: "El dinero llega con trabajo duro. Sé paciente con el resultado."
  },
  reflection: "¿Qué precio estás dispuesta a pagar por lo que realmente quieres?"
},
{
  id: 96,
  title: "The Ninety-Sixth Lot",
  poem: "Alta y majestuosa, la pagoda no es vista ordinaria;\nPor todos lados, brilla con luz.\nTe insto a fijar tu voluntad e inclinarte con devoción;\nHaz el bien, y el cielo enviará bendiciones.",
  meaning: "La imagen es una pagoda resplandeciente. Las bendiciones y la virtud se vuelven visibles para todos.",
  explanation: "Las bendiciones que has cultivado son vistas por todos. No te preocupes; la buena fortuna ya está establecida.",
  interpretation: "Esta suerte elogia una vida de bondad y devoción. El bien que haces crea una luz visible a tu alrededor. Sigue haciendo el bien, y las bendiciones seguirán de forma natural.",
  advice: {
    Love: "Un momento armonioso y bendecido para el amor.",
    Career: "Tu buena reputación brilla. Sigue trabajando con integridad.",
    Wealth: "El dinero es favorable cuando se gana con honestidad."
  },
  reflection: "¿Qué bien puedes hacer hoy, simplemente porque es bueno?"
},
{
  id: 97,
  title: "The Ninety-Seventh Lot",
  poem: "Una vela encendida al viento proyecta sombras vacías y temblorosas;\nEn un borrón, pinta flores dentro de un espejo.\nMontañas y ríos yacen esperando ser puestos en orden,\nPero ¿quién sabía que era solo una balsa flotante y onírica?",
  meaning: "La imagen es una vela al viento. Lo que parece grandioso puede ser frágil o irreal.",
  explanation: "La riqueza y la posición siguen su propio destino. No fuerces los planes; mucho es nombre con poca ganancia.",
  interpretation: "Esta suerte advierte que algunos planes son como flores en un espejo: hermosos pero no sólidos. Las cosas pueden escurrirse como una vela al viento. No persigas grandes ambiciones ahora; protege lo que es real.",
  advice: {
    Love: "Una relación puede ser más ilusión que sustancia. Mira con cuidado.",
    Career: "Los grandes planes pueden ser frágiles. Enfócate en pasos pequeños y sólidos.",
    Wealth: "No persigas una ganancia que pueda ser ilusoria. Mantente cautelosa."
  },
  reflection: "¿Cuáles de tus planes son flores en un espejo, y cuáles son reales?"
},
{
  id: 98,
  title: "The Ninety-Eighth Lot",
  poem: "En todas tus idas, venidas y planes, es mejor esperar;\nTemo que la preocupación ociosa levante problemas.\nComo un pájaro que vuela hacia una red,\n¿Cuánto puede durar tal encuentro?",
  meaning: "La imagen es mantenerse en el camino antiguo y esperar ayuda. Las cosas son lentas y no como deseas.",
  explanation: "Mantente con lo que conoces, sigue el momento, y espera a que llegue un ayudante.",
  interpretation: "Esta suerte aconseja esperar. Actuar ahora arriesga caminar hacia una trampa, y la preocupación puede crear problemas que no necesitan existir. Mantén tu posición y espera mejores condiciones.",
  advice: {
    Love: "Una relación puede no durar o puede traer problemas. No te apresures.",
    Career: "Evita nuevos movimientos y ten cuidado con las personas que causan problemas.",
    Wealth: "Riesgo de pérdida. Evita las inversiones y los grandes gastos."
  },
  reflection: "¿Qué puedes simplemente dejar en paz por ahora?"
},
{
  id: 99,
  title: "The Ninety-Ninth Lot",
  poem: "Contienes al caballo y alzas el látigo para avanzar;\nMitad es preocupación y peligro, mitad es desastre.\nEs justo como una casa atrapada en fuego,\nY cuando el cielo envía lluvia, ya es ceniza.",
  meaning: "La imagen es mitad preocupación y mitad alegría. Los tiempos difíciles piden hacer el bien.",
  explanation: "No pelees por lo correcto e incorrecto. En una temporada difícil, simplemente haz el bien.",
  interpretation: "Esta es una suerte difícil. Avanzar ahora arriesga la pérdida, y la ayuda puede llegar demasiado tarde. La respuesta sabia es bajar el ritmo, proteger lo que queda, evitar el conflicto, y enfocarte en la bondad hasta que pase la temporada.",
  advice: {
    Love: "Las relaciones pueden enfrentar tensión o pérdida. Sé gentil y evita el conflicto.",
    Career: "Evita movimientos precipitados. Protege tu posición y no avances a toda prisa.",
    Wealth: "Alto riesgo de pérdida. Evita inversiones, préstamos y grandes compras."
  },
  reflection: "¿Qué puedes proteger, y qué bondad puedes ofrecer, en esta temporada difícil?"
},
{
  id: 100,
  title: "The Hundredth Lot",
  poem: "Buda y los dioses te han mostrado lo que está por delante;\nLa charla necia solo te dejará más confundida.\nUna persona mayor que saque esta suerte la comprenderá;\nMejor mantenerse en los caminos antiguos y esperar el momento.",
  meaning: "La imagen es mantenerse firme y no moverse. Todos los mensajes han sido dados.",
  explanation: "Esta suerte completa el centenar. Quédate con lo que conoces y espera el momento adecuado.",
  interpretation: "La suerte final te pide dejar de buscar más respuestas y dejar de escuchar voces confusas. Mantente con lo que es firme y confiable, y deja que el tiempo traiga el próximo paso.",
  advice: {
    Love: "No fuerces el amor ahora. Mantén lo que es firme y espera.",
    Career: "Permanece donde estás y evita los grandes cambios.",
    Wealth: "Evita los nuevos tratos. Protege lo que tienes."
  },
  reflection: "¿Qué sabes ya, si dejas de preguntarle a otros?"
},
];
