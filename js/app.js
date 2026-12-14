/**
 * Guanyin Oracle — interaction, accessibility and payment shell.
 *
 * The site stays in transparent demo mode unless payment is explicitly enabled
 * and a PayPal client ID, display price and trusted API are all configured on
 * <body>. Paid content must move behind a server-verified entitlement before
 * enabling this shell in production.
 */

'use strict';

const I18N = {
  en: {
    brand: 'Guanyin Love',
    navRitual: 'The ritual',
    navAbout: 'About the oracle',
    eyebrow: 'ONE QUIET THOUGHT · ONE CLEARER VIEW',
    heroTitle: 'Hold one question.<br><em>Draw one reflection.</em>',
    heroIntro: 'Set the noise aside and bring one honest question to mind. The oracle does not decide for you; it offers another way to see.',
    progressAsk: 'Ask',
    progressStill: 'Become still',
    progressReceive: 'Receive',
    topicLegend: 'What is on your mind?',
    topicGeneral: 'Overall',
    topicLove: 'Love',
    topicCareer: 'Career',
    topicWealth: 'Wealth',
    questionLabel: 'Write your question',
    questionOptional: 'Optional',
    questionPlaceholder: 'For example: How should I meet the change ahead?',
    privacyNote: 'Your question stays on this device and is never uploaded',
    drawButton: 'DRAW A FORTUNE',
    freePreview: 'Lot number and first insight are free',
    fullPrice: 'Full reading · US$5',
    visualCaption: 'Take three quiet breaths, then draw',
    previewKicker: 'YOUR DRAW',
    yourQuestion: 'THE QUESTION IN YOUR HEART',
    unlockButton: 'UNLOCK THE COMPLETE READING',
    redrawButton: 'Ask a different question',
    trustPrivateTitle: 'Private by design',
    trustPrivateText: 'Your question stays on this device',
    trustReflectTitle: 'Reflection, not fate',
    trustReflectText: 'Use the reading as a mirror',
    trustCareTitle: 'Gentle guidance',
    trustCareText: 'Never a substitute for professional advice',
    historyKicker: 'SAVED ONLY ON THIS DEVICE',
    historyTitle: 'Recent readings',
    clearHistory: 'Clear history',
    ritualKicker: 'THREE BREATHS BACK TO THE PRESENT',
    ritualTitle: 'How to draw a fortune for this moment',
    ritualIntro: 'A meaningful draw begins by letting the question settle.',
    ritualOneTitle: 'One honest question',
    ritualOneText: 'Narrow your attention to the one thing that matters most right now. Honesty makes your own voice easier to hear.',
    ritualTwoTitle: 'Three quiet breaths',
    ritualTwoText: 'Breathe slowly three times. Do not assume good or bad, and do not keep drawing for the answer you want.',
    ritualThreeTitle: 'Find the next step',
    ritualThreeText: 'Treat the reading as a mirror. Keep the line that moves you, then choose one small action of your own.',
    aboutKicker: 'TRADITIONAL IMAGERY · CONTEMPORARY LANGUAGE',
    aboutTitle: 'The lot offers a perspective. The answer remains yours.',
    aboutText: 'This edition presents all 100 lots of the traditional Guanyin oracle in plain, contemporary English. Each reading keeps the spirit of the classical poem and its counsel while speaking the way a kind friend would.',
    factLots: 'traditional lots',
    factTopics: 'areas of focus',
    factUploads: 'questions uploaded',
    faqOriginQ: 'Where do these readings come from?',
    faqOriginA: 'The hundred lots come from the classical Guanyin oracle used in temples across the Chinese-speaking world. Each poem is retold here in our own plain English. With thanks to the temples and teachers whose published readings first helped us understand these lots. This website is independent and not affiliated with any temple.',
    aboutThanks: 'With gratitude to Wujia Longcheng Temple, whose published lot collection we referred to. This website is independent and not affiliated with the temple.',
    faqRepeatQ: 'Should I draw repeatedly for the same question?',
    faqRepeatA: 'It is usually more helpful to live with the first reading for a while. If the question and circumstances have not changed, repeated draws may only amplify anxiety.',
    faqPaymentQ: 'How does payment work?',
    faqPaymentA: 'Full readings are US$5 each, paid securely through Gumroad. After checkout, open the link in your Gumroad receipt to reveal your reading. If it opens in a different browser, just enter the lot number you drew.',
    faqRefundQ: 'Can I get a refund?',
    faqRefundA: 'Yes. If you could not open your reading, were charged twice, or simply feel it was not right for you, write to guanyinlovewhisper@gmail.com within 30 days of purchase with your Gumroad receipt email, and we will refund you in full. No hard feelings, ever.',
    faqDisclaimerQ: 'What is this reading — and what is it not?',
    faqDisclaimerA: 'Each reading is offered for cultural appreciation, comfort and personal reflection. It does not predict the future and is not medical, psychological, legal, financial or other professional advice. Please do not use it in place of a qualified professional when making important decisions. If you are in crisis or thinking about harming yourself, please contact your local emergency number or a crisis line right away — you deserve real support.',
    footerCrisis: 'If you are in crisis, please contact your local emergency number or a crisis line.',
    lotReminder: 'Please remember your lot number: {lot}. If your receipt link opens in another browser, you will be asked for it.',
    claimMessage: 'Thank you for your offering. Which lot did you draw? Enter its number and your full reading will appear.',
    claimLabel: 'Your lot number',
    claimSubmit: 'SHOW MY READING',
    claimNew: "I don't remember — let me draw a new lot",
    claimError: 'Please enter a lot number from 1 to {max}.',
    claimTitle: 'Your reading is unlocked',
    claimKicker: 'THANK YOU',
    claimNewToast: 'Your reading is still unlocked. Draw your lot, then tap Unlock the complete reading.',
    gumroadMessage: 'Checkout opens securely on Gumroad. After paying, open the link in your receipt and your full reading will appear here.',
    gumroadBuy: 'UNLOCK FOR US$5',
    gumroadUnlocked: 'Thank you. Your full reading is unlocked.',
    gumroadCredit: 'Thank you. Your reading is unlocked — draw your lot and tap Unlock the complete reading.',
    footerDisclaimer: 'For cultural appreciation and personal reflection only. Not medical, legal, financial or other professional advice.',
    paymentKicker: 'FULL READING',
    paymentTitle: 'Take your time with this lot',
    paymentDescription: 'Not just the last line — the complete reading of your lot.',
    includesTitle: 'YOUR COMPLETE READING INCLUDES',
    includesItems: [
      'The short answer to your question',
      'The full verse in plain English',
      'What this lot is really saying',
      'Personal guidance for what you asked',
      'Love, career & wealth guidance',
      'One thing to do now + a question to keep',
      'The traditional reading & original Chinese source'
    ],
    sampleButton: 'See a full sample reading →',
    sampleBanner: 'SAMPLE READING · This is what every full reading looks like',
    sampleCta: 'Draw my own lot',
    founderOn: 'Founder access is on for this device. Every full reading is free here.',
    founderOff: 'Founder access turned off on this device.',
    founderPrice: 'FOUNDER · FREE',
    trialPrice: 'FIRST READING FREE',
    trialGift: 'Your first full reading is a gift from Guanyin Love. Future readings are US$5.',
    demoBadge: 'PREVIEW MODE',
    whisperLockHint: 'The rest of Guanyin\u2019s whisper opens with your full reading.',
    demoMessage: 'Payments are not live yet, so this full reading is available free in the preview.',
    demoUnlock: 'VIEW THE FULL READING FREE',
    paymentLoading: 'Preparing payment…',
    paymentError: 'Payment cannot connect right now. Please try again shortly.',
    retry: 'Try again',
    paymentFootnote: 'By continuing, you acknowledge that this reading is for culture and reflection only.',
    backHome: 'Back',
    fullReading: 'Full reading',
    share: 'Share',
    copyText: 'Copy reading',
    savePrint: 'Print / Save PDF',
    askAgain: 'Bring a new question',
    centeringStatus: 'Breathe slowly and let the question settle…',
    drawingStatus: 'The vessel stirs. One lot is finding its way to you…',
    revealedStatus: 'The lot has fallen. See what this moment reflects.',
    drawError: 'The readings could not load. Please refresh and try again.',
    modernReading: 'Modern interpretation',
    overallReading: 'THE HEART OF THIS LOT',
    imageryTitle: 'Image and context',
    focusTitle: 'For what you asked',
    dimensionsTitle: 'Three areas of life',
    reflectionLabel: 'ONE QUESTION TO KEEP',
    sourceBadge: 'TEMPLE EDITION',
    sourceEdition: 'Traditional 100-lot edition',
    sourceLink: 'View the original Chinese source',
    resultDisclaimer: 'Treat this reading as a prompt for reflection, not a guarantee about the future. For health, legal, investment or major life decisions, seek qualified professional advice.',
    copied: 'Reading copied',
    shareFallback: 'Share text copied',
    paymentCancelled: 'Payment was cancelled. Your lot is still here.',
    paymentProcessing: 'Confirming payment. Please keep this page open…',
    paymentFailed: 'Payment did not complete. Please try again later.',
    historyCleared: 'Reading history cleared from this device',
    close: 'Close',
    pageTitle: 'Free Guanyin Oracle – Temple Fortune Lots Online | Guanyin Love',
    metaDescription: 'Draw one of all 100 traditional Guanyin oracle lots, with plain-English readings for love, career and money. Your first full reading is free.',
    imageAlt: 'A cinnabar fortune-stick vessel in a mountain temple courtyard at dusk',
    shortAnswer: 'THE SHORT ANSWER',
    verseLabel: 'THE VERSE YOU DREW',
    plainMeaningTitle: 'What this lot is saying',
    actionLabel: 'ONE THING TO DO NOW',
    traditionalTitle: 'The traditional reading',
    traditionalHint: 'Tap to read the classic interpretation of this verse',
    toneGood: 'LEANS FAVORABLE',
    toneMixed: 'GOOD WITH PATIENCE',
    toneCareful: 'PROCEED WITH CARE',
    generalGuidance: 'Read this lot as a view of your situation as a whole. Notice the line that moves you first, then consider the three areas below.',
    reflectionFallback: 'Which part of this lot deserves a slower, more honest look?',
    lotWord: 'Lot'
  },
  es: {
    brand: 'Guanyin Love',
    navRitual: 'El ritual',
    navAbout: 'Sobre el oráculo',
    eyebrow: 'UN PENSAMIENTO EN CALMA · UNA MIRADA MÁS CLARA',
    heroTitle: 'Guarda una pregunta.<br><em>Saca una reflexión.</em>',
    heroIntro: 'Deja el ruido a un lado y trae a la mente una pregunta sincera. El oráculo no decide por ti; te ofrece otra forma de ver las cosas.',
    progressAsk: 'Pregunta',
    progressStill: 'Haz silencio',
    progressReceive: 'Recibe',
    topicLegend: '¿Qué tienes en mente?',
    topicGeneral: 'General',
    topicLove: 'Amor',
    topicCareer: 'Trabajo',
    topicWealth: 'Dinero',
    questionLabel: 'Escribe tu pregunta',
    questionOptional: 'Opcional',
    questionPlaceholder: 'Por ejemplo: ¿Cómo debería afrontar el cambio que se acerca?',
    privacyNote: 'Tu pregunta se queda en este dispositivo y nunca se sube a ningún servidor',
    drawButton: 'SACAR UN ORÁCULO',
    freePreview: 'El número y la primera pista son gratis',
    fullPrice: 'Lectura completa · US$5',
    visualCaption: 'Respira hondo tres veces, luego saca tu suerte',
    previewKicker: 'TU SUERTE',
    yourQuestion: 'LA PREGUNTA EN TU CORAZÓN',
    unlockButton: 'DESBLOQUEAR LA LECTURA COMPLETA',
    redrawButton: 'Hacer otra pregunta',
    trustPrivateTitle: 'Privado desde el diseño',
    trustPrivateText: 'Tu pregunta se queda en este dispositivo',
    trustReflectTitle: 'Reflexión, no destino',
    trustReflectText: 'Usa la lectura como un espejo',
    trustCareTitle: 'Una guía amable',
    trustCareText: 'Nunca sustituye el consejo de un profesional',
    historyKicker: 'GUARDADO SOLO EN ESTE DISPOSITIVO',
    historyTitle: 'Lecturas recientes',
    clearHistory: 'Borrar historial',
    ritualKicker: 'TRES RESPIROS PARA VOLVER AL PRESENTE',
    ritualTitle: 'Cómo sacar un oráculo para este momento',
    ritualIntro: 'Una lectura con sentido empieza dejando que la pregunta se asiente.',
    ritualOneTitle: 'Una pregunta sincera',
    ritualOneText: 'Enfoca tu atención en lo único que más te importa ahora mismo. La sinceridad hace que tu propia voz se escuche con más claridad.',
    ritualTwoTitle: 'Tres respiros en calma',
    ritualTwoText: 'Respira despacio tres veces. No des por hecho que será bueno o malo, y no sigas sacando lecturas hasta conseguir la respuesta que quieres.',
    ritualThreeTitle: 'Encuentra el siguiente paso',
    ritualThreeText: 'Trata la lectura como un espejo. Quédate con la frase que te toque, y luego elige tú misma un pequeño paso a seguir.',
    aboutKicker: 'IMÁGENES TRADICIONALES · LENGUAJE ACTUAL',
    aboutTitle: 'El oráculo ofrece una mirada. La respuesta sigue siendo tuya.',
    aboutText: 'Esta edición presenta los 100 oráculos tradicionales de Guanyin en un español claro y cercano. Cada lectura conserva el espíritu del poema clásico y su consejo, pero habla como lo haría una amiga de confianza.',
    factLots: 'oráculos tradicionales',
    factTopics: 'áreas de la vida',
    factUploads: 'preguntas compartidas',
    faqOriginQ: '¿De dónde vienen estas lecturas?',
    faqOriginA: 'Los cien oráculos provienen del oráculo clásico de Guanyin que se usa en templos de todo el mundo chino. Cada poema se cuenta aquí en nuestro propio español sencillo. Con gratitud a los templos y maestros cuyas lecturas publicadas nos ayudaron a entender estos oráculos. Este sitio es independiente y no está afiliado a ningún templo.',
    aboutThanks: 'Con gratitud al Templo Wujia Longcheng, cuya colección publicada de oráculos consultamos. Este sitio es independiente y no está afiliado al templo.',
    faqRepeatQ: '¿Debería sacar varias veces la misma pregunta?',
    faqRepeatA: 'Suele ser más útil quedarte un tiempo con la primera lectura. Si la pregunta y las circunstancias no han cambiado, sacar varias veces solo puede aumentar la ansiedad.',
    faqPaymentQ: '¿Cómo funciona el pago?',
    faqPaymentA: 'Cada lectura completa cuesta US$5, con pago seguro a través de Gumroad. Después de pagar, abre el enlace de tu recibo de Gumroad para ver tu lectura. Si se abre en otro navegador, solo escribe el número del oráculo que sacaste.',
    faqRefundQ: '¿Puedo pedir un reembolso?',
    faqRefundA: 'Sí. Si no pudiste abrir tu lectura, te cobraron dos veces, o simplemente sientes que no era para ti, escribe a guanyinlovewhisper@gmail.com dentro de los 30 días de la compra con el correo de tu recibo de Gumroad, y te devolveremos el dinero por completo. Sin resentimientos, nunca.',
    faqDisclaimerQ: '¿Qué es esta lectura, y qué no es?',
    faqDisclaimerA: 'Cada lectura se ofrece para apreciación cultural, consuelo y reflexión personal. No predice el futuro y no sustituye el consejo médico, psicológico, legal, financiero ni de ningún otro profesional. Por favor no la uses en lugar de un profesional calificado para decisiones importantes. Si estás en crisis o pensando en hacerte daño, contacta de inmediato a tu línea de emergencia local o a una línea de crisis — mereces un apoyo real.',
    footerCrisis: 'Si estás en crisis, por favor contacta a tu línea de emergencia local o a una línea de crisis.',
    lotReminder: 'Por favor recuerda tu número de oráculo: {lot}. Si el enlace de tu recibo se abre en otro navegador, te lo pedirán.',
    claimMessage: 'Gracias por tu ofrenda. ¿Qué número sacaste? Escríbelo y aparecerá tu lectura completa.',
    claimLabel: 'Tu número de oráculo',
    claimSubmit: 'VER MI LECTURA',
    claimNew: 'No lo recuerdo — déjame sacar un oráculo nuevo',
    claimError: 'Por favor escribe un número del 1 al {max}.',
    claimTitle: 'Tu lectura está desbloqueada',
    claimKicker: 'GRACIAS',
    claimNewToast: 'Tu lectura sigue desbloqueada. Saca tu oráculo y toca Desbloquear la lectura completa.',
    gumroadMessage: 'El pago se abre de forma segura en Gumroad. Después de pagar, abre el enlace de tu recibo y tu lectura completa aparecerá aquí.',
    gumroadBuy: 'DESBLOQUEAR POR US$5',
    gumroadUnlocked: 'Gracias. Tu lectura completa está desbloqueada.',
    gumroadCredit: 'Gracias. Tu lectura está desbloqueada — saca tu oráculo y toca Desbloquear la lectura completa.',
    footerDisclaimer: 'Solo para apreciación cultural y reflexión personal. No sustituye el consejo médico, legal, financiero ni de ningún otro profesional.',
    paymentKicker: 'LECTURA COMPLETA',
    paymentTitle: 'Tómate tu tiempo con este oráculo',
    paymentDescription: 'No solo la última línea — la lectura completa de tu oráculo.',
    includesTitle: 'TU LECTURA COMPLETA INCLUYE',
    includesItems: [
      'La respuesta corta a tu pregunta',
      'El poema completo en español sencillo',
      'Lo que este oráculo realmente te está diciendo',
      'Guía personal para lo que preguntaste',
      'Guía de amor, trabajo y dinero',
      'Una cosa que hacer ahora + una pregunta para quedarte con ella',
      'La lectura tradicional y la fuente original en chino'
    ],
    sampleButton: 'Ver una lectura de muestra completa →',
    sampleBanner: 'LECTURA DE MUESTRA · Así es cada lectura completa',
    sampleCta: 'Sacar mi propio oráculo',
    founderOn: 'El acceso de fundadora está activado en este dispositivo. Aquí cada lectura completa es gratis.',
    founderOff: 'El acceso de fundadora se desactivó en este dispositivo.',
    founderPrice: 'FUNDADORA · GRATIS',
    trialPrice: 'PRIMERA LECTURA GRATIS',
    trialGift: 'Tu primera lectura completa es un regalo de Guanyin Love. Las siguientes cuestan US$5.',
    demoBadge: 'MODO VISTA PREVIA',
    whisperLockHint: 'El resto del susurro de Guanyin se abre con tu lectura completa.',
    demoMessage: 'Los pagos aún no están activos, así que esta lectura completa está disponible gratis en la vista previa.',
    demoUnlock: 'VER LA LECTURA COMPLETA GRATIS',
    paymentLoading: 'Preparando el pago…',
    paymentError: 'El pago no puede conectarse ahora mismo. Por favor intenta de nuevo en un momento.',
    retry: 'Intentar de nuevo',
    paymentFootnote: 'Al continuar, reconoces que esta lectura es solo para cultura y reflexión.',
    backHome: 'Volver',
    fullReading: 'Lectura completa',
    share: 'Compartir',
    copyText: 'Copiar lectura',
    savePrint: 'Imprimir / Guardar PDF',
    askAgain: 'Trae una nueva pregunta',
    centeringStatus: 'Respira despacio y deja que la pregunta se asiente…',
    drawingStatus: 'El recipiente se mueve. Un oráculo está llegando hasta ti…',
    revealedStatus: 'El oráculo ha caído. Mira lo que refleja este momento.',
    drawError: 'Las lecturas no pudieron cargarse. Por favor actualiza la página e intenta de nuevo.',
    modernReading: 'Interpretación actual',
    overallReading: 'EL CORAZÓN DE ESTE ORÁCULO',
    imageryTitle: 'Imagen y contexto',
    focusTitle: 'Para lo que preguntaste',
    dimensionsTitle: 'Tres áreas de la vida',
    reflectionLabel: 'UNA PREGUNTA PARA QUEDARTE CON ELLA',
    sourceBadge: 'EDICIÓN DE TEMPLO',
    sourceEdition: 'Edición tradicional de 100 oráculos',
    sourceLink: 'Ver la fuente original en chino',
    resultDisclaimer: 'Toma esta lectura como punto de partida para reflexionar, no como garantía sobre el futuro. Para decisiones de salud, legales, de inversión o grandes decisiones de vida, busca el consejo de un profesional calificado.',
    copied: 'Lectura copiada',
    shareFallback: 'Texto para compartir copiado',
    paymentCancelled: 'El pago fue cancelado. Tu oráculo sigue aquí.',
    paymentProcessing: 'Confirmando el pago. Por favor mantén esta página abierta…',
    paymentFailed: 'El pago no se completó. Por favor intenta de nuevo más tarde.',
    historyCleared: 'Historial de lecturas borrado de este dispositivo',
    close: 'Cerrar',
    pageTitle: 'Oráculo de Guanyin gratis – Oráculos de templo en línea | Guanyin Love',
    metaDescription: 'Saca uno de los 100 oráculos tradicionales de Guanyin, con lecturas en español sencillo para el amor, el trabajo y el dinero. Tu primera lectura completa es gratis.',
    imageAlt: 'Un recipiente de varillas de la suerte de cinabrio en el patio de un templo de montaña al atardecer',
    shortAnswer: 'LA RESPUESTA CORTA',
    verseLabel: 'EL VERSO QUE SACASTE',
    plainMeaningTitle: 'Lo que este oráculo te está diciendo',
    actionLabel: 'UNA COSA QUE HACER AHORA',
    traditionalTitle: 'La lectura tradicional',
    traditionalHint: 'Toca para leer la interpretación clásica de este verso',
    toneGood: 'SE INCLINA A FAVOR',
    toneMixed: 'BUENO CON PACIENCIA',
    toneCareful: 'PROCEDE CON CUIDADO',
    generalGuidance: 'Lee este oráculo como una mirada a tu situación en conjunto. Fíjate primero en la línea que más te toque, y luego revisa las tres áreas de abajo.',
    reflectionFallback: '¿Qué parte de este oráculo merece una mirada más lenta y más honesta?',
    lotWord: 'Lote'
  },
  fr: {
    brand: 'Guanyin Love',
    navRitual: 'Le rituel',
    navAbout: 'À propos de l’oracle',
    eyebrow: 'UNE PENSÉE APAISÉE · UN REGARD PLUS CLAIR',
    heroTitle: 'Garde une question en tête.<br><em>Tire une réflexion.</em>',
    heroIntro: 'Mets le bruit de côté et porte à l’esprit une question sincère. L’oracle ne décide pas à ta place ; il t’offre une autre façon de voir.',
    progressAsk: 'Demande',
    progressStill: 'Fais silence',
    progressReceive: 'Reçois',
    topicLegend: 'Qu’as-tu en tête ?',
    topicGeneral: 'Général',
    topicLove: 'Amour',
    topicCareer: 'Carrière',
    topicWealth: 'Argent',
    questionLabel: 'Écris ta question',
    questionOptional: 'Facultatif',
    questionPlaceholder: 'Par exemple : Comment devrais-je accueillir le changement à venir ?',
    privacyNote: 'Ta question reste sur cet appareil et n’est jamais envoyée en ligne',
    drawButton: 'TIRER UN ORACLE',
    freePreview: 'Le numéro et le premier aperçu sont gratuits',
    fullPrice: 'Lecture complète · US$5',
    visualCaption: 'Prends trois respirations calmes, puis tire',
    previewKicker: 'TON TIRAGE',
    yourQuestion: 'LA QUESTION DANS TON CŒUR',
    unlockButton: 'DÉBLOQUER LA LECTURE COMPLÈTE',
    redrawButton: 'Poser une autre question',
    trustPrivateTitle: 'Confidentiel par nature',
    trustPrivateText: 'Ta question reste sur cet appareil',
    trustReflectTitle: 'Une réflexion, pas un destin',
    trustReflectText: 'Utilise la lecture comme un miroir',
    trustCareTitle: 'Une guidance bienveillante',
    trustCareText: 'Ne remplace jamais l’avis d’un professionnel',
    historyKicker: 'ENREGISTRÉ UNIQUEMENT SUR CET APPAREIL',
    historyTitle: 'Lectures récentes',
    clearHistory: 'Effacer l’historique',
    ritualKicker: 'TROIS RESPIRATIONS POUR REVENIR AU PRÉSENT',
    ritualTitle: 'Comment tirer un oracle pour cet instant',
    ritualIntro: 'Un tirage qui a du sens commence par laisser la question se poser.',
    ritualOneTitle: 'Une question sincère',
    ritualOneText: 'Concentre ton attention sur la seule chose qui compte vraiment en ce moment. La sincérité rend ta propre voix plus facile à entendre.',
    ritualTwoTitle: 'Trois respirations calmes',
    ritualTwoText: 'Respire lentement, trois fois. Ne suppose pas que ce sera bon ou mauvais, et ne continue pas à tirer jusqu’à obtenir la réponse que tu veux.',
    ritualThreeTitle: 'Trouve la prochaine étape',
    ritualThreeText: 'Considère la lecture comme un miroir. Garde la phrase qui te touche, puis choisis toi-même une petite action à ta mesure.',
    aboutKicker: 'IMAGES TRADITIONNELLES · LANGAGE D’AUJOURD’HUI',
    aboutTitle: 'L’oracle offre un point de vue. La réponse t’appartient toujours.',
    aboutText: 'Cette édition présente les 100 oracles traditionnels de Guanyin dans un français simple et chaleureux. Chaque lecture garde l’esprit du poème classique et son conseil, tout en parlant comme le ferait une amie de confiance.',
    factLots: 'oracles traditionnels',
    factTopics: 'domaines de vie',
    factUploads: 'questions partagées',
    faqOriginQ: 'D’où viennent ces lectures ?',
    faqOriginA: 'Les cent oracles viennent de l’oracle classique de Guanyin utilisé dans les temples du monde chinois. Chaque poème est raconté ici dans notre propre français simple. Avec nos remerciements aux temples et aux maîtres dont les lectures publiées nous ont d’abord aidés à comprendre ces oracles. Ce site est indépendant et n’est affilié à aucun temple.',
    aboutThanks: 'Avec gratitude envers le temple Wujia Longcheng, dont nous avons consulté la collection d’oracles publiée. Ce site est indépendant et n’est pas affilié au temple.',
    faqRepeatQ: 'Dois-je tirer plusieurs fois pour la même question ?',
    faqRepeatA: 'Il est généralement plus utile de vivre un moment avec la première lecture. Si la question et les circonstances n’ont pas changé, tirer plusieurs fois ne fait souvent qu’amplifier l’anxiété.',
    faqPaymentQ: 'Comment fonctionne le paiement ?',
    faqPaymentA: 'Chaque lecture complète coûte US$5, payée en toute sécurité via Gumroad. Après le paiement, ouvre le lien de ton reçu Gumroad pour voir ta lecture. S’il s’ouvre dans un autre navigateur, saisis simplement le numéro de l’oracle que tu as tiré.',
    faqRefundQ: 'Puis-je me faire rembourser ?',
    faqRefundA: 'Oui. Si tu n’as pas pu ouvrir ta lecture, si tu as été débité deux fois, ou si tu sens simplement que ce n’était pas pour toi, écris à guanyinlovewhisper@gmail.com dans les 30 jours suivant l’achat avec l’e-mail de ton reçu Gumroad, et tu seras intégralement remboursé. Sans rancune, jamais.',
    faqDisclaimerQ: 'Qu’est-ce que cette lecture — et que n’est-elle pas ?',
    faqDisclaimerA: 'Chaque lecture est proposée pour l’appréciation culturelle, le réconfort et la réflexion personnelle. Elle ne prédit pas l’avenir et ne constitue pas un avis médical, psychologique, juridique, financier ou autre avis professionnel. Merci de ne pas l’utiliser à la place d’un professionnel qualifié pour des décisions importantes. Si tu es en crise ou si tu penses à te faire du mal, contacte immédiatement ton numéro d’urgence local ou une ligne d’écoute — tu mérites un vrai soutien.',
    footerCrisis: 'Si tu es en crise, contacte ton numéro d’urgence local ou une ligne d’écoute.',
    lotReminder: 'Note bien le numéro de ton oracle : {lot}. Si le lien de ton reçu s’ouvre dans un autre navigateur, il te sera demandé.',
    claimMessage: 'Merci pour ton offrande. Quel numéro as-tu tiré ? Saisis-le et ta lecture complète apparaîtra.',
    claimLabel: 'Ton numéro d’oracle',
    claimSubmit: 'VOIR MA LECTURE',
    claimNew: 'Je ne me souviens pas — laisse-moi tirer un nouvel oracle',
    claimError: 'Merci de saisir un numéro entre 1 et {max}.',
    claimTitle: 'Ta lecture est débloquée',
    claimKicker: 'MERCI',
    claimNewToast: 'Ta lecture est toujours débloquée. Tire ton oracle, puis touche Débloquer la lecture complète.',
    gumroadMessage: 'Le paiement s’ouvre en toute sécurité sur Gumroad. Après le paiement, ouvre le lien de ton reçu et ta lecture complète apparaîtra ici.',
    gumroadBuy: 'DÉBLOQUER POUR US$5',
    gumroadUnlocked: 'Merci. Ta lecture complète est débloquée.',
    gumroadCredit: 'Merci. Ta lecture est débloquée — tire ton oracle puis touche Débloquer la lecture complète.',
    footerDisclaimer: 'Uniquement pour l’appréciation culturelle et la réflexion personnelle. Ne remplace aucun avis médical, juridique, financier ou autre avis professionnel.',
    paymentKicker: 'LECTURE COMPLÈTE',
    paymentTitle: 'Prends ton temps avec cet oracle',
    paymentDescription: 'Pas seulement la dernière ligne — la lecture complète de ton oracle.',
    includesTitle: 'TA LECTURE COMPLÈTE COMPREND',
    includesItems: [
      'La réponse courte à ta question',
      'Le poème complet en français simple',
      'Ce que cet oracle te dit vraiment',
      'Un conseil personnel pour ta question',
      'Des conseils pour l’amour, la carrière et l’argent',
      'Une chose à faire maintenant + une question à garder',
      'La lecture traditionnelle et la source originale en chinois'
    ],
    sampleButton: 'Voir un exemple de lecture complète →',
    sampleBanner: 'EXEMPLE DE LECTURE · Voici à quoi ressemble chaque lecture complète',
    sampleCta: 'Tirer mon propre oracle',
    founderOn: 'L’accès fondatrice est activé sur cet appareil. Ici, chaque lecture complète est gratuite.',
    founderOff: 'L’accès fondatrice a été désactivé sur cet appareil.',
    founderPrice: 'FONDATRICE · GRATUIT',
    trialPrice: 'PREMIÈRE LECTURE GRATUITE',
    trialGift: 'Ta première lecture complète est un cadeau de Guanyin Love. Les suivantes coûtent US$5.',
    demoBadge: 'MODE APERÇU',
    whisperLockHint: 'La suite du murmure de Guanyin s’ouvre avec ta lecture complète.',
    demoMessage: 'Les paiements ne sont pas encore actifs, donc cette lecture complète est disponible gratuitement en aperçu.',
    demoUnlock: 'VOIR LA LECTURE COMPLÈTE GRATUITEMENT',
    paymentLoading: 'Préparation du paiement…',
    paymentError: 'Le paiement ne peut pas se connecter pour le moment. Merci de réessayer bientôt.',
    retry: 'Réessayer',
    paymentFootnote: 'En continuant, tu reconnais que cette lecture est proposée à titre culturel et de réflexion uniquement.',
    backHome: 'Retour',
    fullReading: 'Lecture complète',
    share: 'Partager',
    copyText: 'Copier la lecture',
    savePrint: 'Imprimer / Enregistrer en PDF',
    askAgain: 'Pose une nouvelle question',
    centeringStatus: 'Respire lentement et laisse la question se poser…',
    drawingStatus: 'Le vase s’agite. Un oracle est en train de te trouver…',
    revealedStatus: 'L’oracle est tombé. Regarde ce que cet instant reflète.',
    drawError: 'Les lectures n’ont pas pu se charger. Merci d’actualiser la page et de réessayer.',
    modernReading: 'Interprétation actuelle',
    overallReading: 'LE CŒUR DE CET ORACLE',
    imageryTitle: 'Image et contexte',
    focusTitle: 'Pour ta question',
    dimensionsTitle: 'Trois domaines de vie',
    reflectionLabel: 'UNE QUESTION À GARDER',
    sourceBadge: 'ÉDITION DE TEMPLE',
    sourceEdition: 'Édition traditionnelle de 100 oracles',
    sourceLink: 'Voir la source originale en chinois',
    resultDisclaimer: 'Prends cette lecture comme une invitation à la réflexion, pas comme une garantie sur l’avenir. Pour des décisions de santé, juridiques, d’investissement ou des décisions de vie importantes, consulte un professionnel qualifié.',
    copied: 'Lecture copiée',
    shareFallback: 'Texte à partager copié',
    paymentCancelled: 'Le paiement a été annulé. Ton oracle est toujours là.',
    paymentProcessing: 'Confirmation du paiement. Merci de garder cette page ouverte…',
    paymentFailed: 'Le paiement n’a pas abouti. Merci de réessayer plus tard.',
    historyCleared: 'Historique des lectures effacé de cet appareil',
    close: 'Fermer',
    pageTitle: 'Oracle de Guanyin gratuit – Oracles de temple en ligne | Guanyin Love',
    metaDescription: 'Tire l’un des 100 oracles traditionnels de Guanyin, avec des lectures en français simple pour l’amour, la carrière et l’argent. Ta première lecture complète est gratuite.',
    imageAlt: 'Un vase de baguettes porte-bonheur en cinabre dans la cour d’un temple de montagne au crépuscule',
    shortAnswer: 'LA RÉPONSE COURTE',
    verseLabel: 'LE VERS QUE TU AS TIRÉ',
    plainMeaningTitle: 'Ce que cet oracle te dit',
    actionLabel: 'UNE CHOSE À FAIRE MAINTENANT',
    traditionalTitle: 'La lecture traditionnelle',
    traditionalHint: 'Touche pour lire l’interprétation classique de ce vers',
    toneGood: 'PLUTÔT FAVORABLE',
    toneMixed: 'BON AVEC PATIENCE',
    toneCareful: 'PROCÈDE AVEC PRUDENCE',
    generalGuidance: 'Lis cet oracle comme un regard sur ta situation dans son ensemble. Remarque d’abord la ligne qui te touche, puis considère les trois domaines ci-dessous.',
    reflectionFallback: 'Quelle partie de cet oracle mérite un regard plus lent et plus honnête ?',
    lotWord: 'Lot'
  }
};

