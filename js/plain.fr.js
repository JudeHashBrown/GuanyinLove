/**
 * Lectures en français simple pour chaque tirage.
 *
 * Écrites pour les visiteurs sans connaissance de la poésie des temples chinois.
 * Chaque entrée s’appuie sur les conseils source de fortunes.js, reformulés
 * en langage courant : une conclusion simple, ce que cela signifie, des conseils
 * pour l’amour, la carrière et l’argent, et une petite chose à faire maintenant.
 *
 * tone : 'good' (plutôt favorable), 'mixed' (bon avec patience / effort),
 *        'careful' (ralentis, protège-toi).
 */
'use strict';

const PLAIN_DB = {
1: {
  tone: 'good',
  bottomLine: 'Un très bon signe. C’est un nouveau départ, et les choses s’alignent pour toi.',
  meaning: 'Ce tirage parle de nouveaux débuts. Le moment est bon, et les gens pourraient remarquer tes capacités et te faire davantage confiance. L’honnêteté et la loyauté sont ce qui fait durer cette chance.',
  Love: 'Une relation est en chemin ou déjà partagée. Si tu ressens quelque chose, dis-le clairement et sincèrement.',
  Career: 'Un bon moment pour postuler, lancer quelque chose, ou demander plus de responsabilités, tant que tu es prêt à assumer.',
  Wealth: 'Les affaires et les investissements semblent favorables. Lis tout de même les détails avant de signer.',
  action: 'Commence ce que tu repousses depuis un moment, et fais-le de façon honnête et ouverte.'
},
2: {
  tone: 'mixed',
  bottomLine: 'Pas encore, mais plus tard. Ton grand moment arrive une fois que tu seras prêt.',
  meaning: 'Tu as un vrai potentiel, mais le moment n’est pas encore mûr. C’est une saison pour devenir plus fort, pas pour te lancer. Quand tu seras prêt, un seul mouvement peut tout changer.',
  Love: 'Ne force pas quelqu’un qui n’est pas intéressé, et ne précipite ni le mariage ni une réconciliation. Laisse du temps aux sentiments.',
  Career: 'Une promotion, un examen ou un nouveau projet peuvent arriver trop tôt. Développe d’abord tes compétences et ton expérience, puis réessaye.',
  Wealth: 'Attends la fin d’un marché faible. Améliore ce que tu possèdes déjà avant d’en attendre un rendement.',
  action: 'Choisis une compétence qui te rendrait « prêt », et travaille-la un peu cette semaine.'
},
3: {
  tone: 'careful',
  bottomLine: 'Tu travailles dur, mais la même approche continue de te ramener à zéro.',
  meaning: 'Comme une hirondelle qui reconstruit un nid de boue qui s’effondre toujours, répéter le même effort ne te donnera pas un résultat durable. La réponse n’est pas plus d’effort, mais une méthode différente.',
  Love: 'Cesse de poursuivre quelqu’un qui ne répond pas. Fais de la place pour une vie plus calme ou une nouvelle personne.',
  Career: 'Si chercher ou bâtir n’a pas fonctionné, change ta façon de faire au lieu d’en faire simplement plus.',
  Wealth: 'Attends-toi à peu de profit pour l’instant. N’emprunte pas pour cela ; les intérêts pourraient dévorer tout gain.',
  action: 'Note ce que tu répètes sans cesse, et change une partie de la méthode.'
},
4: {
  tone: 'good',
  bottomLine: 'Ce qui était brisé peut être recollé. Une seconde tentative peut mieux se passer que la première.',
  meaning: 'Ce tirage parle de réparation. Quelque chose de perdu, de séparé ou d’infructueux peut se rétablir. Cela demande des efforts, mais ils sont récompensés, surtout si tu apprends de ce qui s’est mal passé.',
  Love: 'Des retrouvailles ou un remariage sont possibles. Sois plus doux et plus stable pour que la même rupture ne se reproduise pas.',
  Career: 'Un revers n’est pas la fin. Continue ton travail et prépare ta prochaine tentative.',
  Wealth: 'Une perte peut précéder un gain. Pour l’immobilier, attendre peut mieux marcher que forcer une vente maintenant.',
  action: 'Pense à une chose qui s’est brisée, et note ce que tu ferais différemment à la seconde tentative.'
},
5: {
  tone: 'mixed',
  bottomLine: 'Difficile d’abord, plus facile ensuite. De l’aide viendra de quelqu’un que tu n’attendais pas.',
  meaning: 'Comme creuser pour trouver de l’eau en terrain dur, il faut fournir un vrai travail. Mais pousser trop fort ou trop s’inquiéter peut bloquer le résultat. Reste ancré, et un partenaire partageant tes idées pourrait apparaître quand tu ne le cherches plus.',
  Love: 'Ne force pas le moment. Une rencontre fortuite peut aller plus loin qu’une poursuite. Si tu es déjà ensemble, fais grandir cela lentement et concrètement.',
  Career: 'Travaille avec constance sans attendre un profit rapide. Valorise un partenaire dont les objectifs et le style correspondent aux vôtres.',
  Wealth: 'Garde la tête froide avec les investissements ou une vente. La pression et l’impatience peuvent se retourner contre toi.',
  action: 'Lâche une chose que tu forces, et investis cette énergie dans un travail quotidien constant.'
},
6: {
  tone: 'mixed',
  bottomLine: 'Les temps difficiles montrent qui tu es vraiment, et qui sont tes vrais amis.',
  meaning: 'Ce tirage honore la générosité et la force tranquille. Vis simplement et reste honnête en attendant de meilleures conditions. Une saison difficile peut révéler une vraie capacité et de vrais amis.',
  Love: 'Montre ton attention par des actes. Juge un engagement durable après avoir traversé une épreuve ensemble.',
  Career: 'Les moments incertains peuvent ouvrir des portes, mais seulement si tes compétences sont assez fortes pour relever le défi.',
  Wealth: 'Pense par toi-même plutôt que de suivre la foule, mais reste prudent dans un marché instable.',
  action: 'Remarque qui t’a soutenu récemment, et remercie-le.'
},
7: {
  tone: 'careful',
  bottomLine: 'Une route longue et épuisante. Reste en place, garde tes objectifs modestes, et n’emprunte pas un autre détour.',
  meaning: 'Tu peux te sentir coincé dans la boue, avançant à grand coût et incapable de faire demi-tour facilement. Ce n’est pas le moment de viser plus haut ou de changer de chemin. Sois honnête et stable, et réfléchis soigneusement avant tout nouveau mouvement.',
  Love: 'Ne force pas une relation épuisante, et ne te précipite pas vers quelqu’un de nouveau après une rupture. Laisse les choses se stabiliser.',
  Career: 'Changer d’emploi encore et encore n’apportera pas la stabilité. Bâtis d’abord un travail solide et de la confiance là où tu es.',
  Wealth: 'Ne t’accroche pas à une position faible par simple espoir. Si un profit raisonnable se présente, envisage de le prendre.',
  action: 'Avant de commencer quoi que ce soit de nouveau, termine ou régle une chose que tu as déjà.'
},
8: {
  tone: 'good',
  bottomLine: 'Lent mais fort. Des années de patience feront de toi quelqu’un de vraiment précieux.',
  meaning: 'Comme de vieux pins qui survivent à chaque hiver, tu es façonné par les épreuves et le temps. Il n’y a pas de raccourci ici, mais l’endurance mène à une vraie reconnaissance plus tard.',
  Love: 'Une relation en difficulté peut avoir besoin d’une longue période de patience et de réparation avant que la voie à suivre ne devienne claire.',
  Career: 'Considère cela comme un long apprentissage. La pratique et une bonne conduite mèneront au succès.',
  Wealth: 'Pense à long terme. N’attends pas de résultats rapides des investissements, de l’activité ou de l’immobilier.',
  action: 'Choisis une habitude durable et engage-toi pour le mois à venir.'
},
9: {
  tone: 'good',
  bottomLine: 'La réponse est déjà en toi. Regarde-toi honnêtement et le chemin devient clair.',
  meaning: 'Ce tirage te renvoie la question. Sois honnête sur tes motivations, ta situation et ta part des choses. Un cœur clair voit une réponse claire, mais ne tiens pas la bonne fortune pour acquise.',
  Love: 'Demande-toi honnêtement si tu es prêt et si tu es vraiment compatibles. Si tu as blessé quelqu’un, reconnais-le et excuse-toi d’abord.',
  Career: 'Bâtis une vraie expertise et agis selon des principes justes. La reconnaissance ici vient de la compétence réelle.',
  Wealth: 'Choisis des investissements solides et sains et respecte les règles. Évite les raccourcis.',
  action: 'Prends dix minutes de calme et écris la réponse honnête à ta propre question.'
},
10: {
  tone: 'good',
  bottomLine: 'Ce que tu cherches est déjà tout près de toi. Arrête de chercher au loin.',
  meaning: 'Comme porter une lampe en cherchant du feu, tu as peut-être déjà ce dont tu as besoin. Regarde ce qui est proche de toi et ce que tu as déjà avant de t’épuiser à chercher ailleurs.',
  Love: 'Regarde parmi les gens que tu connais déjà. Donne une chance équitable à la relation que tu as avant de chercher ailleurs.',
  Career: 'Développe les forces de ton emploi et de ton lieu actuels au lieu de supposer que le succès est ailleurs.',
  Wealth: 'Si tu as déjà assez, évite les paris risqués. Achète un bien pour l’utiliser, pas seulement pour poursuivre le profit.',
  action: 'Liste trois choses que tu as déjà et qui pourraient aider avec ta question.'
},
11: {
  tone: 'good',
  bottomLine: 'Un revers se transforme en bénédiction, et des personnes serviables interviennent.',
  meaning: 'Ce qui ressemble à des ennuis peut finir par jouer en ta faveur. Les amis, la famille et les présentations jouent un grand rôle. L’aide arrive juste au moment où tu en as besoin.',
  Love: 'Une rencontre peut survenir à travers un événement inattendu ou une présentation. Les amis et la famille peuvent aider.',
  Career: 'Une recommandation peut aider ta recherche d’emploi. Un mentor ou une personne expérimentée peut aider tes projets à avancer.',
  Wealth: 'Un bon conseil peut améliorer une affaire. Vérifie tout de même toi-même le conseiller et l’affaire.',
  action: 'Dis à une personne de confiance ce vers quoi tu travailles et laisse-la t’aider.'
},
12: {
  tone: 'good',
  bottomLine: 'Le pire est derrière toi. Les choses commencent à tourner.',
  meaning: 'Après une longue période de blocage, la vie recommence à bouger. Le début du printemps est désigné comme un tournant. Il y a pu avoir des larmes, mais de bonnes choses peuvent naître des moments difficiles. Garde un objectif clair et continue.',
  Love: 'Un lien qui a survécu au conflit et s’est rétabli est une base plus solide pour l’engagement.',
  Career: 'Un emploi ou un projet peut commencer difficilement puis s’améliorer. Le début de l’année est un bon moment pour un nouvel élan.',
  Wealth: 'Les résultats passés ont pu être faibles, mais un tournant arrive. N’agis que lorsque les faits actuels le soutiennent.',
  action: 'Fixe un objectif clair pour les mois à venir et fais le premier petit pas.'
},
13: {
  tone: 'good',
  bottomLine: 'Une grande percée. Un chemin bloqué s’ouvre, et ton nom se fait remarquer.',
  meaning: 'Les choses allaient généralement bien, et maintenant un goulot d’étranglement se débloque avec l’aide de personnes compétentes. Pour garder ce succès, reste honnête et agis avec intégrité.',
  Love: 'Les perspectives sont bonnes. Ne deviens pas négligent et ne te prends pas pour acquis ; garde le respect et les limites.',
  Career: 'Un obstacle peut se lever, et ton bon travail peut devenir largement connu.',
  Wealth: 'Des investissements bloqués ou une affaire immobilière au point mort peuvent recommencer à bouger. Considère cela comme une occasion d’examiner, non comme une promesse de profit.',
  action: 'Partage ton travail avec plus de gens ; c’est un moment pour être vu.'
},
14: {
  tone: 'good',
  bottomLine: 'Tu es libéré. Une période difficile et limitante se termine.',
  meaning: 'Comme une grue qui s’envole de sa cage, la pression que tu ressentais se lève. La route devant t’est ouverte, et des talents que tu ne pouvais pas utiliser avant peuvent maintenant briller.',
  Love: 'Va vers un lien chaleureux et facile. Si une ancienne relation ressemblait à une cage, il est normal d’aller vers quelque chose de nouveau.',
  Career: 'Après une période difficile, tu as enfin de la place pour montrer ce que tu sais faire. Présente pleinement tes capacités.',
  Wealth: 'Un investissement ou une affaire bloqués s’améliorent. Juge-les selon les faits d’aujourd’hui avant de te développer.',
  action: 'Fais cette semaine une chose que tu repoussais de faire.'
},
15: {
  tone: 'careful',
  bottomLine: 'Surveille tes paroles. Ne laisse pas une dispute transformer un petit problème en grande perte.',
  meaning: 'Des paroles blessantes, des disputes et le refus de bons conseils peuvent causer de vrais dégâts. Quand quelqu’un te provoque, rester calme te protège bien plus que de riposter.',
  Love: 'Parle avec bonté et agis avec attention. Ne laisse pas une dispute briser la relation.',
  Career: 'Un conflit ou une compétition pourrait blesser tout le monde. Recule et attends plutôt que d’envenimer les choses.',
  Wealth: 'N’achète pas sur une mauvaise nouvelle, ne surstocke pas dans un marché faible, et ne force pas une affaire immobilière maintenant.',
  action: 'La prochaine fois que tu te sens provoqué, attends un jour avant de répondre.'
},
16: {
  tone: 'good',
  bottomLine: 'Tes soucis sont sur le point de s’éclaircir. Quelqu’un reconnaîtra ta vraie valeur.',
  meaning: 'Comme un jade caché dans la boue, ta valeur n’est peut-être pas encore évidente. Un expert ou une personne serviable peut la repérer et t’en sortir. Montre tes vraies forces et agis honnêtement.',
  Love: 'Un entremetteur ou une approche respectueuse peut révéler un bon parti. Un malentendu peut s’apaiser quand tu vois le bon côté de l’autre.',
  Career: 'Montre clairement ta meilleure compétence. Trouve un mentor ou un expert qui peut aider à lever l’obstacle actuel.',
  Wealth: 'Utilise des méthodes honnêtes et un bon crédit. Le jeu et la dissimulation sont du côté perdant.',
  action: 'Demande à quelqu’un que tu respectes un retour honnête sur ton point fort.'
},
17: {
  tone: 'careful',
  bottomLine: 'Tout ce qu’on te promet n’est pas réel. Ne coure pas après des paroles vides.',
  meaning: 'Comme un gâteau peint qui ne peut te nourrir, les ragots, les promesses et les gains sur le papier peuvent n’avoir rien de réel derrière eux. Ignore le bruit, prends soin de ton cœur, et concentre-toi sur faire le bien.',
  Love: 'Ne poursuis pas une relation qui existe surtout en paroles, ou quelqu’un dont les promesses échouent sans cesse.',
  Career: 'Une offre, une promotion ou un profit projeté peuvent disparaître. Demande des preuves et renforce ta propre préparation.',
  Wealth: 'Attends avant d’investir maintenant. Le profit sur le papier n’est pas de l’argent dans ta main.',
  action: 'Pour toute promesse sur laquelle tu comptes, demande-toi : quelle preuve ai-je vraiment ?'
},
18: {
  tone: 'good',
  bottomLine: 'Les choses vont dans ton sens. La force tranquille, la bonté et le bon service gagnent ici.',
  meaning: 'Comme la lune qui se lève au coucher du soleil, la vie avance selon un rythme naturel et bon. Ce tirage favorise les qualités douces et attentionnées plutôt que la démonstration. Ton travail porte ses fruits comme une flèche atteignant sa cible.',
  Love: 'Les relations nouvelles, naissantes et renouées ont toutes bonne allure. Tu peux faire le premier pas sans problème.',
  Career: 'Le service, l’apprentissage, le tact et la qualité de ton travail comptent plus que les titres ou le pouvoir.',
  Wealth: 'Reste stable avec les investissements. En affaires, concentre-toi sur le bon service et gagner la confiance, pas seulement le profit.',
  action: 'Fais une chose discrète et gentille pour quelqu’un sans rien attendre en retour.'
},
19: {
  tone: 'careful',
  bottomLine: 'Les eaux sont agitées en ce moment. Attends que la tempête passe avant de bouger.',
  meaning: 'Lancer un bateau dans des rapides est dangereux. Attends que les choses se calment. Demande-toi aussi honnêtement : cette personne, cet emploi ou ce projet te convient-il vraiment ?',
  Love: 'L’attirance seule ne suffit pas. Reconsidère si tu es vraiment compatibles, et reporte le mariage ou une réconciliation si ce n’est pas le cas.',
  Career: 'Choisis un travail qui correspond à tes compétences et intérêts réels. Mets les gens à des postes où ils se complètent.',
  Wealth: 'Le moment et l’adéquation comptent tous deux. N’achète que ce que tu comprends et pour lequel tu as une raison claire, et ne te précipite pas dans la tourmente.',
  action: 'Avant de décider, note pourquoi ce choix te convient, pas seulement pourquoi il est excitant.'
},
20: {
  tone: 'good',
  bottomLine: 'La pluie s’arrête et le ciel s’éclaircit. De vieux problèmes se referment, et de nouvelles choses commencent.',
  meaning: 'Après une longue période sombre, les choses commencent à devenir claires. Tu peux enfin distinguer ce qui est réel, clore un ancien chapitre et en commencer un nouveau. Tu es protégé sur la route à venir.',
  Love: 'La solitude ou un malentendu peuvent se lever. Ne poursuis tout de même pas un mauvais match ou ne ravive pas une rupture qui avait des raisons profondes.',
  Career: 'Un effort constant au travail ou en affaires devient plus clair et plus productif.',
  Wealth: 'Un investissement ou un bien longtemps bloqués peuvent s’améliorer ou trouver un acheteur. Assure-toi que les faits confirment cela.',
  action: 'Clôture cette semaine une vieille affaire inachevée pour faire de la place au nouveau.'
},
21: {
  tone: 'good',
  bottomLine: 'Harmonie et union. Deux côtés qui étaient séparés se rapprochent.',
  meaning: 'Ce tirage parle d’équilibre et d’union. Des personnes ou des choses qui ne s’accordaient pas avant trouvent leur chemin l’une vers l’autre. Le printemps (autour des 3e et 4e mois lunaires) est désigné comme un tournant.',
  Love: 'Rencontrer quelqu’un, s’engager ou se réconcilier a bonne allure quand les deux parties sont bienveillantes.',
  Career: 'Un travail qui te convient mieux peut apparaître, et des équipes tendues peuvent commencer à mieux coopérer.',
  Wealth: 'Les gains et les pertes peuvent évoluer au printemps, mais la décision d’acheter ou de vendre t’appartient.',
  action: 'Contacte quelqu’un dont tu te t’es éloigné, avec un simple message gentil.'
},
22: {
  tone: 'good',
  bottomLine: 'Le soulagement arrive après une longue période de sécheresse. Chéris-le et utilise-le bien.',
  meaning: 'Comme la pluie après une sécheresse, l’aide arrive juste quand tout semblait sans espoir. C’est une occasion rare, alors prends-en bien soin et continue jusqu’à être complètement sorti des moments difficiles.',
  Love: 'Chéris un lien difficile à trouver. Garde des attentes réalistes et reste loyal plutôt que de partir à la première déception.',
  Career: 'Une ouverture peut enfin apparaître après une lutte. Prépare-toi à l’utiliser pleinement et à continuer le travail restant.',
  Wealth: 'Une reprise ou une affaire peuvent se présenter après de faibles résultats. Vérifie-la soigneusement ; tous les changements ne se valent pas.',
  action: 'Nomme la « pluie » qui est récemment entrée dans ta vie, et décide comment en tirer le meilleur parti.'
},
23: {
  tone: 'good',
  bottomLine: 'La porte n’est pas fermée pour de bon. Obtiens la compétence clé, et l’aide viendra.',
  meaning: 'Tu vises quelque chose de haut. Une fois que tu as la bonne compétence ou l’élément crucial, la porte qui semblait fermée peut s’ouvrir. La vraie capacité associée à la bonne aide des autres est ce qui fait fonctionner cela, pas la chance seule.',
  Love: 'Être ta meilleure version de toi-même peut mener à une présentation. Si tu veux renouer, sois chaleureux et respectueux, et traite ce qui a vraiment mal tourné.',
  Career: 'Développe et montre une spécialité utile. Compétence et aide opportune sont la clé.',
  Wealth: 'Investir demande du savoir-faire. Les affaires et l’immobilier dépendent de la confiance, de la réputation et de bonnes relations.',
  action: 'Demande-toi : quelle compétence ou quel fait ouvrirait cette porte ? Commences-y.'
},
24: {
  tone: 'careful',
  bottomLine: 'La fondation n’est pas prête. Répare les bases avant d’attendre des résultats.',
  meaning: 'Un projet sans fondations solides, sans bonne conduite ou sans règles claires devient confus et difficile à terminer. Reste hors des ragots, sois prudent, et répare d’abord la base.',
  Love: 'Travaille d’abord sur la façon dont tu te traites l’un l’autre. Si des disputes répétées ont causé une séparation, change ce schéma avant de réessayer ou de recommencer.',
  Career: 'Cherche un travail honnête et mene les choses selon des règles justes et pratiques. Les raccourcis sont ce qui cause le trouble ici.',
  Wealth: 'Suis des règles d’investissement et d’affaires éprouvées, et réfléchis calmement à l’immobilier. Ignorer les règles mène à la perte.',
  action: 'Choisis une chose de base que tu négliges, et répare-la en premier.'
},
25: {
  tone: 'good',
  bottomLine: 'Tu as traversé le pire. À partir d’ici, les choses deviennent plus stables.',
  meaning: 'Après crise après crise, le danger s’éloigne. Un esprit ouvert et généreux trouvera le chemin. Si tu n’es pas sûr, demande conseil à quelqu’un de plus sage ou de plus expérimenté.',
  Love: 'Après des déceptions passées, une nouvelle présentation ou des retrouvailles prudentes peuvent mieux se passer avec patience et de bons conseils.',
  Career: 'Un projet peut se stabiliser après des débuts difficiles. Un mentor ou une personne expérimentée peut être très utile.',
  Wealth: 'Les pertes passées ne décident pas de ton prochain résultat, mais suis des conseils vérifiés et expérimentés au lieu d’espérer un retournement.',
  action: 'Demande conseil à une personne expérimentée sur ta situation.'
},
26: {
  tone: 'careful',
  bottomLine: 'Les bonnes nouvelles peuvent être vides. Ne compte pas dessus tant que ce n’est pas réel.',
  meaning: 'Une promesse ou une nouvelle excitante peut faire naître tes espoirs puis disparaître. Gère les choses avec soin, reste discipliné, et protège ce que tu as déjà.',
  Love: 'Un message, une attirance, ou une promesse de retrouvailles peuvent ne pas tenir. Attends des actions constantes.',
  Career: 'Une offre ou une promotion peuvent ne pas se réaliser. Confirme tout par écrit et garde un plan de secours.',
  Wealth: 'Les gains sur le papier et les profits promis ne comptent pas tant qu’ils ne sont pas réels. Ne dépense pas d’argent sur une simple annonce.',
  action: 'Garde ton plan de secours vivant jusqu’à ce que la bonne nouvelle soit réellement entre tes mains.'
},
27: {
  tone: 'good',
  bottomLine: 'Beaucoup de hauts et de bas, mais un aide te guidera vers un endroit sûr et solide.',
  meaning: 'Chaque plan semble se retourner, et tu peux te sentir trop incertain pour agir. Quand le moment sera venu, quelqu’un t’aidera à y voir clair. Le but n’est pas l’excitation mais une base forte et stable.',
  Love: 'Une présentation ou un intermédiaire peuvent aider une relation en dents de scie à se stabiliser. Un accroc n’est pas la réponse finale.',
  Career: 'Continue malgré les revers, et obtiens les conseils d’une personne expérimentée en choisissant un emploi ou en effectuant un changement.',
  Wealth: 'Les marchés et les négociations peuvent se retourner plus d’une fois. Gère chaque tournant au lieu de présumer de la fin.',
  action: 'Arrête de douter seul. Parle-en avec quelqu’un d’expérimenté.'
},
28: {
  tone: 'mixed',
  bottomLine: 'Un nuage bloque la lune, mais seulement pour un temps. Le problème peut être résolu.',
  meaning: 'Quelque chose de bon a rencontré un obstacle soudain. C’est temporaire. Concentre-toi à trouver et réparer le problème précis, pas à chercher un coupable.',
  Love: 'Sois créatif pour rencontrer des gens, ou répare le petit problème dans ta relation au lieu de le traiter comme la fin.',
  Career: 'Il peut y avoir une barrière précise. Résous-la là où tu es avant de décider que tu as besoin d’un changement total.',
  Wealth: 'Regarde de près ce qui complique ton affaire et traite-le directement. Une affaire immobilière retardée peut encore se conclure.',
  action: 'Nomme l’obstacle exact en une phrase, puis liste une façon de le retirer.'
},
29: {
  tone: 'good',
  bottomLine: 'Ton talent caché est sur le point de briller. Quelqu’un d’important le reconnaîtra.',
  meaning: 'Comme une épée précieuse sortie de son fourreau, ta capacité est restée cachée trop longtemps. Avec la bonne personne qui te remarque, ta valeur peut enfin être utilisée et respectée.',
  Love: 'Un bon moment pour être vu, accepter une présentation, approcher quelqu’un, ou avancer vers le mariage.',
  Career: 'Fais sortir tes compétences cachées au grand jour. La reconnaissance et le soutien peuvent faire dépasser à ton travail une vieille stagnation.',
  Wealth: 'De faibles résultats passés ou une vente bloquée peuvent s’améliorer à mesure que l’intérêt revient. Utilise l’ouverture avec prudence.',
  action: 'Montre ton travail ou ton talent à une nouvelle personne cette semaine.'
},
30: {
  tone: 'careful',
  bottomLine: 'Un danger peut être caché. Reste où tu es et n’va pas demander cela aux autres.',
  meaning: 'Il peut y avoir un piège, une attaque cachée, ou quelqu’un de malhonnête sur ce chemin. Avancer est risqué. Reste discret, occupe-toi de tes propres affaires, et recule par sécurité.',
  Love: 'Méfie-toi de la tromperie ou d’une fausse affection. Ce n’est pas un bon moment pour poursuivre, approfondir ou raviver cette relation.',
  Career: 'Un emploi ou une affaire peuvent cacher un traitement injuste ou des promesses rompues. Enquête soigneusement et attends si le risque n’est pas clair.',
  Wealth: 'Les investissements et les échanges peuvent avoir des pièges. Retarde les grosses transactions au lieu de forcer une affaire.',
  action: 'Avant de faire confiance à une nouvelle offre ou personne, vérifie discrètement son parcours.'
},
31: {
  tone: 'mixed',
  bottomLine: 'Repose-toi et attends. Ne crée pas d’ennuis en te précipitant.',
  meaning: 'Le chemin le plus sûr maintenant est de faire ce dont tu as besoin, de rester hors des ragots, et d’éviter les mouvements agités. Toi, ou le moment, n’êtes pas encore tout à fait prêts pour une grande poussée. La paix est la meilleure stratégie.',
  Love: 'Ne précipite pas une rencontre, un mariage ou des retrouvailles. Laisse l’autre personne se rapprocher, et donne-lui du temps.',
  Career: 'Une nouvelle direction ou une promotion ne sont pas encore prêtes. Continue ton travail actuel et ne force pas la croissance.',
  Wealth: 'Les marchés et l’immobilier sont calmes. Reste prudent et attends plutôt que de courir après des rendements rapides.',
  action: 'Accorde-toi la permission de te reposer cette semaine sans culpabilité.'
},
32: {
  tone: 'good',
  bottomLine: 'Cela semble flou maintenant, mais il y a un vrai trésor à l’intérieur. Un expert aidera à le révéler.',
  meaning: 'Comme un jade caché à l’intérieur d’une pierre ordinaire, cette situation a une valeur qui n’est pas encore évidente. Quelqu’un de compétent peut t’aider à la voir et à savoir quel travail est nécessaire pour la faire sortir.',
  Love: 'Une présentation ou un regard plus attentif peuvent révéler la bonne personne. Si les choses sont tendues, montre de la chaleur et rappelle-toi leur bon côté.',
  Career: 'Montre tes compétences cachées et trouve quelqu’un qui peut les reconnaître.',
  Wealth: 'La valeur peut rester méconnue un certain temps. Garde la qualité et la réputation en attendant le bon acheteur.',
  action: 'Trouve un expert ou un mentor qui peut t’aider à voir ce que tu ne vois pas.'
},
33: {
  tone: 'good',
  bottomLine: 'Ce dont tu as besoin est déjà là. Détends-toi, et laisse quelqu’un de sage te le montrer.',
  meaning: 'Le trésor que tu cherches est peut-être déjà en toi ou autour de toi. Pas besoin de chercher loin ni de t’épuiser. Si tu ne le vois pas, une personne compétente peut t’aider.',
  Love: 'Regarde d’abord quelqu’un que tu connais déjà ou le partenaire à tes côtés. Apprécie leurs forces plutôt que seulement leurs défauts.',
  Career: 'Utilise tes propres compétences et les opportunités proches. Un supérieur ou un regard neuf sur ton équipe peuvent montrer le meilleur chemin.',
  Wealth: 'Commence avec ce que tu as réellement et ne coure pas après un profit dont tu n’as pas besoin. Dans le commerce, concentre-toi sur la vraie qualité.',
  action: 'Note trois forces que tu as déjà mais utilise rarement.'
},
34: {
  tone: 'good',
  bottomLine: 'Clair et lumineux comme le soleil de midi. Agis avec respect et honnêteté, et les choses se mettent en place.',
  meaning: 'La courtoisie, l’équité et l’écoute des bons conseils sont le fondement de ton bon résultat. Quand ta conscience est claire, la confusion et le conflit s’estompent d’eux-mêmes.',
  Love: 'Bâtis un bon lien par le respect, une vraie attention, et en voyant les choses de leur point de vue.',
  Career: 'Ta façon de parler, de servir et de traiter les gens est la clé pour trouver un emploi ou développer ton activité.',
  Wealth: 'L’avidité peut ruiner un investissement. La qualité honnête, les affaires justes et des attentes modestes fonctionnent mieux.',
  action: 'Écoute vraiment un conseil que tu as tendance à ignorer.'
},
35: {
  tone: 'good',
  bottomLine: 'Temps pour un nouveau départ. Lève les obstacles, discute-en, et les choses s’assemblent.',
  meaning: 'Ce tirage parle de reconstruction. Regroupe-toi, répare ce qui est faible, et retire ce qui te gêne. Quand tu te t’asseyes avec les personnes concernées et tu mets d’accord sur un objectif commun, ton plan a ses meilleures chances.',
  Love: 'Change tes habitudes au lieu de répéter de vieux schémas. Une version plus attentionnée de toi-même peut commencer, approfondir ou réparer une relation.',
  Career: 'Clarifie ce que tu veux, affûte tes compétences, et relance-toi avec une meilleure façon de travailler.',
  Wealth: 'Réexamine ton investissement ou ton activité, repense la stratégie, et améliore ce que les clients ou acheteurs voient avant d’investir plus d’argent.',
  action: 'Aye une conversation honnête avec les personnes concernées et mets-toi d’accord sur la prochaine étape ensemble.'
},
36: {
  tone: 'mixed',
  bottomLine: 'Tu te sens entravé maintenant, mais la chaîne se détache. Dur d’abord, plus facile ensuite.',
  meaning: 'Comme un singe libéré de sa chaîne, tes limites ne sont que temporaires. Continue à utiliser tes capacités là où tu es, lâche l’inquiétude superflue, et sois prêt à bouger quand les choses s’ouvrent vraiment.',
  Love: 'Si tu es seul, profite de ta liberté. Après une rupture difficile, ne force pas les retrouvailles ; guéris et vis pleinement.',
  Career: 'Une période lente n’a pas besoin d’être remplie de panique. Repose-toi, observe, et revene fort quand une vraie ouverture apparaît.',
  Wealth: 'Ne panique pas à cause de fonds bloqués ou d’un marché calme. Attends des conditions plus claires plutôt que de forcer une vente.',
  action: 'Dépose une inquiétude que tu ne contrôles pas en ce moment, et repose-toi.'
},
37: {
  tone: 'careful',
  bottomLine: 'Tu es comme une chandelle dans le vent. Protège-toi et reste stable pour l’instant.',
  meaning: 'Ta position est facilement ébranlée en ce moment. Au lieu de pousser en avant, réduis ton risque, économise ton énergie, et reste dans un endroit sûr et tranquille jusqu’à ce que les choses se stabilisent.',
  Love: 'Si pousser plus fort refroidit les choses, fais une pause et apprends ce dont l’autre personne a besoin. Ne précipite pas l’engagement maintenant.',
  Career: 'Renforce tes compétences et garde ta position actuelle. Pas le moment de forcer un lancement ou un grand mouvement.',
  Wealth: 'Reste prudent dans un marché instable. Évite une expansion risquée, et attends sur les affaires immobilières jusqu’à ce que les conditions soient solides.',
  action: 'Recule devant une chose risquée et protège ce que tu as déjà.'
},
38: {
  tone: 'mixed',
  bottomLine: 'Des nuages ont couvert la lune. Attends calmement, ou essaye une autre voie, puis recommence.',
  meaning: 'Quelque chose semblait prêt à commencer, mais un obstacle s’est mis en travers. Ne force pas tant que les choses ne sont pas claires. Attends que les nuages passent, ou change d’approche, puis reprene.',
  Love: 'Ne force pas une réponse tant que les choses sont floues. Laisse le problème devenir clair, puis repense ton approche.',
  Career: 'Retarde une grande poussée. Utilise cette pause pour trouver ce qui te bloque et planifier une meilleure voie.',
  Wealth: 'Pas un bon moment pour investir. Attends que les mauvaises conditions passent, et améliore ton plan ou ton bien avant de conclure une affaire.',
  action: 'Utilise cette pause pour planifier la « version deux » de ce que tu tentais de faire.'
},
39: {
  tone: 'careful',
  bottomLine: 'Pousser plus fort ne fonctionnera pas. On ne peut pas polir une pierre pour en faire un miroir.',
  meaning: 'La façon dont tu t’y prends ne peut pas te donner ce que tu veux, peu importe tes efforts. Arrête de traiter plus d’effort comme du progrès, et demande-toi honnêtement si l’objectif ou la méthode doit changer.',
  Love: 'Cette relation ne viendra pas par la force. Recule devant une poursuite à sens unique et arrête de donner plus que ce que tu reçois.',
  Career: 'Si l’effort ne mène nulle part, interrompe cette voie, corrige ce que tu contrôles, et repense ton objectif.',
  Wealth: 'Ne coure pas après des rendements avec une méthode qui continue de perdre de l’argent. Protège ce que tu as et attends de vraies raisons de changer de cap.',
  action: 'Demande-toi honnêtement : est-ce que j’essaie de faire un miroir avec une pierre ? Si oui, change l’objectif ou l’outil.'
},
40: {
  tone: 'mixed',
  bottomLine: 'Difficile d’abord, meilleur ensuite. La douceur et la patience fonctionnent mieux que la force maintenant.',
  meaning: 'L’énergie passe de forte et vigoureuse à douce et réceptive. Une force calme, la gentillesse, et le fait de laisser parfois les autres mener te mèneront plus loin que de pousser. Traditionnellement, ce tirage est particulièrement favorable aux femmes.',
  Love: 'Après la tension des débuts, laisse le côté le plus doux mener. Parle clairement de ce que tu veux dans la relation.',
  Career: 'Montre tes forces intérieures, traite les gens avec chaleur, et n’essaye pas de tout contrôler. La substance et le calme comptent le plus.',
  Wealth: 'La maîtrise de soi et les transactions honnêtes mènent à de meilleurs choix. Ne suis pas juste l’élan.',
  action: 'Dans une situation cette semaine, essaye d’écouter et de laisser l’autre personne mener.'
},
41: {
  tone: 'careful',
  bottomLine: 'Tout ce qui semble bon ne l’est pas. N’échange pas une douce peine future contre un peu de douceur maintenant.',
  meaning: 'Ce tirage met en garde contre le fait de confondre le plaisir à court terme avec un véritable bénéfice. Quelque chose d’attirant peut te blesser plus tard. Prends le temps de bien juger, et ne te laisse pas acheter ni n’achète les autres.',
  Love: 'Regarde au-delà de l’attirance et de l’envie de se poser rapidement. Pense à la vie quotidienne ensemble, et ne revene pas en arrière juste pour éviter la solitude.',
  Career: 'Choisis un emploi pour ses conditions à long terme, pas l’argent rapide ou le statut. Un titre plus grand peut aussi apporter des fardeaux dont tu ne veux pas.',
  Wealth: 'Un marché euphorique peut brouiller ton jugement. Évite la spéculation et le profit à court terme qui ignore le coût total.',
  action: 'Avant de dire oui à quelque chose de tentant, imagine comment tu te sentires dans un an.'
},
42: {
  tone: 'good',
  bottomLine: 'La grâce coule dans ta direction. Les choses peuvent s’accomplir, surtout quand tu penses aussi aux autres.',
  meaning: 'Une prière sincère et de bonnes intentions reçoivent une réponse équitable. Ce tirage lie la bénédiction à la générosité : vise ce qui aide les autres autant que toi-même, et laisse l’équité te guider.',
  Love: 'Aborde la relation en te souciant de ce qui est bon pour l’autre personne, pas seulement de ce que tu veux.',
  Career: 'Apporte un esprit de contribution à ton travail. Associe un effort sincère à toute pratique spirituelle qui a du sens pour toi.',
  Wealth: 'Ton propre gain n’est pas la seule mesure. Choisis des accords équitables qui fonctionnent pour les deux parties. La prière n’est pas une promesse de profit.',
  action: 'Fais cette semaine une chose qui aide quelqu’un d’autre à avancer.'
},
43: {
  tone: 'good',
  bottomLine: 'Tout revient à la vie. Deux côtés peuvent travailler ensemble, et des personnes serviables apparaissent.',
  meaning: 'Comme au printemps quand le ciel et la terre se rencontrent, les choses deviennent fraîches et pleines de vie. Avance un pas pratique à la fois, fais ta part, et accepte l’aide sans devenir paresseux.',
  Love: 'Ne rejete pas un bon match à cause de circonstances modestes. Bâtis lentement, et gère le stress avec attention pour toi deux.',
  Career: 'Avance pas à pas avec effort et intégrité. Ne laisse pas de bonnes conditions baisser tes exigences.',
  Wealth: 'Des investissements patients à long terme et des clients fidèles fonctionnent bien. Même un bien modeste peut se vendre quand l’adéquation est bonne.',
  action: 'Fais un petit pas pratique en avant aujourd’hui.'
},
44: {
  tone: 'mixed',
  bottomLine: 'Tu fais face à un adversaire égal. Étudie soigneusement, puis joue en premier.',
  meaning: 'Comme une partie d’échecs entre égaux, le résultat n’est pas encore décidé. Observe attentivement, adapte-toi, évite les erreurs négligentes, et trouve le facteur clé. Quand tu es prêt, joue en premier et n’hésite pas.',
  Love: 'Apprends à connaître leur caractère et leur passé avant de tout révéler ou de planifier un mariage.',
  Career: 'Montre tes vraies forces, corrige tes points faibles, et ne manque pas une bonne ouverture.',
  Wealth: 'Une affaire peut dépendre d’une seule condition clé. Fais tes recherches et vérifie les risques ; aller vite n’est pas une victoire garantie.',
  action: 'Trouve le facteur le plus important de ta situation et concentre-toi dessus.'
},
45: {
  tone: 'good',
  bottomLine: 'La douceur l’emporte sur la force. Le bien que tu as fait te revient.',
  meaning: 'Comme l’eau qui use la pierre, la douceur l’emporte sur la dureté. La gentillesse, l’humilité et la patience sont tes meilleurs outils maintenant. Les bonnes actions que tu as accumulées t’apportent protection et soulagement.',
  Love: 'Use de tendresse, d’éloges sincères et d’humilité. Une chaleur patiente fonctionne mieux qu’une fierté blessée.',
  Career: 'Parle avec tact et gère les obstacles calmement. Un talent discret fait plus qu’une poussée brutale.',
  Wealth: 'La générosité et des transactions respectueuses soutiennent la prospérité. Le bon service et la négociation patiente comptent le plus.',
  action: 'Réponds à une situation tendue avec douceur plutôt qu’avec force.'
},
46: {
  tone: 'mixed',
  bottomLine: 'Tiens bon. Avec un peu d’aide au bon moment, ce qui semblait mort peut refleurir.',
  meaning: 'Continue à faire ce que tu sais solide, et n’écoute pas les mauvais conseils. Quand le bon aide ou la bonne présentation arrive, les choses qui semblaient terminées peuvent revenir à la vie. Ne force pas.',
  Love: 'Laisse le temps et les présentations faire leur œuvre. Chéris ce que tu as, et use de chaleur, pas de pression, si les choses sont tendues.',
  Career: 'Continue avec constance à travers une période lente, et reste ouvert à une recommandation digne de confiance.',
  Wealth: 'N’abandonne pas un plan solide juste parce qu’il traverse une phase difficile. Une vente peut avoir besoin du bon intermédiaire.',
  action: 'Garde ta routine stable cette semaine et ignore les conseils qui te poussent vers des raccourcis.'
},
47: {
  tone: 'good',
  bottomLine: 'Très bon. La bonne fortune s’accumule sur la bonne fortune, même si le succès arrive plus tard que tu ne l’espérais.',
  meaning: 'Comme ajouter des fleurs à de la belle soie, la joie s’ajoute à une fondation solide. Ta reconnaissance peut venir tard, mais quand elle arrive, elle peut être grande. Des années de travail constant la préparent.',
  Love: 'Le délai n’est pas un échec. Quand une bonne occasion de rencontrer, de s’engager ou de renouer se présente, saisis-la, et ne laisse pas de petites disputes grandir.',
  Career: 'Une longue recherche ou des années de dur travail peuvent mener à la reconnaissance. Continue à bâtir ta bonne réputation.',
  Wealth: 'Pense à long terme pour les investissements et l’immobilier. La patience aide, mais ne peut garantir un prix élevé.',
  action: 'Rappelle-toi le chemin parcouru, et continue.'
},
48: {
  tone: 'good',
  bottomLine: 'Une grande transformation. Quelque chose de petit est sur le point de devenir grand.',
  meaning: 'Comme un poisson qui se transforme en oiseau géant, ce qui semble ordinaire maintenant a un énorme potentiel. Continue à te préparer patiemment, et la croissance suivra. Bâtis-le pour de vrai, pas seulement pour les apparences.',
  Love: 'Laisse la relation grandir naturellement. N’exige pas un grand résultat avant que la confiance ne soit établie.',
  Career: 'Les grands objectifs peuvent prendre plus de temps, mais une préparation constante mène à un rôle plus important plus tard.',
  Wealth: 'Prends du recul et n’abandonne pas un bon plan à mi-chemin. Pour l’immobilier, un prix réaliste aide à conclure l’affaire.',
  action: 'Écris la version plus grande de toi-même, et une étape pour t’y préparer.'
},
49: {
  tone: 'careful',
  bottomLine: 'Les choses sont gelées en ce moment. Ne force pas ; attends le dégel.',
  meaning: 'Comme l’eau transformée en glace, les plans sont bloqués et rigides. Pousser par avidité ou impatience ne fera qu’empirer les choses. Assieds-toi avec un cœur calme et attends que les conditions et la vérité deviennent claires.',
  Love: 'Les rencontres ou l’engagement sont en pause pendant une période froide. Attends des jours plus chauds, et use d’une chaleur patiente si les deux veulent réparer.',
  Career: 'Une recherche d’emploi ou une activité peuvent rester bloquées jusqu’à ce que le climat général s’améliore. Reste prêt sans forcer.',
  Wealth: 'Ne coure pas après le profit dans un marché gelé. Reste flexible et mets en pause une affaire qui ne bouge pas.',
  action: 'Mets en pause une chose bloquée pour l’instant, et fixe une date pour y revenir.'
},
50: {
  tone: 'good',
  bottomLine: 'Une navigation douce avec le vent dans le dos. Vas-y, mais garde la main sur le gouvernail.',
  meaning: 'Les conditions sont en ta faveur, et tu peux aller loin. Pourtant, dirige avec soin : le succès peut rendre négligent. Grandis sans abandonner tes principes.',
  Love: 'Laisse les choses se développer naturellement, même à distance. Respecte les souhaits de l’autre personne.',
  Career: 'Regarde largement, travaille de manière responsable, et garde tes valeurs à mesure que les opportunités grandissent. Des personnes serviables peuvent te soutenir.',
  Wealth: 'Répartis ton risque et fixe des règles claires pour acheter et vendre. Un bon vent n’est pas une permission d’ignorer les limites.',
  action: 'Avance sur ton plan, mais fixe-toi d’abord une limite claire.'
},
51: {
  tone: 'good',
  bottomLine: 'Le soulagement arrive, comme une brise fraîche par une journée chaude. L’aide arrivera au bon moment.',
  meaning: 'Les choses peuvent sembler lourdes et chaudes en ce moment, mais le ciel le voit. L’aide peut venir de quelqu’un que tu ne vois pas encore. Accepte l’aide sincère avec gratitude, et continue à faire ta part.',
  Love: 'Une rencontre, une présentation, ou un intermédiaire peuvent apaiser la solitude ou le conflit. Laisse les deux côtés choisir librement.',
  Career: 'Continue à travailler avec constance et reste ouvert aux recommandations et au soutien. Le calme est bon, mais il ne remplace pas la préparation.',
  Wealth: 'Certaines choses échappent à ton contrôle. Traite les clients équitablement et use de conditions saines ; l’aide ne garantit pas le profit.',
  action: 'Accepte une offre d’aide au lieu de tout faire seul.'
},
52: {
  tone: 'careful',
  bottomLine: 'Comme attraper la lune dans l’eau, tu peux la voir mais pas la tenir de cette façon.',
  meaning: 'Ce que tu veux semble proche mais ne peut être atteint avec ton approche actuelle. Ne croye pas les rumeurs ni les conseils téméraires. Réfléchis calmement, et avec une aide appropriée, il peut exister une voie plus pratique.',
  Love: 'Cette poursuite risque de se terminer sur du vide. Accepter une rupture peut valoir mieux que d’y donner plus de ta vie.',
  Career: 'Si le même chemin reste hors de portée, arrête de suivre les rumeurs et cherche une voie plus concrète.',
  Wealth: 'Ne confonde pas une image attrayante avec un rendement réel. Protège ton épargne et évite une affaire qui ne peut pas fonctionner.',
  action: 'Demande-toi : est-ce réel, ou seulement un reflet ? Cherche un fait concret.'
},
53: {
  tone: 'good',
  bottomLine: 'La frustration se change en réussite. Quand la porte s’ouvre, franchis-la avec courage.',
  meaning: 'Un revers peut devenir précisément ce qui te rend plus courageux et plus fort. Quand une vraie ouverture apparaît, affronte-la directement. Ne laisse pas la difficulté passée décider de ton avenir.',
  Love: 'Une déception précoce ne définit pas la relation. Parle-en honnêtement et vois si tu peux tous deux en ressortir plus forts.',
  Career: 'Traite un obstacle comme un entraînement. Si ta voie reste saine, continue avec courage et une meilleure méthode.',
  Wealth: 'Les temps difficiles peuvent apporter des occasions, mais des prix bas ne garantissent pas un gain. Fais tes recherches et fixe des limites.',
  action: 'Pense à un revers et note ce qu’il t’a appris.'
},
54: {
  tone: 'careful',
  bottomLine: 'Un trésor en rêve disparaît au réveil. Ce chemin ne t’y mènera pas ; essaye-en un autre.',
  meaning: 'Le résultat que tu veux semble proche, mais il ne peut être atteint de cette façon. Ne te sacrifie pas pour quelque chose qui ne fait que paraître beau. Cherche un autre chemin pratique.',
  Love: 'Détourne-toi d’une relation qui vit surtout dans l’espoir. Laisse de la place pour quelqu’un qui ressent vraiment la même chose.',
  Career: 'Change de direction si ta recherche d’emploi ne fonctionne pas. Un emploi stable peut mieux te convenir que porter seul toute une entreprise.',
  Wealth: 'Les promesses d’argent rapide peuvent s’évanouir. Trouve une autre voie, et n’achète pas de bien en supposant qu’il doit forcément rapporter.',
  action: 'Liste une voie alternative que tu n’as pas sérieusement envisagée.'
},
55: {
  tone: 'good',
  bottomLine: 'Un foyer béni et stable. Les racines familiales et de bonnes valeurs te soutiennent.',
  meaning: 'Ce tirage célèbre une famille chaleureuse et de bonnes valeurs transmises à travers les générations. Ton soutien vient de ces racines. Continue à vivre ces valeurs au lieu de prendre le confort pour acquis.',
  Love: 'Montre ton intérêt sans en faire trop. Écoute les conseils de la famille en planifiant un mariage, et sois patient lors de petites disputes.',
  Career: 'Appuye-toi sur de bonnes traditions, des relations de confiance, et le savoir déjà présent autour de toi.',
  Wealth: 'Utilise ton savoir et tes relations avec responsabilité, et partage ce que tu as. Le soutien familial aide, mais ce n’est pas une garantie.',
  action: 'Appele ou remercie un membre de la famille ou un aîné dont tu portes les valeurs.'
},
56: {
  tone: 'mixed',
  bottomLine: 'Un ruisseau étroit et rocailleux pour l’instant. Demande ton chemin, et le large fleuve calme est devant.',
  meaning: 'Tu pousses un bateau à travers un chenal étroit et dangereux. Ne reste pas coincé dans un chemin qui te coûte tant. Parle avec les personnes concernées, apprends des personnes expérimentées, et évite les raccourcis tentants.',
  Love: 'Demande la perspective de quelqu’un de sage et de confiance. Vérifie soigneusement une nouvelle relation et parle-en avec la famille avant de t’engager.',
  Career: 'Obtiens des conseils de personnes qui connaissent la route, surtout quand une offre paraît trop belle. Un plan solide vaut mieux que de forcer le passage.',
  Wealth: 'Étudie le marché, demande à des personnes qualifiées, et ne laisse pas les bonnes affaires ou les gains rapides t’entraîner sur un chemin coûteux.',
  action: 'Demande à une personne expérimentée : « Si tu étais moi, que ferais-tu ? »'
},
57: {
  tone: 'good',
  bottomLine: 'Le soutien t’entoure. Ignore les ragots et fais confiance à ce que l’expérience t’a appris.',
  meaning: 'Comme un enfant qui court vers sa mère, tu as des personnes fiables à tes côtés. Laisse les rumeurs te dépasser comme le vent. Apprécie la vie stable que tu as et accepte l’aide de la famille, des amis ou d’un mentor.',
  Love: 'La chaleur et la familiarité soutiennent la relation. Ne fais pas une montagne de chaque remarque ou rumeur ; les mots gentils réparent les petites disputes.',
  Career: 'Un contact serviable ou un patron bienveillant peuvent te soutenir. Garde ton propre jugement au lieu de suivre les rumeurs de bureau.',
  Wealth: 'Contente-toi d’un revenu stable et suffisant, et ne dépense ni ne commerce sur la base de rumeurs.',
  action: 'Ignore complètement un ragot cette semaine.'
},
58: {
  tone: 'mixed',
  bottomLine: 'Reste sur le chemin que tu connais. Un conseil honnête vaut plus que quelque chose de brillant ailleurs.',
  meaning: 'Choisis la vraie substance plutôt que l’apparence. Écoute les conseils honnêtes même quand ils sont inconfortables, résiste à la flatterie, et continue à travailler sur ce qui a déjà fait ses preuves. Grandis en améliorant ce que tu sais.',
  Love: 'Juge un partenaire par sa loyauté, sa bonté et son honnêteté, pas par son statut ou son argent.',
  Career: 'Le chemin familier est favorisé. Utilise de bons conseils et ne change pas simplement parce qu’ailleurs semble impressionnant.',
  Wealth: 'Sois prudent, suis des règles saines, et n’abandonne pas un plan éprouvé pour une promesse plus séduisante.',
  action: 'Au lieu de commencer quelque chose de nouveau, améliore une chose que tu fais déjà.'
},
59: {
  tone: 'careful',
  bottomLine: 'Se cacher ne fera pas disparaître le problème. Assume ta part et répare-la.',
  meaning: 'En grimpant à une tour pour te cacher, tu trouves des épines tout autour. Fuir les conséquences ne les fait pas disparaître. Assume ce qui t’appartient, corrige-le, réduis tes risques, et agis honnêtement.',
  Love: 'Pas un bon moment pour forcer une union. Après une rupture, réfléchis sur toi-même au lieu de poursuivre à nouveau.',
  Career: 'Une recherche d’emploi difficile ou une activité ont besoin de correction et de retenue. Si les pertes continuent, se retirer peut faire moins mal.',
  Wealth: 'Un avertissement de pertes existe. Évite de nouveaux risques, limite les dégâts dans une mauvaise vente, et ne compte pas sur la chance pour récupérer.',
  action: 'Affronte une chose que tu évites, et fais un petit pas pour la réparer.'
},
60: {
  tone: 'careful',
  bottomLine: 'Ta méthode actuelle ajoute de l’huile sur le feu. Arrête, calme-toi, et essaye le contraire.',
  meaning: 'Porter du bois pour éteindre un feu ne fait qu’empirer les choses. Ce que tu fais alimente peut-être le problème. Romps la boucle, apaise ton cœur, et demande-toi si une approche complètement différente marcherait mieux.',
  Love: 'Ne poursuis pas une relation juste pour échapper à la solitude ou pour faire pression sur quelqu’un de réticent. Plus de pression peut aggraver la blessure.',
  Career: 'Un esprit calme et une nouvelle méthode sont la clé. Ne réponds pas à de mauvais résultats par davantage de la même chose.',
  Wealth: 'Un fort désir de profit peut troubler le jugement. Fais une pause au lieu d’ajouter à une idée perdante.',
  action: 'Arrête de faire la chose qui empire la situation, même pour quelques jours.'
},
61: {
  tone: 'good',
  bottomLine: 'Joie et bonne compagnie. Sois ouvert et chaleureux, et de bonnes choses suivent.',
  meaning: 'Ce tirage est plein de chants, de rires et de célébration. Les bons résultats viennent de l’optimisme et d’une bonne conduite. Rencontre les gens ouvertement et avec bonté, et même un petit rôle contribue à l’ensemble.',
  Love: 'Sois chaleureux, reste en contact, et fais des invitations détendues. Un lien existant peut être prêt pour l’engagement si tes vies s’accordent vraiment.',
  Career: 'Présente-toi bien et traite clients et collègues avec respect. Le bon service fait partie du résultat.',
  Wealth: 'Une attitude amicale aide en affaires et en négociation, mais l’optimisme ne remplace pas la vérification des détails.',
  action: 'Invite quelqu’un à partager un moment simple et heureux avec toi cette semaine.'
},
62: {
  tone: 'mixed',
  bottomLine: 'Le danger peut apparaître, mais il ne deviendra pas un désastre. Un aide te guidera.',
  meaning: 'Quand les ennuis se présentent, reste stable au lieu d’agir précipitamment. Un mentor, un aide, ou une pratique spirituelle peuvent t’aider à trouver une voie plus sûre et un nouveau départ.',
  Love: 'Attends que l’obstacle actuel passe, et reste ouvert à une présentation digne de confiance ou à quelqu’un qui peut aider les deux côtés.',
  Career: 'Garde ta position en cherchant un guide capable ou une recommandation. Une activité difficile peut avoir besoin de temps et d’aide extérieure.',
  Wealth: 'Si l’argent est bloqué ou l’activité tendue, obtiens une aide qualifiée avant d’agir. L’aide améliore les choix mais n’est pas une garantie.',
  action: 'Reste calme aujourd’hui, et contacte une personne qui pourrait te guider.'
},
63: {
  tone: 'mixed',
  bottomLine: 'Arrête de chercher dans la mer une vieille aiguille perdue. Garde ton énergie pour la route à venir.',
  meaning: 'Une petite chose perdue il y a longtemps occupe encore ton temps et ton cœur. Même si tu la retrouvais, cela coûterait plus que sa valeur. Laisse tomber là où tu le peux, et mets ton énergie dans le chemin plus large.',
  Love: 'Ne laisse pas un petit problème cacher toute la relation. Après une rupture, demande-toi si se remettre ensemble vaut le coût émotionnel.',
  Career: 'Reste sur ton chemin principal malgré de petits revers. Se battre pour un titre mineur peut coûter plus que ce que cela rapporte.',
  Wealth: 'Ne coure pas après une vieille perte juste parce qu’elle te dérange encore. Compare l’effort et le risque avec le gain réel disponible.',
  action: 'Nomme une vieille perte que tu poursuis encore, et décide de la laisser aller.'
},
64: {
  tone: 'careful',
  bottomLine: 'Un filet caché peut être autour de toi. Vérifie soigneusement avant de t’engager à quoi que ce soit.',
  meaning: 'Comme un poisson qui nage librement tandis que des filets se referment, une bonne situation peut cacher un piège. La prévention est essentielle : examine de près les engagements tôt, car en sortir plus tard est très difficile.',
  Love: 'Évite une relation qui te piège. Si tu as échappé à une relation douloureuse, n’y retourne pas sans preuve claire de changement.',
  Career: 'Vérifie les emplois et affaires pour des conditions cachées avant de dire oui. Un déménagement prestigieux peut encore devenir une cage.',
  Wealth: 'Évite les investissements ou biens qui pourraient bloquer ton argent. Sache comment t’en sortir avant d’y entrer.',
  action: 'Avant de signer ou d’accepter quoi que ce soit, demande-toi : comment en sortir si cela tourne mal ?'
},
65: {
  tone: 'careful',
  bottomLine: 'Le soulagement rapide maintenant peut cacher une nouvelle blessure. Ne régle pas un problème en en créant un autre.',
  meaning: 'Ce qui semble être du bonheur maintenant peut ne pas être réel ou durable. Se couper la chair pour réparer un trou ne fait qu’une nouvelle blessure. Arrête de rapiécer, sache quand t’arrêter, et attends un meilleur moment.',
  Love: 'Un nouveau partenaire ou une vieille flamme peuvent sembler guérir la solitude mais garder le vrai problème. Regarde au-delà du premier soulagement.',
  Career: 'Un emploi ou une promotion excitants peuvent avoir des coûts cachés. Compte le prix total avant de quitter une position sûre.',
  Wealth: 'Un gain apparent peut cacher une perte. Recule, vérifie soigneusement un bien, et ne déplace pas d’argent juste pour couvrir un autre trou.',
  action: 'Avant de réparer un problème, demande-toi : cette solution va-t-elle en créer un nouveau ?'
},
66: {
  tone: 'careful',
  bottomLine: 'Beaucoup de difficultés à la fois. Reste immobile, protège l’essentiel, et laisse passer cela.',
  meaning: 'Plusieurs conditions difficiles sont arrivées ensemble, laissant peu de marge de manœuvre. Ne prends pas plus de risques. Reste calme, respecte tes limites, protège l’essentiel, et laisse passer cette période difficile. Cela aussi passera.',
  Love: 'Les conditions sont mauvaises pour une nouvelle relation ou une relation existante. Si une rupture est déjà en cours, il est peut-être temps de lâcher prise.',
  Career: 'Ta préparation et le marché doivent tous deux s’améliorer. Ne force pas un emploi, une promotion ou un changement maintenant.',
  Wealth: 'N’attends pas de profit maintenant. Évite les nouveaux investissements ou l’immobilier, et garde une activité en difficulté en mode sûr.',
  action: 'Fais une courte liste de ce qui compte vraiment, et protège seulement cela pour l’instant.'
},
67: {
  tone: 'good',
  bottomLine: 'Un cœur juste et honnête apporte une stabilité durable. Tu es sur un terrain solide.',
  meaning: 'Comme une balance parfaitement équilibrée, ton honnêteté et ton équité sont ta force. Le succès vient d’un travail stable et discret et d’un approfondissement dans un domaine, pas de la précipitation ou des belles paroles.',
  Love: 'Le dévouement stable et l’affinité naturelle comptent plus que l’apparence. Un lien de longue date peut être prêt à s’approfondir.',
  Career: 'Travaille de manière pratique, approfondis un domaine, et laisse un service honnête bâtir la reconnaissance avec le temps.',
  Wealth: 'Pense à long terme seulement avec ce que tu comprends. Une activité stable et ciblée peut apporter des rendements progressifs.',
  action: 'Choisis un domaine à approfondir, au lieu de te disperser.'
},
68: {
  tone: "good",
  bottomLine: "Un signe heureux et béni. Le bien que tu as fait revient à ton foyer.",
  meaning: "Comme des fleurs de printemps qui s’ouvrent d’elles-mêmes, les choses s’alignent pour toi. Ta bonté a bâti une réserve de bonne volonté, qui revient maintenant sous forme de soutien, de bonnes nouvelles et de jours plus faciles.",
  Love: "Un moment chaleureux pour l’amour et la famille. Si tu penses à l’engagement, ce tirage te sourit.",
  Career: "Des personnes qui peuvent t’aider sont proches. Dis oui à l’opportunité devant toi.",
  Wealth: "Les affaires d’argent semblent stables et bonnes. Sois juste dans tes transactions et la chance reste.",
  action: "Fais une chose généreuse pour quelqu’un à la maison cette semaine."
},
69: {
  tone: "mixed",
  bottomLine: "Pas maintenant, mais plus tard. Comme un prunier en hiver, tu fleuriras à nouveau.",
  meaning: "Les choses semblent nues et froides en ce moment, mais tu n’es pas brisé. Quand la saison change, tu peux revenir plus fort qu’avant, même en premier de la file.",
  Love: "Une seconde chance en amour est possible. Donne-lui du temps au lieu de la forcer.",
  Career: "Reste stable pendant la saison lente. Ton moment vient après l’attente.",
  Wealth: "Garde ce que tu as. Un meilleur moment financier vient un peu plus tard.",
  action: "Fais aujourd’hui une petite chose qui te garde fort pour le printemps."
},
70: {
  tone: "careful",
  bottomLine: "Ralentis. Courir dans toutes les directions t’épuise pour peu de retour.",
  meaning: "Tu as été occupé comme une abeille, allant ici et là, mais la saison a changé. Faire la même chose plus fort n’aidera pas. Repose-toi, regarde autour de toi, et choisis une voie plus calme.",
  Love: "Une relation bâtie sur la poursuite pourrait ne pas durer. Cherche quelqu’un ou quelque chose de stable.",
  Career: "Trop de directions à la fois. Concentre-toi sur une seule chose et laisse le reste pour l’instant.",
  Wealth: "Évite les nouvelles dépenses ou les affaires risquées. Garde ton argent en sécurité.",
  action: "Raye une tâche inutile de ta liste et laisse-la non faite."
},
71: {
  tone: "mixed",
  bottomLine: "Une seconde chance est possible, mais deux chemins à la fois peuvent causer des ennuis. Choisis avec soin.",
  meaning: "Les choses peuvent revenir une deuxième fois, un deuxième amour, un deuxième essai. Cela peut être bon, mais garder deux choix à la fois peut créer de la confusion ou des disputes. Ralentis et choisis avec un cœur clair.",
  Love: "Des retrouvailles ou un second amour peuvent arriver. Sois honnête sur ce qui s’est passé avant.",
  Career: "Tu as peut-être deux options. Évite les drames et choisis-en une clairement.",
  Wealth: "L’argent demande un effort supplémentaire. Lis chaque accord et ne double pas ton risque.",
  action: "Note les deux choix devant toi et ce que chacun coûte vraiment."
},
72: {
  tone: "careful",
  bottomLine: "Prudence. Quelque chose de doux est devant toi, mais cela peut piquer.",
  meaning: "Ce que tu veux a un coût que tu ne vois peut-être pas encore. Un chemin qui semble facile pourrait se révéler épineux. Prends ton temps, regarde de près, et ne force pas les choses.",
  Love: "Des débuts doux peuvent cacher de la peine. Apprends à mieux connaître quelqu’un avant d’aller plus loin.",
  Career: "Un raccourci qui semble facile peut être un piège. Vérifie les détails avant de t’engager.",
  Wealth: "L’argent tentant peut porter un risque caché. Lis les petites lignes et ne te précipite pas.",
  action: "Avant de dire oui à quelque chose d’important cette semaine, dorme dessus une nuit."
},
73: {
  tone: "good",
  bottomLine: "Un tournant. Comme le tonnerre de printemps, quelque chose te réveille pour t’élever.",
  meaning: "Après une longue période calme, les choses commencent à bouger. C’est ton moment pour sortir de la boue et changer. Un matin peut tout changer.",
  Love: "L’amour peut se réveiller ou commencer avec une énergie nouvelle. Laisse quelqu’un voir le vrai toi.",
  Career: "Une percée est proche. Prépare-toi pour pouvoir bouger quand elle s’ouvrira.",
  Wealth: "La chance financière s’améliore. De bons partenaires ou soutiens peuvent apparaître.",
  action: "Fais le premier pas vers quelque chose que tu attendais de commencer."
},
74: {
  tone: "careful",
  bottomLine: "Un sentiment de piège. Ne lutte pas plus fort ; reste calme et évite de nouveaux engagements.",
  meaning: "Tu peux te sentir coincé, comme un oiseau en cage avec chaque direction bloquée. Lutter maintenant ne fera que t’épuiser. Protège-toi, évite de nouvelles promesses, et attends que la situation change.",
  Love: "Ce n’est pas un bon moment pour s’engager. Protège ton cœur.",
  Career: "Beaucoup de portes semblent fermées. Tiens ta position et ne commence rien de nouveau.",
  Wealth: "Risque de perte. Évite les nouveaux investissements, les emprunts et les prêts d’argent.",
  action: "Dis à une personne de confiance à quel point tu te sens coincé."
},
75: {
  tone: "mixed",
  bottomLine: "Une route effrayante, mais tu peux la traverser. Sois prudent et reste en sécurité.",
  meaning: "Tu peux avoir l’impression de traverser une montagne en portant un tigre dans tes bras. C’est effrayant, mais ce tirage dit que les choses peuvent mieux se terminer que tu ne le crains, tant que tu restes prudent.",
  Love: "L’amour peut sembler instable. Va lentement et prends soin de ton propre cœur.",
  Career: "Une période difficile au travail peut bien se terminer. Sois prudent et patient.",
  Wealth: "Sois prudent avec l’argent. Évite tout ce dont tu n’es pas sûr.",
  action: "Fais un choix cette semaine qui te met plus en sécurité, même s’il est plus lent."
},
76: {
  tone: "mixed",
  bottomLine: "Attends et prépare-toi. Ton grand bond arrive, mais pas encore.",
  meaning: "Tu es comme un poisson attendant dans un bassin profond. Le moment n’est pas encore venu, mais quand il viendra, tu pourras monter rapidement. Ne te précipite pas ; continue simplement à te préparer.",
  Love: "L’amour peut arriver plus tard. Reste ouvert et patient.",
  Career: "Continue à travailler tranquillement. Ton moment peut arriver soudainement.",
  Wealth: "L’argent croît lentement. Tiens bon pour l’instant.",
  action: "Passe 20 minutes aujourd’hui à améliorer une compétence."
},
77: {
  tone: "mixed",
  bottomLine: "Une partie de tout cela est encore un rêve. Ne parie pas sur ce que tu ne peux pas encore voir.",
  meaning: "Ce que tu espères n’est peut-être pas encore réel. Les plans qui semblent géniaux mais lointains sont difficiles à croire. Trouve quelqu’un de sage pour te montrer le chemin, et tu te sentires bien plus clair.",
  Love: "Méfie-toi d’un amour qui vit surtout dans ton imagination. Cherche ce qui est réel.",
  Career: "De grandes promesses peuvent ne pas tenir. Demande conseil à quelqu’un de confiance.",
  Wealth: "Ne compte pas sur de l’argent que tu n’as pas encore en main.",
  action: "Demande à une personne expérimentée un conseil honnête sur ton projet."
},
78: {
  tone: "good",
  bottomLine: "Un très bon signe. Tes compétences et ton cœur stable peuvent te mener n’importe où.",
  meaning: "Comme de l’eau à la température idéale, tu es équilibré. Tes capacités sont assez fortes pour te porter. Les choses peuvent bien se passer maintenant.",
  Love: "Un amour calme et chaleureux est favorisé. Stable et gentil l’emporte sur intense.",
  Career: "Tes compétences sont ton atout. Utilise-les avec confiance.",
  Wealth: "L’argent circule bien quand tu utilises ce que tu sais faire.",
  action: "Utilise une de tes compétences pour aider quelqu’un ou gagner quelque chose cette semaine."
},
79: {
  tone: "mixed",
  bottomLine: "Tiens tes promesses. N’oublie pas l’aide que tu as autrefois demandée.",
  meaning: "Peut-être as-tu demandé de l’aide un jour et l’ave reçue, mais ave oublié de remercier ou de tenir parole. Ce tirage dit que la gratitude et le suivi gardent ta chance stable.",
  Love: "Tiens ta parole en amour. Les petites promesses comptent.",
  Career: "Finis ce que tu as dit que tu ferais. Cela bâtit la confiance.",
  Wealth: "Reste modeste avec l’argent et évite les raccourcis.",
  action: "Tiens une promesse que tu repousses."
},
80: {
  tone: "good",
  bottomLine: "Un excellent signe. Continue ton travail honnête ; la reconnaissance arrive.",
  meaning: "Tu travailles peut-être tranquillement sur toi-même, et soudain on te remarque. Ton cœur honnête est ta force, et ta bonne réputation peut se répandre loin.",
  Love: "Un bon match est favorisé. L’honnêteté attire la bonne personne.",
  Career: "Quelqu’un peut remarquer ton travail. Continue avec intégrité.",
  Wealth: "L’argent va bien. Reste concentré au lieu de courir après tout.",
  action: "Termine un travail dont tu es fier et laisse-le être vu."
},
81: {
  tone: "good",
  bottomLine: "Dur d’abord, bon à la fin. Un vent favorable te ramène à la maison.",
  meaning: "Comme un voyageur rentrant chez lui à la fin de l’automne, une longue saison épuisante se termine. Le ciel aide maintenant, et tu peux revenir avec plus que ce à quoi tu te t’attendais.",
  Love: "Quelqu’un peut revenir, ou les choses peuvent s’apaiser après des moments difficiles.",
  Career: "Avance avec ton plan. Le succès peut venir tard, mais il vient.",
  Wealth: "Un bon retour peut venir plus tard. La patience paie.",
  action: "Remercie quelqu’un qui t’a aidé à traverser une saison difficile."
},
82: {
  tone: "mixed",
  bottomLine: "Cela paraît effrayant, mais tu ne seras pas détruit. Comme un lotus dans le feu, tu continues de grandir.",
  meaning: "Tu es peut-être au milieu de quelque chose de chaud et difficile. Ce tirage montre un lotus qui pousse en plein cœur des flammes. Cela paraît dangereux, mais finalement tu n’es pas vraiment blessé.",
  Love: "L’amour peut être tendu. Reste calme et protège ce qui est bon entre toi.",
  Career: "Le travail ressemble à de la pression et des ragots. Reste discret et continue.",
  Wealth: "L’argent demande un travail difficile. Évite les personnes risquées et les nouveaux paris.",
  action: "Nomme une chose en toi qui s’est renforcée grâce à cette période difficile."
},
83: {
  tone: "mixed",
  bottomLine: "Pas encore complet, mais en croissance. Attends, et cela deviendra entier.",
  meaning: "Comme un croissant de lune, les choses ne sont que partiellement là en ce moment. Ce n’est pas un échec. Donne-lui du temps, et cela peut devenir quelque chose d’entier et de brillant.",
  Love: "Une relation peut encore être en formation. Donne-lui du temps.",
  Career: "Pas le moment pour de grands mouvements. Attends encore un peu.",
  Wealth: "Garde l’argent stable et patient pour l’instant.",
  action: "Note ce qui fonctionne déjà, même si ce n’est pas terminé."
},
84: {
  tone: "careful",
  bottomLine: "Prudence. N’échange pas ta bonne réputation ou ton esprit clair contre un gain rapide.",
  meaning: "Ce tirage avertit que courir après la renommée, le plaisir ou des gains faciles peut te coûter ton intégrité. La bonne fortune peut se retourner si tu n’es pas prudent. Garde l’esprit clair et ne fais pas de grands mouvements maintenant.",
  Love: "Méfie-toi d’un amour qui trouble ton jugement. Ne te précipite pas.",
  Career: "N’échange pas tes valeurs contre un titre. Évite les grands changements d’emploi maintenant.",
  Wealth: "Évite le jeu, la spéculation et les gros achats.",
  action: "Avant une grande décision cette semaine, demande-toi si tu en serais fier dans un an."
},
85: {
  tone: "mixed",
  bottomLine: "Tardif, mais bon. Le brouillard se lève, et l’aide est en route.",
  meaning: "Les choses peuvent arriver plus tard que tu ne l’espérais, mais elles peuvent encore fleurir. Les nuages se dissipent, et quelqu’un peut t’aider à franchir la prochaine étape.",
  Love: "L’amour peut venir plus tard. Garde ton cœur ouvert.",
  Career: "Continue à travailler avec constance. Un mentor peut t’élever.",
  Wealth: "L’argent demande de l’effort et peut arriver plus tard que prévu.",
  action: "Demande de l’aide à quelqu’un un peu plus avancé que toi."
},
86: {
  tone: "good",
  bottomLine: "Un des meilleurs signes. Le succès peut arriver comme un coup de tonnerre.",
  meaning: "Le printemps est arrivé pour toi. De bonnes choses viennent de loin, et un grand bond en avant est possible. Avance avec confiance.",
  Love: "Un excellent moment pour l’amour et l’engagement.",
  Career: "Un grand pas en avant est possible. Va pour l’examen, le rôle ou la promotion.",
  Wealth: "La chance financière est forte. Lis tout de même les détails.",
  action: "Postule pour, demande, ou commence la grande chose dont tu rêvais."
},
87: {
  tone: "mixed",
  bottomLine: "Une montée difficile, mais tu es protégé. Continue prudemment.",
  meaning: "Tu peux avoir l’impression d’être à mi-chemin d’une colline raide avec le soleil qui se couche. Ce n’est pas facile, mais tu es encore en sécurité. Avec un effort constant, tu peux trouver quelque chose de précieux.",
  Love: "L’amour a des accrocs. Sois patient.",
  Career: "Le travail est épuisant. Continue prudemment ; l’aide est proche.",
  Wealth: "L’argent demande des efforts. Va lentement et prudemment.",
  action: "Fais un pas prudent en avant aujourd’hui, pas un grand bond."
},
88: {
  tone: "mixed",
  bottomLine: "Une fausse alerte. Ce qui t’effraie peut être moins dangereux qu’il n’y paraît.",
  meaning: "Comme un tigre de bois à la porte, quelque chose paraît effrayant mais peut ne pas pouvoir te blesser. Ton inquiétude pourrait être plus grande que le vrai problème. Respire, et regarde à nouveau.",
  Love: "L’inquiétude peut nuire plus que la réalité. Parle-en ensemble.",
  Career: "Une situation effrayante au travail peut être surtout du bruit. Reste calme.",
  Wealth: "Ne laisse pas la peur précipiter tes choix financiers.",
  action: "Note ta plus grande peur, puis note ce qui est vraiment vrai à ce sujet."
},
89: {
  tone: "good",
  bottomLine: "Un signe chanceux. Il y a un trésor dans ta situation qui attend d’être trouvé.",
  meaning: "Comme un jade caché dans la roche, quelque chose de précieux est juste là, simplement pas encore visible. Avec l’aide de la bonne personne, cela sort, et la joie suit.",
  Love: "Un bon match peut être plus proche que tu ne le penses.",
  Career: "Accepte les conseils. Quelqu’un peut t’aider à briller.",
  Wealth: "L’argent semble bon, surtout avec de sages conseils.",
  action: "Demande à quelqu’un de confiance quelles forces il voit en toi."
},
90: {
  tone: "good",
  bottomLine: "De bonnes nouvelles arrivent, et des aides attendent sur la route devant.",
  meaning: "Quelque chose de bon peut arriver soudainement. Tu n’es pas seul sur la route. Des gens devant te sont prêts à t’aider à avancer.",
  Love: "De bonnes nouvelles en amour peuvent arriver. Avance.",
  Career: "Le succès est favorisé. Continue ; l’aide est devant.",
  Wealth: "La chance financière est forte. Gère les détails avec soin.",
  action: "Dis oui à une opportunité qui se présente cette semaine."
},
91: {
  tone: "good",
  bottomLine: "Un très bon signe. Tes inquiétudes s’apaisent, et une large route s’ouvre devant toi.",
  meaning: "Les inquiétudes que tu portais se lèvent. La route devant est aussi large que le ciel. Tout ce que tu fais avec un cœur honnête peut bien se passer.",
  Love: "Un moment heureux et ouvert pour l’amour.",
  Career: "La voie est claire. Avance.",
  Wealth: "L’argent et les gains sont favorisés.",
  action: "Fais un pas audacieux et honnête vers ce que tu veux."
},
92: {
  tone: "good",
  bottomLine: "Un excellent signe. Des années d’efforts constants sont sur le point de porter leurs fruits.",
  meaning: "Tout ce que tu as appris et bâti pendant des années est maintenant prêt à porter ses fruits. Le succès peut venir plus facilement que tu ne l’attends.",
  Love: "Un bon moment pour s’engager ou fonder une famille.",
  Career: "Ton long effort porte ses fruits. Va pour ton objectif personnel.",
  Wealth: "Un travail stable et honnête apporte de bons résultats financiers.",
  action: "Célèbre une chose que tu as bâtie lentement avec le temps."
},
93: {
  tone: "mixed",
  bottomLine: "Une période difficile. Tu peux te sentir petit maintenant, mais tu te relèveres.",
  meaning: "Comme un phénix trempé par la pluie, tu es peut-être ignoré ou malmené en ce moment. Cela passera. Ne gaspille pas d’énergie sur chaque bataille. Quand les nuages se dissiperont, tu brilleras à nouveau.",
  Love: "L’amour peut être retardé. Ne poursuis pas ; sois patient.",
  Career: "D’autres peuvent avancer injustement pour l’instant. Reste stable.",
  Wealth: "Tiens bon avec l’argent et attends.",
  action: "Laisse tomber une petite dispute cette semaine pour protéger ton énergie."
},
94: {
  tone: "careful",
  bottomLine: "Reste calme et ne te laisse pas entraîner dans les drames. Partage ton cœur seulement avec de vrais amis.",
  meaning: "Ce n’est pas le moment de se disputer ou d’agir contre son caractère. De petites erreurs pourraient se transformer en grandes querelles. Garde une routine calme et stable, et réserve ton cœur à ceux qui te comprennent vraiment.",
  Love: "Cherche quelqu’un qui te comprend vraiment. Ne précipite pas les choses.",
  Career: "Reste hors des ragots et des drames de bureau.",
  Wealth: "Sois prudent avec l’argent et attends avant de conclure des affaires.",
  action: "Passe du temps avec un ami qui te comprend vraiment."
},
95: {
  tone: "mixed",
  bottomLine: "Garde ton ambition. Le travail acharné maintenant apporte de bonnes nouvelles plus tard.",
  meaning: "C’est un moment pour t’engager envers ce que tu veux. Ne laisse pas le coût t’effrayer. Continue à travailler, et de bonnes nouvelles peuvent arriver comme le chant d’un coq au lever du soleil.",
  Love: "L’engagement peut prendre un peu de temps, mais il peut venir.",
  Career: "N’abandonne pas parce que c’est difficile. Ton effort compte.",
  Wealth: "L’argent vient avec un travail constant. Sois patient.",
  action: "Renoue avec un objectif et fais une tâche pour lui aujourd’hui."
},
96: {
  tone: "good",
  bottomLine: "Un signe béni. Continue à faire le bien, et le ciel te le rend.",
  meaning: "Comme une pagode brillante, le bien dans ta vie est visible aux autres. Garde un cœur bon et fais le bien, et les bénédictions continueront de venir.",
  Love: "Un moment chaleureux et béni pour l’amour.",
  Career: "Ta bonne réputation brille. Continue à agir avec intégrité.",
  Wealth: "L’argent honnête est favorisé.",
  action: "Fais une bonne action aujourd’hui sans le dire à personne."
},
97: {
  tone: "careful",
  bottomLine: "Prudence. Ce que tu vois est comme une chandelle dans le vent : fragile et difficile à tenir.",
  meaning: "Certains plans paraissent beaux mais peuvent ne pas être solides, comme des fleurs dans un miroir. Les choses pourraient vaciller et s’éteindre. Tiens-toi à ce qui est réel, et ne poursuis pas de grands rêves maintenant.",
  Love: "L’amour peut être plus illusion que réalité. Regarde de près.",
  Career: "Les grands plans peuvent être fragiles. Fais de petits pas solides.",
  Wealth: "Ne coure pas après un argent qui pourrait ne pas être réel.",
  action: "Choisis un petit pas réel et termine-le au lieu de planifier la vue d’ensemble."
},
98: {
  tone: "careful",
  bottomLine: "Attends. Bouger maintenant pourrait te mener dans un filet.",
  meaning: "C’est un moment pour ralentir et attendre. Se précipiter en avant pourrait être comme un oiseau volant dans un filet. Ne laisse pas l’inquiétude te pousser à agir. L’aide viendra plus tard.",
  Love: "Ne te précipite pas dans l’amour maintenant.",
  Career: "Évite les nouveaux mouvements et reste loin des fauteurs de troubles.",
  Wealth: "Évite les investissements et les grosses dépenses.",
  action: "Reporte une décision que tu te sens poussé à prendre."
},
99: {
  tone: "careful",
  bottomLine: "Un signe difficile. Ne fonce pas en avant. Protège ce que tu as et sois doux.",
  meaning: "Ce tirage parle d’une saison difficile. Se précipiter en avant maintenant pourrait aggraver les choses. Ralentis, protège ce qui compte, évite les disputes, et fais le bien en attendant que cela passe.",
  Love: "L’amour peut être tendu. Sois doux et évite les disputes.",
  Career: "Ne précipite aucune décision professionnelle. Protège ta position.",
  Wealth: "Risque élevé de perte. Évite les investissements et les emprunts.",
  action: "Protège une chose importante aujourd’hui, et laisse tomber une dispute."
},
100: {
  tone: "careful",
  bottomLine: "Le dernier message : reste stable, ignore les voix confuses, et attends le bon moment.",
  meaning: "C’est le centième tirage, et son message est simple : tu en as assez entendu. Ne laisse pas les discours confus te déstabiliser. Tiens-toi à ce que tu sais et attends un meilleur moment.",
  Love: "Ne force pas l’amour maintenant. Tiens bon.",
  Career: "Évite les grands changements. Reste où tu es pour l’instant.",
  Wealth: "Évite les nouvelles affaires et protège ton épargne.",
  action: "Coupe le bruit pour une journée et écoute ton propre cœur."
}
};
