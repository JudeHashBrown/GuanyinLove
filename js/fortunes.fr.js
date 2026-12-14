/**
 * Collection source de l’Oracle de Guanyin (version française).
 *
 * Traduction française indépendante, basée sur les 100 tirages du
 * temple Wujia Longcheng :
 * https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=list
 *
 * Cette version comprend les 100 tirages.
 */
'use strict';

const FORTUNES_DB = [
{
  id: 1,
  title: "Lot 1",
  poem: "Le ciel s’ouvre et la terre se déploie, formant un lien heureux ;\nLe jour et l’heure sont propices, et tout est accompli.\nTirer ce lot n’est pas un hasard anodin ;\nLes personnes loyales et droites sont appelées par le souverain.",
  meaning: "L’image est celle de Pangu ouvrant le ciel et la terre pour la première fois. Ce tirage considère toutes les affaires comme favorables.",
  explanation: "Le signe arrive vite. Si l’année n’a pas encore atteint sa saison, le pinceau de Guanyin donne un avertissement par avance.",
  interpretation: "Les conditions sont décrites comme exceptionnellement bien alignées pour un nouveau départ. Le talent associé à la loyauté et à l’intégrité peut attirer la reconnaissance, le soutien et un rôle de premier plan.",
  advice: {
    Love: "Ce tirage favorise une relation qui approche ou qui est déjà partagée ; une démarche claire et sincère peut aider une relation à avancer vers un engagement.",
    Career: "C’est une période présentée comme propice pour postuler, bâtir ou chercher à progresser, à condition que tes compétences et ta conduite soient à la hauteur de l’opportunité.",
    Wealth: "L’investissement, le commerce et les transactions immobilières sont montrés sous un jour favorable, mais vérifie les conditions plutôt que de prendre le signe pour une garantie."
  },
  reflection: "Quelle opportunité est prête pour un premier pas sincère ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250099082"
},
{
  id: 2,
  title: "Lot 2",
  poem: "La baleine, pas encore transformée, reste dans le fleuve ;\nIl ne lui est pas encore permis de s’élever des flots bleus.\nUn jour sa forme deviendra magnifique ;\nAlors un seul bond la portera à travers la Porte de Yu.",
  meaning: "L’image est celle d’une baleine pas encore transformée. Avancer ou reculer doit attendre le bon moment.",
  explanation: "Endure ce qui peut être enduré et sois patient. Attends que le moment vienne ; la réussite reste possible.",
  interpretation: "L’affaire n’est pas mûre pour l’instant, mais son potentiel est décrit comme important une fois que la croissance et le moment nécessaires seront là. Attendre ici signifie renforcer les conditions encore incomplètes.",
  advice: {
    Love: "Ne presse pas une personne qui n’est pas intéressée, et ne précipite ni un mariage ni une réconciliation ; laisse le temps aux sentiments et aux circonstances de mûrir.",
    Career: "Un poste, une promotion, un examen ou un projet peut être prématuré ; développe tes compétences, ton expérience et ta force avant de retenter ta chance.",
    Wealth: "Ce tirage conseille d’attendre la fin d’un marché faible et d’améliorer l’activité ou le bien sous-jacent avant d’en espérer un rendement."
  },
  reflection: "Quelle condition manquante peux-tu renforcer pendant que tu attends ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250098849"
},
{
  id: 3,
  title: "Lot 3",
  poem: "À travers le vent et la pluie tu vas et revene,\nPeinant sans repos comme une hirondelle.\nElle transporte la boue et bâtit son nid,\nMais finalement le nid retombe en boue.",
  meaning: "L’image est celle d’avancer à travers le vent et la pluie. Les affaires consument la pensée et l’effort.",
  explanation: "Mille plans sont tentés de l’aube au crépuscule, et pourtant personne ne s’attend à ce que l’affaire se termine sans résultat.",
  interpretation: "Le nid de boue de l’hirondelle dépeint un travail qui finit toujours par revenir à son point de départ. Un effort répété sous la même forme a peu de chances de produire un gain durable.",
  advice: {
    Love: "Éloigne-toi d’une poursuite à sens unique ou de tentatives répétées pour raviver un lien qui ne répond pas, et laisse de la place à une vie plus calme ou à une nouvelle rencontre.",
    Career: "Si chercher ou bâtir n’a rien donné, améliore la compétence ou la méthode de base plutôt que d’ajouter simplement plus d’efforts.",
    Wealth: "Ce tirage n’anticipe guère de gain net et met particulièrement en garde contre l’emprunt, car la dette et les intérêts pourraient engloutir tout rendement."
  },
  reflection: "Quel effort répété ne fait que te ramener au même point ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250097857"
},
{
  id: 4,
  title: "Lot 4",
  poem: "Le miroir orné de fleurs, brisé, redevient entier ;\nUne femme cherche un mari à nouveau, et un homme se remarie.\nDès lors le foyer se renouvelle,\nAvec davantage de bénédiction, de rang, d’enfants et de descendance.",
  meaning: "L’image est celle d’un miroir brisé redevenu entier. L’accomplissement est de bon augure.",
  explanation: "Lave le sable pour en tirer l’or, et chevauche le dragon et le tigre. Bien que cela coûte des efforts, il y a une récompense à l’intérieur.",
  interpretation: "Ce qui a été perdu, séparé ou peu rentable est montré comme capable de se rétablir. Ce tirage relie à plusieurs reprises le meilleur résultat à une seconde tentative après une rupture ou un échec antérieur.",
  advice: {
    Love: "Une réconciliation ou un remariage sont possibles ; use d’empathie et d’une conduite plus stable pour que le lien restauré ne répète pas la première rupture.",
    Career: "Un revers n’a pas besoin d’être définitif, et un effort reconstruit peut mieux réussir ; poursuis tes obligations et tes relations tout en préparant ta prochaine tentative.",
    Wealth: "La source décrit une perte avant un gain et suggère que retarder une transaction immobilière peut être plus favorable que de la forcer maintenant."
  },
  reflection: "Qu’est-ce qui pourrait être reconstruit plus sagement après un premier revers ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250096654"
},
{
  id: 5,
  title: "Lot 5",
  poem: "Une houe fend la terre à la recherche d’une source ;\nUn effort diligent cherche à la trouver en premier.\nSans le vouloir, tu rencontres un véritable compagnon ;\nEnsemble tu joins tes mains et tu élèves vers le ciel bleu.",
  meaning: "L’image est celle de creuser pour trouver une source : les affaires sont difficiles d’abord, plus faciles ensuite.",
  explanation: "Ce que le cœur espère peut maintenant être recherché. Dans chaque projet, travaille à partir du sol sous tes pieds.",
  interpretation: "Un effort concret est nécessaire, mais une poursuite anxieuse ou forcée peut nuire au résultat souhaité. Une personne de cœur inattendue peut devenir un partenaire important, en amour comme au travail.",
  advice: {
    Love: "Ne force pas le moment ; une rencontre fortuite peut être plus fructueuse, tandis qu’un lien existant devrait se développer patiemment et concrètement.",
    Career: "Travaille avec constance sans exiger un profit rapide, et valorise un partenaire compatible dont les objectifs et la conduite correspondent aux vôtres.",
    Wealth: "Garde la tête froide dans tes investissements, ton activité ou une vente ; la pression et la fixation sur un résultat immédiat peuvent être contre-productives."
  },
  reflection: "Où un effort constant aiderait-il plus qu’une poursuite pressante ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250095348"
},
{
  id: 6,
  title: "Lot 6",
  poem: "Se jeter du haut de la falaise pour nourrir oiseaux et lapins,\nSeule une véritable grande personne pourrait faire cela.\nUn tel don de soi est difficile à retrouver ;\nNulle part sous le ciel n’existe une autre personne pareille.",
  meaning: "L’image est celle de se donner pour nourrir les oiseaux et les lapins au pied de la falaise. Ce tirage considère le sacrifice de soi volontaire comme un signe favorable.",
  explanation: "Vis simplement et reste intègre. Attends un moment plus favorable, et exerce l’autorité avec prudence.",
  interpretation: "Le tirage fait l’éloge d’une rare volonté de se donner pour les autres. Il dit aussi que les temps difficiles révèlent une capacité exceptionnelle et montrent qui sont les vrais amis.",
  advice: {
    Love: "Offre un soutien concret, et juge un engagement durable après que la relation a traversé une véritable épreuve plutôt qu’après les seuls moments faciles.",
    Career: "Une période déprimée ou instable peut révéler des ouvertures, mais la source dit que la réussite dépend d’une capacité assez forte pour faire face à la crise.",
    Wealth: "Ce tirage favorise un jugement indépendant lorsque les marchés sont en détresse plutôt que de suivre une foule d’acheteurs ; la volatilité exige tout de même de la prudence."
  },
  reflection: "Que peux-tu réellement apporter quand les circonstances deviennent difficiles ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250094113"
},
{
  id: 7,
  title: "Lot 7",
  poem: "Se hâtant et peinant à travers danger après danger,\nSe traînant dans l’eau et la boue, puis traversant les montagnes.\nEnvisageant encore un autre lieu pour un usage différent,\nÀ travers mille villes et dix mille lieues, incapable de revenir.",
  meaning: "L’image est celle d’être embourbé dans la boue et l’eau. La note traditionnelle dit néanmoins qu’une conduite droite est très favorable.",
  explanation: "Avancer peut apporter quelque chose, mais reculer est difficile. Tiens-t’en à ce qui est établi et ne vise pas trop haut.",
  interpretation: "Ce tirage dépeint un voyage long et pénible où se déplacer coûte cher et où le retour est difficile. Il conseille des objectifs modestes et une réflexion prudente avant d’emprunter une autre voie.",
  advice: {
    Love: "Ne force pas un lien épuisant et ne te précipite pas vers quelqu’un d’autre après une séparation ; laisse la situation actuelle se stabiliser.",
    Career: "Des changements répétés ne créent pas forcément de stabilité ; bâtis dès le départ un travail solide et de la crédibilité avant d’envisager un autre changement.",
    Wealth: "La source met en garde contre le fait de prolonger une position faible par simple espoir ; si un gain prévu se présente, envisage de le prendre plutôt que de supposer qu’une longue attente s’améliorera."
  },
  reflection: "Quel fardeau rend chaque prochain kilomètre plus difficile ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250093292"
},
{
  id: 8,
  title: "Lot 8",
  poem: "D’anciens pins et cyprès ont été entretenus à travers des années froides ;\nPluie, neige, vent et gel n’ont pu les détruire.\nUn jour ils seront mis à grand usage,\nDevenant les poutres d’une réussite et d’un honneur.",
  meaning: "L’image est celle d’un bosquet florissant de pins et de cyprès. Une conduite droite est très favorable.",
  explanation: "Même en terrain plat on rencontre vent et gel. Les anciennes affinités suivent leur cours ; les champs et les vers à soie mûrissent, et le foyer prospère.",
  interpretation: "Les vieux arbres représentent un but qui demande des années de culture et des épreuves répétées. L’endurance est attendue avant que la capacité ne devienne apte à un usage plus grand.",
  advice: {
    Love: "Une relation en difficulté peut exiger une longue période de patience et de réparation avant que sa direction ne devienne claire.",
    Career: "Considère le travail comme un long apprentissage ; des épreuves répétées, de la pratique et une conduite saine sont le chemin décrit vers la distinction.",
    Wealth: "Ce tirage présente l’investissement, l’activité et l’immobilier comme des affaires à long terme, sans promesse de résultat rapide."
  },
  reflection: "Qu’es-tu prêt à cultiver sur plus d’une saison ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250092956"
},
{
  id: 9,
  title: "Lot 9",
  poem: "Tu as peiné pour demander ce qu’il y a dans mon cœur ;\nCette pensée est mieux exprimée clairement.\nLa terrasse spirituelle est claire comme un miroir,\nTout comme la lune limpide au centre du ciel.",
  meaning: "L’image est celle de la lune brillante au-dessus. La droiture est considérée comme très favorable.",
  explanation: "Garde le cœur droit ; la raison est ordonnée et la loi est vaste. Le ciel n’a aucune intention égoïste, alors ne tiens pas les conditions favorables pour acquises.",
  interpretation: "Ce tirage ramène la question vers un examen de conscience honnête. Une réponse claire commence par voir avec précision ses propres motifs, sa situation, ses capacités et ses responsabilités.",
  advice: {
    Love: "Évalue honnêtement ta préparation et ta compatibilité ; si une rupture impliquait ta propre faute, reconnais-la et excuse-toi avant de chercher à réparer.",
    Career: "Bâtis une véritable expertise et gère selon des principes sains, car la reconnaissance, la promotion ou la réussite dans la compétition sont ici liées à la compétence.",
    Wealth: "Choisis des actifs aux fondamentaux solides et suis des règles de marché légitimes plutôt que de te fier à des raccourcis."
  },
  reflection: "Que devient clair lorsque tu examines ta propre part sans excuse ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250091188"
},
{
  id: 10,
  title: "Lot 10",
  poem: "Un trésor inestimable est rangé dans le coffre,\nPourtant tu ne cherches que dans des lieux lointains.\nC’est comme porter une lampe pour chercher du feu ;\nMieux vaut tout ranger et épargner le labeur à ton cœur.",
  meaning: "L’image est celle de porter une lampe en cherchant du feu. Les affaires attendent la bonne occasion pour s’accomplir.",
  explanation: "Quand l’occasion se présente, que ne peut-on accomplir ? La promesse infinie du printemps semble présente devant tes yeux.",
  interpretation: "Le trésor recherché est décrit comme déjà présent chez toi ou en toi-même. Remarque et utilise ce qui est proche avant de t’épuiser dans une recherche extérieure.",
  advice: {
    Love: "Cherche parmi les personnes familières et dans ton entourage quotidien, et donne une chance équitable à une relation présente avant de chercher plus loin.",
    Career: "Développe les atouts de ton travail actuel et de ton environnement local plutôt que de supposer que la réussite doit se trouver ailleurs.",
    Wealth: "Si tu as déjà assez, ce tirage déconseille la spéculation inutile ; achète un bien immobilier pour un usage réel plutôt que pour simplement poursuivre le profit."
  },
  reflection: "Quelle ressource utile est déjà à portée de main ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250090418"
},
{
  id: 11,
  title: "Lot 11",
  poem: "Tu cherches une bonne affaire et la joie est extraordinaire ;\nAmis et proches s’affairent pour t’aider un temps.\nFinalement la bonne affaire s’accomplit,\nUn bienfaiteur te conduisant vers un lieu de bienfaiteurs.",
  meaning: "L’image est celle de recevoir une bénédiction à travers le malheur. Projets et entreprises sont considérés comme favorables.",
  explanation: "Un obstacle apparaît, et pourtant l’affaire se termine en sécurité. Dans les affaires pratiques, un bienfaiteur offre son soutien.",
  interpretation: "Un accident, une difficulté ou un changement peuvent créer un avantage de façon inattendue. Ce tirage met l’accent sur les présentations, les recommandations et l’aide opportune d’autres personnes.",
  advice: {
    Love: "Une rencontre peut survenir à travers un incident ou une présentation, et des amis ou de la famille peuvent aussi aider une poursuite amoureuse ou une réconciliation.",
    Career: "Une recommandation peut améliorer une recherche d’emploi, tandis que des conditions changeantes et des soutiens expérimentés peuvent aider un projet ou une progression.",
    Wealth: "Des conseils utiles peuvent améliorer un investissement, une activité ou une transaction immobilière, mais vérifie toi-même aussi bien le conseiller que la transaction."
  },
  reflection: "Qui peut offrir une aide éclairée face à l’obstacle devant toi ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250089158"
},
{
  id: 12,
  title: "Lot 12",
  poem: "Quand l’adversité atteint son extrême, la prospérité est due ;\nDès maintenant tu émerges de l’obscurité et de la poussière.\nSi une bonne nouvelle vient au temps du Tigre ou du Lapin,\nUne résolution ferme amènera l’harmonie dans les affaires.",
  meaning: "L’image est celle du malheur qui s’en va et de la bénédiction qui arrive. Les affaires sont difficiles d’abord, favorables ensuite.",
  explanation: "Le chanvre est travaillé en fil. Bien qu’il y ait pu avoir des larmes, vois l’affaire clairement ; la bénédiction peut naître de l’adversité.",
  interpretation: "Une longue impasse commence à se débloquer, surtout pendant la période du Tigre ou du Lapin, ou les deux premiers mois lunaires. La résolution demande encore une intention claire et des efforts continus.",
  advice: {
    Love: "La source favorise l’engagement après qu’un lien a survécu au conflit et s’est rétabli, plutôt qu’avant d’avoir été éprouvé.",
    Career: "Un emploi ou un projet peut traverser une phase de départ sombre ou difficile avant que les perspectives ne s’améliorent ; le début du printemps est désigné comme une période utile pour un effort renouvelé.",
    Wealth: "Les résultats passés ont pu être faibles, mais ce tirage pointe vers un tournant dans les deux premiers mois lunaires ; n’agis que lorsque les faits actuels soutiennent aussi le plan."
  },
  reflection: "Quelle intention ferme t’aidera à bien utiliser une période qui s’améliore ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250088638"
},
{
  id: 13,
  title: "Lot 13",
  poem: "Dès l’enfance, née dans une maison riche et honorée,\nTout ce qui se présente est riche et splendide.\nLe souverain accorde une bourse de poisson d’or en rang ;\nLa renommée à travers les quatre mers est source de fierté.",
  meaning: "L’image est celle du passage par la Porte du Dragon. Le changement est considéré comme très favorable.",
  explanation: "Un prisonnier rencontre le pardon, le malade rencontre un bon médecin, la Porte du Dragon s’ouvre, et un nom atteint la capitale impériale.",
  interpretation: "Un parcours qui s’est généralement bien déroulé peut rencontrer un goulot d’étranglement puis le franchir grâce à une aide compétente. Ce tirage dit que l’intégrité et une conduite honorable sont nécessaires pour qu’une reconnaissance croissante perdure.",
  advice: {
    Love: "Les perspectives sont favorables, mais la familiarité ne doit pas devenir négligence ; préserve le respect et des limites appropriées en réparant ou en approfondissant le lien.",
    Career: "Le travail peut s’arranger ou un obstacle être surmonté, permettant à une entreprise saine ou à un parcours de réussite de devenir plus largement connu.",
    Wealth: "La source dépeint des avoirs bloqués, un stock invendu ou une transaction immobilière au point mort redevenant mobiles ; considère cela comme une occasion d’évaluer, non comme un profit assuré."
  },
  reflection: "Comment peux-tu accueillir la reconnaissance sans relâcher tes exigences ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250087324"
},
{
  id: 14,
  title: "Lot 14",
  poem: "Comme une grue immortelle quittant sa cage,\nLibérée de toute contrainte, elle passe partout.\nNord, sud, est et ouest ne tiennent aucun obstacle ;\nTu peux t’élever directement vers le plus haut ciel.",
  meaning: "L’image est celle d’une grue immortelle quittant sa cage. Les affaires sont difficiles d’abord, favorables ensuite.",
  explanation: "Suis ton cœur sans anxiété ; la route est ouverte. Déplace-toi librement et à l’aise, comme un immortel.",
  interpretation: "La cage représente une période de difficulté ou de contrainte qui s’ouvre maintenant. Une fois libérée, une capacité auparavant cachée peut être utilisée plus pleinement et plus visiblement.",
  advice: {
    Love: "Poursuive une nouvelle relation harmonieuse ou un lien existant ; si un ancien lien ressemblait surtout à un enfermement, ce tirage favorise le mouvement vers une nouvelle possibilité.",
    Career: "Après une période difficile, tes capacités peuvent trouver de la place pour s’exprimer, ce qui en fait un moment constructif pour les présenter pleinement.",
    Wealth: "Un investissement, une activité ou une affaire immobilière contrainte est décrite comme s’améliorant, mais juge l’opportunité sur des preuves actuelles avant de te développer."
  },
  reflection: "Que devient possible quand une ancienne contrainte est levée ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250086597"
},
{
  id: 15,
  title: "Lot 15",
  poem: "Les moqueries d’autrui sont les plus difficiles à avaler ;\nSoudain danger et trouble atteignent la porte.\nL’œuf est brisé, le nid vide, nulle part où se loger ;\nTu dois profondément stabiliser et préserver ton cœur.",
  meaning: "L’image est celle d’un œuf brisé et d’un nid vide. Tiens-t’en à ce qui est établi et attends le bon moment.",
  explanation: "Si le ressentiment est encouru, quand peut-il être réparé ? Les bons conseils ne sont pas crus, et finalement l’esprit est épuisé.",
  interpretation: "Ce tirage avertit que les disputes, les insultes et le refus d’écouter les conseils peuvent transformer un petit problème en perte sérieuse. La retenue et un esprit stable sont plus sûrs que de répondre à la provocation.",
  advice: {
    Love: "Use de paroles bienveillantes, de bonne volonté et d’une conduite attentionnée ; ne laisse pas une dispute devenir la cause d’une rupture plus grande.",
    Career: "La compétition ou le conflit peuvent blesser tout le monde ; retire-toi d’un affrontement destructeur et attends plutôt que de l’aggraver.",
    Wealth: "N’entre pas sur une mauvaise nouvelle, ne constitue pas de stock excessif dans un marché faible, et ne force pas une transaction immobilière tant que les conditions restent fragiles."
  },
  reflection: "Quelle provocation est le mieux répondue par la retenue ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250085448"
},
{
  id: 16,
  title: "Lot 16",
  poem: "Un front soucieux et des pensées anxieuses s’éclaircissent en un instant ;\nÀ travers des nuages proches, le soleil apparaît.\nComme un morceau de jade gisant dans la boue,\nUn artisan habile le soulève hors de la poussière.",
  meaning: "L’image est celle du jade dans la boue. Rencontrer une personne perspicace ou serviable est favorable.",
  explanation: "Dans le gain il n’y a pas de perte, et dans la perte il y a un bénéfice. Les mesquins rencontrent l’adversité ; les gens de principe rencontrent la fortune aisée.",
  interpretation: "La confusion ou un blocage peuvent se dissiper quand un expert identifie la capacité précieuse ou le fait crucial caché aux yeux de tous. Rends tes véritables forces visibles tout en agissant avec honneur.",
  advice: {
    Love: "Un entremetteur ou une approche respectueuse peut révéler un bon parti ; un malentendu peut s’apaiser quand tu reconnais ce qui est sain chez l’autre personne.",
    Career: "Montre clairement ta compétence la plus forte et cherche un mentor ou un spécialiste perspicace qui peut aider à lever l’obstacle immédiat.",
    Wealth: "Utilise des méthodes légitimes, un crédit sain et des transactions honnêtes ; ce tirage avertit que la spéculation et la dissimulation sont du côté perdant."
  },
  reflection: "Quelle qualité précieuse a besoin d’être reconnue par la bonne personne ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250084030"
},
{
  id: 17,
  title: "Lot 17",
  poem: "N’écoute pas les discours futiles sur le bien et le mal ;\nMatin et soir, il vaut mieux réciter le nom du Bouddha.\nSi des mensonges sont pris pour vérité,\nComment un gâteau peint pourrait-il rassasier la faim ?",
  meaning: "L’image est celle d’un gâteau peint utilisé pour rassasier la faim. Dans toutes les affaires, l’apparence l’emporte sur la substance.",
  explanation: "Avec un cœur inquiet, même lire les écritures est vain. Comme un gâteau peint, la chose ne peut être mangée.",
  interpretation: "Les ragots, les promesses et les gains apparents peuvent n’avoir rien de réel derrière eux. Ce tirage présente la déception répétée comme un appel au repentir, à la discipline éthique, à la pratique spirituelle et aux bonnes actions plutôt qu’à une nouvelle poursuite des apparences.",
  advice: {
    Love: "Ne poursuis pas un lien qui existe surtout en paroles, et ne cherche pas de retrouvailles après que la même promesse a échoué à plusieurs reprises à devenir réelle.",
    Career: "Une offre, un résultat, une promotion ou un profit projeté peuvent s’évaporer ; exige des preuves et renforce ta propre conduite et ta préparation.",
    Wealth: "Ce tirage déconseille d’investir maintenant et insiste sur des transactions immobilières honnêtes ; des gains visibles sur le papier ne sont pas la même chose que de l’argent réellement reçu."
  },
  reflection: "Qu’est-ce qui semble prometteur mais n’a pas encore montré de substance réelle ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250083059"
},
{
  id: 18,
  title: "Lot 18",
  poem: "Le corbeau d’or sombre à l’ouest tandis que le lapin de lune se lève à l’est ;\nLe jour et la nuit se sont succédé depuis l’antiquité jusqu’à aujourd’hui.\nPratiquants bouddhistes et taoïstes ne trouvent rien de défavorable ;\nLettré, paysan, artisan et marchand trouvent chacun satisfaction.",
  meaning: "L’image est celle de la lune brillante se levant à l’est. Les affaires sont montrées comme se déroulant selon le souhait de chacun.",
  explanation: "Le cœur est libre de trouble, et le travail porte ses fruits. Comme une flèche sur l’arc, une fois lâchée elle atteint sa cible.",
  interpretation: "Ce tirage lit la lune montante comme un tournant vers les qualités yin : réceptivité, intériorité, réflexion et esprit de service. Il associe traditionnellement ce tournant favorable aux femmes, aux rôles de soutien, à la culture intérieure et au travail qui satisfait les gens plus qu’à la seule démonstration matérielle.",
  advice: {
    Love: "La source favorise l’initiative d’une femme ou du partenaire le plus réceptif ; les relations nouvelles, naissantes et réconciliées sont toutes présentées positivement.",
    Career: "Le service, le travail intellectuel, le tact, l’apprentissage et la qualité intérieure sont davantage mis en avant que le rang ou l’autorité apparente.",
    Wealth: "Pour l’investissement, cultive la régularité ; pour une activité ou un bien immobilier, améliore le service et la confiance de l’autre partie plutôt que de te concentrer seulement sur le gain matériel."
  },
  reflection: "Quelle qualité discrète ou intérieure améliorerait le résultat ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250082245"
},
{
  id: 19,
  title: "Lot 19",
  poem: "Quand un bateau est lancé à la tête de rapides impétueux,\nQue peut-on faire tandis que des vents sauvages soulèvent les vagues ?\nAttends que les vagues soient calmes et que le vent se soit arrêté ;\nAlors le bateau chargé pourra revenir sans heurt et passer sans danger.",
  meaning: "L’image est celle d’un bateau traversant des rapides impétueux. Tiens-t’en à ce qui est établi et attends le bon moment.",
  explanation: "Un bateau sur des eaux tumultueuses est en danger et doit attendre. Si tu interroges un projet, cherche-le quand son temps viendra.",
  interpretation: "Les conditions actuelles sont dépeintes comme dangereuses et mal adaptées à une action immédiate. Au-delà d’attendre que le trouble passe, ce tirage demande à plusieurs reprises si la personne, le poste, la méthode et le but se correspondent vraiment.",
  advice: {
    Love: "Ne poursuis pas simplement parce que l’attirance existe ; reconsidère la compatibilité et reporte un mariage ou une réconciliation si l’accord de fond est médiocre.",
    Career: "Choisis un travail ou un projet qui convient à tes compétences et intérêts réels, et fais correspondre les personnes à des rôles où elles peuvent se compléter.",
    Wealth: "Le moment et l’adéquation comptent tous deux : choisis un actif ou un bien pour un but clair que tu comprends, et n’entre pas aveuglément en pleine turbulence."
  },
  reflection: "Qu’est-ce qui doit devenir plus calme ou mieux assorti avant que tu n’avances ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250081237"
},
{
  id: 20,
  title: "Lot 20",
  poem: "Après de longues pluies printanières, réjouis-toi du premier ciel clair ;\nLe lapin de jade et le corbeau d’or brillent peu à peu.\nLes vieilles affaires se règlent et les nouvelles réussissent ;\nBientôt on bondit vers les îles immortelles.",
  meaning: "L’image est celle de la première éclaircie après une longue pluie. Les affaires sont montrées comme se déroulant selon le souhait de chacun.",
  explanation: "La protection divine et bouddhiste est présente : le trouble n’apporte pas de danger durable, la route est sûre, et le voyage se termine par un retour honoré.",
  interpretation: "Une période trouble ou difficile commence à s’éclaircir. Des relations, des marchés, des causes et des résultats incertains peuvent devenir plus faciles à distinguer, permettant à une vieille affaire de se clore et à une nouvelle de bouger.",
  advice: {
    Love: "Une longue solitude ou un malentendu peuvent se lever, mais ce tirage met séparément en garde contre la poursuite d’un intérêt mal assorti ou la relance d’une rupture enracinée dans une incompatibilité majeure.",
    Career: "Des efforts persistants dans l’emploi ou l’activité sont dépeints comme devenant plus clairs et plus productifs après une longue période d’incertitude.",
    Wealth: "Un investissement, une activité ou une affaire immobilière longtemps au point mort peuvent s’améliorer ou trouver un acheteur ; confirme que l’éclaircie apparente est soutenue par les faits actuels."
  },
  reflection: "Que peux-tu maintenant voir clairement, que l’incertitude antérieure dissimulait ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250080554"
},
{
  id: 21,
  title: "Lot 21",
  poem: "L’union du yin et du yang suit finalement le ciel ;\nQue les femmes se marient et que les hommes se marient n’est guère accidentel.\nObserve le Dragon et le Serpent commencer à bouger ;\nUn rêve d’ours apporte la joie des retrouvailles.",
  meaning: "L’image est celle du yin et du yang s’unissant de la manière appropriée. L’harmonie et l’union sont considérées comme très favorables.",
  explanation: "Les projets s’accordent avec le cœur ; mariage et grossesse favorisent un fils. Les ressources augmentent, avec un bénéfice ajouté pour les champs et les vers à soie.",
  interpretation: "Deux parties auparavant séparées ou mal assorties sont dépeintes comme évoluant vers l’équilibre. Les années, mois ou jours du Dragon et du Serpent, en particulier les troisième et quatrième mois lunaires, sont désignés comme la période de bascule traditionnelle.",
  advice: {
    Love: "Une rencontre, un engagement ou une réconciliation sont favorisés lorsque les deux parties agissent avec bonté ; les troisième et quatrième mois lunaires reçoivent une attention particulière.",
    Career: "Un travail mieux adapté à toi peut apparaître, tandis que des personnes ou des opérations tendues peuvent commencer à mieux coopérer.",
    Wealth: "Un changement de profit et de perte peut survenir autour de la période du Dragon ou du Serpent, mais ce tirage laisse la décision d’acheter ou de vendre à ton propre jugement."
  },
  reflection: "Quelles deux parties ont besoin d’être amenées à un véritable équilibre ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250079502"
},
{
  id: 22,
  title: "Lot 22",
  poem: "Les champs de tous côtés sont desséchés et arides ;\nAprès la longue sécheresse, trois jours de pluie arrivent soudain.\nFleurs, fruits, herbes et pousses sont tous revigorés ;\nAlors seulement on sait qu’une pluie vaut mille pièces d’or.",
  meaning: "L’image est celle d’une douce pluie arrivant pendant la sécheresse. Le secours apparaît au milieu de la difficulté.",
  explanation: "Les champs et les vers à soie donnent une double récolte ; les projets conviennent, la maladie rencontre un bon remède, et le voyageur revient bientôt.",
  interpretation: "Une affaire troublée depuis longtemps reçoit enfin un soulagement. Ce tirage traite cela comme une occasion rare qui devrait être utilisée et soignée pour que l’affaire sorte pleinement de la difficulté.",
  advice: {
    Love: "Valorise un lien durement obtenu, tempère des attentes idéalisées, et donne-lui des soins loyaux et durables plutôt que de regarder ailleurs à la première déception.",
    Career: "Un emploi, un projet, un concours ou une progression peuvent enfin offrir une ouverture après la difficulté ; prépare-toi à bien l’utiliser et à persévérer dans le travail restant.",
    Wealth: "Une occasion de reprise ou de transaction peut apparaître après de faibles résultats, mais évalue-la soigneusement plutôt que de supposer que tout changement bienvenu se vaut."
  },
  reflection: "Comment feras-tu bon usage d’un rare moment de répit ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250078832"
},
{
  id: 23,
  title: "Lot 23",
  poem: "Tu souhaites grimper vers le cannelier immortel au palais de la lune ;\nPourquoi craindre que la porte du ciel ne s’ouvre pas ?\nLes nouvelles concernant tes projets sont favorables ;\nUne personne éminente les apporte par-delà la crête.",
  meaning: "L’image est celle d’atteindre le cannelier immortel. Une personne serviable ou éminente est présente dans chaque affaire.",
  explanation: "Les marchands tirent profit et les voyageurs ne rencontrent aucun danger. La maladie s’apaise, le litige avance, et l’action peut être entreprise.",
  interpretation: "Une fois la compétence clé, la qualification ou le point crucial obtenus, la porte apparente n’a pas besoin de rester fermée. La vraie capacité et une aide bien dirigée sont le fondement des perspectives favorables.",
  advice: {
    Love: "De bonnes conditions personnelles peuvent attirer une présentation ; use de respect et de chaleur, et traite la cause véritable si tu cherches une réconciliation.",
    Career: "Développe et démontre une spécialité utile, car ce tirage considère la compétence et l’aide opportune comme les clés du travail et de la réussite.",
    Wealth: "L’investissement demande du savoir-faire, tandis que l’activité et l’immobilier dépendent de la confiance, de la réputation et de relations utiles plus que de la seule chance."
  },
  reflection: "Quelle compétence clé ou quel fait ouvrirait la porte actuelle ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250077166"
},
{
  id: 24,
  title: "Lot 24",
  poem: "Ni bon voisinage ni foyer établi ne se forment ;\nL’espoir de bulle d’eau d’un insensé est comme une fleur tombée.\nSi tu demandes la faveur d’un souverain, peu d’aide peut être obtenue ;\nFinalement les affaires s’emmêlent comme du chanvre.",
  meaning: "L’image est celle d’une personne insensée perdant sa vertu. Tiens-t’en à ce qui est établi et attends le bon moment.",
  explanation: "Ne colporte pas de ragots sur le bien et le mal, et traite l’affaire avec soin. Un cœur droit et une raison saine aident à éviter le danger.",
  interpretation: "Un projet sans conditions de base, sans conduite saine ni attention aux principes devient confus et difficile à mener à bien. La source dit de réparer les fondations avant d’attendre soutien ou résultats.",
  advice: {
    Love: "Améliore d’abord ta propre conduite et la qualité de l’interaction ; si un conflit répété a causé la séparation, corrige ce schéma avant de chercher une réparation ou un nouveau lien.",
    Career: "Cherche un travail légitime et conduise un projet selon des règles éthiques et pratiques, car les raccourcis ou les obligations rompues sont montrés comme la cause du trouble.",
    Wealth: "Suis des principes établis d’investissement et d’activité, et aborde les décisions immobilières rationnellement ; ignorer les règles est dépeint comme menant à la perte."
  },
  reflection: "Quelle condition de base doit être réparée avant que le projet plus large ne fonctionne ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250076253"
},
{
  id: 25,
  title: "Lot 25",
  poem: "Après avoir traversé danger sur danger,\nDésormais tu n’as plus besoin de rencontrer le même mal.\nUn cœur généreux trouve naturellement un plan généreux ;\nUne personne éminente apparaît et protège l’œuvre sacrée.",
  meaning: "L’image est celle d’un cœur généreux trouvant son propre plan. Des personnes serviables mènent les affaires à leur terme.",
  explanation: "La raison est de ton côté dans un litige, la maladie trouve la guérison, des projets de départ et de retour peuvent être recherchés, et un puits asséché rencontre une source.",
  interpretation: "L’affaire a survécu à des crises répétées et peut maintenant devenir plus stable. Un esprit généreux et clair peut trouver une issue ; si ton propre savoir est insuffisant, ce tirage conseille de consulter quelqu’un de plus sage ou de plus expérimenté.",
  advice: {
    Love: "Après une déception ou une séparation répétée, une nouvelle présentation ou une réconciliation prudente peuvent mieux se dérouler quand elles sont abordées avec tolérance et conseil éclairé.",
    Career: "Un projet peut se stabiliser après des crises précoces, et les conseils d’un mentor, d’un consultant ou d’un prédécesseur expérimenté peuvent être utiles.",
    Wealth: "Les pertes passées ou les transactions au point mort n’ont pas à dicter le résultat suivant, mais fie-toi à des conseils vérifiés et expérimentés plutôt que de simplement attendre un retournement."
  },
  reflection: "Quel conseil plus sage t’aiderait à laisser derrière toi une crise répétée ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250075316"
},
{
  id: 26,
  title: "Lot 26",
  poem: "Les rapports transmis d’en haut et d’en bas sont tous vains ;\nDe l’horizon une lettre arrive.\nLa lettre me promet rang et réussite,\nPourtant même si j’attends toute une vie, il n’y en a aucune.",
  meaning: "L’image est celle d’une réputation vide. Les affaires contiennent plus d’apparence que de substance, aussi mieux vaut-il s’en tenir à ce qui est établi.",
  explanation: "Jour après jour le cœur est tourmenté, et le loisir ne se trouve pas. Si le rang et la renommée sont recherchés, ils ne s’élèvent que dans le vide.",
  interpretation: "Une bonne nouvelle ou une réussite apparente peuvent créer de l’espoir puis s’évanouir avant de devenir réelles. Ce tirage conseille une gestion prudente et une discipline éthique plus forte afin que ce qui a été gagné ne soit pas perdu.",
  advice: {
    Love: "Un message, une attirance, une promesse ou des retrouvailles proposées peuvent s’avérer sans substance ; attends une action constante avant de t’y fier.",
    Career: "Une offre impressionnante, une prévision, un résultat ou une promotion peuvent ne pas se concrétiser ; confirme chaque engagement et conserve une alternative stable.",
    Wealth: "Les gains sur le papier, les ventes prometteuses et les profits immobiliers projetés ne comptent pas tant qu’ils ne sont pas réalisés ; n’engage pas d’argent sur la seule annonce."
  },
  reflection: "Quelle preuve transformerait un message prometteur en quelque chose de réel ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250074652"
},
{
  id: 27,
  title: "Lot 27",
  poem: "Chaque plan et chaque usage apportent un nouveau tournant ;\nRegardant en arrière et doutant en avant, tu n’oses agir.\nQuand le moment arrive, un bienfaiteur aide naturellement ;\nDerrière des murs d’argent et des remparts de fer, tu peux vivre en sécurité.",
  meaning: "L’image est celle d’un mur s’élevant sur une fondation solide. Dans toutes les affaires, un bienfaiteur fournit la direction.",
  explanation: "Le vieux devient neuf, et une fleur d’hiver rencontre le printemps. L’ancien blocage cède la place à la satisfaction.",
  interpretation: "Des tentatives répétées ont produit de l’hésitation, mais un conseil bien synchronisé peut résoudre l’incertitude. La destination dépeinte par ce tirage n’est pas l’excitation mais une position plus saine et plus stable.",
  advice: {
    Love: "Des présentations ou une médiation peuvent aider un lien à survivre à des séparations répétées et à devenir plus stable ; ne prends pas chaque fluctuation pour le résultat final.",
    Career: "Persévère à travers les revers, et utilise les conseils d’une personne expérimentée quand tu choisis un emploi, effectue un changement ou cherche à progresser.",
    Wealth: "Les marchés et les négociations peuvent se retourner plus d’une fois avant qu’un profit ou une clôture immobilière ne devienne possible ; gère chaque tournant plutôt que de présumer du résultat."
  },
  reflection: "Quel conseil posé pourrait résoudre ton hésitation actuelle ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250073998"
},
{
  id: 28,
  title: "Lot 28",
  poem: "La lune orientale se lève dans une beauté parfaite ;\nEn un instant, des nuages couvrent la moitié de son visage.\nNe dis pas que la plénitude doit rester diminuée ;\nLa partie manquante est destinée à redevenir entière.",
  meaning: "L’image est celle de la lune obscurcie par les nuages. Attendre le bon moment est favorable.",
  explanation: "Des nuages à la dérive couvrent la lune. Ne reste pas dans le doute ; quand les nuages se retirent, l’affaire devient claire.",
  interpretation: "Une affaire saine a rencontré un obstacle soudain, mais ce tirage le traite comme temporaire et potentiellement résoluble. Porte ton attention sur l’identification et la suppression de l’obstacle plutôt que sur la recherche d’un coupable.",
  advice: {
    Love: "Use d’ingéniosité pratique pour rencontrer des gens ou résoudre une difficulté gérable dans un lien existant, au lieu de traiter l’obstruction comme permanente.",
    Career: "Un emploi, un projet, une compétition ou une promotion peuvent rencontrer une barrière précise ; résous-la là où tu es avant de décider qu’un changement complet est nécessaire.",
    Wealth: "Analyse la complication dans un investissement ou une transaction et traite-la directement ; une affaire immobilière retardée peut encore se conclure après des rebondissements."
  },
  reflection: "Quel obstacle précis projette l’ombre actuelle ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250072508"
},
{
  id: 29,
  title: "Lot 29",
  poem: "Quand l’éclat de l’épée précieuse quitte son fourreau,\nElle ne devrait plus rassembler la poussière à l’intérieur.\nUn bienfaiteur la soulève de sa propre main ;\nElle peut protéger son porteur et gagner le respect de beaucoup.",
  meaning: "L’image est celle d’une épée précieuse quittant son fourreau. Un bienfaiteur indique le chemin dans toutes les affaires.",
  explanation: "L’épée précieuse quitte son fourreau et brille sur dix mille lieues. Avec les conseils d’un bienfaiteur, le trouble inopportun est tenu à distance.",
  interpretation: "L’épée représente une personne, une capacité ou une chose de grande qualité restée invisible. Une fois mise au jour et reconnue par la bonne personne, sa valeur peut enfin être utilisée.",
  advice: {
    Love: "Ce tirage se présente comme un moment favorable pour être vu, accepter une présentation, approcher une personne convenable, ou faire avancer un lien établi vers le mariage.",
    Career: "Fais sortir au grand jour une capacité jusque-là cachée ; la reconnaissance et le soutien peuvent aider le travail ou la performance compétitive à dépasser une vieille stagnation.",
    Wealth: "De faibles résultats passés ou une vente au point mort peuvent s’améliorer à mesure que l’attention revient, mais utilise l’ouverture avec prudence plutôt que de traiter la reconnaissance comme un profit certain."
  },
  reflection: "Quelle capacité digne de valeur est prête à sortir de son fourreau ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250071150"
},
{
  id: 30,
  title: "Lot 30",
  poem: "Je t’exhorte à ne pas chercher cela chez un autre ;\nComme une grue en vol, une flèche cachée peut être tirée.\nSi tu vas ramasser du bois, un serpent se cache dans l’herbe ;\nSa morsure venimeuse serait en effet une cause d’inquiétude.",
  meaning: "L’image est celle de rester à sa juste place. Tiens-t’en à ce qui est établi et attends le bon moment.",
  explanation: "Ferme la bouche et garde ta langue ; ne te mêle pas de l’affaire d’autrui. Si la conscience porte une faute, elle finira par te nuire.",
  interpretation: "Ce tirage avertit que le chemin proposé peut dissimuler tromperie, attaque ou piège. Avancer est dépeint comme dangereux, tandis que retenue, discrétion et retrait offrent une plus grande sécurité.",
  advice: {
    Love: "Sois attentif à la tromperie ou à une affection insincère ; ce n’est pas présenté comme un bon moment pour poursuivre, approfondir ou raviver le lien.",
    Career: "Un emploi ou un projet peut contenir de l’exploitation, une concurrence cachée ou des promesses rompues ; enquête soigneusement et reporte si le risque ne peut être résolu.",
    Wealth: "L’investissement et le commerce sont montrés comme exposés à des pièges et des engagements peu fiables ; retarde les transactions importantes plutôt que de forcer un accord."
  },
  reflection: "Quel risque caché doit être examiné avant que tu ne bouges ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250070600"
},
{
  id: 31,
  title: "Lot 31",
  poem: "Assieds-toi tranquillement à l’aise, sans rien de pressant ;\nMange quand tu as faim et couche-toi quand tu es fatigué.\nDépose corps et esprit, et ne te hâte pas ;\nAlors calamité et trouble n’auront pas besoin d’être invités.",
  meaning: "L’image est celle de rester paisiblement avec ce qui est établi. Attendre le bon moment est favorable.",
  explanation: "Tiens-t’en au vieux cours et sois en paix, aussi insouciant qu’un immortel. Attends directement que le moment vienne ; alors les affaires pourront devenir entières.",
  interpretation: "Le chemin le plus sûr est de faire le travail nécessaire, de laisser les ragots et les interférences inutiles tranquilles, et d’éviter de créer des problèmes par une action fébrile. Le moment ou le niveau de préparation ne suffit pas encore pour une grande poussée.",
  advice: {
    Love: "Ne hâte pas l’arrivée, le mariage ou la réconciliation ; laisse une personne intéressée s’approcher et donne du temps à un lien existant pour mûrir.",
    Career: "Une direction d’emploi, un projet, une compétition ou une promotion ne sont pas encore prêts ; maintiens le travail actuel et attends sans forcer l’expansion.",
    Wealth: "Le marché et la demande immobilière sont décrits comme calmes ; reste prudent et attends plutôt que de courir après des retours immédiats."
  },
  reflection: "Quel trouble peut être évité en laissant le moment mûrir ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250069852"
},
{
  id: 32,
  title: "Lot 32",
  poem: "La route devant est sombre, et l’affaire invite au doute ;\nQui sait que le jade se cache dans la pierre ?\nUn jour un artisan habile l’ouvre clairement,\nAlors seulement le rare jade vert à l’intérieur est révélé.",
  meaning: "L’image est celle de tailler la pierre et de découvrir le jade. L’effort appliqué apporte le succès.",
  explanation: "Le trésor est à l’intérieur de la pierre, attendant la main secourable de l’artisan. Une fois qu’il est rendu clair, l’action peut être entreprise librement.",
  interpretation: "La perspective paraît incertaine, et pourtant ce tirage dit qu’elle contient une valeur considérable non développée. Un expert perspicace peut aider à identifier le potentiel et le travail nécessaire pour le révéler.",
  advice: {
    Love: "Une présentation ou un regard plus perspicace peuvent révéler une personne convenable ; si le lien est tendu, exprime de la chaleur et souviens-toi du bon côté de l’autre personne.",
    Career: "Montre ta compétence cachée et cherche quelqu’un capable de la reconnaître, que ce soit pour l’embauche, le développement, la compétition ou la progression.",
    Wealth: "La valeur peut rester méconnue un certain temps ; dans l’activité et l’immobilier, maintiens qualité et réputation en attendant un acheteur perspicace."
  },
  reflection: "Quel potentiel caché a besoin d’un examen expert et d’un travail patient ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250068561"
},
{
  id: 33,
  title: "Lot 33",
  poem: "Une pierre dissimule un beau jade en son cœur ;\nUne fois l’endroit montré, pourquoi le chercher ailleurs ?\nAttends qu’une personne éminente vienne l’examiner ;\nApaise le cœur, puis apaise-le davantage.",
  meaning: "L’image est celle de chercher le jade caché à l’intérieur. Les affaires peuvent attendre le bon moment.",
  explanation: "L’or et le jade sont rangés à l’intérieur ; nul besoin de chercher dehors. Quand un bienfaiteur donne la direction, nul besoin d’un effort las.",
  interpretation: "Ce dont tu as besoin peut déjà exister en toi-même, dans ton entourage, ou dans une situation d’apparence ordinaire. Si tu ne peux l’identifier, un conseil éclairé peut rendre claire la ressource cachée.",
  advice: {
    Love: "Regarde d’abord vers une vieille connaissance ou le partenaire déjà à tes côtés, et apprécie les forces plutôt que de ne fixer que les défauts.",
    Career: "Utilise ta propre spécialité et les opportunités locales ; la reconnaissance d’un supérieur ou un regard neuf sur le personnel existant peuvent révéler le meilleur chemin.",
    Wealth: "Commence avec tes moyens réels et évite de courir après un profit dont tu n’as pas besoin ; pour le commerce, mets l’accent sur la vraie qualité et fais appel à un intermédiaire compétent."
  },
  reflection: "Que cherches-tu à l’extérieur qui pourrait déjà être à portée de main ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250067674"
},
{
  id: 34,
  title: "Lot 34",
  poem: "En public comme en privé, agis avec courtoisie, justice et respect ;\nQue la parole soit loyale et bonne, et l’écoute perspicace.\nLe cœur en dessous comprend toute chose en profondeur,\nBrillant comme le soleil se tenant au centre du ciel.",
  meaning: "L’image est celle du soleil rouge brillant directement en surplomb. Les affaires sont montrées comme se déroulant selon le souhait de chacun.",
  explanation: "Il n’y a pas de trouble dans le cœur, et l’eau d’automne est claire. Ne reste pas dans le doute ; l’affaire se met en place naturellement.",
  interpretation: "Courtoisie, respect, intégrité et volonté d’entendre un bon conseil sont le fondement du résultat favorable. Quand la conduite laisse la conscience claire, la confusion et les conflits évitables diminuent.",
  advice: {
    Love: "Bâtis un bon lien à travers une conduite digne, une attention sincère, le respect et la considération du point de vue de l’autre personne.",
    Career: "La présentation, la parole, le service, la réputation et de bonnes relations humaines sont centraux pour trouver un emploi ou développer une entreprise.",
    Wealth: "Ce tirage avertit que l’avidité peut contrarier un investissement ; la qualité honnête, une transaction digne de confiance et des attentes de profit modestes soutiennent le commerce ou une vente immobilière."
  },
  reflection: "Quel acte de courtoisie ou d’intégrité rendrait le prochain pas plus clair ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250066958"
},
{
  id: 35,
  title: "Lot 35",
  poem: "Restaure ta tenue et ta coiffe, renouvelant l’ancienne manière du foyer.\nOn dit qu’aucun mérite n’a été gagné, et pourtant le mérite est là.\nBalaye les épines qui obstruent la route.\nQuand trois personnes se concertent, l’affaire s’accorde.",
  meaning: "C’est l’image de la restauration de l’ordre ancien d’un foyer ; le changement est très favorable.",
  explanation: "Ne t’inquiète pas et ne doute pas. Un moment opportun viendra. Pour la route à venir, un changement convient.",
  interpretation: "Regroupe-toi et retrouve tes forces. Réforme ce qui est faible, enleve les obstacles, et consulte les personnes concernées ; un but partagé donne à l’entreprise ses meilleures perspectives.",
  advice: {
    Love: "Renouvele tes habitudes et ton approche au lieu de répéter le même schéma ; une version plus attentionnée de toi-même peut aider une relation à commencer, s’approfondir ou se réparer.",
    Career: "Clarifie ton ambition, présente-toi avec soin, renforce tes compétences, et relance-toi avec une façon de travailler révisée.",
    Wealth: "Passe en revue l’actif ou l’activité, reconsidère la stratégie, lève les obstacles pratiques, et améliore ce que les acheteurs ou les clients voient réellement avant d’engager plus d’argent."
  },
  reflection: "Quelle habitude dépassée ou quel obstacle devraient être écartés avant de demander aux autres de te rejoindre ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250065240"
},
{
  id: 36,
  title: "Lot 36",
  poem: "Maladie et litige passés n’ont pas besoin de te troubler.\nDans un lieu favorable, des ressources peuvent encore être recherchées.\nComme un singe attaché, désormais libéré de sa chaîne,\nTu peux retourner à la grotte immortelle et errer à ton gré.",
  meaning: "C’est l’image d’un singe libéré de sa chaîne ; les affaires sont difficiles d’abord, plus faciles ensuite.",
  explanation: "Libère le fardeau de ton cœur et sois à l’aise. Quand le moment arrive, la route s’ouvre en une grande voie.",
  interpretation: "Ce tirage dépeint l’enfermement comme temporaire. Continue à utiliser tes capacités là où tu es, apaise une inquiétude inutile, et sois prêt à bouger quand les restrictions se relâchent véritablement.",
  advice: {
    Love: "Si tu es seul, apprécie la liberté que tu as actuellement. Après une rupture difficile, ce tirage déconseille de forcer des retrouvailles ; utilise l’intervalle pour te rétablir et vivre pleinement.",
    Career: "Un creux n’a pas besoin d’être rempli de candidatures frénétiques ou d’expansion. Repose-toi, observe les conditions, et revene avec de l’énergie quand une ouverture viable apparaît.",
    Wealth: "Ne réagis pas par panique à des fonds bloqués ou à un marché calme. Réévalue patiemment et attends des conditions plus claires plutôt que de forcer une vente ou une expansion."
  },
  reflection: "Que pourrais-tu cesser de porter en attendant que la véritable contrainte se lève ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250064316"
},
{
  id: 37,
  title: "Lot 37",
  poem: "Si tu souhaites la sécurité et un moment plus posé,\nUne chandelle dans le vent n’est pas bien placée.\nRassemble-la et assieds-toi dans la salle intérieure,\nAfin que sa lumière soit épargnée des secousses et trouve la quiétude.",
  meaning: "C’est l’image d’une chandelle secouée par le vent ; la prudence rend les affaires plus favorables.",
  explanation: "Installe-toi dans un lieu tranquille. Attends le bon ordre et le bon moment. Provoquer le trouble n’apporte pas de bénédiction ; s’en tenir au cours établi convient.",
  interpretation: "La position actuelle est facilement perturbée, comme une flamme exposée au vent. Réduis l’exposition, conserve tes forces, et favorise une défense patiente plutôt qu’une nouvelle poussée.",
  advice: {
    Love: "Si l’attention ou la poursuite refroidit une relation tendue, fais une pause et apprends les besoins de l’autre personne. Ne précipite pas l’engagement ou la réconciliation tant que le lien reste instable.",
    Career: "C’est un moment pour renforcer tes capacités et préserver une position viable, pas pour forcer un lancement, une promotion ou un grand changement.",
    Wealth: "Reste prudent dans un marché volatil, évite une expansion commerciale fragile, et attends avant une transaction immobilière dont les conditions ne sont pas encore solides."
  },
  reflection: "Où moins d’exposition et plus de patience protégeraient-elles ce qui a encore de la vie ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250063244"
},
{
  id: 38,
  title: "Lot 38",
  poem: "Quand la lune brillante comme un miroir se lève de son coffre,\nNuage et brume coupent sa lumière dans une confusion sombre.\nAttends calmement que les nuages flottants se dispersent.\nUn changement approprié peut permettre de poursuivre l’espoir à nouveau.",
  meaning: "C’est l’image des nuages et de la brume couvrant la lune ; tiens-t’en à ce qui est établi et attends le moment.",
  explanation: "La lune est obscurcie par le nuage et la brume. Ce qui est inachevé ne devrait pas encore être forcé ; reste stable.",
  interpretation: "Un obstacle a interrompu quelque chose qui semblait prêt à commencer. Attends que l’obstruction passe, ou révise ta façon de procéder, avant de reprendre l’entreprise.",
  advice: {
    Love: "Ne presse pas pour obtenir une réponse tandis que les conditions sont voilées. Laisse l’obstacle devenir plus clair, puis reconsidère ton propre approche.",
    Career: "Retarde une grande poussée tant que la situation est incertaine ; utilise la pause pour identifier le blocage et préparer une méthode plus viable.",
    Wealth: "Ce n’est pas présenté comme un bon moment pour investir. Attends que les conditions défavorables passent, révise la stratégie ou le modèle économique, et améliore la présentation d’un bien avant de chercher une affaire."
  },
  reflection: "Est-ce un problème qui a besoin de temps pour s’éclaircir, ou une méthode qui doit changer ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250062062"
},
{
  id: 39,
  title: "Lot 39",
  poem: "Les nouvelles du bord du ciel sont difficiles à ouvrir.\nNe laisse pas des pensées anxieuses mener à une poursuite forcée.\nSi tu polis une pierre en espérant en faire un miroir,\nTon esprit est épuisé, et quand le labeur finira-t-il ?",
  meaning: "C’est l’image de rester calme et constant ; les résultats espérés manquent de substance.",
  explanation: "Mille stratagèmes ne feraient que gaspiller des efforts. Il vaut mieux s’en tenir à l’ancien cours et ne pas poursuivre cela péniblement.",
  interpretation: "Polir une pierre n’en fera pas un miroir : la méthode actuelle ne peut produire le résultat souhaité. Cesse de confondre plus d’effort avec du progrès et reconsidère le but lui-même.",
  advice: {
    Love: "Le lien désiré n’est pas disponible par la force. Recule devant une poursuite à sens unique et ne dépense plus de toi-même à essayer de revendiquer ce qui n’est pas librement rendu.",
    Career: "Si des efforts répétés ne donnent aucune avancée, interrompe la même voie, corrige ce qui relève de ta conduite, et reconsidère le but ou la méthode.",
    Wealth: "Ne coure pas après des rendements tant que l’approche continue de perdre de l’argent. Protège le capital, évite une vente ou un plan d’affaires sans réponse, et attends des faits qui justifient une nouvelle voie."
  },
  reflection: "Qu’essaye-toi de créer avec une méthode qui ne peut pas le produire ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250061746"
},
{
  id: 40,
  title: "Lot 40",
  poem: "Le soleil rouge sombre à l’ouest tandis que la lune se lève à l’est.\nLe yin croît tandis que le yang recule : deux formes changeantes.\nSi une femme reçoit ce signe,\nBénédiction et subsistance augmentent à sa satisfaction.",
  meaning: "C’est l’image du yin croissant tandis que le yang recule ; les affaires sont difficiles d’abord, plus faciles ensuite.",
  explanation: "Le côté yin favorise les femmes et non les hommes. En cherchant un résultat, la difficulté précède le bénéfice.",
  interpretation: "Dans le symbolisme traditionnel de ce tirage, l’influence se déplace vers le yin. La réceptivité, la stabilité intérieure, la douceur et la capacité à laisser un autre côté mener sont plus utiles maintenant que la force.",
  advice: {
    Love: "Laisse le partenaire le plus réceptif prendre l’initiative après la tension des débuts. Dans le cadre genré de la source, la femme est encouragée à parler clairement de la cour, du mariage ou de la réparation.",
    Career: "Développe et montre tes forces intérieures, traite les gens avec chaleur, et évite d’essayer de dominer le processus ; la substance et la sérénité comptent le plus.",
    Wealth: "La maîtrise de soi, des transactions honnêtes et une manière accueillante soutiennent de meilleures décisions d’investissement et d’affaires ; ne compte pas sur le seul élan."
  },
  reflection: "Où la réceptivité et la stabilité intérieure fonctionneraient-elles mieux que d’essayer de tout contrôler ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250060207"
},
{
  id: 41,
  title: "Lot 41",
  poem: "Souviens-toi que tout ce qui est séduisant n’est pas bon.\nCela peut ressembler à prendre un voleur pour son propre enfant.\nNe convoite pas la petite douceur sous tes yeux,\nCar plus tard elle pourrait revenir comme souffrance.",
  meaning: "C’est l’image de prendre un voleur pour son enfant ; l’affaire est inappropriée, alors attends.",
  explanation: "Ne fais confiance qu’à ce qui est sain, et ne fais pas le mauvais choix. Bien que le discernement demande des efforts, ne le néglige pas.",
  interpretation: "Ne confonde pas le plaisir immédiat avec un bénéfice durable, ni une conduite nuisible avec quelque chose de bon. Ce tirage met en garde à la fois contre le fait de soudoyer les autres et de se laisser acheter par eux.",
  advice: {
    Love: "Regarde au-delà de l’attirance et du désir de se poser rapidement. Examine la réalité quotidienne probable, et ne rouvre pas une séparation simplement pour échapper à la solitude.",
    Career: "Choisis un rôle ou un projet pour ses conditions à long terme, non pour sa récompense ou son statut immédiats ; un rang plus élevé peut aussi comporter des fardeaux que tu ne veux pas.",
    Wealth: "Un marché euphorique peut brouiller le jugement. Rejete la spéculation, les incitations et le profit à court terme qui ignorent le coût total."
  },
  reflection: "Qu’est-ce qui semble doux maintenant mais pourrait demander plus tard un prix inacceptable ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250059865"
},
{
  id: 42,
  title: "Lot 42",
  poem: "Tu demandes une grâce dont la nourriture n’a pas de limite.\nPrière et rites reçoivent une réponse sans partialité.\nTous les êtres sensibles peuvent en recevoir l’usage,\nPartageant bénéfice et joie en pleine mesure.",
  meaning: "C’est l’image du ciel étendant sa grâce ; les entreprises peuvent être menées à bien.",
  explanation: "Le souverain du ciel accorde sa faveur ; ne l’oublie pas du début à la fin. Maintiens une pratique régulière de révérence et de prière.",
  interpretation: "La source associe la prière sincère à une conduite désintéressée. Cherche ce qui bénéficie à plus que toi-même, et laisse l’équité et le service guider tes actes.",
  advice: {
    Love: "Aborde une relation nouvelle, approfondie ou en réparation avec un souci sincère pour le bien de l’autre personne, pas seulement pour le résultat que tu désires.",
    Career: "Apporte un esprit de contribution à une recherche d’emploi ou à une entreprise, en combinant un effort sincère avec la pratique spirituelle qui a du sens pour toi.",
    Wealth: "Le gain privé seul n’est pas la mesure ici. Favorise des échanges équitables, des marges modestes et des transactions qui servent les deux parties plutôt que de traiter la prière comme une promesse de profit."
  },
  reflection: "Comment le résultat que tu recherches pourrait-il aussi devenir un véritable bénéfice pour les autres ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250058531"
},
{
  id: 43,
  title: "Lot 43",
  poem: "Ciel et terre communiquent, et toute chose se renouvelle.\nChacune prend sa forme et sa couleur, se réjouissant d’elle-même.\nLes mille apparences deviennent toutes vives.\nChaque affaire trouve harmonie et contentement.",
  meaning: "C’est l’image du ciel et de la terre se rencontrant en harmonie ; des personnes serviables peuvent être rencontrées.",
  explanation: "Le ciel donne vie à toute chose. Les projets peuvent avancer, soutenus par une bonne conduite tandis que l’influence favorable grandit.",
  interpretation: "Deux parties qui semblaient séparées peuvent maintenant travailler ensemble. Avance un pas pratique à la fois, apporte ton propre labeur, et reçois la coopération sans devenir complaisant.",
  advice: {
    Love: "Ne laisse pas des circonstances modestes te faire ignorer la compatibilité. Bâtis le lien progressivement, et réponds à la tension avec de la considération pour les deux parties.",
    Career: "Poursuive le travail pas à pas, en t’appuyant sur l’effort et l’intégrité ; le progrès est plus solide quand des conditions favorables n’affaiblissent pas tes exigences.",
    Wealth: "Favorise des placements patients à long terme et des relations clients stables. Même un bien modeste peut trouver un acheteur quand l’adéquation est juste."
  },
  reflection: "Quelles deux parties pourraient créer quelque chose de nouveau en travaillant dans une véritable entente ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250057575"
},
{
  id: 44,
  title: "Lot 44",
  poem: "Rencontrant un égal à l’échiquier, garde ton dessein caché.\nNoir et blanc restent indécis sur le plateau.\nSi tu veux savoir qui gagnera finalement,\nCelui qui joue en premier doit s’assurer l’avantage.",
  meaning: "C’est l’image de rencontrer un adversaire égal aux échecs ; les affaires commencent favorablement.",
  explanation: "Chercher un bon résultat est comme jouer aux échecs. Pour décider de l’issue, joue en premier sans hésitation imprudente.",
  interpretation: "Face à un adversaire bien assorti, la réussite dépend de l’observation, de l’adaptation et de l’évitement d’erreurs inutiles. Étudie le facteur décisif avant d’engager ton coup.",
  advice: {
    Love: "Apprends le tempérament, le passé et la compatibilité de l’autre personne avant de tout révéler ou de planifier un mariage ; une séparation peut révéler une véritable incompatibilité.",
    Career: "Présente tes véritables forces, répare tes faiblesses, et ne manque pas une ouverture solide. Le progrès exige à la fois de la préparation et du tact.",
    Wealth: "Une transaction peut reposer sur une seule condition clé. Identifie-la par la recherche et l’examen des risques plutôt que de traiter un mouvement rapide comme une victoire garantie."
  },
  reflection: "Quel fait unique améliorerait le plus ton prochain coup ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250056035"
},
{
  id: 45,
  title: "Lot 45",
  poem: "La douceur surmonte naturellement la dureté.\nUn foyer qui accumule la bonté trouve une grande bénédiction.\nSi quelqu’un reçoit ce signe,\nC’est comme rencontrer un précieux nectar quand on a soif.",
  meaning: "C’est l’image de bénédictions accumulées à la porte du foyer ; attendre le bon moment est favorable.",
  explanation: "Le ciel et la terre répondent d’une manière peu commune. La protection divine accompagne la vertu et la bénédiction qui ont été cultivées.",
  interpretation: "Réponds à la force par la douceur plutôt que par plus de force. Une conduite bienveillante, l’humilité et la patience sont les moyens pratiques mis en avant par ce tirage.",
  advice: {
    Love: "Use de tendresse, d’éloges sincères et d’humilité. Là où une réparation est appropriée, une chaleur patiente est plus utile qu’une fierté blessée.",
    Career: "Parle avec tact, présente-toi avec soin, et traite les obstacles sans agressivité ; un talent discret peut faire plus qu’une poussée brutale.",
    Wealth: "Associe la prospérité à la générosité et à des transactions respectueuses. Un service courtois et une négociation patiente comptent plus que l’affirmation que la vertu garantit le profit."
  },
  reflection: "Où une réponse plus douce accomplirait-elle ce que la pression n’a pas réussi à faire ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250055214"
},
{
  id: 46,
  title: "Lot 46",
  poem: "Je t’exhorte à endurer et à garder ton ancien gagne-pain.\nMaintiens corps et esprit stables ; n’écoute pas de conseils tordus.\nAttends que quelqu’un te prête une aide légère,\nEt les arbres flétris de tout le jardin fleuriront à nouveau.",
  meaning: "C’est l’image d’un arbre flétri qui fleurit ; l’affaire a sa propre voie vers l’accomplissement.",
  explanation: "Tiens-t’en à l’ancien cours et reste immobile. L’affaire peut se résoudre ; un mouvement précipité apporte le trouble, tandis que l’immobilité évite la faute.",
  interpretation: "Préserve ce qui est sain jusqu’à ce qu’un véritable catalyseur ou une présentation utile apparaisse. C’est une période pour la stabilité, non pour forcer la vie à revenir dans une situation dormante.",
  advice: {
    Love: "Laisse les présentations et le moment faire leur œuvre. Ne poursuis pas ce qui n’est clairement pas pour toi ; chéris un lien existant et use de chaleur, non de pression, s’il est tendu.",
    Career: "Continue avec constance durant une période maigre et sois réceptif à une recommandation digne de confiance. Une ouverture ultérieure peut compter plus qu’un mouvement fébrile maintenant.",
    Wealth: "N’abandonne pas un plan sain uniquement parce qu’il traverse une phase difficile. Réévalue calmement, et reconnais qu’une vente peut nécessiter le bon intermédiaire ou la bonne présentation."
  },
  reflection: "Qu’est-ce qui mérite d’être préservé tranquillement jusqu’à ce que l’aide appropriée arrive ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250054274"
},
{
  id: 47,
  title: "Lot 47",
  poem: "Des fleurs ajoutées au brocart rendent les couleurs plus brillantes.\nQuand la fortune vient, subsistance et mouvement apportent une double joie.\nNe t’étonne pas que la reconnaissance soit arrivée tard.\nUn succès peut porter ton nom à travers les quatre mers.",
  meaning: "C’est l’image de la bénédiction et de la subsistance arrivant ensemble ; les affaires sont très favorables.",
  explanation: "Un enfant a ses deux parents. Observe le moment et attends la célébration ; une aspiration de toute une vie peut s’accomplir, bien que le destin fixe sa saison.",
  interpretation: "L’image centrale de ce tirage est la joie ajoutée à une fondation déjà solide. Il met particulièrement l’accent sur la réussite différée : la réputation et le travail patient peuvent mûrir plus tard plutôt que rapidement.",
  advice: {
    Love: "Ne traite pas le délai comme un échec. Quand une véritable occasion de rencontrer, de s’engager ou de réparer se présente, agis sans hésitation inutile et garde les petites querelles proportionnées.",
    Career: "Une longue recherche ou des années de travail constant peuvent bâtir vers la reconnaissance. Continue à cultiver une bonne réputation au lieu de mesurer le chemin seulement par les premiers résultats.",
    Wealth: "Utilise un horizon long pour investir, l’activité ou l’immobilier, tout en te souvenant que la patience seule ne peut garantir un prix ou un rendement élevé."
  },
  reflection: "Quelle force longuement développée est peut-être enfin prête à porter des fruits visibles ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250053025"
},
{
  id: 48,
  title: "Lot 48",
  poem: "Quand l’automne vient, le kun-oiseau se change en grand peng.\nIl s’élève dans l’accomplissement, montant sans retenue.\nIl fend tout droit au-delà de dix mille lieues de ciel nuageux.\nAucun oiseau ordinaire ne peut l’égaler.",
  meaning: "C’est l’image du kun se transformant en peng ; une grande ascension suit le changement.",
  explanation: "Le kun devient le peng, au-delà des autres oiseaux. Cueille le cannelier parfumé, et bénédiction et subsistance augmentent.",
  interpretation: "Ce qui paraît sans éclat maintenant peut contenir la capacité d’un bien plus grand développement. Continue à bâtir patiemment et laisse l’ampleur suivre la préparation plutôt qu’un étalage vide.",
  advice: {
    Love: "Laisse un lien grandir au-delà de sa forme actuelle sans exiger un résultat grandiose avant que la confiance et la préparation ne se soient développées.",
    Career: "Des idéaux élevés peuvent prolonger une recherche d’emploi, mais une préparation disciplinée peut soutenir une expansion ultérieure. Bâtis vers le rôle plus grand au lieu de simplement l’imaginer.",
    Wealth: "Adopte une vision à long terme, maintiens une conduite saine, et n’abandonne pas un plan réfléchi à mi-chemin. En immobilier, un prix réaliste compte pour qu’une affaire puisse se conclure."
  },
  reflection: "Quelle préparation rendrait un rôle futur plus grand durable ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250052862"
},
{
  id: 49,
  title: "Lot 49",
  poem: "Les plans pour toutes les affaires sont comme de l’eau gelée en glace.\nPourquoi souffrir à travers eux par avarice ou avidité ?\nIl vaut mieux s’asseoir tranquillement avec un cœur apaisé,\nEt attendre sans doute le changement nécessaire.",
  meaning: "C’est l’image de l’eau gelant en glace ; l’incertitude appelle à s’en tenir au cours établi.",
  explanation: "L’eau gèle en glace, et la glace refond en eau. Les plans peuvent suivre ce cycle avant que les conditions ne changent vraiment.",
  interpretation: "La situation est devenue plus rigide et difficile. Ne laisse pas l’avidité forcer le mouvement ; attends que les conditions et la vérité de l’affaire deviennent claires avant d’agir à nouveau.",
  advice: {
    Love: "La cour ou l’engagement sont retardés dans une période froide. Attends des conditions plus chaudes ; là où la réparation est mutuelle, une chaleur patiente peut aider à faire fondre la distance.",
    Career: "Une recherche d’emploi ou une entreprise peuvent rester bloquées jusqu’à ce que le climat général s’améliore. Reste préparé sans forcer une ouverture qui n’existe pas.",
    Wealth: "Ne coure pas après le profit dans un marché gelé. Préserve ta flexibilité, mets en pause une transaction sans réponse, et résiste à l’idée que la générosité garantisse la chance financière."
  },
  reflection: "Quelle décision peut attendre que la situation soit assez fluide pour répondre ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250051709"
},
{
  id: 50,
  title: "Lot 50",
  poem: "À travers les cinq lacs et les quatre mers, des navires peuvent voyager.\nHisse haut la voile et tiens fermement le gouvernail.\nFavorisé par un vent arrière, va où il te porte.\nUn bateau rempli de trésor apporte le contentement.",
  meaning: "C’est l’image de naviguer avec un vent arrière ; les affaires avancent sans heurt et favorablement.",
  explanation: "Sois à l’aise et sans hâte ; une force excessive est inutile. Les ressources et la subsistance sont abondantes, donnant lieu à satisfaction.",
  interpretation: "Des conditions favorables soutiennent un large mouvement, mais le gouvernail compte toujours. Développe-toi sans abandonner le principe, car le succès peut affaiblir la discipline s’il est pris pour acquis.",
  advice: {
    Love: "Laisse le lien se développer naturellement à travers la distance ou les circonstances, tout en respectant les souhaits de l’autre personne et en évitant un comportement volontaire.",
    Career: "Cherche largement, travaille de manière responsable, et conserve tes principes à mesure que l’opportunité grandit ; des personnes serviables peuvent renforcer une promotion ou un projet.",
    Wealth: "Diversifie le risque et utilise des règles claires d’entrée et de sortie. Un marketing large peut aider l’activité ou l’immobilier, mais un vent favorable n’est pas une permission d’ignorer les limites."
  },
  reflection: "Quel principe doit rester ton gouvernail tandis que les conditions sont favorables ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250050622"
},
{
  id: 51,
  title: "Lot 51",
  poem: "Au début de l’été les jours s’allongent.\nChacun est troublé par une chaleur peu commune.\nLe ciel comprend la détresse du peuple\nEt envoie de temps à autre une brise parfumée pour apporter la fraîcheur.",
  meaning: "C’est l’image d’une brise rafraîchissante sous le ciel d’été ; les plans sont stables.",
  explanation: "N’hésite pas sur l’avancée ou le retrait. Le moment propice arrive de lui-même, aussi les espoirs que tu poursuis n’ont pas besoin de causer d’anxiété.",
  interpretation: "Le soulagement peut arriver par une aide pas encore visible. Reçois avec gratitude l’assistance d’un bienfaiteur sincère, tout en poursuivant l’effort qui rend une telle aide utile.",
  advice: {
    Love: "Une rencontre, une présentation ou une médiation peuvent apaiser la solitude ou le conflit. Reconnais l’ouverture, mais laisse le choix mutuel déterminer la suite.",
    Career: "Combine un travail constant avec une ouverture à la recommandation ou au soutien. La pratique spirituelle peut offrir de la sérénité, mais elle ne remplace pas la préparation.",
    Wealth: "Les résultats restent en partie hors de contrôle. Utilise un service client éthique et des conditions de transaction saines plutôt que de supposer qu’une aide favorable garantit un gain."
  },
  reflection: "Quelle forme discrète d’aide pourrais-tu être prêt à remarquer et à recevoir ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250049775"
},
{
  id: 52,
  title: "Lot 52",
  poem: "Attraper la lune dans l’eau gaspille ton labeur.\nTout ce labeur est dépensé, et pourtant rien n’est gagné.\nNe fais pas confiance aux discours futiles et aux paroles imprudentes.\nUn effort mal appliqué rend le but difficile à atteindre.",
  meaning: "C’est l’image de vouloir attraper la lune dans l’eau ; ce qui est tenté ne s’achève pas.",
  explanation: "Ne croye pas les faux rapports. Ils gaspillent l’effort et troublent l’esprit. Les conditions à la maison sont défavorables, alors n’agis pas précipitamment.",
  interpretation: "La chose désirée peut être vue mais pas saisie par les moyens actuels. Réponds à la persuasion extérieure par la raison ; une aide qualifiée peut révéler une façon de transformer l’apparence en quelque chose de pratique.",
  advice: {
    Love: "Ce tirage considère cette poursuite comme vouée à rester vaine et conseille d’accepter une rupture plutôt que de dépenser plus de ta jeunesse pour elle.",
    Career: "Si la même recherche ou entreprise reste inaccessible, cesse de suivre les rumeurs, améliore ta conduite et tes relations, et cherche une voie plus concrète.",
    Wealth: "Ne confonde pas une image attrayante avec un rendement atteignable. Protège ton épargne, évite une affaire immobilière infaisable, et bâtis une vraie confiance client plutôt que de courir après les on-dit."
  },
  reflection: "Poursuis-tu la chose réelle, ou seulement son reflet ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250048158"
},
{
  id: 53,
  title: "Lot 53",
  poem: "Un temps de frustration se change en accomplissement.\nLe chant du dragon et le rugissement du tigre se répondent.\nUne route à travers les nuages bleus sera finalement atteinte.\nLa reconnaissance promise peut encore être attendue.",
  meaning: "C’est l’image du dragon et du tigre résonnant ensemble ; les affaires avancent agréablement et il y a de l’espoir.",
  explanation: "Quand on te dit d’aller, va ; quand on t’oriente, avance. Un passage s’ouvre de lui-même, et la fin peut apporter un bénéfice.",
  interpretation: "Un revers peut devenir la force qui développe le courage et la capacité. Quand une véritable ouverture apparaît, affronte-la directement plutôt que de laisser la difficulté antérieure décider de l’avenir.",
  advice: {
    Love: "Une déception précoce n’a pas à définir le lien. Affronte honnêtement la difficulté et vois si les deux personnes peuvent en tirer un engagement plus fort.",
    Career: "Traite un obstacle comme de l’information et de l’entraînement. Si le chemin sous-jacent reste sain, continue avec courage et une méthode viable.",
    Wealth: "L’adversité peut créer une opportunité, mais des prix bas ne garantissent pas un gain futur. Associe le courage à la diligence raisonnable, à des limites de risque et à la capacité d’attendre."
  },
  reflection: "Comment ce revers pourrait-il devenir un entraînement utile plutôt qu’un verdict final ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250047967"
},
{
  id: 54,
  title: "Lot 54",
  poem: "Un trésor gagné en rêve disparaît au réveil.\nCe qui est raconté de la montagne de la sorcière n’est qu’illusion.\nSi tu interroges le mariage, la maladie ou le litige,\nChercher un autre chemin est la voie appropriée.",
  meaning: "C’est l’image de gagner un trésor en rêve ; les apparences sont nombreuses, mais la substance est rare.",
  explanation: "Comme la lune dans l’eau, l’image change de longueur mais ne peut être possédée. Les circonstances ont leurs limites ; l’argumentation ne peut rendre solide ce qui n’est pas réel.",
  interpretation: "Le résultat désiré semble présent mais ne peut être obtenu sur cette voie. Ne te sacrifie pas pour une belle apparence ; cherche une autre voie pratique.",
  advice: {
    Love: "Détourne-toi d’une poursuite qui existe surtout dans l’espoir et laisse de la place à une relation avec un véritable sentiment mutuel.",
    Career: "Change l’orientation d’une recherche d’emploi improductive. Pour ce projet, un emploi salarié peut mieux convenir que porter seul tout le poids d’une entreprise.",
    Wealth: "Les promesses de richesse soudaine peuvent s’évaporer. Cherche une autre voie financière, et n’achète pas de bien en supposant qu’il doit forcément générer du profit."
  },
  reflection: "Quelle possibilité séduisante disparaît lorsque tu la confrontes à la réalité pratique ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250046602"
},
{
  id: 55,
  title: "Lot 55",
  poem: "Un digne père transmet sa voie au fils, et le fils au petit-fils.\nVêtements et subsistance sont abondants, et le foyer est riche.\nDans des salles honorées, les gens vivent heureux.\nMange quand tu as faim et dorme quand tu es fatigué.",
  meaning: "C’est l’image de joindre des tiges de bambou pour guider l’eau de source ; plans et espoirs sont favorables.",
  explanation: "La vertu ancestrale abrite les générations suivantes sous bénédiction et subsistance, apportant honneur et abondance au foyer.",
  interpretation: "Une tradition familiale saine, un foyer chaleureux et une bonne conduite héritée forment le soutien de ce tirage. Continue ces vertus plutôt que de traiter le confort comme un dû.",
  advice: {
    Love: "Fais connaître ton intérêt sans ostentation, respecte les conseils de la famille en planifiant un mariage, et use de tolérance plutôt que de fierté lors de petits différends.",
    Career: "Appuye-toi sur de saines traditions, des relations de confiance et le savoir déjà disponible dans ton foyer ou ta communauté.",
    Wealth: "Utilise le savoir établi et les réseaux avec responsabilité, et partage une véritable abondance à travers des causes utiles ; l’héritage ou les relations sont un soutien, non une garantie de réussite."
  },
  reflection: "Quelle valeur héritée mérite d’être transmise plutôt que simplement appréciée ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250045410"
},
{
  id: 56,
  title: "Lot 56",
  poem: "Le ravin est étroit, ses pierres rugueuses, et l’eau bruyante.\nPousser le bateau à la perche demande de la force et risque de blesser.\nLa route est orientée vers le large fleuve en avant,\nOù le vent est calme et la marée régulière, et l’effort peut s’alléger.",
  meaning: "C’est l’image d’un bateau dans un ruisseau étroit ; les affaires sont difficiles d’abord, plus faciles ensuite.",
  explanation: "Dans les hauts-fonds rocheux, pousser le bateau est difficile. Une fois dirigé vers le fleuve en avant, vent et voile peuvent avancer sans heurt.",
  interpretation: "Ne reste pas confiné dans un chenal qui exige un effort dangereux. Consulte les personnes concernées, suis les conseils de l’expérience, et refuse les raccourcis séduisants jusqu’à ce que l’agitation se soit calmée.",
  advice: {
    Love: "Demande la perspective d’une personne expérimentée et digne de confiance. Enquête soigneusement sur une nouvelle relation, et discute de l’engagement avec la famille plutôt que de décider seul.",
    Career: "Cherche des conseils auprès de personnes qui connaissent la route, surtout quand une offre semble inhabituellement tentante. Un plan solide compte plus que de forcer l’obstacle immédiat.",
    Wealth: "Étudie le marché, consulte une expérience qualifiée, et ne laisse pas de bonnes affaires apparentes ou des gains rapides t’entraîner dans un chenal coûteux."
  },
  reflection: "Qui connaît assez bien le large chenal pour t’aider à sortir de ce passage étroit ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250044383"
},
{
  id: 57,
  title: "Lot 57",
  poem: "Laisse les rumeurs oisives passer par tes oreilles comme le vent.\nDe bons vêtements et une bonne subsistance se tiennent sous le soleil de midi.\nTu devrais te souvenir de l’expérience des années passées.\nVotre compréhension d’alors s’accordera avec la mienne.",
  meaning: "C’est l’image d’un enfant voyant sa mère ; les affaires sont favorables quand des personnes serviables apparaissent.",
  explanation: "L’avancement et les projets sont très favorables. Avance avec une sincérité totale, et l’épanouissement peut suivre.",
  interpretation: "Ne danse pas au rythme de chaque rumeur. Valorise la vie stable déjà présente, souviens-toi de ce que l’expérience a enseigné, et accepte le soutien fiable de la famille, des amis ou d’une personne aînée.",
  advice: {
    Love: "La chaleur et la familiarité peuvent soutenir un lien, même quand il y a trop de bavardage. N’amplifie pas chaque remarque ou rumeur tierce ; use de mots gentils pour réparer des querelles inutiles.",
    Career: "Un contact utile ou un supérieur protecteur peut offrir du soutien. Garde ton propre jugement stable au lieu de suivre les rumeurs du bureau.",
    Wealth: "Contente-toi d’une subsistance adéquate, accepte un revenu stable modeste, et ne commerce ni ne dépense sur la base de rumeurs."
  },
  reflection: "Quelle vieille leçon peut empêcher les rumeurs d’aujourd’hui de te détourner ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250043026"
},
{
  id: 58,
  title: "Lot 58",
  poem: "Souviens-toi des conseils loyaux et des paroles bien intentionnées.\nNe cherche pas un métier différent ailleurs.\nJe t’exhorte à garder ton ancien gagne-pain.\nÉcarte le reste, et il y a peu de raison de t’inquiéter.",
  meaning: "C’est l’image de garder son gagne-pain établi ; n’agis pas précipitamment.",
  explanation: "Reste là où tu peux rester et suis l’ancienne route. Apprends quelque chose de nouveau en revoyant ce qui est connu ; pourquoi chercher un autre chemin ?",
  interpretation: "Favorise la substance pratique plutôt que la vanité. Écoute les conseils honnêtes même lorsqu’ils sont inconfortables, résiste à la tentation flatteuse, et continue à travailler fidèlement avec ce qui a fait ses preuves.",
  advice: {
    Love: "Juge un partenaire par sa loyauté, sa bonté et son intégrité plutôt que par son statut ou sa richesse. Utilise le même critère pour décider de t’engager ou de te réconcilier.",
    Career: "Le chemin le plus proche ou établi est favorisé. Applique des conseils expérimentés et ne recherche pas le changement simplement parce qu’un autre endroit paraît plus impressionnant.",
    Wealth: "Procède avec prudence, obéis à des règles de transaction saines, et maintiens l’activité dans ses limites appropriées. N’abandonne pas un plan éprouvé pour une promesse plus séduisante."
  },
  reflection: "Quel conseil honnête as-tu résisté parce qu’un chemin plus flatteur semblait plus brillant ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250042898"
},
{
  id: 59,
  title: "Lot 59",
  poem: "Tu grimpes tout droit à une haute tour pour te cacher,\nEt pourtant épines et broussailles l’encerclent de tous côtés.\nQui savait que la création l’avait ainsi arrangé ?\nL’accomplissement se change plutôt en déception.",
  meaning: "C’est l’image de s’en tenir au cours ordinaire et d’attendre le moment ; tiens-t’en à ce qui est établi.",
  explanation: "Comme quelqu’un troublé par la boisson, tu devrais t’en tenir à l’ancienne voie. Attends que le moment arrive, et évite d’ajouter faute ou tort.",
  interpretation: "Éviter ne supprime pas les conséquences. Affronte la part qui est la vôtre, corrige une conduite nuisible, réduis l’exposition, et use d’une action éthique plutôt que de dissimulation pour façonner ce qui vient.",
  advice: {
    Love: "Ce n’est pas un moment favorable pour forcer une union. Une poursuite peut mener au conflit, et après une séparation ce tirage favorise l’introspection plutôt qu’une poursuite renouvelée.",
    Career: "Une recherche ou une entreprise difficile appelle à la correction et à la retenue. Si les pertes continuent, se retirer peut réduire le dommage mieux que de maintenir les apparences.",
    Wealth: "La source met en garde contre des pertes d’investissement et d’affaires. Évite une nouvelle exposition, limite les dégâts dans une mauvaise vente, et ne traite pas la pratique morale comme une garantie de reprise."
  },
  reflection: "Quelle conséquence a besoin d’être affrontée directement plutôt que cachée ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250041098"
},
{
  id: 60,
  title: "Lot 60",
  poem: "Porter du bois pour éteindre un feu fait plus de fumée.\nLes flammes consument trois mille mondes puis mille autres.\nSi tu interroges des plans, des projets, un départ ou un retour,\nIl vaut mieux se ressaisir et cesser de s’inquiéter de l’affaire.",
  meaning: "C’est l’image de porter du bois pour éteindre un feu ; s’en tenir à l’ancien cours est plus favorable.",
  explanation: "Si nombreux soient les plans, un instant peut les terminer. Apaise ton cœur et reste stable ; alors seulement l’inquiétude peut s’apaiser.",
  interpretation: "La méthode actuelle nourrit le problème et peut répandre le tort au-delà de son point de départ. Arrête la boucle, calme-toi, et examine si l’approche opposée serait plus utile.",
  advice: {
    Love: "Ne cherche pas une relation simplement pour échapper à la solitude, ne presse pas une personne non consentante, ne force pas le progrès, ou ne poursuis pas le blâme après une trahison. Plus de pression peut approfondir la blessure.",
    Career: "Un esprit calme et une méthode changée sont essentiels. Ne réponds pas à de mauvais résultats par plus d’effort aveugle ou ne poursuis pas une promotion par le même comportement inefficace.",
    Wealth: "Un fort désir de profit peut aggraver le jugement. Fais une pause plutôt que d’investir davantage dans une idée perdante, reconsidère la méthode d’affaires, et évite de forcer une transaction immobilière."
  },
  reflection: "Quel remède tenté nourrit en réalité le problème ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250040170"
},
{
  id: 61,
  title: "Lot 61",
  poem: "De jour, récite de la poésie ; sous la lune, chante.\nJoue ton rôle à la fête et rie sans gêne.\nAu lieu de la réunion, peu peut rester caché.\nLes voix se joignent en applaudissements et en refrain sonore.",
  meaning: "C’est l’image de gens heureux s’amusant ; les affaires sont très favorables.",
  explanation: "Une personne gracieuse est dans la maison, chantant poèmes et chansons. La joie remplit le lieu, et un simple plaisir suffit.",
  interpretation: "Ce tirage associe un bon résultat à l’optimisme et à une bonne conduite. Rencontre les gens ouvertement, offre courtoisie et plaisir, et laisse même un rôle modeste contribuer à l’ensemble.",
  advice: {
    Love: "Accueille les gens chaleureusement, prends contact entre deux rencontres, et fais des invitations détendues. Un lien existant peut convenir à un engagement quand les deux vies s’accordent vraiment.",
    Career: "Présente-toi avec soin et courtoisie, et bâtis le travail autour d’un service respectueux. Bien traiter clients et collègues fait partie du résultat.",
    Wealth: "Un accueil chaleureux soutient l’activité et la négociation, mais l’optimisme ne remplace pas la diligence raisonnable. Que la générosité reste volontaire, non un marchandage contre des retours."
  },
  reflection: "Comment de bonnes manières et un plaisir sincère pourraient-ils améliorer la prochaine rencontre ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250039318"
},
{
  id: 62,
  title: "Lot 62",
  poem: "De l’aube au crépuscule, repose-toi sur le soutien du Bouddha.\nBien que le danger soit rencontré, il n’a pas besoin de devenir désastre.\nSi un bienfaiteur vient te guider en avant,\nAlors bénédiction et subsistance peuvent suivre ensemble.",
  meaning: "C’est l’image de s’en tenir à l’ancien cours en sécurité ; les affaires s’améliorent quand une personne serviable apparaît.",
  explanation: "Reste stable. Un nom peut devenir connu dans toutes les directions ; recommencer peut révéler du bon au sein de ce qui semblait dangereux.",
  interpretation: "Quand la difficulté apparaît, reste stable plutôt que d’agir précipitamment. Un bienfaiteur, un mentor ou une pratique spirituelle peuvent aider à révéler une route plus sûre vers une vie renouvelée.",
  advice: {
    Love: "Attends que l’obstacle actuel passe et reste ouvert à une présentation ou à un médiateur digne de confiance avant d’insister pour la cour, le mariage ou la réconciliation.",
    Career: "Préserve ta position tout en cherchant un guide capable, une recommandation ou un autre soutien. Une entreprise difficile peut avoir besoin de temps et d’aide extérieure pour reprendre son souffle.",
    Wealth: "Si les fonds sont bloqués ou l’activité tendue, cherche une assistance qualifiée avant d’agir. L’aide peut améliorer les choix, mais ni un bienfaiteur ni la prière ne garantissent le redressement."
  },
  reflection: "Quel type de conseil t’aiderait à avancer sans transformer la difficulté en danger ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250038878"
},
{
  id: 63,
  title: "Lot 63",
  poem: "Une aiguille fut perdue d’un bateau autrefois.\nAujourd’hui tu la cherches encore dans la mer.\nMême si l’aiguille d’origine pouvait être retrouvée,\nCela coûterait grand labeur et trouble d’esprit.",
  meaning: "C’est l’image de chercher une aiguille dans la mer ; les affaires consument la pensée et le labeur.",
  explanation: "La bénédiction est la base de la subsistance, et la subsistance peut semer d’autres bénédictions. Le point est clair : procède avec soin et retenue.",
  interpretation: "Une petite chose perdue peut exiger un effort hors de proportion avec sa valeur. Lâche prise là où tu le peux, garde le trouble mineur en perspective, et réserve ton énergie pour le chemin plus large.",
  advice: {
    Love: "Ne laisse pas une petite difficulté éclipser tout le lien. Après une rupture, pese si la récupération justifierait le coût émotionnel avant de réessayer.",
    Career: "Continue sur la route principale malgré de petits revers. Se battre pour un titre mineur ou changer de cap peut coûter plus d’attention que cela n’en rapporte.",
    Wealth: "Ne coure pas après une vieille perte simplement parce qu’elle te trouble encore. Compare l’effort et le risque de la transaction avec le gain modeste réellement disponible."
  },
  reflection: "Quelle petite récupération demande plus d’énergie qu’elle n’en vaut ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250037748"
},
{
  id: 64,
  title: "Lot 64",
  poem: "Un poisson aux écailles d’or nage dans les vagues bleu-vert,\nSecrètement entouré de filets de tous côtés.\nIl ne peut concevoir aucun moyen de se retourner et de s’échapper.\nÀ la porte des sources en contrebas, il se lamente seul.",
  meaning: "C’est l’image d’un poisson pris dans un filet ; vigilance et prévention sont de mise.",
  explanation: "Vivant parmi la poussière du monde, le malheur peut arriver sans prévenir. Remarque-le tôt et prémunis-toi d’avance pour éviter le désastre.",
  interpretation: "Une position libre et favorable peut être enfermée par un piège extérieur. La prévention compte le plus : examine les engagements tôt, car l’échappée devient difficile une fois que chaque côté est lié.",
  advice: {
    Love: "Évite un lien qui te piège dans un enchevêtrement non résolu. Si tu as déjà échappé à une séparation douloureuse, n’y retourne pas sans preuve claire de changement.",
    Career: "Examine les emplois, les promotions et les projets pour des contraintes cachées avant d’y entrer. Un déménagement prestigieux peut encore devenir confinant.",
    Wealth: "Ce tirage déconseille d’entrer dans un investissement ou un achat immobilier qui pourrait bloquer les fonds. Garde l’activité conservatrice et comprends les conditions de sortie à l’avance."
  },
  reflection: "Quel engagement a besoin d’un plan de sortie avant que tu n’y entres ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250036243"
},
{
  id: 65,
  title: "Lot 65",
  poem: "Le bonheur présent n’est pas encore le vrai bonheur.\nLe danger est-il dangereux, et la sécurité est-elle sûre ?\nPourquoi te couper la chair pour ne faire qu’une plaie ?\nIl vaut mieux garder ta place et attendre le retour du moment.",
  meaning: "C’est l’image de se couper la chair et de faire une plaie ; tiens-t’en à l’ancien cours et attends.",
  explanation: "Sache quand t’arrêter, et arrête-toi ; sache quand élargir le cœur, et sois à l’aise. Se couper la chair n’apporte que la même douleur.",
  interpretation: "Ne résous pas une pénurie en en créant une autre. Ce qui ressemble à un soulagement immédiat peut porter un tort caché ; arrête la réponse de rapiéçage et attends plutôt que de passer d’une plaie à l’autre.",
  advice: {
    Love: "Un nouveau partenaire, un engagement plus proche, ou un vieux lien ravivé peuvent sembler guérir la solitude présente tout en préservant le trouble sous-jacent. Regarde au-delà du premier soulagement.",
    Career: "Un emploi, un projet ou une promotion séduisants peuvent exiger un prix non visible au départ. Compte le coût total avant de quitter une position plus sûre.",
    Wealth: "Un gain apparent peut dissimuler une perte. Recule devant l’idée d’investissement ou d’affaire, examine soigneusement un bien, et évite de déplacer de l’argent simplement pour combler un autre manque."
  },
  reflection: "Guéris-tu le problème, ou déplace-toi la plaie ailleurs ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250035496"
},
{
  id: 66,
  title: "Lot 66",
  poem: "Sur une route dangereuse, cheval et voyageur vont loin.\nUn mouton séparé de son troupeau est acculé par un tigre.\nSur un haut-fond périlleux, un bateau rencontre vent et vagues renversantes.\nÀ la fin du printemps, des fleurs fanées subissent le gel qui tombe.",
  meaning: "C’est l’image d’intentions devenues entravées ; attends le moment.",
  explanation: "Reste immobile et stable. Tiens-toi dans tes justes limites et évite l’inquiétude inutile ; ne poursuis pas d’espoirs vains, mais vis à l’aise.",
  interpretation: "Plusieurs conditions faibles sont arrivées ensemble, laissant peu de place à la manœuvre. N’ajoute pas d’exposition ; reste immobile, protège l’essentiel, et laisse passer cet intervalle difficile.",
  advice: {
    Love: "Les conditions pour un lien nouveau ou existant sont médiocres, et poursuivre davantage ne devrait pas aider. Si une séparation est déjà en cours, ce tirage conseille de laisser aller cet attachement.",
    Career: "La préparation personnelle et le marché plus large ont tous deux besoin d’être renforcés. Évite de forcer un emploi, une promotion, un projet ou un changement avant que l’une de ces conditions ne s’améliore sensiblement.",
    Wealth: "N’attends pas de profit quand ta capacité et le marché sont tous deux faibles. Évite un nouvel investissement ou achat immobilier et garde une activité en difficulté sur la défensive."
  },
  reflection: "Quelle ressource essentielle a besoin de protection jusqu’à ce que les conditions environnantes s’améliorent ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250034214"
},
{
  id: 67,
  title: "Lot 67",
  poem: "Une balance dorée pèse aussi uniformément que ton cœur.\nRien n’est réduit ou augmenté, alourdi ou allégé.\nParce que ta nature de toute une vie est droite,\nMême sans écrits, les principes de la justice sont clairs.",
  meaning: "C’est l’image d’un cœur égal et droit ; les affaires demeurent stables et très favorables.",
  explanation: "Garde le cœur équilibré et honnête, et gère bien les relations humaines. Tiens-toi dans ton juste rôle, et tout sous le ciel est en paix.",
  interpretation: "Ce tirage lie l’accomplissement à la constance, au travail discret, à l’équité et à l’honnêteté simple. La profondeur dans une seule entreprise compte plus que le mouvement incessant ou le discours élaboré.",
  advice: {
    Love: "Favorise un dévouement stable et une compatibilité naturelle plutôt que l’étalage. Un lien de longue date peut être prêt à s’approfondir, et la réparation exige la même constance des deux côtés.",
    Career: "Travaille de manière pratique, approfondis un domaine d’expertise, et laisse un parcours de service honnête bâtir la reconnaissance avec le temps.",
    Wealth: "N’utilise un horizon long que pour des actifs que tu comprends et peux tenir prudemment. La spécialisation et une activité stable peuvent soutenir des rendements progressifs, mais la durée seule n’offre aucune garantie."
  },
  reflection: "Où la constance et une mesure équitable te serviraient-elles mieux qu’un autre changement ?",
  sourceUrl: "https://www.longcheng.org.tw/?act=jieqianyuandi&cmd=detail&ad_id=202211250033852"
},
{
  id: 68,
  title: "Lot 68",
  poem: "Joie et bénédiction remplissent le portail de ton foyer ;\nUne maison qui fait le bien devient brillante et prospère.\nMariage, récolte et chaque projet avancent ;\nMême la maladie rencontre le bon remède et s’apaise.",
  meaning: "L’image est celle d’une fin de printemps chaleureuse, où cent fleurs s’ouvrent d’elles-mêmes. La bonté ramène la bénédiction à la maison.",
  explanation: "N’hésite pas. Des personnes serviables apparaissent, et les affaires avancent sans heurt.",
  interpretation: "Ce tirage lie une bonne fortune durable à un foyer et à une vie bâtis sur la bonté. Les portes s’ouvrent plus facilement maintenant, et le soutien tend à arriver quand il est nécessaire.",
  advice: {
    Love: "Un moment favorable pour un engagement ou des projets familiaux. Laisse la chaleur et la générosité guider.",
    Career: "Des soutiens sont à proximité. Avance et accepte l’aide ou la reconnaissance.",
    Wealth: "Des gains stables sont favorisés. Garde les accords clairs et partage un peu de ta bonne fortune."
  },
  reflection: "Quelle bonté as-tu semée qui est maintenant prête à fleurir ?"
},
{
  id: 69,
  title: "Lot 69",
  poem: "En hiver, une branche de prunier se dresse sur la crête de la montagne ;\nSes feuilles tombent et ses rameaux sèchent, pourtant elle ne se brise jamais.\nUne fois la nouvelle du printemps chaud arrivée,\nElle fleurira de nouveau, la première parmi toutes les fleurs.",
  meaning: "L’image est celle d’une fleur de prunier d’hiver qui attend le printemps puis fleurit avant toutes les autres.",
  explanation: "Ce qui semble vide ne l’est pas. Attends que la saison tourne ; les choses vont mieux un peu plus tard.",
  interpretation: "Tu es dans une saison froide et dénudée, mais tes racines sont vivantes. Ce tirage promet une seconde floraison, souvent après un revers, tant que tu n’abandonnes pas pendant l’attente.",
  advice: {
    Love: "Une seconde chance ou un lien renouvelé sont possibles, mais cela demande du temps. Ne le précipite pas dans la saison froide.",
    Career: "Tiens bon à travers la période lente. La reconnaissance vient plus tard, et elle peut être forte.",
    Wealth: "Sois prudent avec l’argent pour l’instant et attends un meilleur moment avant de te développer."
  },
  reflection: "Qu’y a-t-il en toi qui est encore vivant, même dans cet hiver ?"
},
{
  id: 70,
  title: "Lot 70",
  poem: "Matin après matin, comme une abeille butinant les fleurs,\nTu te t’envoles vers le sud-ouest, puis vers l’est.\nQuand le printemps finit et que les fleurs fanent, il ne reste rien à trouver,\nPourtant le cœur continue de voler sur le vieux chemin.",
  meaning: "L’image est celle d’une abeille affairée qui vole sans cesse de fleur en fleur. S’agiter épuise le corps et le cœur.",
  explanation: "Le mouvement constant apporte peu. Rester immobile vaut mieux que davantage de calcul en ce moment.",
  interpretation: "Beaucoup d’efforts partent dans toutes les directions, mais la saison qui en valait la peine touche à sa fin. Ce tirage te demande d’arrêter de répéter un vieux schéma qui ne rapporte plus rien.",
  advice: {
    Love: "Un lien agité ou vagabond pourrait ne pas durer. Cherche la stabilité plutôt que l’excitation.",
    Career: "Courir après trop de choses à la fois t’épuise. Choisis-en une et laisse le reste de côté.",
    Wealth: "Dépenses et efforts dispersés peuvent mener à des pertes. Mets en pause les nouvelles affaires et protège ce que tu as."
  },
  reflection: "Quel vieux chemin suis-tu encore, bien que les fleurs aient disparu ?"
},
{
  id: 71,
  title: "Lot 71",
  poem: "Qui aurait cru que le dragon bleu descendrait sur la route animée ?\nUne femme d’autrefois s’est remariée une seconde fois.\nC’est comme placer deux flèches sur un seul arc ;\nSois prudent avant de te fixer sur le cheval-dragon.",
  meaning: "L’image est celle d’un arc portant deux flèches. Les choses viennent par deux, et ce qui était séparé peut se rejoindre.",
  explanation: "Les événements répétés sont fixés par le ciel. Protège-toi et attends le bon moment ; une seconde union peut être bonne.",
  interpretation: "Ce tirage parle de secondes chances et de choix divisés. Quelque chose peut arriver deux fois, ou tu peux faire face à deux chemins à la fois. Avance prudemment, et un lien renouvelé ou une seconde tentative peuvent encore bien tourner.",
  advice: {
    Love: "Une seconde relation ou des retrouvailles sont possibles. Sois honnête sur le passé avant d’avancer.",
    Career: "Tu détiens peut-être deux options. Évite le conflit et les ragots, et choisis-en une avec soin.",
    Wealth: "L’argent demande un effort supplémentaire maintenant. Surveille de près les accords et évite de doubler ton risque."
  },
  reflection: "Si tu ne pouvais garder qu’une de tes deux flèches, laquelle serait-ce ?"
},
{
  id: 72,
  title: "Lot 72",
  poem: "Pour récolter le miel des abeilles, il faut vouloir leur miel,\nMais tu crains la piqûre au bout de leur queue.\nUn autre chemin peut sembler s’ouvrir devant toi,\nEt pourtant dans l’obscurité il est aussi dense qu’un bois d’épines.",
  meaning: "L’image est celle de récolter le miel des abeilles : quelque chose de doux qui vient avec une piqûre.",
  explanation: "Regarde de près et ne force pas les choses. Ce que tu veux peut coûter plus d’effort qu’il n’y paraît.",
  interpretation: "Ce tirage avertit qu’une récompense tentante a un prix caché. Un raccourci qui semble ouvert peut mener dans les épines. Va lentement, vérifie les détails, et ne force pas ce qui ne viendra pas facilement.",
  advice: {
    Love: "L’attirance peut s’accompagner de peine. Prends le temps de connaître la personne avant d’aller plus loin.",
    Career: "Un chemin tentant peut cacher des ennuis. Vérifie les détails et évite de forcer le résultat.",
    Wealth: "Le profit peut sembler doux mais porter un risque. Sois prudent et lis les petites lignes."
  },
  reflection: "Quelle chose douce cherches-tu à atteindre, et quelle est sa piqûre ?"
},
{
  id: 73,
  title: "Lot 73",
  poem: "Quand le printemps arrive, le tonnerre gronde et cent créatures s’éveillent ;\nElles se retournent et sortent de la boue en grimpant.\nMaintenant tu sais aller et venir librement ;\nEn une seule matinée, tu peux devenir un dragon.",
  meaning: "L’image est celle du tonnerre de printemps réveillant chaque créature endormie. Un changement soudain t’élève.",
  explanation: "Le tonnerre a grondé et le moment a tourné. Aller et venir se passent bien, et des personnes serviables apparaissent.",
  interpretation: "Une longue période dormante se termine. Ce tirage parle d’un moment de réveil, d’un tournant de fortune qui te permet de te relever d’un lieu bas. Agis quand le tonnerre résonne.",
  advice: {
    Love: "Une relation peut s’animer ou commencer avec énergie. Laisse-toi voir tel que tu es.",
    Career: "Une percée est proche. Prépare-toi dès maintenant pour pouvoir bouger quand l’ouverture arrive.",
    Wealth: "Le printemps apporte une meilleure chance financière. De bons partenaires ou soutiens peuvent apparaître."
  },
  reflection: "Qu’est-ce qui est prêt à s’éveiller en toi ?"
},
{
  id: 74,
  title: "Lot 74",
  poem: "Comme une colombe qui vole d’elle-même dans la cage,\nTu souhaites faire demi-tour, mais ne trouve aucune issue.\nSud, nord, est et ouest, il est difficile de sortir ;\nCe tirage craint un regret sans fin.",
  meaning: "L’image est celle d’un oiseau tombé dans un piège. De nombreuses directions sont bloquées.",
  explanation: "Il est difficile de sortir dans n’importe quelle direction. Beaucoup est vide, peu est réel.",
  interpretation: "C’est un tirage de sentiment de blocage, souvent dans une situation où tu es entré toi-même. Lutter plus fort n’ouvrira pas la cage. Reste calme, évite de nouveaux engagements, et attends l’aide ou un changement de conditions.",
  advice: {
    Love: "Une relation peut sembler étouffante ou blessante. Ne prends pas un grand engagement maintenant.",
    Career: "Les options semblent bloquées. Évite les nouveaux projets et protège ta position.",
    Wealth: "Pertes et mauvaises affaires sont probables. Évite les nouveaux investissements et de prêter de l’argent."
  },
  reflection: "Par où es-tu entré, et quelle petite porte pourrait encore mener dehors ?"
},
{
  id: 75,
  title: "Lot 75",
  poem: "C’est tout comme porter un tigre par-dessus une haute montagne,\nTremblant de peur, ton courage changé en glace.\nPourtant avant que tu ne le saches, les choses tournent bien ;\nIl faut tout de même protéger ta propre sécurité.",
  meaning: "L’image est celle de traverser le danger la peur au cœur. La route est difficile, mais il y a une issue.",
  explanation: "Il y a des peurs sur des peurs et des blocages devant, et pourtant un bon résultat peut arriver de manière inattendue. Protège-toi.",
  interpretation: "Ce tirage décrit un tronçon de route effrayant. Il ne promet pas la facilité, mais il dit que tu peux t’en sortir en restant prudent. Ne prends pas de risques supplémentaires tant que tu portes quelque chose de lourd.",
  advice: {
    Love: "L’amour peut sembler tendu ou incertain. Va lentement et protège-toi.",
    Career: "Un passage effrayant au travail peut bien se terminer. Sois prudent et ne prends pas de raccourcis.",
    Wealth: "Sois prudent avec l’argent. Évite les affaires dont tu n’es pas sûr."
  },
  reflection: "Quelle chose lourde portes-tu, et comment pourrais-tu la porter plus en sécurité ?"
},
{
  id: 76,
  title: "Lot 76",
  poem: "Poissons et dragons nagent ensemble, semblables dans leurs espoirs ;\nAttends patiemment dans la mare profonde jusqu’à ce que la fortune coule.\nAlors un matin, sans avertissement, ta tête s’élève au-dessus de l’eau ;\nUn bond à travers la Porte de Yu te mène au palais du dragon.",
  meaning: "L’image est celle d’un poisson pas encore transformé, attendant dans l’eau profonde son moment.",
  explanation: "Même avec une bonne fondation, tu dois attendre le bon moment. Reste discret et n’agis pas précipitamment.",
  interpretation: "Tu es parmi beaucoup d’autres aux espoirs semblables, et le changement n’est pas encore arrivé. Ce tirage demande de la patience et une préparation constante, promettant une ascension soudaine quand le moment viendra.",
  advice: {
    Love: "L’amour peut venir plus tard que tu ne l’espères. Garde ton cœur ouvert et patient.",
    Career: "Continue à bâtir discrètement. Quand le moment vient, il peut venir tout d’un coup.",
    Wealth: "L’argent croît lentement en ce moment. Tiens bon et attends un meilleur moment."
  },
  reflection: "Comment peux-tu devenir plus fort pendant que tu attends dans l’eau profonde ?"
},
{
  id: 77,
  title: "Lot 77",
  poem: "En rêve tu parles de grande richesse ;\nLa renommée flotte depuis au-delà des nuages, tout entière vide.\nL’eau est lointaine, les montagnes éloignées, difficile à croire ;\nSeulement quand un guide montrera le chemin souriras-tu.",
  meaning: "L’image est celle de trouver un trésor en rêve. Beaucoup de ce que tu espères n’est pas encore réel.",
  explanation: "Parler d’un rêve reste un rêve. Attends un bon moment et un guide pour te montrer le chemin.",
  interpretation: "Ce tirage avertit doucement que certaines promesses sont plus de l’espoir que de la substance. Les choses lointaines sont difficiles à vérifier. Ne compte pas sur ce que tu ne peux pas voir, et cherche une personne digne de confiance pour te guider.",
  advice: {
    Love: "Certains sentiments peuvent être plus fantaisie que réalité. Cherche ce qui est réel et stable.",
    Career: "De grandes promesses peuvent être vides. Demande conseil à une personne de confiance avant d’agir.",
    Wealth: "Le profit peut être imaginé plutôt que réel. Évite les affaires que tu ne peux pas vérifier."
  },
  reflection: "Quel espoir a besoin d’un pas pratique et réel avant que tu ne puisses lui faire confiance ?"
},
{
  id: 78,
  title: "Lot 78",
  poem: "Eau froide, pas encore bouillie en vapeur ;\nNi froide ni chaude, mais agréablement tiède.\nTu peux voyager le monde entier sans ennui,\nCar tu portes en toi une centaine de talents.",
  meaning: "L’image est celle de l’eau à la température idéale. L’équilibre et la capacité te portent à travers.",
  explanation: "Comme un prisonnier gracié ou un patient rencontrant un bon médecin, les choses s’ouvrent. Plans et souhaits se déroulent sans heurt.",
  interpretation: "Ce tirage loue l’équilibre et la capacité réelle. Tu n’as pas besoin d’extrêmes. Parce que tu as des compétences et un tempérament stable, de nombreux chemins te sont ouverts maintenant.",
  advice: {
    Love: "Une relation calme et équilibrée est favorisée. Une chaleur stable compte plus que le feu.",
    Career: "Tes compétences sont ta force. Utilise-les, et les portes s’ouvriront.",
    Wealth: "Les affaires d’argent se déroulent sans heurt. Un effort constant apporte de bons résultats."
  },
  reflection: "Lequel de tes talents pourrait t’ouvrir une porte en ce moment ?"
},
{
  id: 79,
  title: "Lot 79",
  poem: "Tu as fait un vœu dans le besoin, demandant à être protégé ;\nMaintenant tu es en sécurité, mais le vœu n’est pas encore acquitté.\nN’oublie pas les vraies paroles du sage ;\nLa grâce du ciel est éclatante ; ne la prends pas à la légère.",
  meaning: "L’image est celle d’une promesse faite dans un moment difficile puis oubliée. Fais confiance à ce qui est réel, non à ce qui est vide.",
  explanation: "Ne te précipite pas. Tiens les promesses que tu as fais, et ne tiens pas les bénédictions pour acquises.",
  interpretation: "Ce tirage te rappelle d’honorer tes engagements, surtout ceux pris quand tu avais peur. La gratitude et le suivi maintiennent la bonne fortune stable. Évite les paroles vides et reste avec ce qui est solide.",
  advice: {
    Love: "Tiens les promesses que tu as fais en amour. La confiance se bâtit sur le suivi.",
    Career: "Reste dans ton rôle et finis ce que tu te t’es engagé à faire.",
    Wealth: "Garde les affaires d’argent modestes et honnêtes. N’en demande pas trop."
  },
  reflection: "Y a-t-il une promesse que tu as faite et qui t’attend encore ?"
},
{
  id: 80,
  title: "Lot 80",
  poem: "Tu as grimpé tout droit la montagne pour apprendre les voies des immortels,\nNe sachant pas qu’un jour l’empereur t’appellerait.\nSoleil et lune brillent sur toi depuis un ciel clair ;\nAvec un cœur droit, ton nom voyagera à travers les quatre mers.",
  meaning: "L’image est celle d’un guide qui te mène vers le haut. La reconnaissance vient d’un cœur honnête.",
  explanation: "Ce qui commence bien finit bien. N’erre pas d’est en ouest ; le soutien viendra encore et encore.",
  interpretation: "Ce tirage parle d’une reconnaissance inattendue. Tandis que tu travailles tranquillement sur toi-même, quelqu’un le remarque. Reste honnête et concentré, et de bonnes choses se rassemblent autour de toi.",
  advice: {
    Love: "Un bon parti est favorisé. L’honnêteté attire la bonne personne.",
    Career: "Une reconnaissance inattendue ou un appel peuvent survenir. Continue à travailler avec intégrité.",
    Wealth: "Les affaires d’argent vont bien. Reste concentré plutôt que de courir après chaque occasion."
  },
  reflection: "Quel travail honnête fais-tu, que quelqu’un pourrait bientôt remarquer ?"
},
{
  id: 81,
  title: "Lot 81",
  poem: "Les feuilles du wutong tombent ; l’automne touche presque à sa fin ;\nLe voyageur rentre chez lui, dérivant comme un nuage.\nRends grâce que le ciel prête sa force ;\nUn vent favorable ramène le bateau chargé de trésor.",
  meaning: "L’image est celle des feuilles d’automne qui tombent tandis qu’un voyageur rentre chez lui. Ce qui commence difficilement finit bien.",
  explanation: "Ce que ton cœur recherche vraiment, le ciel le soutiendra. Les projets peuvent avancer.",
  interpretation: "Ce tirage décrit un retour tardif mais bon. Après une longue saison loin de chez soi ou une période difficile, un vent favorable te ramène enfin avec quelque chose de précieux. Difficile d’abord, bon à la fin.",
  advice: {
    Love: "Quelqu’un peut revenir, ou une relation peut retrouver l’harmonie après une période difficile.",
    Career: "Les projets peuvent avancer maintenant. Une réussite tardive reste une réussite.",
    Wealth: "Les gains peuvent venir plus tard dans la saison. La patience apporte un bon retour."
  },
  reflection: "Qu’est-ce que tu ramènes de cette longue saison ?"
},
{
  id: 82,
  title: "Lot 82",
  poem: "Des flammes ardentes bondissent vers le ciel,\nEt pourtant au milieu du feu un lotus pousse.\nFinalement il n’en est pas blessé ;\nIl continue de produire des feuilles et de faire pousser racines et branches.",
  meaning: "L’image est celle d’un lotus poussant hors de la boue et du feu. Cela paraît dangereux mais tu n’es pas détruit.",
  explanation: "Bien que tu rencontrais le danger, tu n’es pas réellement blessé. Des aides apparaissent en chemin.",
  interpretation: "Ce tirage montre une épreuve qui paraît pire qu’elle ne l’est. Tu peux affronter chaleur, conflit ou pression, mais quelque chose en te continue de grandir. Sois prudent, évite les personnes mesquines, et fais confiance à ta résilience.",
  advice: {
    Love: "L’amour peut rencontrer des obstacles ou de la tension. Reste calme et protège ce qui est bon.",
    Career: "La pression est forte, et certaines personnes peuvent créer des remous. Garde la tête baissée et continue à travailler.",
    Wealth: "L’argent demande un travail difficile maintenant. Évite les partenaires risqués et les nouveaux paris."
  },
  reflection: "Qu’est-ce qui continue de grandir en toi, même dans la chaleur ?"
},
{
  id: 83,
  title: "Lot 83",
  poem: "Comme la lune au troisième, quatrième ou cinquième soir,\nÀ moitié là et à moitié manquante, pas encore ronde.\nAttends jusqu’à la brillante quinzième nuit,\nEt la lumière sera partout, pleine partout.",
  meaning: "L’image est celle d’un croissant de lune pas encore plein. Les choses seront complètes avec le temps.",
  explanation: "Tiens-t’en à ce que tu as et attends le bon moment. Tout va bien quand la lune est pleine.",
  interpretation: "Ce tirage dit que ta situation est incomplète pour l’instant, non pas échouée. Comme la lune, elle grandit vers la plénitude. La patience est le travail principal, et le temps fera le reste.",
  advice: {
    Love: "Une relation peut être à moitié formée. Laisse-lui le temps de devenir entière.",
    Career: "Les choses ne sont pas encore complètes. Attends le bon moment avant de grands mouvements.",
    Wealth: "Garde l’argent stable et attends un meilleur moment."
  },
  reflection: "Qu’est-ce qui est à moitié plein dans ta vie et n’a besoin que de plus de temps ?"
},
{
  id: 84,
  title: "Lot 84",
  poem: "Perdre sa vertu pour un nom, à quoi bon ?\nJe crains que la bonne fortune ne se change en mauvaise.\nIvre, tu ne sais pas où tu vas,\nRêvant vaguement dans l’ombre des pins verts.",
  meaning: "L’image est celle d’un poisson hors de l’eau froide. Quelque chose de bon manque, et bouger maintenant n’est pas sage.",
  explanation: "Même la bonne fortune peut changer. N’agis pas précipitamment et ne bouge pas maintenant.",
  interpretation: "Ce tirage met en garde contre la poursuite de la réputation ou du plaisir au prix de ton intégrité. Ce qui semble bon peut tourner mal, et un jugement embrumé égare. Reste sobre, reste honnête, et évite les grands changements.",
  advice: {
    Love: "Méfie-toi d’une relation qui trouble ton jugement. Ne te précipite pas dans l’engagement.",
    Career: "N’échange pas tes valeurs contre un statut. Évite les mouvements risqués ou les changements d’emploi maintenant.",
    Wealth: "Des projets financiers peuvent échouer. Évite la spéculation et les gros achats."
  },
  reflection: "Où pourrais-tu échanger quelque chose de réel contre quelque chose qui semble seulement bon ?"
},
{
  id: 85,
  title: "Lot 85",
  poem: "Les nuages se dissipent de la route de montagne devant toi ;\nTout revient, et la lune est à nouveau pleine.\nSi tu te réveilles du rêve des livres et de l’étude,\nUn aide guidera tes pas vers la haute terrasse.",
  meaning: "L’image est celle des fleurs qui refleurissent à la fin du printemps. La réussite peut venir tard mais elle vient.",
  explanation: "Ce qui est ancien peut refleurir, et le printemps tardif peut à nouveau s’épanouir. Les choses changent pour le mieux plus tard.",
  interpretation: "Ce tirage parle d’un tournant tardif vers le mieux. Le brouillard se lève, et quelqu’un t’aide à t’élever. Il te demande de te réveiller de vieilles idées et de prendre des mesures pratiques, et promet qu’une réussite tardive reste réelle.",
  advice: {
    Love: "L’amour peut venir plus tard dans la vie ou après une longue attente. Reste ouvert.",
    Career: "Mets un effort constant. Un mentor peut t’élever plus tard.",
    Wealth: "L’argent vient avec l’effort, et peut arriver plus tard que tu ne l’espérais."
  },
  reflection: "De quel vieux rêve dois-tu te réveiller pour qu’un nouveau pas puisse commencer ?"
},
{
  id: 86,
  title: "Lot 86",
  poem: "Le printemps vient et les fleurs s’épanouissent sur la terrasse au soleil ;\nDe dix mille lieues au loin, des chariots apportent un trésor.\nSi tu peux chevaucher les trois grandes vagues à la Porte de Yu,\nCe sera comme un coup de tonnerre sur terrain plat.",
  meaning: "L’image est celle d’être reçu à la cour. L’un des meilleurs tirages : les souhaits se réalisent.",
  explanation: "Comme un pauvre trouvant un trésor, tes espoirs correspondent à ton cœur. Grande fortune et grand gain.",
  interpretation: "C’est l’un des tirages les plus favorables. L’effort et le moment se rejoignent, et le succès peut arriver avec une force surprenante. Avance avec confiance.",
  advice: {
    Love: "Un moment très favorable pour l’amour et l’engagement.",
    Career: "Un grand pas en avant est possible : examens, promotions et nouveaux rôles sont favorisés.",
    Wealth: "La chance financière est forte. Reste tout de même attentif aux détails."
  },
  reflection: "Si c’était ton moment, qu’avancerais-tu pour faire ?"
},
{
  id: 87,
  title: "Lot 87",
  poem: "À mi-chemin de la crête, le soleil sombre derrière les collines ;\nLes falaises escarpées et les rochers ne sont pas encore sûrs.\nLève les yeux vers le ciel pour sa protection,\nEt tu vis encore des temps paisibles.",
  meaning: "L’image est celle de tamiser le sable et de trouver de l’or. L’effort est nécessaire, mais il y a de l’aide.",
  explanation: "Travaille dur, et quelque chose de précieux apparaît. Des personnes serviables sont présentes.",
  interpretation: "Tu es au milieu d’une montée difficile avec la lumière qui faiblit. Ce tirage ne dit pas que le danger a disparu, mais il dit que tu es protégé et encore en sécurité. Continue prudemment, et ton effort révélera quelque chose de réel.",
  advice: {
    Love: "L’amour a quelques obstacles. Sois patient et stable.",
    Career: "Le travail est épuisant et la route est raide. Continue prudemment, et le soutien viendra.",
    Wealth: "L’argent demande un effort. Sois prudent et ne te précipite pas."
  },
  reflection: "Quel or pourrais-tu trouver si tu continuais à tamiser un peu plus longtemps ?"
},
{
  id: 88,
  title: "Lot 88",
  poem: "Un tigre sculpté dans le bois se tient à la porte ;\nIl paraît féroce, mais ne peut blesser personne.\nIl est dit clairement qu’il n’y a rien à craindre,\nEt pourtant l’inquiétude, le doute et la peur remplissent ton cœur.",
  meaning: "L’image est celle d’un tigre de bois : effrayant à l’extérieur, inoffensif à l’intérieur.",
  explanation: "C’est une alerte avec peu derrière elle. Faire le bien maintenant apporte de meilleurs jours plus tard.",
  interpretation: "Ce tirage dit que beaucoup de ce que tu crains n’est pas aussi dangereux qu’il n’y paraît. Ton anxiété peut être plus grande que la menace réelle. Évite tout de même les disputes et sois prudent avec les personnes qui parlent beaucoup.",
  advice: {
    Love: "L’inquiétude peut nuire à une relation plus que les faits. Parle ouvertement.",
    Career: "Une menace au travail peut n’être que du bruit. Évite les ragots et reste calme.",
    Wealth: "Ne laisse pas la peur te pousser vers des décisions financières hâtives. Reste stable."
  },
  reflection: "Le tigre à ta porte est-il réel, ou sculpté dans le bois ?"
},
{
  id: 89,
  title: "Lot 89",
  poem: "Allant et venant, tes projets sont grandement bénis ;\nComme un jade sans défaut caché dans une pierre.\nSi un aide vient montrer le chemin,\nTu trouveras le trésor, et la joie brillera.",
  meaning: "L’image est celle d’une pierre précieuse cachée dans une pierre brute. Quelque chose de précieux attend d’être découvert.",
  explanation: "Avec un guide, le trésor sort. Les choses vont comme ton cœur le souhaite.",
  interpretation: "Ce tirage dit qu’il y a une vraie valeur dans ta situation, même si elle est encore cachée. Avec le bon aide ou la bonne perspective, elle sort au jour. Un moment favorable pour les projets et les partenariats.",
  advice: {
    Love: "Un bon parti peut être plus proche que tu ne le penses. Regarde sous la surface.",
    Career: "Un mentor ou un partenaire peut aider à révéler tes forces. Accepte les conseils.",
    Wealth: "La chance financière est bonne, surtout avec les bons conseils."
  },
  reflection: "Quel jade caché quelqu’un pourrait-il t’aider à voir ?"
},
{
  id: 90,
  title: "Lot 90",
  poem: "Soudain de bonnes nouvelles s’envolent vers le ciel ;\nUn bateau revient chargé de trésor du mont Tai.\nSi tu demandes si la route à venir est bonne,\nIl y a encore des aides devant toi pour te pousser en avant.",
  meaning: "L’image est celle de la réussite et de la reconnaissance qui arrivent. Joie et bénédictions augmentent.",
  explanation: "Si tu interroges la réussite, les aides sont déjà devant toi. Avance.",
  interpretation: "Ce tirage apporte de bonnes nouvelles et de l’élan. L’aide n’est pas seulement derrière toi, mais aussi devant toi. Un moment favorable pour agir sur tes projets.",
  advice: {
    Love: "De bonnes nouvelles en amour sont probables. Un moment favorable pour avancer.",
    Career: "Réussite et reconnaissance sont favorisées. Continue ; des aides sont devant.",
    Wealth: "La chance financière est forte. Traite tout de même les détails avec soin."
  },
  reflection: "Quelle bonne nouvelle es-tu prêt à recevoir ?"
},
{
  id: 91,
  title: "Lot 91",
  poem: "Ton front soucieux se lisse et tu te distingues de la foule ;\nLa route à venir change, apportant joie et richesse.\nUne grande route s’ouvre, aussi large que le ciel ;\nTout ce que tu entreprendras satisfera ton cœur.",
  meaning: "L’image est celle d’une route claire s’ouvrant devant toi. Un temps de perspectives brillantes.",
  explanation: "Il y a une route, et tu peux avancer sur elle.",
  interpretation: "L’inquiétude cède la place à l’ouverture. Ce tirage dit que le chemin à venir est large et clair, et que des projets honnêtes se dérouleront bien. Avance.",
  advice: {
    Love: "Un moment heureux et ouvert pour l’amour.",
    Career: "La route est grande ouverte. Avance avec tes projets.",
    Wealth: "L’argent et les gains sont favorisés."
  },
  reflection: "Maintenant que la route est ouverte, où veux-tu marcher ?"
},
{
  id: 92,
  title: "Lot 92",
  poem: "Dès l’enfance tu as travaillé comme marchand, faisant tes propres projets ;\nRichesse et bénédictions viennent en abondance sans que tu les poursuives.\nSi tu cherches quelque chose pour toi seul,\nTu pars lettré et tu reviens champion.",
  meaning: "L’image est celle d’un effort constant depuis le jeune âge. Ce que tu as bâti lentement porte maintenant ses fruits.",
  explanation: "Du petit au grand, sans obstacle. Travaille avec diligence et frugalité, et il n’y a rien à craindre.",
  interpretation: "Ce tirage récompense un effort long et constant. Des compétences et des habitudes bâties sur de nombreuses années apportent maintenant une réussite qui paraît presque sans effort. Un très bon moment pour les objectifs personnels.",
  advice: {
    Love: "Un bon moment pour l’engagement et fonder une famille.",
    Career: "Ton long effort porte ses fruits. Les objectifs personnels et les examens sont favorisés.",
    Wealth: "Une activité stable et honnête apporte de bons résultats."
  },
  reflection: "Qu’as-tu bâti tranquillement pendant des années ?"
},
{
  id: 93,
  title: "Lot 93",
  poem: "Les plumes du phénix sont trempées par la pluie ;\nPour l’instant même les petits moineaux le malmènent.\nMais un jour les nuages se dissiperont,\nEt tu lisseras tes plumes et tu tiendras à nouveau debout.",
  meaning: "L’image est celle d’un phénix pris sous la pluie. Un grand être est maltraité pour un temps.",
  explanation: "Les gens mesquins peuvent avoir le dessus pour l’instant. Reste à l’écart et attends que le moment change.",
  interpretation: "Tu es peut-être sous-estimé ou malmené en ce moment. Ce tirage dit que c’est temporaire. Ne livre pas chaque petite bataille. Protège ta dignité et attends que les nuages se dissipent.",
  advice: {
    Love: "L’amour peut être retardé ou mal compris. Ne poursuis pas ; sois patient.",
    Career: "D’autres peuvent avancer injustement. Reste stable ; ton moment viendra.",
    Wealth: "Garde l’argent stable. Attends avant d’agir."
  },
  reflection: "Comment peux-tu protéger ta dignité jusqu’à ce que la pluie s’arrête ?"
},
{
  id: 94,
  title: "Lot 94",
  poem: "Une bonne personne ne devrait pas agir comme une personne mesquine ;\nSi tu glisses, de nombreuses disputes suivront.\nUne cithare a besoin d’un véritable ami qui comprenne sa musique ;\nGarde tes habitudes dans le calme, et tu iras bien.",
  meaning: "L’image est celle d’un musicien cherchant le seul ami qui entende vraiment. Rencontre ceux qui te comprennent.",
  explanation: "Ce n’est qu’avec un véritable ami que tu peux partager ton cœur. Ne te mêle pas des affaires des autres.",
  interpretation: "Ce tirage met en garde contre le fait de se laisser entraîner dans un conflit mesquin ou d’agir contre son caractère. Des erreurs maintenant peuvent apporter des disputes. Partage ton cœur seulement avec ceux qui te comprennent vraiment, et garde une routine calme et stable.",
  advice: {
    Love: "Cherche quelqu’un qui te comprend vraiment. Ne précipite pas l’amour.",
    Career: "Évite la politique de bureau et les ragots. Reste discrètement fiable.",
    Wealth: "Sois prudent avec l’argent. Attends avant de conclure des affaires."
  },
  reflection: "Qui entend vraiment ta musique ?"
},
{
  id: 95,
  title: "Lot 95",
  poem: "Ton ambition et ta bonne réputation reposent sur ce jour même ;\nNe te plains pas que le prix soit élevé ou la fondation faible.\nQuand tu entendras le coq doré t’apporter la nouvelle,\nArgent, fortune et bénédiction viendront à toi.",
  meaning: "L’image est celle de l’ambition se transformant en renommée. L’effort et la résolution apportent des résultats.",
  explanation: "Avec une volonté forte et un travail constant, il n’est pas trop tard. Quand le coq doré chante, la joie suit.",
  interpretation: "Ce tirage encourage l’engagement. N’hésite pas parce que le coût semble élevé. Travaille avec constance, et de bonnes nouvelles, comme le chant d’un coq à l’aube, arriveront.",
  advice: {
    Love: "L’engagement en amour peut prendre un peu plus de temps, mais il peut arriver.",
    Career: "Ton effort compte maintenant. N’abandonne pas parce que cela semble coûteux.",
    Wealth: "L’argent vient avec un travail difficile. Sois patient pour la récompense."
  },
  reflection: "Quel prix es-tu prêt à payer pour ce que tu veux vraiment ?"
},
{
  id: 96,
  title: "Lot 96",
  poem: "Haute et majestueuse, la pagode n’est pas un spectacle ordinaire ;\nDe tous côtés, elle brille de lumière.\nJe t’exhorte à fixer ta volonté et à t’incliner avec dévotion ;\nFaites le bien, et le ciel enverra des bénédictions.",
  meaning: "L’image est celle d’une pagode brillante. Bénédictions et vertu deviennent visibles de tous.",
  explanation: "Les bénédictions que tu as cultivées sont vues par tous. Ne t’inquiète pas ; la bonne fortune est déjà fixée.",
  interpretation: "Ce tirage loue une vie de bonté et de dévotion. Le bien que tu fais crée une lumière visible autour de toi. Continue à faire le bien, et les bénédictions suivront naturellement.",
  advice: {
    Love: "Un moment harmonieux et béni pour l’amour.",
    Career: "Ta bonne réputation brille. Continue à travailler avec intégrité.",
    Wealth: "L’argent est favorisé quand il est gagné honnêtement."
  },
  reflection: "Quel bien peux-tu faire aujourd’hui, simplement parce que c’est bien ?"
},
{
  id: 97,
  title: "Lot 97",
  poem: "Une chandelle allumée dans le vent projette des ombres vides et tremblantes ;\nDans un flou, elle peint des fleurs dans un miroir.\nMontagnes et rivières attendent d’être mises en ordre,\nMais qui savait que ce n’était qu’un radeau de rêve à la dérive ?",
  meaning: "L’image est celle d’une chandelle dans le vent. Ce qui paraît grandiose peut être fragile ou irréel.",
  explanation: "Richesse et position suivent leur propre destin. Ne force pas les plans ; beaucoup n’est que nom avec peu de gain.",
  interpretation: "Ce tirage avertit que certains plans sont comme des fleurs dans un miroir : beaux mais non solides. Les choses peuvent s’échapper comme une chandelle dans le vent. Ne poursuis pas de grandes ambitions maintenant ; protège ce qui est réel.",
  advice: {
    Love: "Une relation peut être plus illusion que substance. Regarde attentivement.",
    Career: "Les grands plans peuvent être fragiles. Concentre-toi sur de petits pas solides.",
    Wealth: "Ne poursuis pas un profit qui pourrait être illusoire. Reste prudent."
  },
  reflection: "Lesquels de tes plans sont des fleurs dans un miroir, et lesquels sont réels ?"
},
{
  id: 98,
  title: "Lot 98",
  poem: "Dans tous tes allers, venues et projets, il vaut mieux attendre ;\nJe crains qu’une inquiétude oisive ne crée des ennuis.\nComme un oiseau qui vole dans un filet,\nCombien de temps une telle rencontre peut-elle durer ?",
  meaning: "L’image est celle de s’en tenir à l’ancienne voie et d’attendre de l’aide. Les choses sont lentes et ne vont pas comme tu le souhaites.",
  explanation: "Tiens-t’en à ce que tu sais, suis le moment, et attends qu’un aide arrive.",
  interpretation: "Ce tirage conseille le délai. Agir maintenant risque de marcher dans un piège, et l’inquiétude peut créer des problèmes qui n’ont pas besoin d’exister. Garde ta position et attends de meilleures conditions.",
  advice: {
    Love: "Une relation pourrait ne pas durer ou apporter des ennuis. Ne te précipite pas.",
    Career: "Évite les nouveaux mouvements et méfie-toi des personnes qui causent des ennuis.",
    Wealth: "Risque de perte. Évite les investissements et les grosses dépenses."
  },
  reflection: "Que peux-tu simplement laisser tranquille pour l’instant ?"
},
{
  id: 99,
  title: "Lot 99",
  poem: "Tu retiens le cheval et lève le fouet pour charger en avant ;\nLa moitié est inquiétude et danger, l’autre moitié désastre.\nC’est tout comme une maison prise dans un incendie,\nEt quand le ciel envoie la pluie, elle n’est déjà plus que cendres.",
  meaning: "L’image est celle d’une moitié d’inquiétude et d’une moitié de joie. Les temps difficiles appellent à faire le bien.",
  explanation: "Ne te bats pas sur le bien et le mal. Dans une saison difficile, fais simplement le bien.",
  interpretation: "C’est un tirage difficile. Charger en avant maintenant risque la perte, et l’aide peut arriver trop tard. La réponse sage est de ralentir, de protéger ce qui reste, d’éviter le conflit, et de se concentrer sur la bonté jusqu’à ce que la saison passe.",
  advice: {
    Love: "Les relations peuvent subir des tensions ou des pertes. Sois doux et évite le conflit.",
    Career: "Évite les mouvements précipités. Protège ta position et ne charge pas en avant.",
    Wealth: "Haut risque de perte. Évite les investissements, les emprunts et les gros achats."
  },
  reflection: "Que peux-tu protéger, et quelle bonté peux-tu offrir, dans cette saison difficile ?"
},
{
  id: 100,
  title: "Lot 100",
  poem: "Le Bouddha et les divinités t’ont montré ce qui t’attend ;\nLes propos insensés ne feront que te laisser plus confus.\nUn aîné qui tire ce lot le comprendra ;\nIl vaut mieux s’en tenir aux anciennes voies et attendre le moment.",
  meaning: "L’image est celle de rester stable et immobile. Tous les messages ont été donnés.",
  explanation: "Ce tirage complète les cent. Reste avec ce que tu sais et attends le bon moment.",
  interpretation: "Le dernier tirage te demande d’arrêter de chercher plus de réponses et d’arrêter d’écouter des voix confuses. Tiens-toi à ce qui est stable et éprouvé, et laisse le temps apporter le prochain pas.",
  advice: {
    Love: "Ne force pas l’amour maintenant. Garde ce qui est stable et attends.",
    Career: "Reste où tu es et évite les grands changements.",
    Wealth: "Évite les nouvelles affaires. Protège ce que tu as."
  },
  reflection: "Que sais-tu déjà, si tu arrêtes de demander aux autres ?"
},
];