const TOPIC_KEYS = ['Love', 'Career', 'Wealth'];
const STORAGE_KEYS = {
  history: 'guanyin-oracle-history-v2',
  pending: 'guanyin-oracle-pending-v1',
  credit: 'guanyin-oracle-credit-v1',
  founder: 'guanyin-oracle-founder-v1',
  trial: 'guanyin-oracle-trial-v1'
};

const state = {
  stage: 'idle',
  topic: 'General',
  question: '',
  selectedFortune: null,
  paypalRendered: false,
  paypalLoading: null,
  lastFocused: null,
  toastTimer: null
};

const elements = {};
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function track(name, params) {
  try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) { /* analytics is optional */ }
}

function byId(id) {
  return document.getElementById(id);
}

const CURRENT_LANG = (window.SITE_LANG && I18N[window.SITE_LANG]) ? window.SITE_LANG : 'en';

function t(key) {
  const dict = I18N[CURRENT_LANG] || I18N.en;
  return dict[key] || I18N.en[key] || key;
}

function make(tagName, className, text) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function safeStorageGet(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch (_error) {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (_error) {
    // Storage may be blocked in private browsing; the core experience still works.
  }
}

function safeStorageRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch (_error) {
    // No-op when storage is unavailable.
  }
}

function getFortuneDatabase() {
  if (typeof FORTUNES_DB === 'undefined' || !Array.isArray(FORTUNES_DB)) return [];
  return FORTUNES_DB.filter(function (fortune) {
    return fortune &&
      Number.isInteger(fortune.id) &&
      fortune.title &&
      fortune.poem &&
      fortune.meaning &&
      fortune.explanation &&
      fortune.interpretation &&
      fortune.reflection &&
      fortune.advice &&
      TOPIC_KEYS.every(function (topic) { return Boolean(fortune.advice[topic]); });
  });
}

