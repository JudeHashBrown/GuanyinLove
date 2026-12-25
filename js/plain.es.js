/**
 * Lecturas en español sencillo para cada suerte.
 *
 * Escritas para quienes no tienen conocimientos previos de la poesía
 * de los templos chinos. Cada entrada se basa en el consejo original de
 * fortunes.js, planteado en lenguaje cotidiano: una idea central, qué
 * significa, orientación para el amor, la carrera y el dinero, y una
 * pequeña acción para hacer ahora.
 *
 * tone: 'good' (se inclina favorable), 'mixed' (bueno con paciencia / esfuerzo),
 *       'careful' (baja el ritmo, protégete).
 */
'use strict';

const PLAIN_DB = {
1: {
  tone: 'good',
  bottomLine: 'Una señal muy buena. Es un comienzo fresco, y las cosas se están alineando para ti.',
  meaning: 'Esta suerte habla de nuevos comienzos. El momento es el correcto, y la gente puede notar tu capacidad y confiarte más. La honestidad y la lealtad son lo que hace que esta buena suerte dure.',
  Love: 'Una conexión está en camino o ya es mutua. Si sientes algo, dilo con claridad y sinceridad.',
  Career: 'Un buen momento para postularte, lanzar algo o pedir más responsabilidad, siempre que estés lista para respaldarlo.',
  Wealth: 'Los tratos y las inversiones se ven favorables. Aun así, lee los detalles antes de firmar.',
  action: 'Empieza eso que has estado postergando, y hazlo de forma honesta y abierta.'
},
2: {
  tone: 'mixed',
  bottomLine: 'Todavía no, pero más tarde. Tu gran momento llega una vez que estés lista.',
  meaning: 'Tienes verdadero potencial, pero el momento no está maduro. Esta es una temporada para volverte más fuerte, no para saltar. Cuando estés lista, un solo movimiento puede cambiar mucho.',
  Love: 'No presiones a alguien que no está interesado, y no apresures el matrimonio ni volver a estar juntos. Dale tiempo a los sentimientos.',
  Career: 'Un ascenso, examen o nuevo proyecto puede llegar demasiado pronto. Construye primero tus habilidades y experiencia, y vuelve a intentarlo.',
  Wealth: 'Espera a que pase un mercado débil. Mejora lo que ya tienes antes de esperar un retorno.',
  action: 'Elige una habilidad que te haría estar "lista" y dedícale un poco de tiempo esta semana.'
},
3: {
  tone: 'careful',
  bottomLine: 'Estás trabajando duro, pero el mismo enfoque te sigue devolviendo a cero.',
  meaning: 'Como una golondrina que reconstruye un nido de barro que sigue cayendo, repetir el mismo esfuerzo no te dará un resultado duradero. La respuesta no es más esfuerzo, sino un método diferente.',
  Love: 'Deja de perseguir a quien no responde. Haz espacio para una vida más tranquila o para una nueva persona.',
  Career: 'Si buscar o construir no ha funcionado, cambia cómo lo haces en lugar de simplemente hacer más.',
  Wealth: 'Espera poca ganancia por ahora. No pidas prestado para esto; los intereses podrían comerse cualquier beneficio.',
  action: 'Escribe lo que sigues repitiendo, y cambia una parte del método.'
},
4: {
  tone: 'good',
  bottomLine: 'Lo que se rompió puede volver a unirse. Un segundo intento puede ir mejor que el primero.',
  meaning: 'Esta suerte habla de reparación. Algo que se perdió, se separó o fracasó puede recuperarse. Cuesta esfuerzo, pero el esfuerzo vale la pena, sobre todo si aprendes de lo que salió mal.',
  Love: 'Volver juntos o un segundo matrimonio es posible. Sé más amable y constante para que la misma ruptura no vuelva a pasar.',
  Career: 'Un contratiempo no es el final. Sigue haciendo tu trabajo y prepara tu próximo intento.',
  Wealth: 'Puede venir algo de pérdida antes de la ganancia. Con una propiedad, esperar puede funcionar mejor que forzar una venta ahora.',
  action: 'Piensa en algo que se rompió, y escribe qué harías diferente en un segundo intento.'
},
5: {
  tone: 'mixed',
  bottomLine: 'Difícil al principio, más fácil después. La ayuda llegará de alguien que no esperabas.',
  meaning: 'Como cavar en busca de agua en tierra dura, necesitas poner trabajo real. Pero esforzarte demasiado o preocuparte demasiado puede bloquear el resultado. Mantente con los pies en la tierra, y puede aparecer un compañero afín cuando no lo estés buscando.',
  Love: 'No fuerces el momento. Un encuentro casual puede llegar más lejos que perseguir. Si ya están juntos, hazlo crecer despacio y de forma práctica.',
  Career: 'Trabaja con constancia sin esperar dinero rápido. Valora a un socio cuyas metas y estilo coincidan con los tuyos.',
  Wealth: 'Mantén la cabeza fría con las inversiones o una venta. La presión y la impaciencia pueden salir mal.',
  action: 'Suelta algo que estás forzando, y pon esa energía en el trabajo diario constante.'
},
6: {
  tone: 'mixed',
  bottomLine: 'Los tiempos difíciles muestran quién eres realmente, y quiénes son tus verdaderos amigos.',
  meaning: 'Esta suerte honra la generosidad y la fuerza silenciosa. Vive con sencillez y mantente honesta mientras esperas mejores condiciones. Una temporada dura puede revelar capacidad real y amigos reales.',
  Love: 'Muestra cuidado a través de acciones. Juzga un compromiso a largo plazo después de haber pasado por algo difícil juntos.',
  Career: 'Los tiempos inciertos pueden abrir puertas, pero solo si tus habilidades son lo bastante fuertes para enfrentar el desafío.',
  Wealth: 'Piensa por ti misma en lugar de seguir a la multitud, pero mantente cautelosa en un mercado inestable.',
  action: 'Nota quién ha estado a tu lado últimamente, y agradécele.'
},
7: {
  tone: 'careful',
  bottomLine: 'Un camino largo y agotador. Quédate quieta, mantén tus metas modestas, y no tomes otro desvío.',
  meaning: 'Puede que te sientas atascada en el barro, avanzando a gran costo y sin poder volver fácilmente atrás. Este no es el momento de apuntar más alto o cambiar de camino. Sé honesta y constante, y piensa con cuidado antes de cualquier movimiento nuevo.',
  Love: 'No fuerces una relación agotadora, y no te apresures hacia alguien nuevo después de una ruptura. Deja que las cosas se asienten.',
  Career: 'Cambiar de trabajo una y otra vez no traerá estabilidad. Construye primero un trabajo sólido y confianza donde estás.',
  Wealth: 'No te aferres a una posición débil solo por esperanza. Si aparece una ganancia razonable, considera tomarla.',
  action: 'Antes de empezar algo nuevo, termina o resuelve algo que ya tienes.'
},
8: {
  tone: 'good',
  bottomLine: 'Lento pero fuerte. Años de paciencia te convertirán en alguien verdaderamente valioso.',
  meaning: 'Como los viejos pinos que sobreviven cada invierno, te están formando las pruebas y el tiempo. No hay atajo aquí, pero la resistencia lleva a un reconocimiento real más adelante.',
  Love: 'Una relación en problemas puede necesitar un largo tiempo de paciencia y reparación antes de que el camino quede claro.',
  Career: 'Trata esto como un largo aprendizaje. La práctica y la buena conducta llevarán al éxito.',
  Wealth: 'Piensa a largo plazo. No esperes resultados rápidos de inversiones, negocios o propiedades.',
  action: 'Elige un hábito a largo plazo y comprométete con él durante el próximo mes.'
},
9: {
  tone: 'good',
  bottomLine: 'La respuesta ya está dentro de ti. Mírate con honestidad y el camino se aclara.',
  meaning: 'Esta suerte devuelve la pregunta hacia ti. Sé honesta sobre tus motivos, tu situación y tu parte en las cosas. Un corazón claro ve una respuesta clara, pero no des la buena suerte por sentada.',
  Love: 'Pregúntate con honestidad si estás lista y si de verdad encajan. Si lastimaste a alguien, admítelo y pide perdón primero.',
  Career: 'Construye experiencia real y actúa según principios justos. Aquí el reconocimiento viene de la habilidad real.',
  Wealth: 'Elige inversiones sólidas y bien fundamentadas, y sigue las reglas. Evita los atajos.',
  action: 'Tómate diez minutos de silencio y escribe la respuesta honesta a tu propia pregunta.'
},
10: {
  tone: 'good',
  bottomLine: 'Lo que buscas ya está cerca de ti. Deja de buscar lejos.',
  meaning: 'Como llevar una lámpara mientras buscas fuego, puede que ya tengas lo que necesitas. Mira lo que tienes cerca y lo que ya posees antes de agotarte buscando afuera.',
  Love: 'Busca entre la gente que ya conoces. Dale a la relación que tienes una oportunidad justa antes de buscar en otro lado.',
  Career: 'Haz crecer las fortalezas de tu trabajo y ubicación actuales en lugar de suponer que el éxito está en otra parte.',
  Wealth: 'Si ya tienes suficiente, evita las apuestas riesgosas. Compra propiedad para usarla, no solo para perseguir ganancias.',
  action: 'Haz una lista de tres cosas que ya tienes que podrían ayudar con tu pregunta.'
},
11: {
  tone: 'good',
  bottomLine: 'Un contratiempo se convierte en bendición, y aparecen personas que ayudan.',
  meaning: 'Algo que parece un problema puede terminar jugando a tu favor. Los amigos, la familia y las presentaciones juegan un papel grande. La ayuda llega justo cuando la necesitas.',
  Love: 'Una conexión puede llegar a través de un evento inesperado o una presentación. Amigos y familia pueden ayudar.',
  Career: 'Una recomendación puede ayudar tu búsqueda de empleo. Un mentor o alguien con experiencia puede ayudar a que tus planes avancen.',
  Wealth: 'Un buen consejo puede mejorar un trato. Aun así, revisa tú misma al asesor y el trato.',
  action: 'Cuéntale a una persona de confianza hacia qué estás trabajando y deja que te ayude.'
},
12: {
  tone: 'good',
  bottomLine: 'Lo peor ya pasó. Las cosas están empezando a cambiar.',
  meaning: 'Después de un largo período estancado, la vida vuelve a moverse. La primavera temprana se nombra como un punto de giro. Puede que haya habido lágrimas, pero cosas buenas pueden crecer de los tiempos difíciles. Mantén una meta clara y sigue adelante.',
  Love: 'Un vínculo que ha sobrevivido al conflicto y se ha recuperado es una base más fuerte para el compromiso.',
  Career: 'Un trabajo o proyecto puede empezar difícil y luego mejorar. El inicio del año es un buen momento para un nuevo impulso.',
  Wealth: 'Los resultados pasados pueden haber sido débiles, pero se acerca un giro. Actúa solo cuando los hechos actuales lo respalden.',
  action: 'Fija una meta clara para los próximos meses y da el primer pequeño paso.'
},
13: {
  tone: 'good',
  bottomLine: 'Un gran avance. Un camino bloqueado se abre, y tu nombre se nota.',
  meaning: 'Las cosas han ido generalmente bien, y ahora un cuello de botella se despeja con la ayuda de personas capaces. Para mantener este éxito, sé honesta y actúa con integridad.',
  Love: 'El panorama es bueno. No te descuides ni te acostumbres a dar por sentado; mantén el respeto y los límites.',
  Career: 'Un obstáculo puede despejarse, y tu buen trabajo puede darse a conocer más ampliamente.',
  Wealth: 'Las inversiones atascadas o un trato de propiedad estancado pueden empezar a moverse de nuevo. Trátalo como una oportunidad para revisar, no como una promesa de ganancia.',
  action: 'Comparte tu trabajo con más gente; este es un momento para ser vista.'
},
14: {
  tone: 'good',
  bottomLine: 'Te están liberando. Un tiempo difícil y limitante está terminando.',
  meaning: 'Como una grulla que sale de su jaula, la presión que has sentido se está levantando. El camino por delante está abierto, y talentos que no podías usar antes ahora pueden brillar.',
  Love: 'Ve hacia una conexión cálida y fácil. Si una relación vieja se sentía como una jaula, está bien avanzar hacia algo nuevo.',
  Career: 'Después de un tramo difícil, por fin tienes espacio para mostrar lo que sabes hacer. Presenta tus habilidades por completo.',
  Wealth: 'Una inversión o trato atascado está mejorando. Júzgalo por los hechos de hoy antes de expandirte.',
  action: 'Haz esta semana algo que te has estado reteniendo de hacer.'
},
15: {
  tone: 'careful',
  bottomLine: 'Cuida tus palabras. No dejes que una discusión convierta un problema pequeño en una gran pérdida.',
  meaning: 'Las palabras hirientes, las discusiones y rechazar el buen consejo pueden llevar a un daño real. Cuando alguien te provoca, mantener la calma te protege mucho más que pelear.',
  Love: 'Habla con amabilidad y actúa con cuidado. No dejes que una pelea rompa la relación.',
  Career: 'Un conflicto o competencia podría herir a todos. Retírate y espera en lugar de intensificar.',
  Wealth: 'No compres por malas noticias, no acumules exceso de inventario en un mercado débil, ni fuerces un trato de propiedad ahora.',
  action: 'La próxima vez que te sientas provocada, espera un día antes de responder.'
},
16: {
  tone: 'good',
  bottomLine: 'Tus preocupaciones están a punto de despejarse. Alguien reconocerá tu verdadero valor.',
  meaning: 'Como el jade oculto en el barro, tu valor puede no ser obvio todavía. Un experto o alguien útil puede verlo y sacarte de ahí. Muestra tus verdaderas fortalezas y actúa con honestidad.',
  Love: 'Una casamentera o un acercamiento respetuoso puede revelar una buena pareja. Un malentendido puede aliviarse cuando ves lo bueno en la otra persona.',
  Career: 'Muestra con claridad tu mejor habilidad. Busca un mentor o experto que pueda ayudar a despejar el obstáculo actual.',
  Wealth: 'Usa métodos honestos y buen crédito. El juego y el ocultamiento son el lado perdedor.',
  action: 'Pídele a alguien que respetes comentarios honestos sobre tu habilidad más fuerte.'
},
17: {
  tone: 'careful',
  bottomLine: 'No todo lo que te prometen es real. No persigas palabras vacías.',
  meaning: 'Como un pastel pintado que no puede alimentarte, el chisme, las promesas y las ganancias en papel pueden no tener nada real detrás. Ignora el ruido, cuida tu propio corazón, y enfócate en hacer el bien.',
  Love: 'No persigas una relación que existe sobre todo en palabras, ni a alguien cuyas promesas siguen fallando.',
  Career: 'Una oferta, ascenso o ganancia proyectada puede desaparecer. Pide pruebas y fortalece tu propia preparación.',
  Wealth: 'Espera antes de invertir ahora. La ganancia en papel no es dinero en tu mano.',
  action: 'Para cualquier promesa en la que estés confiando, pregúntate: ¿qué prueba tengo en realidad?'
},
18: {
  tone: 'good',
  bottomLine: 'Las cosas van a tu favor. Aquí ganan la fuerza silenciosa, la bondad y el buen servicio.',
  meaning: 'Como la luna que se alza mientras el sol se pone, la vida se mueve en un ritmo natural y bueno. Esta suerte favorece las cualidades gentiles y reflexivas sobre el lucimiento. Tu trabajo da fruto como una flecha que da en el blanco.',
  Love: 'Las relaciones nuevas, las que crecen y las que se reconectan se ven todas bien. Está bien que des tú el primer paso.',
  Career: 'El servicio, el aprendizaje, el tacto y la calidad de tu trabajo importan más que los títulos o el poder.',
  Wealth: 'Mantente estable con las inversiones. En los negocios, enfócate en el buen servicio y en ganar confianza, no solo en la ganancia.',
  action: 'Haz algo tranquilo y amable por alguien sin esperar nada a cambio.'
},
19: {
  tone: 'careful',
  bottomLine: 'Las aguas están agitadas ahora. Espera a que pase la tormenta antes de moverte.',
  meaning: 'Lanzar un bote a los rápidos es peligroso. Espera hasta que las cosas se calmen. También pregúntate con honestidad: ¿esta persona, trabajo o plan es de verdad el correcto para ti?',
  Love: 'La atracción sola no basta. Vuelve a pensar si de verdad encajan, y espera con el matrimonio o con volver juntos si no es así.',
  Career: 'Elige un trabajo que coincida con tus habilidades e intereses reales. Pon a las personas en roles donde se complementen.',
  Wealth: 'Importan tanto el momento como el ajuste. Compra solo lo que entiendes y tienes una razón clara para querer, y no te lances en medio de la turbulencia.',
  action: 'Antes de decidir, escribe por qué esta elección encaja contigo, no solo por qué es emocionante.'
},
20: {
  tone: 'good',
  bottomLine: 'La lluvia terminó y el cielo se está despejando. Los viejos problemas se cierran, y las cosas nuevas comienzan.',
  meaning: 'Después de un largo período gris, las cosas empiezan a aclararse. Por fin puedes distinguir qué es real, cerrar un capítulo viejo y empezar algo nuevo. Estás protegida en el camino por delante.',
  Love: 'La soledad o un malentendido pueden levantarse. Aun así, no persigas un mal emparejamiento ni revivas una ruptura que tuvo razones profundas.',
  Career: 'El esfuerzo constante en el trabajo o el negocio empieza a volverse más claro y productivo.',
  Wealth: 'Una inversión o propiedad estancada por mucho tiempo puede mejorar o encontrar comprador. Asegúrate de que los hechos respalden esto.',
  action: 'Cierra esta semana un asunto viejo e inconcluso para dejar espacio a lo nuevo.'
},
21: {
  tone: 'good',
  bottomLine: 'Armonía y unión. Dos partes que estaban separadas se están juntando.',
  meaning: 'Esta suerte habla de equilibrio y unión. Personas o cosas que antes no encajaban están encontrando su camino la una hacia la otra. La primavera (alrededor del tercer y cuarto mes lunar) se nombra como un punto de giro.',
  Love: 'Conocer a alguien, comprometerte o volver juntos se ve bien cuando ambas partes son amables.',
  Career: 'Puede aparecer trabajo que te conviene más, y equipos tensos pueden empezar a cooperar.',
  Wealth: 'Las ganancias y pérdidas pueden cambiar en primavera, pero la decisión de comprar o vender es tuya.',
  action: 'Acércate a alguien de quien te has distanciado, con un mensaje sencillo y amable.'
},
22: {
  tone: 'good',
  bottomLine: 'El alivio llega después de una larga sequía. Atesóralo y úsalo bien.',
  meaning: 'Como la lluvia después de la sequía, la ayuda llega justo cuando las cosas se sentían sin esperanza. Esta es una oportunidad rara, así que cuídala bien y sigue adelante hasta que estés completamente fuera de los tiempos difíciles.',
  Love: 'Valora una conexión que fue difícil de encontrar. Mantén las expectativas realistas y permanece leal en lugar de irte con el primer desánimo.',
  Career: 'Puede aparecer por fin una apertura después de la lucha. Prepárate para aprovecharla al máximo y seguir con el trabajo restante.',
  Wealth: 'Una recuperación o trato puede aparecer después de malos resultados. Revísalo con cuidado; no todo cambio es igual de bueno.',
  action: 'Nombra la "lluvia" que ha llegado a tu vida recientemente, y decide cómo aprovecharla al máximo.'
},
23: {
  tone: 'good',
  bottomLine: 'La puerta no está cerrada para siempre. Consigue la habilidad clave, y la ayuda llegará.',
  meaning: 'Estás alcanzando algo alto. Una vez que tengas la habilidad correcta o la pieza crucial, la puerta que parecía cerrada puede abrirse. La capacidad real más la ayuda correcta de otros es lo que hace que esto funcione, no solo la suerte.',
  Love: 'Ser tu mejor versión puede llevar a una presentación. Si quieres reconectar, sé cálida y respetuosa, y aborda lo que realmente salió mal.',
  Career: 'Construye y muestra una especialidad útil. La habilidad más la ayuda oportuna es la clave.',
  Wealth: 'Invertir requiere habilidad. El negocio y la propiedad dependen de la confianza, la reputación y las buenas relaciones.',
  action: 'Pregúntate: ¿qué habilidad o dato abriría esta puerta? Empieza a trabajar en ello.'
},
24: {
  tone: 'careful',
  bottomLine: 'La base no está lista. Arregla lo básico antes de esperar resultados.',
  meaning: 'Un plan sin una base sólida, buena conducta o reglas claras se vuelve desordenado y difícil de terminar. Mantente fuera del chisme, sé cuidadosa, y repara primero la base.',
  Love: 'Trabaja primero en cómo se tratan el uno al otro. Si las peleas repetidas causaron una separación, cambia ese patrón antes de intentarlo de nuevo o empezar de cero.',
  Career: 'Busca trabajo honesto y maneja las cosas con reglas justas y prácticas. Los atajos son lo que causa problemas aquí.',
  Wealth: 'Sigue reglas probadas de inversión y negocios, y piensa con calma sobre la propiedad. Ignorar las reglas lleva a la pérdida.',
  action: 'Elige algo básico que has estado evitando y arréglalo primero.'
},
25: {
  tone: 'good',
  bottomLine: 'Has pasado por lo peor. De aquí en adelante, las cosas se vuelven más estables.',
  meaning: 'Después de crisis tras crisis, el peligro está pasando. Una mente abierta y generosa encontrará el camino. Si no estás segura, pide ayuda a alguien más sabio o con más experiencia.',
  Love: 'Después de decepciones pasadas, una nueva presentación o un reencuentro cuidadoso puede ir mejor con paciencia y buen consejo.',
  Career: 'Un proyecto puede estabilizarse después de un comienzo difícil. Un mentor o alguien con experiencia puede ser muy útil.',
  Wealth: 'Las pérdidas pasadas no deciden tu próximo resultado, pero sigue un consejo verificado y experimentado en lugar de esperar un giro.',
  action: 'Pídele consejo a una persona con experiencia sobre tu situación.'
},
26: {
  tone: 'careful',
  bottomLine: 'Las buenas noticias pueden ser vacías. No cuentes con ellas hasta que sean reales.',
  meaning: 'Una promesa o una noticia emocionante puede levantar tus esperanzas y luego desaparecer. Maneja las cosas con cuidado, mantente disciplinada, y protege lo que ya tienes.',
  Love: 'Un mensaje, una atracción o una promesa de volver juntos puede no sostenerse. Espera acciones constantes.',
  Career: 'Una oferta o ascenso puede no suceder. Confirma todo por escrito y mantén un plan de respaldo.',
  Wealth: 'Las ganancias en papel y los beneficios prometidos no cuentan hasta que son reales. No gastes dinero por un anuncio.',
  action: 'Mantén vivo tu plan de respaldo hasta que la buena noticia esté realmente en tus manos.'
},
27: {
  tone: 'good',
  bottomLine: 'Muchos altibajos, pero un ayudante te guiará a un lugar seguro y sólido.',
  meaning: 'Cada plan parece dar un giro, y puedes sentirte demasiado insegura para actuar. Cuando llegue el momento correcto, alguien te ayudará a ver con claridad. La meta no es la emoción, sino una base fuerte y estable.',
  Love: 'Una presentación o alguien en medio puede ayudar a que una relación de idas y vueltas se asiente. Un bache no es la respuesta final.',
  Career: 'Sigue adelante a través de los contratiempos, y busca la guía de alguien experimentado al elegir un trabajo o hacer un cambio.',
  Wealth: 'Los mercados y las negociaciones pueden revertirse más de una vez. Maneja cada giro en lugar de asumir el final.',
  action: 'Deja de dudar sola. Habla con alguien con experiencia.'
},
28: {
  tone: 'mixed',
  bottomLine: 'Una nube está bloqueando la luna, pero solo por un rato. El problema puede resolverse.',
  meaning: 'Algo bueno encontró un obstáculo repentino. Es temporal. Enfócate en encontrar y arreglar el problema específico, no en culpar a nadie.',
  Love: 'Sé creativa al conocer gente, o arregla el pequeño problema en tu relación en lugar de tratarlo como el fin.',
  Career: 'Puede haber una barrera específica. Resuélvela donde estás antes de decidir que necesitas un cambio total.',
  Wealth: 'Observa de cerca qué está complicando tu trato y aborda eso directamente. Un trato de propiedad retrasado todavía puede cerrarse.',
  action: 'Nombra el obstáculo exacto en una frase, luego enumera una forma de eliminarlo.'
},
29: {
  tone: 'good',
  bottomLine: 'Tu talento oculto está a punto de brillar. Alguien importante lo reconocerá.',
  meaning: 'Como una espada preciosa sacada de su funda, tu capacidad ha estado oculta demasiado tiempo. Con la persona correcta notándote, tu valor finalmente puede usarse y respetarse.',
  Love: 'Un buen momento para ser vista, aceptar una presentación, acercarte a alguien, o avanzar hacia el matrimonio.',
  Career: 'Saca tus habilidades ocultas a la luz. El reconocimiento y el apoyo pueden mover tu trabajo más allá de un viejo estancamiento.',
  Wealth: 'Los resultados débiles del pasado o una venta estancada pueden mejorar a medida que vuelve el interés. Usa la apertura con cuidado.',
  action: 'Muestra tu trabajo o habilidad a una persona nueva esta semana.'
},
30: {
  tone: 'careful',
  bottomLine: 'Puede haber peligro oculto. Quédate donde estás y no vayas a pedirle esto a otros.',
  meaning: 'Puede haber una trampa, un ataque oculto, o alguien deshonesto en este camino. Avanzar es arriesgado. Mantente callada, ocúpate de tus asuntos, y da un paso atrás por seguridad.',
  Love: 'Ten cuidado con el engaño o el afecto falso. No es un buen momento para perseguir, profundizar o revivir esta relación.',
  Career: 'Un trabajo o trato puede ocultar trato injusto o promesas rotas. Investiga con cuidado y espera si el riesgo no está claro.',
  Wealth: 'Las inversiones y los negocios pueden tener trampas. Retrasa las transacciones grandes en lugar de forzar un trato.',
  action: 'Antes de confiar en una nueva oferta o persona, revisa en silencio su historial.'
},
31: {
  tone: 'mixed',
  bottomLine: 'Descansa y espera. No agites problemas apresurándote.',
  meaning: 'El camino más seguro ahora es hacer lo que necesitas, mantenerte fuera del chisme, y evitar los movimientos inquietos. Tú o el momento no están del todo listos para un gran impulso. La paz es la mejor estrategia.',
  Love: 'No apresures un encuentro, matrimonio o reencuentro. Deja que la otra persona se acerque, y dale tiempo.',
  Career: 'Una nueva dirección o ascenso aún no está listo. Mantén tu trabajo actual y no fuerces el crecimiento.',
  Wealth: 'Los mercados y la propiedad están tranquilos. Mantente cautelosa y espera en lugar de perseguir retornos rápidos.',
  action: 'Date permiso de descansar esta semana sin sentirte culpable.'
},
32: {
  tone: 'good',
  bottomLine: 'Se ve confuso ahora, pero hay un tesoro real dentro. Un experto ayudará a revelarlo.',
  meaning: 'Como el jade oculto dentro de una piedra común, esta situación tiene un valor que todavía no es obvio. Alguien capacitado puede ayudarte a verlo y saber qué trabajo se necesita para sacarlo.',
  Love: 'Una presentación o una mirada más cercana puede revelar a la persona correcta. Si las cosas están tensas, muestra calidez y recuerda su lado bueno.',
  Career: 'Muestra tus habilidades ocultas y encuentra a alguien que pueda reconocerlas.',
  Wealth: 'El valor puede pasar desapercibido por un tiempo. Mantén la calidad y la reputación mientras esperas al comprador correcto.',
  action: 'Encuentra a un experto o mentor que pueda ayudarte a ver lo que no estás viendo.'
},
33: {
  tone: 'good',
  bottomLine: 'Lo que necesitas ya está aquí. Relájate, y deja que alguien sabio te lo señale.',
  meaning: 'El tesoro que buscas puede ya estar dentro de ti o a tu alrededor. No hace falta buscar lejos ni agotarte. Si no lo ves, una persona con conocimiento puede ayudarte.',
  Love: 'Mira primero a alguien que ya conoces o a la pareja que tienes al lado. Aprecia sus fortalezas en lugar de solo sus defectos.',
  Career: 'Usa tus propias habilidades y las oportunidades cercanas. Una jefa o una mirada fresca a tu equipo pueden mostrar el mejor camino.',
  Wealth: 'Empieza con lo que de verdad tienes y no persigas ganancias que no necesitas. En el comercio, enfócate en la calidad real.',
  action: 'Escribe tres fortalezas que ya tienes pero usas poco.'
},
34: {
  tone: 'good',
  bottomLine: 'Brillante y claro como el sol del mediodía. Actúa con respeto y honestidad, y las cosas encajan.',
  meaning: 'La cortesía, la justicia y escuchar el buen consejo son la base de tu buen resultado. Cuando tu conciencia está clara, la confusión y el conflicto se desvanecen por sí solos.',
  Love: 'Construye un buen vínculo a través del respeto, el cuidado real, y viendo las cosas desde su lado.',
  Career: 'Cómo hablas, sirves y tratas a la gente es la clave para encontrar trabajo o hacer crecer tu negocio.',
  Wealth: 'La codicia puede arruinar una inversión. La calidad honesta, los tratos justos y las expectativas modestas funcionan mejor.',
  action: 'Escucha de verdad un consejo que has estado ignorando.'
},
35: {
  tone: 'good',
  bottomLine: 'Momento para un nuevo comienzo. Despeja los obstáculos, habla las cosas, y todo se acomoda.',
  meaning: 'Esta suerte habla de reconstruir. Reagrúpate, arregla lo débil, y elimina lo que te estorba. Cuando te sientas con las personas involucradas y acuerden una meta compartida, tu plan tiene sus mejores oportunidades.',
  Love: 'Cambia tus hábitos en lugar de repetir los viejos patrones. Una versión más considerada de ti misma puede ayudar a una relación a comenzar, profundizar o repararse.',
  Career: 'Aclara lo que quieres, pule tus habilidades, y vuelve a lanzarte con una mejor manera de trabajar.',
  Wealth: 'Revisa tu inversión o negocio, repiensa la estrategia, y mejora lo que ven los clientes o compradores antes de poner más dinero.',
  action: 'Ten una conversación honesta con las personas involucradas y acuerden juntos el próximo paso.'
},
36: {
  tone: 'mixed',
  bottomLine: 'Te sientes atada ahora, pero la cadena se está soltando. Difícil al principio, luego más fácil.',
  meaning: 'Como un mono liberado de su cadena, tus límites son solo temporales. Sigue usando tus capacidades donde estás, suelta la preocupación extra, y prepárate para moverte cuando las cosas realmente se abran.',
  Love: 'Si estás soltera, disfruta tu libertad. Después de una ruptura difícil, no fuerces volver juntos; sana y vive plenamente.',
  Career: 'Un período lento no necesita llenarse de pánico. Descansa, observa, y vuelve con fuerza cuando aparezca una apertura real.',
  Wealth: 'No entres en pánico por dinero atado o un mercado tranquilo. Espera condiciones más claras en lugar de forzar una venta.',
  action: 'Suelta una preocupación que no puedes controlar ahora mismo, y descansa.'
},
37: {
  tone: 'careful',
  bottomLine: 'Eres como una vela al viento. Protégete y mantente firme por ahora.',
  meaning: 'Tu posición se sacude con facilidad ahora mismo. En lugar de avanzar, reduce tu riesgo, ahorra energía, y mantente en un lugar seguro y tranquilo hasta que las cosas se asienten.',
  Love: 'Si presionar más está enfriando las cosas, haz una pausa y aprende qué necesita la otra persona. No apresures el compromiso ahora.',
  Career: 'Construye tus habilidades y mantén tu posición actual. No es el momento de forzar un lanzamiento o un gran movimiento.',
  Wealth: 'Mantente cautelosa en un mercado inestable. Evita la expansión arriesgada, y espera con los tratos de propiedad hasta que las condiciones sean sólidas.',
  action: 'Retírate de algo riesgoso y protege lo que ya tienes.'
},
38: {
  tone: 'mixed',
  bottomLine: 'Las nubes han cubierto la luna. Espera con calma, o prueba un camino diferente, y luego vuelve a intentarlo.',
  meaning: 'Algo parecía listo para empezar, pero un obstáculo se interpuso. No lo fuerces mientras las cosas no estén claras. Espera a que las nubes pasen, o cambia tu enfoque, y luego retómalo.',
  Love: 'No presiones por una respuesta mientras las cosas estén nubladas. Deja que el problema se aclare, y repiensa tu enfoque.',
  Career: 'Espera antes de un gran impulso. Usa la pausa para encontrar qué te está bloqueando y planear un mejor camino.',
  Wealth: 'No es un buen momento para invertir. Espera a que pasen las malas condiciones, y mejora tu plan o propiedad antes de hacer un trato.',
  action: 'Usa esta pausa para planear la "versión dos" de lo que estabas intentando hacer.'
},
39: {
  tone: 'careful',
  bottomLine: 'Esforzarte más no funcionará. No puedes pulir una piedra hasta convertirla en espejo.',
  meaning: 'La forma en que estás haciendo esto no puede darte lo que quieres, por más que te esfuerces. Deja de tratar el esfuerzo extra como progreso, y pregúntate con honestidad si la meta o el método necesitan cambiar.',
  Love: 'Esta relación no llegará por la fuerza. Aléjate de perseguir unilateralmente y deja de dar más de lo que recibes.',
  Career: 'Si el esfuerzo sigue sin llevarte a ningún lado, pausa ese camino, arregla lo que puedas controlar, y repiensa tu meta.',
  Wealth: 'No persigas retornos con un método que sigue perdiendo dinero. Protege lo que tienes y espera razones reales para cambiar de rumbo.',
  action: 'Pregúntate con honestidad: ¿estoy tratando de hacer un espejo de una piedra? Si es así, cambia la meta o la herramienta.'
},
40: {
  tone: 'mixed',
  bottomLine: 'Difícil al principio, luego mejor. La suavidad y la paciencia funcionan mejor que la fuerza ahora.',
  meaning: 'La energía está cambiando de fuerte y enérgica a gentil y receptiva. La fuerza tranquila, la bondad, y dejar que otros lideren a veces te llevarán más lejos que empujar. Tradicionalmente, esta suerte es especialmente favorable para las mujeres.',
  Love: 'Después de la tensión inicial, deja que el lado más gentil lidere. Habla con claridad sobre lo que quieres en la relación.',
  Career: 'Muestra tus fortalezas interiores, trata a la gente con calidez, y no intentes controlarlo todo. La sustancia y la calma importan más.',
  Wealth: 'El autocontrol y el trato honesto llevan a mejores decisiones. No sigas solo el impulso.',
  action: 'En una situación esta semana, intenta escuchar y dejar que la otra persona lidere.'
},
41: {
  tone: 'careful',
  bottomLine: 'No todo lo que se ve bien es bueno. No cambies dolor futuro por un poco de dulzura ahora.',
  meaning: 'Esta suerte advierte contra confundir el placer de corto plazo con el beneficio real. Algo atractivo puede lastimarte después. Tómate el tiempo para juzgar con cuidado, y no te dejes comprar ni compres a otros.',
  Love: 'Mira más allá de la atracción y las ganas de establecerte rápido. Piensa en la vida diaria juntos, y no vuelvas solo para evitar estar sola.',
  Career: 'Elige un trabajo por sus condiciones a largo plazo, no por el dinero rápido o el estatus. Un título más grande puede traer cargas que no quieres.',
  Wealth: 'Un mercado eufórico puede nublar tu juicio. Evita la especulación y la ganancia de corto plazo que ignora el costo total.',
  action: 'Antes de decir que sí a algo tentador, imagina cómo te sentirás al respecto dentro de un año.'
},
42: {
  tone: 'good',
  bottomLine: 'La gracia está fluyendo hacia ti. Las cosas pueden completarse, sobre todo si piensas también en otros.',
  meaning: 'La oración sincera y las buenas intenciones se responden con justicia. Esta suerte conecta la bendición con la generosidad: apunta a lo que ayuda a otros además de a ti misma, y deja que la equidad y el servicio te guíen.',
  Love: 'Aborda la relación con cuidado sincero por el bien de la otra persona, no solo por lo que tú quieres.',
  Career: 'Trae un espíritu de contribución a tu trabajo. Combina el esfuerzo sincero con cualquier práctica espiritual que sea significativa para ti.',
  Wealth: 'Tu propia ganancia no es la única medida. Elige tratos justos que funcionen para ambos lados. La oración no es una promesa de ganancia.',
  action: 'Haz algo esta semana que ayude a alguien más a avanzar.'
},
43: {
  tone: 'good',
  bottomLine: 'Todo está cobrando vida. Dos partes pueden trabajar juntas, y aparecen personas útiles.',
  meaning: 'Como la primavera cuando el cielo y la tierra se encuentran, las cosas se vuelven frescas y llenas de vida. Avanza un paso práctico a la vez, haz tu parte, y acepta ayuda sin volverte perezosa.',
  Love: 'No descartes un buen emparejamiento por circunstancias modestas. Construye despacio, y maneja el estrés con cuidado por ambas partes.',
  Career: 'Avanza paso a paso con esfuerzo e integridad. No dejes que las buenas condiciones bajen tus estándares.',
  Wealth: 'Las inversiones pacientes de largo plazo y los clientes constantes funcionan bien. Hasta una propiedad modesta puede venderse cuando el ajuste es correcto.',
  action: 'Da hoy un pequeño paso práctico hacia adelante.'
},
44: {
  tone: 'mixed',
  bottomLine: 'Estás ante un rival igualado. Estudia con cuidado, y luego da el primer paso.',
  meaning: 'Como una partida de ajedrez entre iguales, el resultado aún no está decidido. Observa de cerca, adáptate, evita errores descuidados, y encuentra el factor clave único. Cuando estés lista, muévete primero y no vaciles.',
  Love: 'Conoce su carácter y antecedentes antes de revelarlo todo o planear el matrimonio.',
  Career: 'Muestra tus fortalezas reales, arregla tus puntos débiles, y no dejes pasar una buena apertura.',
  Wealth: 'Un trato puede depender de una condición clave. Investiga y revisa los riesgos; moverte rápido no es una victoria garantizada.',
  action: 'Encuentra el factor más importante en tu situación y enfócate en él.'
},
45: {
  tone: 'good',
  bottomLine: 'La suavidad vence a la fuerza. El bien que has hecho está regresando a ti.',
  meaning: 'Como el agua que desgasta la piedra, la suavidad vence a la dureza. La bondad, la humildad y la paciencia son tus mejores herramientas ahora. Las buenas obras que has acumulado traen protección y alivio.',
  Love: 'Usa ternura, elogios sinceros y humildad. La calidez paciente funciona mejor que el orgullo herido.',
  Career: 'Habla con tacto y maneja los obstáculos con calma. La habilidad silenciosa hace más que un empujón fuerte.',
  Wealth: 'La generosidad y el trato respetuoso respaldan la prosperidad. El buen servicio y la negociación paciente importan más.',
  action: 'Responde a una situación tensa con gentileza en lugar de fuerza.'
},
46: {
  tone: 'mixed',
  bottomLine: 'Mantente firme. Con un poco de ayuda en el momento correcto, lo que parecía muerto puede florecer de nuevo.',
  meaning: 'Sigue haciendo lo que sabes que es sólido, y no escuches malos consejos. Cuando llegue la ayuda o presentación correcta, las cosas que parecían terminadas pueden volver a la vida. No lo fuerces.',
  Love: 'Deja que el tiempo y las presentaciones hagan su trabajo. Atesora lo que tienes, y usa calidez, no presión, si las cosas están tensas.',
  Career: 'Sigue adelante con constancia durante un período lento, y mantente abierta a una referencia confiable.',
  Wealth: 'No abandones un plan sólido solo porque está pasando por una fase difícil. Una venta puede necesitar al intermediario correcto.',
  action: 'Mantén tu rutina estable esta semana e ignora el consejo que te empuja a tomar atajos.'
},
47: {
  tone: 'good',
  bottomLine: 'Muy bueno. La buena suerte se acumula sobre buena suerte, aunque el éxito llegue más tarde de lo que esperabas.',
  meaning: 'Como añadir flores a seda hermosa, se está añadiendo alegría a una base fuerte. Tu reconocimiento puede llegar tarde, pero cuando llega puede ser grande. Años de trabajo constante están construyendo hacia él.',
  Love: 'El retraso no es fracaso. Cuando aparezca una buena oportunidad de encontrarte, comprometerte o reconectar, tómala, y no dejes que las peleas pequeñas crezcan.',
  Career: 'Una larga búsqueda o años de trabajo duro pueden llevar al reconocimiento. Sigue construyendo tu buen nombre.',
  Wealth: 'Piensa a largo plazo con inversiones y propiedades. La paciencia ayuda, pero no puede garantizar un precio alto.',
  action: 'Recuérdate cuánto has avanzado, y sigue adelante.'
},
48: {
  tone: 'good',
  bottomLine: 'Una gran transformación. Algo pequeño está por crecer hacia algo grande.',
  meaning: 'Como un pez que se convierte en un ave gigante, lo que parece ordinario ahora tiene un enorme potencial. Sigue preparándote con paciencia, y el crecimiento llegará. Constrúyelo de verdad, no solo para aparentar.',
  Love: 'Deja que la relación crezca de forma natural. No exijas un gran resultado antes de que se construya la confianza.',
  Career: 'Las metas altas pueden tomar más tiempo, pero la preparación constante lleva a un rol más grande después.',
  Wealth: 'Toma una visión a largo plazo y no abandones un buen plan a medio camino. Con la propiedad, la fijación de precios realista ayuda a cerrar el trato.',
  action: 'Escribe la versión más grande de ti misma, y un paso para prepararte para ella.'
},
49: {
  tone: 'careful',
  bottomLine: 'Las cosas están congeladas ahora mismo. No lo fuerces; espera el deshielo.',
  meaning: 'Como el agua convertida en hielo, los planes están atascados y rígidos. Presionar por codicia o impaciencia solo lo empeorará. Siéntate con el corazón en calma y espera hasta que las condiciones y la verdad se aclaren.',
  Love: 'Las citas o el compromiso están en pausa en un período frío. Espera días más cálidos, y usa la calidez paciente si ambas quieren reparar.',
  Career: 'Una búsqueda de empleo o un negocio pueden quedarse estancados hasta que mejore el clima más amplio. Mantente lista sin forzarlo.',
  Wealth: 'No persigas ganancias en un mercado congelado. Mantente flexible y pausa un trato que no avanza.',
  action: 'Pausa por ahora algo estancado, y fija una fecha para revisarlo de nuevo.'
},
50: {
  tone: 'good',
  bottomLine: 'Navegación suave con el viento a favor. Avanza, pero mantén la mano en el timón.',
  meaning: 'Las condiciones están a tu favor, y puedes llegar lejos. Aun así, dirige con cuidado: el éxito puede volver descuidada a la gente. Crece sin renunciar a tus principios.',
  Love: 'Deja que las cosas se desarrollen de forma natural, incluso a través de la distancia. Respeta los deseos de la otra persona.',
  Career: 'Busca ampliamente, trabaja con responsabilidad, y mantén tus valores mientras crecen las oportunidades. Personas útiles pueden apoyarte.',
  Wealth: 'Reparte el riesgo y fija reglas claras de cuándo comprar y vender. El buen viento no es permiso para ignorar los límites.',
  action: 'Avanza con tu plan, pero fija primero un límite claro para ti misma.'
},
51: {
  tone: 'good',
  bottomLine: 'El alivio está llegando, como una brisa fresca en un día caluroso. La ayuda llegará en el momento correcto.',
  meaning: 'Las cosas pueden sentirse pesadas y calurosas ahora mismo, pero el cielo lo ve. La ayuda puede venir de alguien que aún no puedes ver. Acepta la ayuda sincera con gratitud, y sigue haciendo tu parte.',
  Love: 'Un encuentro, presentación o alguien en medio puede aliviar la soledad o el conflicto. Deja que ambas partes elijan libremente.',
  Career: 'Sigue trabajando con constancia y mantente abierta a referencias y apoyo. La calma es buena, pero no reemplaza la preparación.',
  Wealth: 'Algunas cosas están fuera de tu control. Trata a los clientes con justicia y usa términos sólidos; la ayuda no es garantía de ganancia.',
  action: 'Acepta una oferta de ayuda en lugar de hacerlo todo sola.'
},
52: {
  tone: 'careful',
  bottomLine: 'Como atrapar la luna en el agua, puedes verla pero no sostenerla de esta forma.',
  meaning: 'Lo que quieres se ve cerca pero no puede alcanzarse con tu enfoque actual. No creas en rumores ni consejos imprudentes. Piensa con calma, y si consigues la ayuda adecuada, puede haber una ruta más práctica.',
  Love: 'Esta búsqueda probablemente termine vacía. Aceptar una ruptura puede ser mejor que darle más de tu vida.',
  Career: 'Si el mismo camino sigue fuera de tu alcance, deja de seguir rumores y busca una ruta más concreta.',
  Wealth: 'No confundas una imagen atractiva con un retorno real. Protege tus ahorros y evita un trato que no pueda funcionar.',
  action: 'Pregúntate: ¿esto es real, o solo un reflejo? Busca un dato concreto.'
},
53: {
  tone: 'good',
  bottomLine: 'La frustración se convierte en éxito. Cuando la puerta se abra, cruza con valor.',
  meaning: 'Un contratiempo puede convertirse justo en lo que te hace más valiente y fuerte. Cuando aparezca una apertura real, enfréntala directamente. No dejes que la dificultad pasada decida tu futuro.',
  Love: 'Una decepción temprana no define la relación. Habla de ello con honestidad y ve si ambas pueden crecer más fuertes.',
  Career: 'Trata un obstáculo como entrenamiento. Si el camino de fondo sigue siendo sólido, continúa con valor y un mejor método.',
  Wealth: 'Los tiempos difíciles pueden traer oportunidades, pero los precios bajos no son una promesa de ganancia. Investiga y fija límites.',
  action: 'Piensa en un contratiempo y escribe lo que te ha enseñado.'
},
54: {
  tone: 'careful',
  bottomLine: 'El tesoro en un sueño desaparece al despertar. Este camino no te llevará ahí; prueba otro.',
  meaning: 'El resultado que quieres parece cercano, pero no puede alcanzarse por esta vía. No te sacrifiques por algo que solo se ve hermoso. Busca otro camino, práctico.',
  Love: 'Aléjate de una búsqueda que vive sobre todo en la esperanza. Deja espacio para alguien que de verdad sienta lo mismo.',
  Career: 'Cambia de dirección si tu búsqueda de empleo no está funcionando. Un trabajo asalariado puede sentarte mejor que cargar con todo el peso de un negocio propio.',
  Wealth: 'Las promesas de dinero rápido pueden desvanecerse. Busca otra ruta, y no compres propiedad asumiendo que debe generar ganancia.',
  action: 'Haz una lista de un camino alternativo que aún no has considerado en serio.'
},
55: {
  tone: 'good',
  bottomLine: 'Un hogar bendecido y estable. Las raíces familiares y los buenos valores te sostienen.',
  meaning: 'Esta suerte celebra un hogar cálido y valores transmitidos por generaciones. Tu apoyo viene de esas raíces. Sigue viviendo esos valores en lugar de dar la comodidad por sentada.',
  Love: 'Muestra interés sin ostentación. Escucha el consejo familiar al planear el matrimonio, y sé paciente en las pequeñas peleas.',
  Career: 'Apóyate en buenas tradiciones, relaciones de confianza, y el conocimiento que ya tienes cerca.',
  Wealth: 'Usa tu conocimiento y conexiones con responsabilidad, y comparte lo que tienes. El apoyo familiar ayuda, pero no es una garantía.',
  action: 'Llama o agradece a un familiar o mayor cuyos valores llevas contigo.'
},
56: {
  tone: 'mixed',
  bottomLine: 'Un arroyo estrecho y rocoso ahora mismo. Pide indicaciones, y el río ancho y tranquilo está adelante.',
  meaning: 'Estás empujando un bote por un canal estrecho y peligroso. No te quedes atascada en un camino que te cuesta tanto. Habla con los involucrados, aprende de gente con experiencia, y evita los atajos tentadores.',
  Love: 'Pide perspectiva a alguien sabio y de confianza. Revisa con cuidado a una nueva pareja y habla con la familia antes de comprometerte.',
  Career: 'Pide consejo a gente que conoce el camino, sobre todo cuando una oferta se vea demasiado buena. Un plan sólido vence a forzar las cosas.',
  Wealth: 'Investiga el mercado, pregunta a gente cualificada, y no dejes que las gangas o ganancias rápidas te lleven a un camino costoso.',
  action: 'Pregúntale a alguien con experiencia: "si fueras yo, ¿qué harías?"'
},
57: {
  tone: 'good',
  bottomLine: 'Tienes apoyo cerca. Ignora el chisme y confía en lo que te ha enseñado la experiencia.',
  meaning: 'Como un niño que corre hacia su madre, tienes gente confiable de tu lado. Deja que los rumores pasen como el viento. Aprecia la vida estable que tienes y acepta la ayuda de la familia, los amigos o un mentor.',
  Love: 'La calidez y la familiaridad apoyan la relación. No exageres cada comentario o rumor; las palabras amables arreglan las peleas pequeñas.',
  Career: 'Un contacto útil o una jefa que te apoya puede respaldarte. Mantén tu propio juicio en lugar de seguir los murmullos de la oficina.',
  Wealth: 'Conténtate con ingresos estables y suficientes, y no gastes ni negocies por rumores.',
  action: 'Ignora por completo un chisme esta semana.'
},
58: {
  tone: 'mixed',
  bottomLine: 'Quédate en el camino que conoces. El consejo honesto vale más que algo brillante en otro lugar.',
  meaning: 'Elige la sustancia real sobre la apariencia. Escucha el consejo honesto aunque sea incómodo, resiste la adulación, y sigue trabajando en lo que ya ha demostrado ser sólido. Crece mejorando lo que ya sabes.',
  Love: 'Juzga a una pareja por lealtad, bondad y honestidad, no por estatus o dinero.',
  Career: 'Se favorece el camino conocido. Usa el buen consejo y no cambies solo porque otro lugar se vea impresionante.',
  Wealth: 'Sé cuidadosa, sigue reglas sólidas, y no dejes un plan probado por una promesa más deslumbrante.',
  action: 'En lugar de empezar algo nuevo, mejora algo que ya haces.'
},
59: {
  tone: 'careful',
  bottomLine: 'Esconderte no hará que el problema desaparezca. Enfrenta tu parte y arréglala.',
  meaning: 'Subir a una torre para esconderte, y encuentras espinas por todos lados. Huir de las consecuencias no las elimina. Asume la parte que te toca, corrígela, reduce tus riesgos, y actúa con honestidad.',
  Love: 'No es un buen momento para forzar una pareja. Después de una ruptura, reflexiona sobre ti misma en lugar de volver a perseguir.',
  Career: 'Una búsqueda de empleo o negocio difícil necesita corrección y contención. Si las pérdidas continúan, retroceder puede doler menos.',
  Wealth: 'Hay una advertencia de pérdidas. Evita nuevos riesgos, limita el daño en una mala venta, y no cuentes con la suerte para recuperarte.',
  action: 'Enfrenta algo que has estado evitando, y da un pequeño paso para arreglarlo.'
},
60: {
  tone: 'careful',
  bottomLine: 'Tu método actual le está echando leña al fuego. Para, cálmate, y prueba lo contrario.',
  meaning: 'Cargar leña para apagar un fuego solo lo empeora. Lo que estás haciendo puede estar alimentando el problema. Rompe el ciclo, asienta tu corazón, y pregúntate si un enfoque completamente diferente funcionaría mejor.',
  Love: 'No busques una relación solo para escapar de la soledad o presiones a alguien que no está dispuesto. Más presión puede profundizar el dolor.',
  Career: 'Una mente tranquila y un nuevo método son clave. No respondas a malos resultados con más de lo mismo.',
  Wealth: 'El fuerte deseo de ganancia puede nublar el juicio. Pausa en lugar de seguir invirtiendo en una idea que pierde.',
  action: 'Deja de hacer lo único que sigue empeorando las cosas, aunque sea por unos días.'
},
61: {
  tone: 'good',
  bottomLine: 'Alegría y buena compañía. Sé abierta y cálida, y las cosas buenas te siguen.',
  meaning: 'Esta suerte está llena de canto, risa y celebración. Los buenos resultados vienen del optimismo y la buena conducta. Conoce a la gente con apertura y amabilidad, y hasta un papel pequeño aporta al conjunto.',
  Love: 'Sé cálida, mantente en contacto, y haz invitaciones relajadas. Un vínculo existente puede estar listo para el compromiso si sus vidas de verdad encajan.',
  Career: 'Preséntate bien y trata a clientes y compañeros con respeto. El buen servicio es parte del resultado.',
  Wealth: 'Una actitud amigable ayuda a los negocios y la negociación, pero el optimismo no reemplaza revisar los detalles.',
  action: 'Invita a alguien a compartir un momento sencillo y feliz contigo esta semana.'
},
62: {
  tone: 'mixed',
  bottomLine: 'Puede aparecer el peligro, pero no se convertirá en desastre. Un ayudante te guiará.',
  meaning: 'Cuando aparezca el problema, mantente firme en lugar de actuar precipitadamente. Un mentor, ayudante o práctica espiritual puede ayudarte a encontrar un camino más seguro y un nuevo comienzo.',
  Love: 'Espera a que pase el obstáculo actual, y mantente abierta a una presentación o mediador confiable.',
  Career: 'Mantén tu posición mientras buscas una guía capaz o una referencia. Un negocio difícil puede necesitar tiempo y ayuda externa.',
  Wealth: 'Si el dinero está atrapado o el negocio está tenso, consigue ayuda cualificada antes de actuar. La ayuda mejora las decisiones pero no es garantía.',
  action: 'Mantén la calma hoy, y acércate a alguien que pueda guiarte.'
},
63: {
  tone: 'mixed',
  bottomLine: 'Deja de buscar en el mar una vieja aguja perdida. Ahorra tu energía para el camino que sigue.',
  meaning: 'Algo pequeño que perdiste hace tiempo sigue ocupando tu tiempo y tu corazón. Aunque lo encontraras, costaría más de lo que vale. Suéltalo donde puedas, y pon tu energía en el camino más grande.',
  Love: 'No dejes que un pequeño problema oculte toda la relación. Después de una ruptura, pregúntate si volver vale el costo emocional.',
  Career: 'Sigue en tu camino principal a pesar de pequeños contratiempos. Pelear por un título menor puede costar más de lo que devuelve.',
  Wealth: 'No persigas una pérdida vieja solo porque todavía te molesta. Compara el esfuerzo y el riesgo con la ganancia real disponible.',
  action: 'Nombra una vieja pérdida que sigues persiguiendo, y decide dejarla ir.'
},
64: {
  tone: 'careful',
  bottomLine: 'Puede haber una red oculta a tu alrededor. Revisa con cuidado antes de comprometerte a algo.',
  meaning: 'Como un pez que nada libre mientras las redes se cierran, una buena situación puede esconder una trampa. La prevención lo es todo: mira de cerca los compromisos desde temprano, porque salir después es muy difícil.',
  Love: 'Evita una relación que te atrapa. Si ya escapaste de una dolorosa, no vuelvas sin pruebas claras de cambio.',
  Career: 'Revisa trabajos y tratos en busca de condiciones ocultas antes de decir que sí. Un movimiento prestigioso todavía puede convertirse en una jaula.',
  Wealth: 'Evita inversiones o propiedades que puedan atar tu dinero. Sabe cómo saldrías antes de entrar.',
  action: 'Antes de firmar o aceptar algo, pregúntate: ¿cómo salgo si esto sale mal?'
},
65: {
  tone: 'careful',
  bottomLine: 'El alivio rápido ahora puede ocultar una nueva herida. No arregles un problema creando otro.',
  meaning: 'Lo que se siente como felicidad ahora puede no ser real ni duradero. Cortar tu propia carne para parchar un hueco solo hace otra herida. Deja de parchar, sabe cuándo parar, y espera un mejor momento.',
  Love: 'Una nueva pareja o un viejo amor pueden parecer curar la soledad pero mantener el problema real. Mira más allá del primer alivio.',
  Career: 'Un trabajo o ascenso emocionante puede tener costos ocultos. Cuenta el precio completo antes de dejar una posición segura.',
  Wealth: 'Una ganancia aparente puede ocultar una pérdida. Da un paso atrás, revisa la propiedad con cuidado, y no muevas dinero solo para cubrir otro hueco.',
  action: 'Antes de arreglar un problema, pregúntate: ¿esta solución creará uno nuevo?'
},
66: {
  tone: 'careful',
  bottomLine: 'Muchas dificultades a la vez. Quédate quieta, protege lo que más importa, y deja que esto pase.',
  meaning: 'Varias condiciones difíciles han llegado juntas, dejando poco espacio para moverse. No tomes más riesgo. Mantén la calma, quédate dentro de tus límites, protege lo esencial, y deja pasar este período difícil. Esto también terminará.',
  Love: 'Las condiciones son pobres para una relación nueva o existente. Si una ruptura ya está en marcha, puede ser momento de dejarla ir.',
  Career: 'Tanto tu preparación como el mercado necesitan mejorar. No fuerces un trabajo, ascenso o movimiento ahora mismo.',
  Wealth: 'No esperes ganancia ahora. Evita nuevas inversiones o propiedades, y mantén un negocio en problemas en modo seguro.',
  action: 'Haz una lista corta de lo que realmente importa, y protege solo eso por ahora.'
},
67: {
  tone: 'good',
  bottomLine: 'Un corazón justo y honesto trae estabilidad duradera. Estás en terreno sólido.',
  meaning: 'Como una balanza perfectamente equilibrada, tu honestidad y justicia son tu fortaleza. El éxito viene del trabajo constante y silencioso, y de profundizar en una cosa, no de correr de un lado a otro o de las palabras elegantes.',
  Love: 'La devoción constante y el buen ajuste natural importan más que el lucimiento. Un vínculo de larga data puede estar listo para profundizar.',
  Career: 'Trabaja de forma práctica, profundiza en un área, y deja que el servicio honesto construya reconocimiento con el tiempo.',
  Wealth: 'El negocio constante y enfocado puede traer retornos graduales.',
  action: 'Elige un área para profundizar, en lugar de dispersarte en muchas.'
},
68: {
  tone: "good",
  bottomLine: "Una señal feliz y bendecida. El bien que has hecho está regresando a tu hogar.",
  meaning: "Como las flores de primavera que se abren por sí solas, las cosas se están alineando para ti. Tu bondad ha construido un fondo de buena voluntad, y ahora regresa como apoyo, buenas noticias y días más fáciles.",
  Love: "Un momento cálido para el amor y la familia. Si estás pensando en comprometerte, esta suerte lo aprueba.",
  Career: "Hay personas que pueden ayudarte cerca. Di que sí a la oportunidad frente a ti.",
  Wealth: "Los asuntos de dinero se ven estables y buenos. Sé justa en tus tratos y la suerte se mantiene.",
  action: "Haz algo generoso por alguien en casa esta semana."
},
69: {
  tone: "mixed",
  bottomLine: "Todavía no, pero más tarde. Como un ciruelo en invierno, volverás a florecer.",
  meaning: "Las cosas se sienten áridas y frías ahora mismo, pero no estás rota. Cuando cambie la temporada, puedes volver más fuerte que antes, incluso primera en la fila.",
  Love: "Una segunda oportunidad en el amor es posible. Dale tiempo en lugar de forzarla.",
  Career: "Mantente firme durante la temporada lenta. Tu momento llega después de la espera.",
  Wealth: "Conserva lo que tienes. El mejor momento para el dinero llega un poco más tarde.",
  action: "Haz hoy algo pequeño que te mantenga fuerte para la primavera."
},
70: {
  tone: "careful",
  bottomLine: "Baja el ritmo. Correr en todas direcciones te está agotando por poco retorno.",
  meaning: "Has estado ocupada como una abeja, yendo de aquí para allá, pero la temporada ha cambiado. Hacer lo mismo con más fuerza no ayudará. Descansa, mira a tu alrededor, y elige un camino más tranquilo.",
  Love: "Una relación construida sobre la persecución puede no durar. Busca algo o a alguien constante.",
  Career: "Demasiadas direcciones a la vez. Enfócate en una cosa y deja el resto por ahora.",
  Wealth: "Evita el gasto nuevo o los tratos riesgosos. Mantén tu dinero donde está seguro.",
  action: "Tacha una tarea innecesaria de tu lista y déjala sin hacer."
},
71: {
  tone: "mixed",
  bottomLine: "Una segunda oportunidad es posible, pero dos caminos a la vez pueden causar problemas. Elige con cuidado.",
  meaning: "Las cosas pueden volver una segunda vez, un segundo amor, un segundo intento. Eso puede ser bueno, pero sostener dos opciones a la vez puede traer confusión o discusiones. Baja el ritmo y elige con el corazón claro.",
  Love: "Puede llegar un reencuentro o un segundo amor. Sé honesta sobre lo que pasó antes.",
  Career: "Puede que tengas dos opciones. Evita el drama y elige una con claridad.",
  Wealth: "El dinero necesita esfuerzo extra. Lee cada acuerdo y no dupliques tu riesgo.",
  action: "Escribe las dos opciones frente a ti y lo que de verdad cuesta cada una."
},
72: {
  tone: "careful",
  bottomLine: "Cuidado. Algo dulce está frente a ti, pero puede picar.",
  meaning: "Lo que quieres tiene un costo que quizás no ves todavía. Un camino que parece fácil podría volverse espinoso. Tómate tu tiempo, mira de cerca, y no lo fuerces.",
  Love: "Los comienzos dulces pueden ocultar dolor. Conoce mejor a alguien antes de ir más profundo.",
  Career: "Un atajo que parece fácil puede ser una trampa. Revisa los detalles antes de comprometerte.",
  Wealth: "El dinero tentador puede llevar riesgo oculto. Lee la letra pequeña y no te apresures.",
  action: "Antes de decir sí a algo grande esta semana, duerme sobre ello una noche."
},
73: {
  tone: "good",
  bottomLine: "Un punto de giro. Como el trueno de primavera, algo te está despertando para levantarte.",
  meaning: "Después de un largo tiempo quieto, las cosas empiezan a moverse. Este es tu momento de salir del barro y cambiar. Una mañana puede marcar una gran diferencia.",
  Love: "El amor puede despertar o comenzar con energía fresca. Deja que alguien vea tu verdadero ser.",
  Career: "Un avance está cerca. Prepárate para poder moverte cuando se abra.",
  Wealth: "La suerte en el dinero mejora. Pueden aparecer buenos socios o apoyo.",
  action: "Da el primer paso en algo que has estado esperando comenzar."
},
74: {
  tone: "careful",
  bottomLine: "Una sensación de estar atrapada. No luches más fuerte; mantén la calma y evita nuevos compromisos.",
  meaning: "Puedes sentirte estancada, como un pájaro en una jaula con cada dirección bloqueada. Luchar contra ello ahora solo te cansará. Protégete, evita nuevas promesas, y espera a que la situación cambie.",
  Love: "No es un buen momento para comprometerte. Protege tu corazón.",
  Career: "Muchas puertas parecen cerradas. Mantén tu posición y no empieces nada nuevo.",
  Wealth: "Riesgo de pérdida. Evita nuevas inversiones, préstamos y prestar dinero.",
  action: "Cuéntale a alguien de confianza cuán atrapada te sientes."
},
75: {
  tone: "mixed",
  bottomLine: "Un camino aterrador, pero puedes atravesarlo. Mantente cuidadosa y protégete.",
  meaning: "Puedes sentir que estás cruzando una montaña con un tigre en brazos. Es aterrador, pero esta suerte dice que las cosas pueden salir mejor de lo que temes, siempre que te mantengas cuidadosa.",
  Love: "El amor puede sentirse inestable. Ve despacio y cuida tu propio corazón.",
  Career: "Un tramo difícil en el trabajo puede terminar bien. Sé cuidadosa y paciente.",
  Wealth: "Sé cautelosa con el dinero. Evita cualquier cosa de la que no estés segura.",
  action: "Toma esta semana una decisión que te mantenga más segura, aunque sea más lenta."
},
76: {
  tone: "mixed",
  bottomLine: "Espera y prepárate. Tu gran salto está llegando, pero todavía no.",
  meaning: "Eres como un pez esperando en un estanque profundo. El momento aún no es el correcto, pero cuando lo sea, puedes ascender con rapidez. No te apresures; solo sigue preparándote.",
  Love: "El amor puede llegar más tarde. Mantente abierta y paciente.",
  Career: "Sigue trabajando en silencio. Tu momento puede llegar de repente.",
  Wealth: "El dinero crece despacio. Mantente firme por ahora.",
  action: "Dedica hoy 20 minutos a mejorar en una habilidad."
},
77: {
  tone: "mixed",
  bottomLine: "Parte de esto sigue siendo un sueño. No apuestes por lo que aún no puedes ver.",
  meaning: "Lo que esperas puede todavía no ser real. Los planes que suenan geniales pero están lejos son difíciles de confiar. Encuentra a alguien sabio que señale el camino, y te sentirás mucho más clara.",
  Love: "Ten cuidado con un amor que vive sobre todo en tu imaginación. Busca lo que es real.",
  Career: "Las grandes promesas pueden no sostenerse. Pide consejo a alguien de confianza.",
  Wealth: "No cuentes con dinero que aún no tienes en la mano.",
  action: "Pide a alguien con experiencia un consejo honesto sobre tu plan."
},
78: {
  tone: "good",
  bottomLine: "Una señal muy buena. Tus habilidades y tu corazón firme pueden llevarte a cualquier parte.",
  meaning: "Como el agua a la temperatura justa, estás equilibrada. Tus capacidades son lo bastante fuertes para llevarte adelante. Las cosas pueden fluir con suavidad ahora.",
  Love: "Se favorece un amor tranquilo y cálido. Constante y amable vence a intenso.",
  Career: "Tus habilidades son tu pase. Úsalas con confianza.",
  Wealth: "El dinero fluye bien cuando usas aquello en lo que eres buena.",
  action: "Usa una de tus habilidades para ayudar a alguien o para ganar algo esta semana."
},
79: {
  tone: "mixed",
  bottomLine: "Cumple tus promesas. No olvides la ayuda que pediste alguna vez.",
  meaning: "Quizás una vez pediste ayuda y la recibiste, pero olvidaste agradecer o cumplir tu palabra. Esta suerte dice que la gratitud y el seguimiento mantienen tu suerte firme.",
  Love: "Cumple tu palabra en el amor. Las pequeñas promesas importan.",
  Career: "Termina lo que dijiste que harías. Eso construye confianza.",
  Wealth: "Mantente modesta con el dinero y evita los atajos.",
  action: "Cumple una promesa que has estado posponiendo."
},
80: {
  tone: "good",
  bottomLine: "Una gran señal. Sigue haciendo trabajo honesto; el reconocimiento viene en camino.",
  meaning: "Puede que estés trabajando en silencio en ti misma, y de repente te noten. Tu corazón honesto es tu fortaleza, y tu buen nombre puede llegar lejos.",
  Love: "Se favorece una buena pareja. Ser honesta atrae a la persona correcta.",
  Career: "Alguien puede notar tu trabajo. Sigue haciéndolo con integridad.",
  Wealth: "El dinero va bien. Mantente enfocada en lugar de perseguir todo.",
  action: "Termina un trabajo del que estés orgullosa y déjalo verse."
},
81: {
  tone: "good",
  bottomLine: "Difícil al principio, bueno al final. Un viento favorable te está llevando a casa.",
  meaning: "Como un viajero que vuelve a casa al final del otoño, una temporada larga y agotadora está terminando. El cielo está ayudando ahora, y puedes volver con más de lo que esperabas.",
  Love: "Alguien puede regresar, o las cosas pueden asentarse en paz después de tiempos difíciles.",
  Career: "Sigue adelante con tu plan. El éxito puede llegar tarde, pero llega.",
  Wealth: "Un buen retorno puede llegar más tarde. La paciencia paga.",
  action: "Agradece a alguien que te ayudó en una temporada difícil."
},
82: {
  tone: "mixed",
  bottomLine: "Se ve aterrador, pero no serás destruida. Como un loto en el fuego, sigues creciendo.",
  meaning: "Puede que estés en medio de algo caluroso y difícil. Esta suerte muestra un loto que crece justo entre las llamas. Se ve peligroso, pero al final no resultas realmente dañada.",
  Love: "El amor puede estar tenso. Mantén la calma y protege lo bueno entre ustedes.",
  Career: "El trabajo se siente como presión y chisme. Mantente callada y sigue adelante.",
  Wealth: "El dinero requiere trabajo duro. Evita a la gente riesgosa y las nuevas apuestas.",
  action: "Nombra algo en ti que se ha vuelto más fuerte por este tiempo difícil."
},
83: {
  tone: "mixed",
  bottomLine: "Aún no está completo, pero está creciendo. Espera, y se volverá pleno.",
  meaning: "Como una luna creciente, las cosas están solo parcialmente ahí ahora mismo. Esto no es fracaso. Dale tiempo, y puede crecer hasta ser algo completo y brillante.",
  Love: "Una relación puede estar todavía formándose. Dale tiempo.",
  Career: "No es el momento para grandes movimientos. Espera un poco más.",
  Wealth: "Mantén el dinero estable y paciente por ahora.",
  action: "Escribe lo que ya está funcionando, aunque no esté terminado."
},
84: {
  tone: "careful",
  bottomLine: "Cuidado. No cambies tu buen nombre o tu claridad mental por una ganancia rápida.",
  meaning: "Esta suerte advierte que perseguir fama, diversión o victorias fáciles puede costarte tu integridad. La buena suerte puede cambiar si no tienes cuidado. Mantén la cabeza clara y no hagas grandes movimientos ahora.",
  Love: "Cuidado con un amor que nubla tu juicio. No te apresures.",
  Career: "No cambies tus valores por un título. Evita grandes cambios de trabajo ahora.",
  Wealth: "Evita el juego, la especulación y las grandes compras.",
  action: "Antes de una gran decisión esta semana, pregúntate si estarías orgullosa de ella dentro de un año."
},
85: {
  tone: "mixed",
  bottomLine: "Tarde, pero bueno. La niebla se está levantando, y la ayuda está en camino.",
  meaning: "Las cosas pueden llegar más tarde de lo que esperabas, pero aún pueden florecer. Las nubes se están despejando, y alguien puede ayudarte a dar el siguiente paso hacia arriba.",
  Love: "El amor puede llegar más tarde. Mantén tu corazón abierto.",
  Career: "Sigue trabajando con constancia. Un mentor puede ayudarte a ascender.",
  Wealth: "El dinero toma esfuerzo y puede llegar más tarde de lo planeado.",
  action: "Pide ayuda a alguien que va un paso adelante de ti."
},
86: {
  tone: "good",
  bottomLine: "Una de las mejores señales. El éxito puede llegar como un trueno.",
  meaning: "La primavera ha llegado para ti. Cosas buenas vienen de lejos, y es posible un gran salto adelante. Avanza con confianza.",
  Love: "Un gran momento para el amor y el compromiso.",
  Career: "Es posible un gran paso adelante. Ve por el examen, el rol o el ascenso.",
  Wealth: "La suerte en el dinero es fuerte. Aun así, lee los detalles.",
  action: "Aplica, pide o empieza esa cosa grande con la que has estado soñando."
},
87: {
  tone: "mixed",
  bottomLine: "Una subida difícil, pero estás protegida. Sigue adelante con cuidado.",
  meaning: "Puede que te sientas a mitad de una colina empinada con el sol bajando. No es fácil, pero sigues a salvo. Con esfuerzo constante, puedes encontrar algo valioso.",
  Love: "El amor tiene baches. Sé paciente.",
  Career: "El trabajo es agotador. Sigue adelante con cuidado; la ayuda está cerca.",
  Wealth: "El dinero requiere esfuerzo. Ve despacio y con cuidado.",
  action: "Da hoy un paso cuidadoso adelante, no un gran salto."
},
88: {
  tone: "mixed",
  bottomLine: "Una falsa alarma. Lo que te asusta puede ser menos peligroso de lo que parece.",
  meaning: "Como un tigre de madera en la puerta, algo se ve aterrador pero puede no poder hacerte daño. Tu preocupación podría ser más grande que el problema real. Respira, y vuelve a mirar.",
  Love: "La preocupación puede estar dañando más las cosas que la realidad. Habla de ello.",
  Career: "Una situación que asusta en el trabajo puede ser sobre todo ruido. Mantén la calma.",
  Wealth: "No dejes que el miedo apresure tus decisiones de dinero.",
  action: "Escribe tu mayor miedo, y luego escribe lo que de verdad es cierto sobre él."
},
89: {
  tone: "good",
  bottomLine: "Una señal de suerte. Hay un tesoro en tu situación esperando ser encontrado.",
  meaning: "Como el jade oculto en roca, algo valioso está ahí mismo, solo que todavía no es visible. Con la ayuda de la persona correcta, sale, y la alegría sigue.",
  Love: "Una buena pareja puede estar más cerca de lo que piensas.",
  Career: "Acepta guía. Alguien puede ayudarte a brillar.",
  Wealth: "El dinero se ve bien, sobre todo con un consejo sabio.",
  action: "Pregúntale a alguien de confianza qué fortalezas ve en ti."
},
90: {
  tone: "good",
  bottomLine: "Buenas noticias están llegando, y hay ayudantes esperando en el camino.",
  meaning: "Algo bueno puede llegar de repente. No estás sola en el camino. Hay personas adelante listas para ayudarte a avanzar.",
  Love: "Pueden llegar buenas noticias en el amor. Avanza.",
  Career: "Se favorece el éxito. Sigue adelante; la ayuda está adelante.",
  Wealth: "La suerte en el dinero es fuerte. Maneja los detalles con cuidado.",
  action: "Di que sí a una oportunidad que llegue esta semana."
},
91: {
  tone: "good",
  bottomLine: "Una señal muy buena. Tus preocupaciones se alivian, y un camino amplio se abre adelante.",
  meaning: "Las preocupaciones que has cargado se están levantando. El camino adelante es tan ancho como el cielo. Lo que hagas con un corazón honesto puede ir bien.",
  Love: "Un momento feliz y abierto para el amor.",
  Career: "El camino está claro. Adelante.",
  Wealth: "El dinero y las ganancias son favorables.",
  action: "Da un paso audaz y honesto hacia lo que quieres."
},
92: {
  tone: "good",
  bottomLine: "Una gran señal. Años de esfuerzo constante están por dar fruto.",
  meaning: "Todo lo que has estado aprendiendo y construyendo durante años ahora está listo para dar fruto. El éxito puede llegar más fácil de lo que esperas.",
  Love: "Un buen momento para comprometerte o formar una familia.",
  Career: "Tu largo esfuerzo da frutos. Ve por tu meta personal.",
  Wealth: "El trabajo constante y honesto trae buenos resultados de dinero.",
  action: "Celebra algo que has construido despacio con el tiempo."
},
93: {
  tone: "mixed",
  bottomLine: "Un tramo difícil. Puede que te sientas pequeña ahora mismo, pero volverás a levantarte.",
  meaning: "Como un fénix empapado por la lluvia, puede que te estén ignorando o molestando ahora mismo. Esto pasará. No gastes energía en cada pelea. Cuando se despejen las nubes, volverás a brillar.",
  Love: "El amor puede retrasarse. No persigas; sé paciente.",
  Career: "Otros pueden estar avanzando injustamente por ahora. Mantente firme.",
  Wealth: "Mantén el dinero estable y espera.",
  action: "Deja ir una pequeña pelea esta semana para proteger tu energía."
},
94: {
  tone: "careful",
  bottomLine: "Mantén la calma y no te dejes arrastrar al drama. Comparte tu corazón solo con amigas de verdad.",
  meaning: "No es momento de discutir o actuar fuera de carácter. Pequeños errores podrían convertirse en grandes peleas. Mantén una rutina tranquila y constante, y guarda tu corazón para quienes de verdad te comprenden.",
  Love: "Busca a alguien que de verdad te comprenda. No te apresures.",
  Career: "Mantente fuera del chisme y el drama de oficina.",
  Wealth: "Sé cuidadosa con el dinero y espera antes de los tratos.",
  action: "Pasa tiempo con una amiga que de verdad te entienda."
},
95: {
  tone: "mixed",
  bottomLine: "Mantén tu ambición. El trabajo duro ahora trae buenas noticias después.",
  meaning: "Este es un momento para comprometerte con lo que quieres. No dejes que el costo te asuste. Sigue trabajando, y las buenas noticias pueden llegar como el canto de un gallo al amanecer.",
  Love: "El compromiso puede tomar un poco de tiempo, pero puede llegar.",
  Career: "No te rindas porque se sienta difícil. Tu esfuerzo cuenta.",
  Wealth: "El dinero llega con trabajo constante. Sé paciente.",
  action: "Recomprométete con una meta y haz hoy una tarea para ella."
},
96: {
  tone: "good",
  bottomLine: "Una señal bendecida. Sigue haciendo el bien, y el cielo devuelve el bien.",
  meaning: "Como una pagoda resplandeciente, el bien en tu vida es visible para otros. Mantén un corazón bondadoso y haz el bien, y las bendiciones seguirán llegando.",
  Love: "Un momento cálido y bendecido para el amor.",
  Career: "Tu buen nombre brilla. Sigue actuando con integridad.",
  Wealth: "Se favorece el dinero honesto.",
  action: "Haz algo amable hoy sin decírselo a nadie."
},
97: {
  tone: "careful",
  bottomLine: "Cuidado. Algo de lo que ves es como una vela al viento: frágil y difícil de sostener.",
  meaning: "Algunos planes se ven hermosos pero pueden no ser sólidos, como flores en un espejo. Las cosas podrían titilar y apagarse. Sostén lo que es real, y no persigas grandes sueños ahora.",
  Love: "El amor puede ser más ilusión que realidad. Mira de cerca.",
  Career: "Los grandes planes pueden ser inestables. Da pasos pequeños y sólidos.",
  Wealth: "No persigas dinero que pueda no ser real.",
  action: "Elige un paso pequeño y real y termínalo en lugar de planear el panorama grande."
},
98: {
  tone: "careful",
  bottomLine: "Espera. Moverte ahora podría llevarte a una red.",
  meaning: "Este es un momento para bajar el ritmo y esperar. Avanzar precipitadamente podría ser como un pájaro volando hacia una red. No dejes que la preocupación te empuje a actuar. La ayuda llegará después.",
  Love: "No te apresures al amor ahora.",
  Career: "Evita nuevos movimientos y aléjate de las personas conflictivas.",
  Wealth: "Evita las inversiones y los grandes gastos.",
  action: "Posterga una decisión que sientas que te están presionando a tomar."
},
99: {
  tone: "careful",
  bottomLine: "Una señal difícil. No avances a toda prisa. Protege lo que tienes y sé gentil.",
  meaning: "Esta suerte habla de una temporada difícil. Avanzar a toda prisa ahora podría empeorar las cosas. Baja el ritmo, protege lo que importa, evita las peleas, y haz el bien mientras esperas a que pase.",
  Love: "El amor puede estar tenso. Sé gentil y evita las peleas.",
  Career: "No apresures ninguna decisión de trabajo. Protege dónde estás.",
  Wealth: "Alto riesgo de pérdida. Evita inversiones y préstamos.",
  action: "Protege hoy algo importante, y deja ir una discusión."
},
100: {
  tone: "careful",
  bottomLine: "El último mensaje: mantente firme, ignora las voces confusas, y espera el momento correcto.",
  meaning: "Esta es la suerte número cien, y su mensaje es simple: ya has escuchado suficiente. No dejes que la charla confusa te desvíe. Quédate con lo que conoces y espera un mejor momento.",
  Love: "No fuerces el amor ahora mismo. Mantente firme.",
  Career: "Evita los grandes cambios. Quédate donde estás por ahora.",
  Wealth: "Evita los tratos nuevos y protege tus ahorros.",
  action: "Apaga el ruido por un día y escucha tu propio corazón."
}
};