function getFortuneContent(id) {
  const base = getFortuneDatabase().find(function (fortune) {
    return fortune.id === Number(id);
  });
  if (!base) return null;
  const plain = (typeof PLAIN_DB !== 'undefined' && PLAIN_DB[base.id]) || null;
  const whisper = (typeof WHISPER_DB !== 'undefined' && WHISPER_DB[base.id]) || base.poem;
  return Object.assign({}, base, { grade: t('sourceBadge'), plain: plain, whisper: whisper });
}

function toneLabel(fortune) {
  if (!fortune || !fortune.plain) return t('sourceBadge');
  if (fortune.plain.tone === 'good') return t('toneGood');
  if (fortune.plain.tone === 'careful') return t('toneCareful');
  return t('toneMixed');
}

function plainAdvice(fortune, topic) {
  return (fortune.plain && fortune.plain[topic]) || fortune.advice[topic];
}

function topicLabel(topic) {
  const key = topic === 'Love'
    ? 'topicLove'
    : topic === 'Career'
      ? 'topicCareer'
      : topic === 'Wealth'
        ? 'topicWealth'
        : 'topicGeneral';
  return t(key);
}

function lotShortLabel(fortune) {
  if (!fortune) return '';
  return t('lotWord') + ' ' + String(fortune.id).padStart(2, '0');
}

function setProgress(activeStep) {
  document.querySelectorAll('[data-progress]').forEach(function (item) {
    const step = Number(item.getAttribute('data-progress'));
    item.classList.toggle('is-current', step === activeStep);
    item.classList.toggle('is-complete', step < activeStep);
  });
}

function applyEnglishCopy() {
  document.documentElement.lang = CURRENT_LANG;
  document.title = t('pageTitle');

  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', t('metaDescription'));

  document.querySelectorAll('.includes-list').forEach(function (list) {
    list.innerHTML = '';
    t('includesItems').forEach(function (item) {
      list.appendChild(make('li', '', item));
    });
  });
  document.querySelectorAll('[data-i18n]').forEach(function (node) {
    const key = node.getAttribute('data-i18n');
    if (key === 'heroTitle') {
      node.innerHTML = t(key);
    } else {
      node.textContent = t(key);
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (node) {
    node.setAttribute('placeholder', t(node.getAttribute('data-i18n-placeholder')));
  });

  const image = document.querySelector('.temple-image');
  if (image) image.alt = t('imageAlt');
  elements.paymentClose.setAttribute('aria-label', t('close'));
  updatePaymentLabels();

  if (state.selectedFortune && !elements.previewSection.hidden) {
    renderPreview();
  }
  if (state.selectedFortune && !elements.resultOverlay.hidden) {
    renderResult();
  }
  renderHistory();
}

function randomFortune() {
  const database = getFortuneDatabase();
  if (!database.length) return null;

  const history = getHistory();
  const previousId = history.length ? Number(history[0].id) : null;
  const pool = database.length > 1
    ? database.filter(function (fortune) { return fortune.id !== previousId; })
    : database;

  let index;
  if (window.crypto && window.crypto.getRandomValues) {
    const value = new Uint32Array(1);
    window.crypto.getRandomValues(value);
    index = value[0] % pool.length;
  } else {
    index = Math.floor(Math.random() * pool.length);
  }
  return pool[index];
}

function wait(milliseconds) {
  return new Promise(function (resolve) {
    window.setTimeout(resolve, milliseconds);
  });
}

async function startDrawing(event) {
  if (event) event.preventDefault();
  if (state.stage === 'centering' || state.stage === 'drawing') return;

  const fortune = randomFortune();
  if (!fortune) {
    showToast(t('drawError'));
    return;
  }

  const formData = new FormData(elements.questionForm);
  state.topic = formData.get('topic') || 'General';
  state.question = '';
  state.selectedFortune = fortune;
  state.stage = 'centering';

  elements.previewSection.hidden = true;
  elements.drawBtn.disabled = true;
  elements.drawBtn.setAttribute('aria-busy', 'true');
  elements.drawBtn.querySelector('.button-label').textContent = t('progressStill');
  elements.visualStage.classList.remove('is-drawing', 'is-revealing');
  elements.visualStage.classList.add('is-centering');
  elements.drawStatus.textContent = t('centeringStatus');
  setProgress(2);

  if (navigator.vibrate) navigator.vibrate(18);
  await wait(reducedMotion.matches ? 80 : 850);

  state.stage = 'drawing';
  elements.visualStage.classList.remove('is-centering');
  elements.visualStage.classList.add('is-drawing');
  elements.drawStatus.textContent = t('drawingStatus');
  await wait(reducedMotion.matches ? 80 : 1050);

  elements.visualStage.classList.remove('is-drawing');
  elements.visualStage.classList.add('is-revealing');
  elements.slipNumber.textContent = String(fortune.id).padStart(2, '0');
  if (navigator.vibrate) navigator.vibrate([20, 45, 24]);
  await wait(reducedMotion.matches ? 80 : 920);

  state.stage = 'preview';
  setProgress(3);
  elements.drawStatus.textContent = t('revealedStatus');
  elements.drawBtn.disabled = false;
  elements.drawBtn.removeAttribute('aria-busy');
  elements.drawBtn.querySelector('.button-label').textContent = t('drawButton');
  renderPreview();
  track('draw_lot', { lot: fortune.id, topic: state.topic });
}

function renderPreview() {
  const fortune = getFortuneContent(state.selectedFortune.id);
  if (!fortune) return;

  elements.previewTitle.textContent = lotShortLabel(fortune);
  elements.previewGrade.textContent = toneLabel(fortune);
  renderWhisperPreview(elements.previewPoem, fortune.whisper);
  // The short answer is part of the paid reading, so the free preview stays a teaser.
  elements.previewSummary.textContent = '';
  elements.previewSummary.hidden = true;
  if (elements.previewSource) elements.previewSource.hidden = true;
  elements.paymentLot.textContent = lotShortLabel(fortune);

  if (state.question) {
    elements.askedQuestion.hidden = false;
    elements.askedQuestionText.textContent = state.question;
  } else {
    elements.askedQuestion.hidden = true;
    elements.askedQuestionText.textContent = '';
  }

  const demoMode = !paymentIsConfigured();
  elements.unlockPrice.textContent = isFounder()
    ? t('founderPrice')
    : hasFreeTrial() ? t('trialPrice') : (demoMode ? priceLabel() : getPaymentDisplayPrice());

  elements.previewSection.hidden = false;
  requestAnimationFrame(function () {
    elements.previewSection.scrollIntoView({
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
      block: 'center'
    });
    elements.previewTitle.focus({ preventScroll: true });
  });
}

// Free preview: show the first three-quarters of Guanyin's whisper, soften the rest.
function renderWhisperPreview(container, whisper) {
  container.innerHTML = '';
  const lines = String(whisper || '').split('\n').filter(Boolean);
  const visibleCount = Math.max(1, Math.min(lines.length - 1, Math.ceil(lines.length * 0.75)));
  lines.forEach(function (line, index) {
    const span = make('span', index < visibleCount ? 'whisper-line' : 'whisper-line is-locked', line);
    if (index >= visibleCount) span.setAttribute('aria-hidden', 'true');
    container.appendChild(span);
  });
  if (visibleCount < lines.length) {
    container.appendChild(make('span', 'whisper-lock-hint', t('whisperLockHint')));
  }
}

function resetOracle(options) {
  const settings = options || {};
  state.stage = 'idle';
  state.selectedFortune = null;
  state.question = '';
  state.topic = 'General';
  elements.questionForm.reset();
  elements.previewSection.hidden = true;
  elements.drawStatus.textContent = '';
  elements.visualStage.classList.remove('is-centering', 'is-drawing', 'is-revealing');
  elements.drawBtn.disabled = false;
  elements.drawBtn.removeAttribute('aria-busy');
  elements.drawBtn.querySelector('.button-label').textContent = t('drawButton');
  setProgress(1);

  if (settings.scroll !== false) {
    byId('oracle').scrollIntoView({
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
      block: 'start'
    });
  }
}

function getPayPalClientId() {
  const value = document.body.getAttribute('data-paypal-client-id') || '';
  const trimmed = value.trim();
  if (!trimmed || trimmed.indexOf('YOUR_') === 0) return '';
  return trimmed;
}

function getPaymentApi() {
  const value = document.body.getAttribute('data-payment-api') || '';
  return value.trim().replace(/\/$/, '');
}

function getPaymentDisplayPrice() {
  return (document.body.getAttribute('data-payment-display-price') || '').trim();
}

function getGumroadUrl() {
  return (document.body.getAttribute('data-gumroad-url') || '').trim();
}

function gumroadIsConfigured() {
  return Boolean(getGumroadUrl());
}

function priceLabel() {
  if (paymentIsConfigured() || gumroadIsConfigured()) return getPaymentDisplayPrice();
  return 'Free preview';
}

function startGumroadCheckout() {
  if (!state.selectedFortune) return;
  track('checkout_click', { lot: state.selectedFortune.id });
  safeStorageSet(STORAGE_KEYS.pending, JSON.stringify({
    id: state.selectedFortune.id,
    topic: state.topic,
    question: state.question,
    timestamp: Date.now()
  }));
}

// Every visitor gets one complete reading free, so they can see what a paid reading includes.
function hasFreeTrial() {
  return gumroadIsConfigured() && safeStorageGet(STORAGE_KEYS.trial, '') !== 'used';
}

function isFounder() {
  return safeStorageGet(STORAGE_KEYS.founder, '') === '1';
}

// Founders open the site once with ?founder=CODE (or ?founder=off to remove).
function handleFounderLink() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('founder');
  if (!code) return;
  params.delete('founder');
  const clean = window.location.pathname + (params.toString() ? '?' + params : '') + window.location.hash;
  window.history.replaceState(null, '', clean);
  if (code === 'off') {
    safeStorageRemove(STORAGE_KEYS.founder);
    showToast(t('founderOff'));
    return;
  }
  const expected = (document.body.getAttribute('data-founder-code') || '').trim();
  if (!expected || code !== expected) return;
  safeStorageSet(STORAGE_KEYS.founder, '1');
  showToast(t('founderOn'));
}

function handleGumroadReturn() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('unlock');
  if (!code) return;
  const expected = (document.body.getAttribute('data-unlock-code') || '').trim();
  params.delete('unlock');
  const clean = window.location.pathname + (params.toString() ? '?' + params : '') + window.location.hash;
  window.history.replaceState(null, '', clean);
  if (!expected || code !== expected) return;

  let pending = null;
  try { pending = JSON.parse(safeStorageGet(STORAGE_KEYS.pending, 'null')); } catch (_e) { pending = null; }
  safeStorageRemove(STORAGE_KEYS.pending);
  const source = pending && getFortuneDatabase().find(function (item) {
    return item.id === Number(pending.id);
  });
  if (source) {
    state.selectedFortune = source;
    state.topic = pending.topic || 'General';
    state.question = pending.question || '';
    showFullResult();
    track('paid_reading_unlocked');
    showToast(t('gumroadUnlocked'));
  } else {
    // Receipt opened in a different browser (e.g. Gmail app vs TikTok in-app browser),
    // so we don't know which lot was drawn. Keep the credit and ask for the lot number.
    safeStorageSet(STORAGE_KEYS.credit, '1');
    openClaim();
  }
}

function resetPaymentHeading() {
  byId('payment-kicker').textContent = t('paymentKicker');
  byId('payment-title').textContent = t('paymentTitle');
  byId('payment-description').hidden = false;
}

function openClaim() {
  state.lastFocused = document.activeElement;
  elements.paymentOverlay.hidden = false;
  document.body.classList.add('is-modal-open');
  elements.siteShell.inert = true;
  elements.siteShell.setAttribute('aria-hidden', 'true');
  elements.paymentSheet.classList.add('is-claim');
  elements.demoState.hidden = true;
  elements.gumroadState.hidden = true;
  elements.paypalState.hidden = true;
  elements.claimState.hidden = false;
  elements.claimError.hidden = true;
  elements.claimInput.max = String(getFortuneDatabase().length);
  elements.claimInput.value = '';
  byId('payment-kicker').textContent = t('claimKicker');
  byId('payment-title').textContent = t('claimTitle');
  byId('payment-description').hidden = true;
  requestAnimationFrame(function () {
    elements.claimInput.focus({ preventScroll: true });
  });
}

function submitClaim(event) {
  event.preventDefault();
  const database = getFortuneDatabase();
  const id = Number(String(elements.claimInput.value).trim());
  const source = database.find(function (item) { return item.id === id; });
  if (!Number.isInteger(id) || !source) {
    elements.claimError.textContent = t('claimError').replace('{max}', String(database.length));
    elements.claimError.hidden = false;
    elements.claimInput.focus({ preventScroll: true });
    return;
  }
  safeStorageRemove(STORAGE_KEYS.credit);
  state.selectedFortune = source;
  state.topic = 'General';
  state.question = '';
  elements.paymentSheet.classList.remove('is-claim');
  elements.claimState.hidden = true;
  resetPaymentHeading();
  showFullResult();
  track('paid_reading_unlocked');
  showToast(t('gumroadUnlocked'));
}

function claimDrawNew() {
  elements.paymentSheet.classList.remove('is-claim');
  elements.claimState.hidden = true;
  resetPaymentHeading();
  closePayment(false);
  resetOracle();
  showToast(t('claimNewToast'));
}

function paymentIsConfigured() {
  return document.body.getAttribute('data-payments-enabled') === 'true' &&
    Boolean(getPayPalClientId() && getPaymentApi() && getPaymentDisplayPrice());
}

function updatePaymentLabels() {
  const live = paymentIsConfigured() || gumroadIsConfigured();
  if (elements.fullPriceNote) {
    elements.fullPriceNote.textContent = live
      ? 'Full reading · ' + getPaymentDisplayPrice()
      : t('fullPrice');
  }
  if (elements.unlockPrice) {
    elements.unlockPrice.textContent = live
      ? getPaymentDisplayPrice()
      : 'Free preview';
  }
  if (elements.paymentPrice) {
    elements.paymentPrice.textContent = live
      ? getPaymentDisplayPrice()
      : 'Free preview';
  }
}

function openPayment() {
  if (!state.selectedFortune) return;
  if (isFounder()) {
    showFullResult();
    return;
  }
  if (hasFreeTrial()) {
    safeStorageSet(STORAGE_KEYS.trial, 'used');
    track('free_reading_used', { lot: state.selectedFortune.id, topic: state.topic });
    showFullResult();
    showToast(t('trialGift'));
    return;
  }
  if (!paymentIsConfigured() && gumroadIsConfigured() &&
      safeStorageGet(STORAGE_KEYS.credit, '') === '1') {
    safeStorageRemove(STORAGE_KEYS.credit);
    showFullResult();
    return;
  }
  state.lastFocused = document.activeElement;
  elements.paymentOverlay.hidden = false;
  document.body.classList.add('is-modal-open');
  elements.siteShell.inert = true;
  elements.siteShell.setAttribute('aria-hidden', 'true');
  elements.paymentLot.textContent = lotShortLabel(getFortuneContent(state.selectedFortune.id));

  const clientId = getPayPalClientId();
  const paymentApi = getPaymentApi();
  const live = paymentIsConfigured();
  const gumroad = !live && gumroadIsConfigured();
  elements.demoState.hidden = live || gumroad;
  elements.gumroadState.hidden = !gumroad;
  if (gumroad) {
    elements.gumroadBuy.href = getGumroadUrl() + '?wanted=true';
    elements.gumroadLotReminder.textContent = t('lotReminder')
      .replace('{lot}', lotShortLabel(getFortuneContent(state.selectedFortune.id)));
  }
  elements.claimState.hidden = true;
  elements.paymentSheet.classList.remove('is-claim');
  resetPaymentHeading();
  elements.paypalState.hidden = !live;
  elements.paymentLoading.textContent = t('paymentLoading');
  elements.paymentLoading.hidden = live && state.paypalRendered;
  elements.paymentError.hidden = true;
  elements.paymentPrice.textContent = priceLabel();

  requestAnimationFrame(function () {
    elements.paymentClose.focus();
  });

  if (live) initPayPal(clientId, paymentApi);
}

function closePayment(restoreFocus) {
  if (elements.paymentOverlay.hidden) return;
  elements.paymentOverlay.hidden = true;
  document.body.classList.remove('is-modal-open');
  elements.siteShell.inert = false;
  elements.siteShell.removeAttribute('aria-hidden');
  if (restoreFocus !== false && state.lastFocused && state.lastFocused.focus) {
    state.lastFocused.focus({ preventScroll: true });
  }
}

function getFocusable(container) {
  return Array.from(container.querySelectorAll(
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(function (node) {
    return !node.hidden && !node.closest('[hidden]') && node.getAttribute('aria-hidden') !== 'true';
  });
}

function handlePaymentKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    closePayment(true);
    return;
  }
  if (event.key !== 'Tab') return;

  const focusable = getFocusable(elements.paymentOverlay);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function loadPayPal(clientId) {
  if (window.paypal) return Promise.resolve(window.paypal);
  if (state.paypalLoading) return state.paypalLoading;

  state.paypalLoading = new Promise(function (resolve, reject) {
    const existing = document.querySelector('script[data-paypal-sdk]');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.dataset.paypalSdk = 'true';
    script.async = true;
    script.src = 'https://www.paypal.com/sdk/js?client-id=' +
      encodeURIComponent(clientId) +
      '&currency=USD&intent=capture&components=buttons';
    script.onload = function () {
      if (window.paypal) resolve(window.paypal);
      else reject(new Error('PayPal SDK loaded without the expected API.'));
    };
    script.onerror = function () {
      reject(new Error('PayPal SDK failed to load.'));
    };
    document.head.appendChild(script);
  }).catch(function (error) {
    state.paypalLoading = null;
    throw error;
  });

  return state.paypalLoading;
}

async function initPayPal(clientId, paymentApi) {
  if (state.paypalRendered) return;
  elements.paymentError.hidden = true;
  elements.paymentLoading.hidden = false;
  elements.paypalContainer.innerHTML = '';

  try {
    const paypalApi = await loadPayPal(clientId);
    const buttons = paypalApi.Buttons({
      style: {
        layout: 'vertical',
        color: 'gold',
        shape: 'rect',
        label: 'paypal',
        height: 48
      },
      createOrder: async function () {
        const response = await fetch(paymentApi + '/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fortuneId: state.selectedFortune.id,
            topic: state.topic
          })
        });
        const payload = await response.json();
        if (!response.ok || !payload.orderId) {
          throw new Error(payload.message || 'Order creation failed.');
        }
        return payload.orderId;
      },
      onApprove: async function (data) {
        elements.paymentLoading.hidden = false;
        elements.paymentLoading.textContent = t('paymentProcessing');
        try {
          const response = await fetch(
            paymentApi + '/orders/' + encodeURIComponent(data.orderID) + '/capture',
            { method: 'POST' }
          );
          const payload = await response.json();
          if (!response.ok || payload.status !== 'COMPLETED') {
            throw new Error(payload.message || 'Order verification failed.');
          }
          showFullResult();
        } catch (error) {
          showPaymentError(error);
        }
      },
      onCancel: function () {
        showToast(t('paymentCancelled'));
      },
      onError: function (error) {
        showPaymentError(error);
      }
    });

    await buttons.render('#paypal-button-container');
    state.paypalRendered = true;
    elements.paymentLoading.hidden = true;
  } catch (error) {
    showPaymentError(error);
  }
}

function showPaymentError(error) {
  console.error('[Guanyin Oracle] payment error:', error);
  state.paypalRendered = false;
  elements.paymentLoading.hidden = true;
  elements.paymentError.hidden = false;
  elements.paymentError.querySelector('p').textContent = t('paymentFailed');
}

function retryPayment() {
  if (!paymentIsConfigured()) return;
  const clientId = getPayPalClientId();
  const paymentApi = getPaymentApi();
  state.paypalLoading = null;
  initPayPal(clientId, paymentApi);
}

function showFullResult() {
  if (!state.selectedFortune) return;
  closePayment(false);
  renderResult();
  elements.resultOverlay.hidden = false;
  elements.resultOverlay.setAttribute('aria-hidden', 'false');
  elements.siteShell.inert = true;
  elements.siteShell.setAttribute('aria-hidden', 'true');
  document.body.classList.add('is-result-open');
  elements.resultOverlay.scrollTop = 0;
  addHistoryEntry();

  requestAnimationFrame(function () {
    const heading = byId('result-title');
    if (heading) heading.focus({ preventScroll: true });
  });
}

const SAMPLE_LOT_ID = 12;

function showSample() {
  const sample = getFortuneDatabase().find(function (item) { return item.id === SAMPLE_LOT_ID; }) ||
    getFortuneDatabase()[0];
  if (!sample) return;
  state.sampleBackup = {
    fortune: state.selectedFortune,
    topic: state.topic,
    question: state.question,
    paymentOpen: !elements.paymentOverlay.hidden
  };
  if (state.sampleBackup.paymentOpen) closePayment(false);
  state.isSample = true;
  state.selectedFortune = sample;
  state.topic = 'Wealth';
  state.question = 'When will my money situation finally get better?';
  renderResult();
  const banner = make('div', 'sample-banner');
  banner.appendChild(make('p', '', t('sampleBanner')));
  elements.resultContent.insertBefore(banner, elements.resultContent.firstChild);
  const cta = make('button', 'primary-action compact sample-cta', t('sampleCta'));
  cta.type = 'button';
  cta.addEventListener('click', function () { closeResult(); });
  elements.resultContent.appendChild(cta);
  elements.resultOverlay.hidden = false;
  elements.resultOverlay.setAttribute('aria-hidden', 'false');
  elements.siteShell.inert = true;
  elements.siteShell.setAttribute('aria-hidden', 'true');
  document.body.classList.add('is-result-open', 'is-sample');
  elements.resultOverlay.scrollTop = 0;
}

function endSample() {
  const backup = state.sampleBackup || {};
  state.isSample = false;
  state.selectedFortune = backup.fortune || null;
  state.topic = backup.topic || 'General';
  state.question = backup.question || '';
  state.sampleBackup = null;
  elements.resultOverlay.hidden = true;
  elements.resultOverlay.setAttribute('aria-hidden', 'true');
  elements.siteShell.inert = false;
  elements.siteShell.removeAttribute('aria-hidden');
  document.body.classList.remove('is-result-open', 'is-sample');
  if (backup.paymentOpen && state.selectedFortune) {
    openPayment();
  } else if (state.selectedFortune && !elements.previewSection.hidden) {
    requestAnimationFrame(function () {
      elements.unlockBtn.scrollIntoView({ block: 'center' });
      elements.unlockBtn.focus({ preventScroll: true });
    });
  } else {
    const form = elements.questionForm;
    if (form) form.scrollIntoView({ block: 'center' });
  }
}

function closeResult(options) {
  const settings = options || {};
  if (state.isSample) {
    endSample();
    if (settings.redraw) resetOracle();
    return;
  }
  elements.resultOverlay.hidden = true;
  elements.resultOverlay.setAttribute('aria-hidden', 'true');
  elements.siteShell.inert = false;
  elements.siteShell.removeAttribute('aria-hidden');
  document.body.classList.remove('is-result-open');
  renderHistory();

  if (settings.redraw) {
    resetOracle();
  } else {
    requestAnimationFrame(function () {
      elements.previewSection.scrollIntoView({ block: 'center' });
      elements.unlockBtn.focus({ preventScroll: true });
    });
  }
}

function readingReflection(fortune) {
  return fortune.reflection || t('reflectionFallback');
}

function renderResult() {
  const fortune = getFortuneContent(state.selectedFortune.id);
  if (!fortune) return;
  elements.resultContent.innerHTML = '';

  const header = make('header', 'reading-header');
  const meta = make('div', 'reading-meta');
  meta.appendChild(make('span', '', topicLabel(state.topic)));
  meta.appendChild(make('span', '', t('sourceEdition')));
  meta.appendChild(make('span', '', t('modernReading')));

  const title = make('h1', '', lotShortLabel(fortune));
  title.id = 'result-title';
  title.tabIndex = -1;
  const tone = make('span', 'tone-pill tone-' + ((fortune.plain && fortune.plain.tone) || 'mixed'), toneLabel(fortune));
  header.append(meta, title, tone);

  if (state.question) {
    const question = make('div', 'reading-question');
    question.appendChild(make('span', '', t('yourQuestion')));
    question.appendChild(document.createTextNode(state.question));
    header.appendChild(question);
  }

  const plain = fortune.plain;
  const lead = make('section', 'reading-lead');
  lead.appendChild(make('small', '', plain ? t('shortAnswer') : t('overallReading')));
  lead.appendChild(make('p', '', plain ? plain.bottomLine : fortune.explanation));

  const meaning = make('section', 'reading-section');
  meaning.appendChild(make('span', 'reading-section-label', t('plainMeaningTitle')));
  meaning.appendChild(make('p', 'plain-meaning', plain ? plain.meaning : fortune.interpretation));

  const verse = make('section', 'reading-verse');
  verse.appendChild(make('span', 'reading-section-label', t('verseLabel')));
  verse.appendChild(make('blockquote', 'reading-poem', fortune.whisper));

  const sections = [header, lead, verse, meaning];

  if (state.topic !== 'General') {
    const focus = make('section', 'reading-section focus-guidance');
    focus.appendChild(make('span', 'reading-section-label', t('focusTitle')));
    const focusHeading = make('h2');
    focusHeading.appendChild(make('span', '', topicLabel(state.topic).slice(0, 1)));
    focusHeading.appendChild(document.createTextNode(topicLabel(state.topic)));
    focus.appendChild(focusHeading);
    focus.appendChild(make('p', '', plainAdvice(fortune, state.topic)));
    sections.push(focus);
  }

  const dimensions = make('section', 'reading-section');
  dimensions.appendChild(make('span', 'reading-section-label', t('dimensionsTitle')));
  const grid = make('div', 'advice-grid');
  TOPIC_KEYS.forEach(function (topic) {
    const card = make('article', 'advice-card');
    if (topic === state.topic) card.classList.add('is-focus');
    card.appendChild(make('h3', '', topicLabel(topic)));
    card.appendChild(make('p', '', plainAdvice(fortune, topic)));
    grid.appendChild(card);
  });
  dimensions.appendChild(grid);
  sections.push(dimensions);

  if (plain && plain.action) {
    const action = make('section', 'action-box');
    action.appendChild(make('small', '', t('actionLabel')));
    action.appendChild(make('p', '', plain.action));
    sections.push(action);
  }

  const reflection = make('section', 'reflection-box');
  reflection.appendChild(make('small', '', t('reflectionLabel')));
  reflection.appendChild(make('p', '', readingReflection(fortune)));
  sections.push(reflection);

  const traditional = make('details', 'traditional-reading');
  const summary = make('summary');
  summary.appendChild(make('span', 'traditional-title', t('traditionalTitle')));
  summary.appendChild(make('span', 'traditional-hint', t('traditionalHint')));
  traditional.appendChild(summary);
  traditional.appendChild(make('blockquote', 'reading-poem traditional-poem', fortune.poem));
  traditional.appendChild(make('h3', '', fortune.meaning));
  traditional.appendChild(make('p', '', fortune.explanation));
  traditional.appendChild(make('p', '', fortune.interpretation));
  sections.push(traditional);

  const disclaimer = make('p', 'reading-disclaimer', t('resultDisclaimer'));
  sections.push(disclaimer);
  elements.resultContent.append.apply(elements.resultContent, sections);
}

function getHistory() {
  try {
    const parsed = JSON.parse(safeStorageGet(STORAGE_KEYS.history, '[]'));
    if (!Array.isArray(parsed)) return [];
    const availableIds = new Set(getFortuneDatabase().map(function (fortune) {
      return fortune.id;
    }));
    return parsed.filter(function (item) {
      return item &&
        Number.isInteger(Number(item.id)) &&
        availableIds.has(Number(item.id));
    }).slice(0, 6);
  } catch (_error) {
    return [];
  }
}

function addHistoryEntry() {
  if (!state.selectedFortune) return;
  const existing = getHistory().filter(function (item) {
    return !(Number(item.id) === state.selectedFortune.id && item.topic === state.topic);
  });
  existing.unshift({
    id: state.selectedFortune.id,
    topic: state.topic,
    timestamp: Date.now()
  });
  safeStorageSet(STORAGE_KEYS.history, JSON.stringify(existing.slice(0, 6)));
}

function renderHistory() {
  if (!elements.historySection) return;
  const history = getHistory();
  elements.historySection.hidden = history.length === 0;
  elements.historyList.innerHTML = '';
  if (!history.length) return;

  history.forEach(function (entry) {
    const fortune = getFortuneContent(entry.id);
    if (!fortune) return;
    const button = make('button', 'history-card');
    button.type = 'button';
    button.setAttribute('aria-label', lotShortLabel(fortune) + ' · ' + topicLabel(entry.topic));

    const copy = make('div');
    copy.appendChild(make('h3', '', lotShortLabel(fortune)));
    copy.appendChild(make('p', '', fortune.whisper.split('\n')[0]));
    const date = new Intl.DateTimeFormat('en', {
      month: 'short',
      day: 'numeric'
    }).format(new Date(entry.timestamp));
    copy.appendChild(make('small', '', topicLabel(entry.topic) + ' · ' + date));
    button.appendChild(copy);
    button.appendChild(make('span', 'history-grade', 'LC'));

    button.addEventListener('click', function () {
      const source = getFortuneDatabase().find(function (item) {
        return item.id === Number(entry.id);
      });
      if (!source) return;
      state.selectedFortune = source;
      state.topic = entry.topic || 'General';
      state.question = '';
      showFullResult();
    });
    elements.historyList.appendChild(button);
  });
}

function clearHistory() {
  safeStorageRemove(STORAGE_KEYS.history);
  renderHistory();
  showToast(t('historyCleared'));
}

function buildShareText() {
  if (!state.selectedFortune) return '';
  const fortune = getFortuneContent(state.selectedFortune.id);
  const plain = fortune.plain;
  const focusText = state.topic === 'General'
    ? (plain ? plain.meaning : fortune.explanation)
    : plainAdvice(fortune, state.topic);
  return [
    '[' + lotShortLabel(fortune) + ' \u00b7 ' + toneLabel(fortune) + ']',
    '',
    (plain ? plain.bottomLine : fortune.explanation),
    '',
    topicLabel(state.topic) + ': ' + focusText,
    plain && plain.action ? t('actionLabel') + ': ' + plain.action : '',
    '',
    fortune.whisper,
    '',
    t('footerDisclaimer'),
    'https://guanyinlove.vercel.app'
  ].join('\n');
}

async function copyResult(fallbackMessage) {
  const text = buildShareText();
  try {
    await navigator.clipboard.writeText(text);
    showToast(fallbackMessage || t('copied'));
  } catch (_error) {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    helper.remove();
    showToast(fallbackMessage || t('copied'));
  }
}

async function shareResult() {
  const fortune = getFortuneContent(state.selectedFortune.id);
  const shareData = {
    title: lotShortLabel(fortune) + ' · Guanyin Love',
    text: buildShareText(),
    url: window.location.href.split('#')[0]
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error && error.name === 'AbortError') return;
    }
  }
  await copyResult(t('shareFallback'));
}

function showToast(message) {
  window.clearTimeout(state.toastTimer);
  elements.toast.textContent = message;
  elements.toast.hidden = false;
  state.toastTimer = window.setTimeout(function () {
    elements.toast.hidden = true;
  }, 2800);
}

function cacheElements() {
  Object.assign(elements, {
    siteShell: byId('site-shell'),
    questionForm: byId('question-form'),
    drawBtn: byId('draw-btn'),
    fullPriceNote: byId('full-price-note'),
    drawStatus: byId('draw-status'),
    visualStage: byId('visual-stage'),
    slipNumber: byId('slip-number'),
    previewSection: byId('preview-section'),
    previewTitle: byId('preview-title'),
    previewGrade: byId('preview-grade'),
    previewPoem: byId('preview-poem'),
    previewSummary: byId('preview-summary'),
    askedQuestion: byId('asked-question'),
    askedQuestionText: byId('asked-question-text'),
    unlockBtn: byId('unlock-btn'),
    unlockPrice: byId('unlock-price'),
    redrawBtn: byId('redraw-btn'),
    historySection: byId('history-section'),
    historyList: byId('history-list'),
    clearHistory: byId('clear-history'),
    paymentOverlay: byId('payment-overlay'),
    paymentClose: byId('payment-close'),
    paymentLot: byId('payment-lot'),
    paymentPrice: byId('payment-price'),
    demoState: byId('demo-state'),
    demoUnlock: byId('demo-unlock'),
    gumroadState: byId('gumroad-state'),
    gumroadBuy: byId('gumroad-buy'),
    gumroadLotReminder: byId('gumroad-lot-reminder'),
    paymentSheet: document.querySelector('.payment-sheet'),
    claimState: byId('claim-state'),
    claimForm: byId('claim-form'),
    claimInput: byId('claim-input'),
    claimError: byId('claim-error'),
    claimNew: byId('claim-new'),
    paypalState: byId('paypal-state'),
    paymentLoading: byId('payment-loading'),
    paymentError: byId('payment-error'),
    paymentRetry: byId('payment-retry'),
    paypalContainer: byId('paypal-button-container'),
    resultOverlay: byId('result-overlay'),
    resultContent: byId('result-content'),
    resultBack: byId('result-back'),
    resultRedraw: byId('result-redraw'),
    shareResult: byId('share-result'),
    copyResult: byId('copy-result'),
    printResult: byId('print-result'),
    toast: byId('toast')
  });
}

function bindEvents() {
  elements.questionForm.addEventListener('submit', startDrawing);
  elements.unlockBtn.addEventListener('click', openPayment);
  byId('sample-btn').addEventListener('click', showSample);
  byId('payment-sample-btn').addEventListener('click', showSample);
  elements.redrawBtn.addEventListener('click', function () { resetOracle(); });
  elements.paymentClose.addEventListener('click', function () { closePayment(true); });
  elements.paymentOverlay.addEventListener('keydown', handlePaymentKeydown);
  elements.paymentOverlay.addEventListener('mousedown', function (event) {
    if (event.target === elements.paymentOverlay) closePayment(true);
  });
  elements.demoUnlock.addEventListener('click', showFullResult);
  elements.gumroadBuy.addEventListener('click', startGumroadCheckout);
  elements.claimForm.addEventListener('submit', submitClaim);
  elements.claimNew.addEventListener('click', claimDrawNew);
  elements.paymentRetry.addEventListener('click', retryPayment);
  elements.resultBack.addEventListener('click', function () { closeResult(); });
  elements.resultRedraw.addEventListener('click', function () { closeResult({ redraw: true }); });
  elements.shareResult.addEventListener('click', shareResult);
  elements.copyResult.addEventListener('click', function () { copyResult(); });
  elements.printResult.addEventListener('click', function () { window.print(); });
  elements.clearHistory.addEventListener('click', clearHistory);

}

function init() {
  cacheElements();
  bindEvents();

  byId('current-year').textContent = String(new Date().getFullYear());

  applyEnglishCopy();
  setProgress(1);
  handleFounderLink();
  handleGumroadReturn();
}

init();
