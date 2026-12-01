import { GEN_ENDING_EXPLICIT } from './generations.js';
import { CAMPAIGN_ENDING_EXPLICIT } from './caisson.js';
import { FARM_ENDING_EXPLICIT } from './farm.js';
import { MORGUE_ENDING_EXPLICIT } from './morgue.js';
// Mode Explicite — couche narrative optionnelle, désactivée par défaut.
// Elle ne modifie aucune règle : seules les descriptions changent.
// La biologie NEX reste fictive ; aucun texte ne décrit une procédure réelle.

export const EXPLICIT_WARNING = 'Contenu réservé aux adultes : images alternatives avec ecchymoses et taches séchées, descriptions crues de chair cousue, de décomposition, de sang et de violence corporelle. Les règles et l’équilibrage restent identiques.';

export const EXPLICIT_EVENTS = {
  night_noise: { body: 'Des pas s’arrêtent devant la porte. Le sujet se fige ; une suture du cou se tend et suinte un filet rosâtre le long de la clavicule pendant qu’il vous fixe sans cligner.', choices: {
    calm: 'Vous posez la main sur l’épaule froide, là où deux peaux de donneurs se rejoignent. Il se laisse faire.',
    hide: 'Dans le noir, vous n’entendez plus que le goutte-à-goutte de la perfusion et le frottement de ses ongles sur l’acier.',
    restrain: 'Les sangles mordent les jonctions fraîches. Une couture du poignet lâche en partie ; il ne crie pas, il retient.' } },
  memory_fragment: { body: 'Il trace la même forme sur la vitre embuée avec un doigt dont l’ongle s’est décollé à moitié. La marque laisse une traînée brunâtre qu’il ne remarque pas.', choices: {
    listen: 'Vous le laissez dessiner. La forme devient une fenêtre, une maison : un souvenir qui n’était pas à lui il y a huit jours.',
    record: 'Les électrodes collées au cuir chevelu recousu grésillent. Il gratte la peau jusqu’au sang pour les arracher.',
    erase: 'Vous coupez le stimulus. Il essuie la vitre de sa paume et regarde la traînée sombre comme une faute.' } },
  power_drop: { body: 'Le réseau vacille. Sans régulation, l’odeur douceâtre des tissus en souffrance remplit le sous-sol en moins d’une heure.', choices: {
    battery: 'Les réserves tiennent. L’odeur reflue, la peau garde sa teinte gris-olive.',
    manual: 'À la lampe portative, vous épongez les jonctions qui suintent et resserrez les points qui cèdent, un par un, pendant des heures.',
    shutdown: 'Le froid gagne. Au matin, les doigts de sa main gauche ont viré au violet et la peau du dos se marbre.' } },
  mirror: { body: 'Il découvre son reflet dans l’acier poli : la mâchoire d’un autre, la paupière gauche d’une troisième personne, les points noirs qui courent du front au menton. Il tire sur un fil pour voir si cela s’enlève.', choices: {
    truth: 'Vous nommez chaque pièce, chaque donneur. Il écoute en palpant les coutures, comme on compte des cicatrices.',
    cover: 'Vous jetez une bâche sur l’acier. Il continue de toucher son visage, plus fort, jusqu’à rouvrir une commissure.',
    object: 'Vous notez tout. Il s’arrache un fil de la tempe et le dépose sur la table, devant vous, sans un mot.' } },
  door_test: { body: 'Sa main se pose sur la poignée. Les tendons greffés saillent sous une peau trop fine ; vous entendez le métal grincer sous la pression. Il n’a pas encore tiré.', choices: {
    open: 'Vous ouvrez. Il reste sur le seuil, la lumière de l’escalier révélant chaque reprise de chair de son corps.',
    command: 'Il recule. La poignée garde l’empreinte humide de sa paume.',
    lock: 'Les verrous claquent. Il frappe la porte une fois, si fort que deux phalanges se déboîtent sous la peau.' } },
  old_song: { body: 'La chanson démarre. Le visage cousu se crispe, et des larmes troubles, teintées de NEX, coulent d’un œil qui appartenait à quelqu’un qui aimait cet air.', choices: {
    play: 'Il fredonne avec une gorge qui n’est pas la sienne. Le son est rauque, mouillé, mais juste.',
    sample: 'Vous coupez après le refrain. Il reste bouche ouverte, un filet de salive rosée au menton.',
    store: 'L’archive retourne au tiroir. Il fixe le tiroir pendant une heure.' } },
  neighbor: { body: 'La voisine parle de livraisons nocturnes, d’une voix rauque, et d’une odeur de viande dans la cage d’escalier. Elle regarde vos ongles, encore cernés de brun.', choices: {
    explain: 'Vous parlez d’un congélateur en panne et de gibier. Elle grimace, mais repart.',
    kind: 'Vous réparez sa chaudière. Elle oublie l’odeur en vous offrant un café.',
    threat: 'Vous lui claquez la porte au nez. Derrière vous, le sujet a entendu le ton et grogne doucement.' } },
  fever: { body: 'Les jonctions chauffent et gonflent. Un liquide jaunâtre perle le long de la couture de l’épaule, et la chair autour vire au rouge sombre. Il tremble et vous repousse.', choices: {
    treat: 'Le stabilisant agit en quelques minutes : l’œdème se résorbe, le suintement se tarit.',
    clean: 'Vous videz la poche purulente et nettoyez la plaie à vif. Il serre la table à en tordre le métal.',
    wait: 'Vous attendez. Au matin, l’odeur est celle d’un fruit pourri et la couture s’est ouverte sur deux centimètres.' } },
  first_word: { body: 'Entre deux respirations sifflantes, à travers des lèvres cousues de deux teintes différentes, il prononce un son clair : le nom que vous lui avez donné.', choices: {
    answer: 'Vous répétez son nom. Il sourit ; la suture de la joue tire, saigne un peu, et il continue de sourire.',
    question: 'Qui étais-tu ? Il porte la main à son crâne, à la cicatrice circulaire, et gémit.',
    record: 'Vous lui faites répéter. Dix fois. Vingt. Le mot finit par ressembler à une plaie.' } },
  investigation: { body: 'Un agent veut voir le sous-sol. Derrière la porte, une odeur de formol et de chair tiède filtre malgré les ventilateurs.', choices: {
    pay: 'Quelques billets et un formulaire signé. L’agent ne descendra pas.',
    data: 'Vous réécrivez les relevés. Le compteur dira ce que vous voulez.',
    deny: 'Il note quelque chose et regarde longuement la poubelle, où dépasse un sac taché.' } },
  gift: { body: 'Il dépose une rondelle métallique polie… et, à côté, un ongle soigneusement détaché de sa propre main, nettoyé, comme une offrande.', choices: {
    accept: 'Vous acceptez les deux. Il hoche la tête : il vous a donné quelque chose qui était à lui.',
    study: 'Il désigne votre main, puis la sienne, mutilée. Pour lui, c’est un échange.',
    return: 'Il reprend les objets et presse l’ongle contre le bout de son doigt à vif, comme pour le remettre.' } },
  final_audit: { body: 'À l’aube, l’inspection. Cette nuit, il faudra brûler les bacs, les sacs, les chutes de chair des modules refusés. Il regarde les sacs et comprend ce qu’ils contiennent.', choices: {
    confess: 'Vous lui montrez les sacs, les fiches, les noms. Il ouvre un sac et reconnaît une main qui ressemble à la sienne.',
    erase: 'L’incinérateur tourne jusqu’au matin. L’odeur de graisse brûlée imprègne vos vêtements et ses narines greffées.',
    prepare: 'Vous lui apprenez à bander lui-même ses coutures et à masquer les jonctions du cou sous un col roulé.' } }
};

Object.assign(EXPLICIT_EVENTS, {
  twin_song: { body: 'À trois heures du matin, ils chantent ensemble. Leurs voix sifflent à travers des trachées recousues, et un filet rosé coule de la commissure de l’un à chaque note haute.', choices: {
    join: 'Le chant les apaise. Pendant une minute, ce sont deux lycéens dans un car, avant le verre et la tôle.',
    record: 'La synchronie est parfaite. L’un tousse une glaire sombre sur le micro, puis se tait.',
    stop: 'Ils se taisent. L’un gratte sa couture du cou jusqu’au sang, dos à l’autre.' } },
  twin_bed: { body: 'La seconde couchette s’est effondrée sous le poids d’un corps lourd de NEX. Il n’en reste qu’une, tachée de leurs deux suintements.', choices: {
    share: 'Ils dorment serrés, front contre front ; au matin, leurs sutures ont collé à la peau de l’autre et se déchirent quand ils se séparent.',
    turns: 'Une règle froide. Celui qui dort par terre se réveille avec la hanche marbrée de violet.',
    reward: 'Celui qui dort par terre arrache ses agrafes une à une, toute la nuit, en vous fixant.' } },
  twin_mirror: { body: 'Côte à côte devant l’acier, ils comparent leurs coutures : les mêmes éclats de verre sous la peau, aux mêmes endroits, venus du même pare-brise.', choices: {
    explain: 'Ils comprennent qu’ils se sont connus. L’un retire un éclat de verre de sa joue et le pose dans la main de l’autre.',
    separate: 'Chacun dans son coin, chacun à palper ses cicatrices dans le noir.',
    study: 'Vous mesurez chaque éclat. Ils se sentent disséqués, et ils n’ont pas tort.' } },
  twin_violence: { body: 'L’un frappe la porte jusqu’à fendre la peau des phalanges. L’autre regarde le sang, puis frappe à son tour, au même endroit, de la même façon.', choices: {
    calm_both: 'Vous bandez les deux mains ensanglantées, l’une après l’autre. Les poings se desserrent.',
    punish: 'Le premier saigne encore quand vous le sanglez. Le second apprend la leçon.',
    sedate_both: 'Deux aiguilles, deux corps qui s’affaissent dans leurs propres fluides.' } },
  twin_quarrel: { body: 'Une rondelle polie, un seul objet, et deux mains qui serrent jusqu’à ce qu’un ongle se retourne.', choices: {
    second: 'Une seconde rondelle. L’ongle arraché reste sur le sol jusqu’au soir.',
    judge: 'L’objet change de main. L’autre se mord l’intérieur de la joue jusqu’au sang.',
    confiscate: 'Ils se liguent contre vous. L’un crache une salive rose à vos pieds.' } },
  one_stabilizer: { body: 'Les jonctions des deux sujets suintent ; la chair du flanc de l’un a commencé à noircir et l’odeur emplit le sous-sol. Il reste une dose.', choices: {
    active: 'Il se rétablit. L’autre gratte la nécrose de son flanc en vous regardant injecter.',
    split: 'Une demi-dose chacun. La pourriture ralentit, sans s’arrêter.',
    harvest: 'Vous prélevez sur l’autre, encore conscient, assez de tissu pour réparer le premier. Il ne crie pas. Il fixe son jumeau.' } }
});

Object.assign(EXPLICIT_EVENTS, {
  night_round: { body: 'Une lampe torche balaie la porte vitrée. Le sujet est debout entre deux tiroirs ouverts, un sac mortuaire déchiré à ses pieds, les mains poisseuses de fluide de conservation.', choices: {
    drawer: 'Il entre dans le froid, nu, à côté d’un corps qui n’a pas été réclamé. Vous refermez. Il frappe une fois, doucement, puis plus rien.',
    sheet: 'Un corps de plus sur un brancard, sous un drap qui colle à ses sutures humides. Il ne respire plus pendant quatre minutes.',
    talk: 'Vous parlez d’une levée de corps tardive, les manches encore tachées. Le gardien regarde vos poignets, puis note l’heure.' } },
  grieving_family: { body: 'Une femme demande à voir son frère, mort mardi. Le tiroir 22 contient ce qui reste de lui, sans le bras gauche, que porte votre sujet.', choices: {
    lie: 'Elle signe le formulaire de transfert. Le bras de son frère, à trois mètres d’elle, se crispe derrière la porte.',
    show: 'Vous bourrez la manche vide de compresses et drapez le moignon. Elle embrasse le front froid sans rien remarquer.',
    subject: 'À travers la vitre, la main gauche du sujet se lève, la main de son frère, avec la cicatrice qu’elle connaît par cœur. Elle hurle.' } },
  sorel_drawer: { body: 'Le Dr Sorel tire le tiroir 31. Vide, à part un fil de suture et une flaque rosée sur l’inox. « Il y avait un homme dedans hier. »', choices: {
    truth: 'Elle regarde la flaque, puis vous. « Montrez-moi. » Ses mains tremblent quand elle enfile ses gants.',
    cover: 'Elle essuie la flaque avec une compresse, la sent, et la garde dans un sachet.',
    threat: 'Elle vomit dans l’évier de la salle d’autopsie, puis signe. Elle ne vous regarde plus jamais en face.' } },
  residual_waking: { body: 'Dans le tiroir 9, un corps non réclamé ouvre la mâchoire et la referme, encore et encore. Les traces de NEX dans le circuit de froid ont suffi à réveiller des nerfs morts.', choices: {
    end: 'Vous sectionnez la moelle au scalpel. La mâchoire s’arrête au milieu d’un mouvement. Le sujet a tout regardé.',
    study: 'Vingt minutes de mesures pendant que les dents claquent contre l’inox. Le sujet frappe la vitre jusqu’à s’ouvrir les phalanges.',
    subject_calm: 'Le sujet prend la main froide, gluante, jusqu’à ce qu’elle cesse de se refermer sur la sienne.' } },
  curious_intern: { body: 'Un interne vous a vu sortir de la pharmacie avec un sac qui gouttait. Il pose des questions faussement anodines à la cafétéria.', choices: {
    friend: 'Une histoire de conservation des tissus, avec des détails assez écœurants pour qu’il cesse de demander.',
    report: 'Il est suspendu pour vol. Vous retrouvez sa blouse, avec son nom, dans votre casier : utile.',
    ignore: 'Il continue de poser ses questions, et de regarder vos ongles.' } },
  badge_revoked: { body: 'Votre badge clignote rouge au portique. Sur l’écran du vigile, une capture de vous poussant un chariot d’où dépasse un pied.', choices: {
    sorel_badge: 'Son badge, encore tiède de sa poche. Si elle tombe, elle tombe avec vous.',
    roof_route: 'Plus long, plus froid : le sujet laisse des lambeaux de peau gelée sur la rambarde.',
    forge: 'Une photo, du câblage, et la puce d’un badge pris sur un corps de la chambre froide.' } }
});

Object.assign(EXPLICIT_EVENTS, {
  farm_storm: { body: 'La tempête coupe tout. Dans la chambre froide qui se réchauffe, les tissus de réserve commencent à suinter dans leurs sacs, et la grange sent la viande.', choices: {
    wood: 'Vous ne dormez pas. Le sujet vous tend les bûches, les paumes écorchées, et ne lâche pas la hache.',
    fuel: 'Le groupe repart. Les sacs de la chambre froide ont déjà laissé une flaque brune sur le sol.',
    cold: 'Au matin, deux doigts du sujet sont noirs de gelure ; il les regarde, puis vous regarde.' } },
  village_cemetery: { body: 'Au village, on parle d’une tombe retrouvée ouverte, le cercueil fracturé, le corps « incomplet ». Le maire réunit le conseil.', choices: {
    attend: 'Vous écoutez décrire la tombe que vous avez ouverte, en hochant la tête aux bons moments.',
    blame: 'Deux jeunes du village sont soupçonnés. L’un d’eux se fait tabasser par le frère du défunt.',
    stay: 'Vous lavez la pioche pendant le conseil. La terre gelée ne part pas.' } },
  farm_dog: { body: 'Le vieux chien renifle les coutures du sujet, puis lèche une jonction qui suinte. Le sujet le laisse faire, fasciné.', choices: {
    pet: 'Le chien se couche contre lui et lèche ses mains recousues jusqu’à les nettoyer.',
    chase: 'Le chien part en grognant ; il a du sang rosé sur le museau.',
    test: 'Ses mains se ferment sur le cou du chien une seconde de trop. Le chien boite, après.' } },
  elise_secret: { body: 'Élise a vu le sujet par la fenêtre de la grange, torse nu, pendant que vous refaisiez ses coutures. Elle vous attend près du tracteur, les yeux rouges.', choices: {
    trust: 'Elle écoute tout, même la chambre froide. Elle ne vomit pas. « Je peux le voir ? »',
    lie: 'Elle fait semblant de vous croire, en fixant le sang sous vos ongles.',
    threaten: 'Elle pâlit, se tait, et pleure dans le foin quand vous êtes parti.' } },
  gendarmes: { body: 'Une voiture de gendarmerie remonte le chemin. Ils enquêtent sur des disparitions, et sur des carcasses retrouvées éventrées dans le canton.', choices: {
    coffee: 'Vous leur servez un café dans la cuisine, à deux mètres de la porte de la chambre froide.',
    elise_cover: 'Élise ment pour vous, la voix tremblante, les mains derrière le dos pour cacher le sang.',
    hide: 'Par la fenêtre, le sujet les regarde noter la plaque, la bouche entrouverte.' } },
  coldroom_failure: { body: 'Le compresseur s’est arrêté. Dans les sacs, les tissus de réserve virent au vert, et des mouches d’hiver, engourdies, s’y posent déjà.', choices: {
    repair: 'Trois heures allongé dans le jus de décongélation, sous la machine.',
    salvage: 'Vous greffez à la hâte des lambeaux qui sentent déjà. Le sujet serre les dents.',
    burn: 'L’odeur de chair brûlée se répand jusqu’au village.' } },
  ilse_transfer: { body: 'Ilse Halden arrive en ambulance privée, sous oxygène. Elle pose un scalpel sur la table : « Retirez le sien. Mettez le mien. »', choices: {
    accept: 'Vous rasez le crâne du sujet pendant qu’il vous regarde. Il ne se débat pas. C’est pire.',
    refuse: 'Elle rit, tousse du sang dans son masque, et l’ambulance repart.',
    subject_choice: 'Il regarde la vieille femme, son masque, ses mains tavelées. Il secoue la tête.' } }
});

Object.assign(EXPLICIT_EVENTS, {
  l7_speaks: { body: 'Sa mâchoire, tenue par du fil de fer rouillé, claque à chaque syllabe ; un liquide ambré coule du coin de sa bouche. « Combien de temps j’ai dormi ? »', choices: {
    truth: 'Il compte sur des doigts dont deux n’ont plus d’ongles. « Anna a quarante ans, alors. »',
    soft: 'Il hoche la tête ; le fil de fer de sa mâchoire grince. Il ne vous croit qu’à moitié.',
    silence: 'Il attend, la bouche entrouverte sur des dents brunies, comme en 1996.' } },
  gendre_alone: { body: 'Le Commandant Gendre descend l’escalier de service, les mains visibles, une photo de Marc Ferral dans sa poche de poitrine. « Je veux voir celui qui l’a tué. »', choices: {
    show: 'Gendre reste devant le caisson, devant le corps à moitié décomposé qui flotte. « Il a l’air plus vieux que moi. »',
    tapes: 'Sur la bande, la nuque de Ferral craque contre le caisson. Gendre écoute jusqu’au bout, les mâchoires serrées.',
    refuse: '« Alors je reviendrai avec d’autres, et des lance-flammes. »' } },
  asclepios_offer: { body: 'Victor Anselme pose une mallette sur la paillasse, à côté d’un bocal où flotte une main de 1996. « Le protocole, L-7 et vos archives. »', choices: {
    accept: 'Il compte les billets à côté du bocal, sans le regarder.',
    stall: '« Prenez votre temps. Lui, en revanche, pourrit. »',
    refuse: 'Il referme la mallette et tapote le bocal. « Vous le regretterez, et lui aussi. »' } },
  watchers_gate: { body: 'Une vingtaine de personnes, des bougies, des photos de disparus. Certaines sont des photos d’autopsie, imprimées depuis une fuite d’archives. Sœur Agathe frappe au grillage.', choices: {
    open: 'Vous reconnaissez trois visages, et sur l’un d’eux, l’oreille que porte votre sujet. Vous le dites.',
    names: 'Une liste glissée dans le grillage. Une femme reconnaît le nom de son mari et s’effondre sur le gravier.',
    ignore: 'Les bougies fondent sur les photos jusqu’au matin.' } },
  wendt_family: { body: 'Les archives donnent une adresse et une photo d’autopsie de 1996 : le visage de Karl Wendt, avant qu’on le découpe. L-7 vous regarde lire.', choices: {
    letter: 'Il dicte trois lignes ; une couture de sa main lâche sur le papier. Il signe « Papa » dans une tache brune.',
    visit: 'Anna vient, de nuit. Elle ne regarde ni les coutures ni l’odeur. Elle regarde la façon dont il tient sa tasse.',
    hide: 'Il trouve l’adresse dans la corbeille, froissée, et la garde contre sa poitrine ouverte.' } },
  caisson_night: { body: 'Les projecteurs d’Hermès traversent les soupiraux. Dans le caisson, le liquide ambré a viré au brun. L-7 arrache sa perfusion, et le sang de 1996 coule sur le carrelage : « À qui tu me donnes ? »', choices: {
    open_gates: 'Les caméras filment tout : les bacs, les sacs, les bocaux, et le premier revenant debout au milieu.',
    revenants_signal: 'Six silhouettes cousues traversent la cour sous les projecteurs, et personne n’ose tirer.',
    asclepios_truck: 'On le sangle sur un brancard réfrigéré. Il ne se débat pas. Il vous regarde jusqu’à ce que les portes se ferment.' } }
});

Object.assign(EXPLICIT_EVENTS, {
  gen_burial: { body: 'Le corps se défait déjà sur la table, les coutures ouvertes une à une. Les autres regardent les morceaux qu’ils connaissent, et certains reconnaissent leurs propres donneurs.', choices: {
    bury: 'Ils creusent à mains nues dans la terre froide ; les ongles de l’un d’eux restent dans la fosse.',
    reuse: 'Vous démontez leur ami pièce par pièce, et rangez les modules utilisables dans la chambre froide. Ils regardent tout.',
    burn: 'L’odeur de graisse brûlée imprègne le laboratoire pendant une semaine.' } },
  gen_culture: { body: 'Les sujets ont inventé un geste de salut : deux doigts posés sur une couture ouverte, jusqu’à ce qu’elle saigne un peu.', choices: {
    adopt: 'Vous posez deux doigts sur votre propre cicatrice d’opération. Ils hochent la tête, émus.',
    observe: 'Vous mesurez la fréquence des saignements rituels. Ils s’en aperçoivent.',
    forbid: 'Ils continuent en cachette, sous les bandages.' } },
  gen_runaway: { body: 'Au matin, un lit est vide, le drap taché. La fenêtre de la réserve est forcée, avec des lambeaux de peau accrochés au cadre.', choices: {
    search: 'Vous le retrouvez sous un pont, les doigts gelés et noirs, qui attendait que quelqu’un vienne.',
    wait: 'Il revient trois jours plus tard, avec un chat mort serré contre lui.',
    lock: 'Les barreaux neufs portent bientôt des traces d’ongles.' } },
  gen_elder: { body: 'Le plus ancien recoud la plaie d’un plus jeune, à vif, en lui expliquant chaque point. Le jeune ne crie pas : il apprend.', choices: {
    let: 'Les points sont irréguliers, mais ils tiennent. Le jeune s’entraîne ensuite sur son propre bras.',
    help: 'Vous guidez la main tremblante de l’aîné. L’aiguille traverse la chair plus proprement.',
    stop: 'Vous refermez la plaie vous-même. L’aîné range son aiguille sans un mot.' } },
  gen_aging: { body: 'Les coutures des plus anciens ne tiennent plus ; la peau se détache par lambeaux au moindre frottement, et le NEX suinte noir.', choices: {
    graft: 'Vous greffez des lambeaux frais sur de la chair qui ne veut plus prendre.',
    accept: 'Vous changez leurs pansements matin et soir, et les laissez pourrir doucement, en paix.',
    stasis: 'Le froid de la stase marbre leur peau de violet, mais la pourriture ralentit.' } },
  gen_journalist: { body: 'Une journaliste a remonté la piste du Caisson. Elle a des photos : un bras recousu, une étiquette d’orteil, un sac qui goutte.', choices: {
    interview: 'Vous racontez tout, sans adresse. Elle vomit après l’enregistrement, puis publie.',
    bribe: 'Elle prend l’argent et garde les photos dans un coffre.',
    refuse: 'L’article sort avec les photos, floutées au mauvais endroit.' } },
  gen_festival: { body: 'Les décorations sont faites de chutes : des guirlandes de fils de suture, des étiquettes d’orteil, un crâne de 1996 en centre de table.', choices: {
    join: 'Vous dansez au milieu des guirlandes de chair séchée. Ils rient aux éclats.',
    gift: 'Un tourne-disque, posé à côté du crâne. Ils l’écoutent jusqu’au matin.',
    work: 'Vous décrochez les guirlandes vous-même ; elles se brisent comme du parchemin.' } },
  gen_request_end: { body: 'Le plus vieux des sujets vous montre ses mains, qui se décollent aux jointures. « J’ai assez vécu deux fois. Laissez-moi partir. »', choices: {
    grant: 'Une dose, une main dans la sienne. Quand son cœur s’arrête, ses coutures se relâchent toutes à la fois.',
    refuse: 'Il continue de se défaire, lentement, en silence, sous vos yeux.',
    delay: 'Il passe sa dernière saison à apprendre aux plus jeunes à recoudre ce qui tombe.' } }
});

export const EXPLICIT_ENDINGS = {
  collapse: 'Les coutures cèdent l’une après l’autre. La peau se détache par plaques, le NEX noircit dans les veines greffées, et ce qui reste sur la table n’est plus qu’un assemblage de morts qui se défait.',
  raid: 'Les autorités enfoncent la porte. Ils trouvent les bacs, les sacs, les membres refusés étiquetés. Le sujet est sanglé, les mains encore rouges, et devient la pièce à conviction principale.',
  escape: 'La porte cède sous un coup qui disloque l’épaule qui le porte. Une traînée sombre mène à la rue. Les journaux du lendemain parlent d’un agresseur « défiguré ».',
  person: 'Il porte ses cicatrices comme on porte un nom. Le corps est un patchwork de morts, mais ce qui l’habite est quelqu’un de nouveau, et il vous regarde avec des yeux qui ont choisi de rester.',
  companion: 'Il ne marchera jamais au soleil sans col roulé ni gants. Il refait lui-même ses points, chaque soir, à côté de vous. Le sous-sol sent toujours le désinfectant et la chair, mais c’est chez lui.',
  weapon: 'Il brise une nuque sur un geste de votre main et attend l’ordre suivant, du sang jusqu’aux coudes, sans rien dans le regard. Vous avez fabriqué exactement ce que vous vouliez.',
  release: 'Vous brûlez les dossiers, maquillez les coutures du visage et lui donnez des papiers. Sous le fond de teint, la chair est grise ; mais son premier pas dehors n’appartient qu’à lui.',
  twins_inseparable: 'Ils se recousent mutuellement chaque soir, chacun avec le fil de l’autre. Leurs cicatrices finissent par se ressembler.',
  twins_choir: 'Ils chantent avec des gorges qui suintent, et vous changez leurs pansements entre deux couplets.',
  twins_flight: 'Ils partent par le soupirail. Une traînée de deux mains sanglantes sur le rebord : l’une a forcé le grillage pour l’autre.',
  twins_conditioned: 'Ils brisent les doigts d’un intrus en miroir, chacun une main, à la même seconde, puis attendent l’ordre suivant.',
  twins_report: 'La séparation se fait à la scie, sur la table où ils sont nés. Le rapport précise : « réaction de détresse bilatérale ».',
  twins_survivor: 'Il garde près de sa couchette une main de son jumeau, que vous n’avez pas eu le courage de lui retirer.',
  research: 'Le protocole est vendu avec les échantillons. Le dernier prélèvement se fait à vif. Il comprend, au moment où la scie entame le crâne, qu’il n’était qu’une étape.'
};

export const EXPLICIT_MISSIONS = {
  pharmacy: 'Les réserves d’une annexe fermée : antiseptiques, sutures, et un frigo de poches qui n’ont pas toutes été détruites.',
  coldstore: 'Un entrepôt frigorifique où l’on stocke plus que de la viande animale. Le froid y conserve tout, même ce qu’on veut oublier.',
  scrapyard: 'Des pièces mécaniques pour les attelles et les broches, au milieu des carcasses rouillées et des chiens errants.',
  archives: 'Des dossiers de décès non réclamés. Chaque nom pourrait correspondre à une pièce de votre sujet.',
  basement: 'Une clinique abandonnée : bacs de formol renversés, matériel chirurgical oxydé, et des taches sur le carrelage que personne n’a nettoyées.',
  market: 'Un intermédiaire des quais vend « à la découpe ». Il ne pose pas de questions et n’accepte pas qu’on en pose.',
  substation: 'Du câblage récupérable dans un poste désaffecté. Un squatteur électrocuté y pourrit depuis des semaines.',
  waterworks: 'Une station de pompage aux eaux stagnantes. Ce qui flotte dans les bassins n’est pas toujours des déchets.',
  greenhouse: 'Des nutriments en sacs, entre les plants automatisés. L’engrais organique a une odeur reconnaissable.',
  relay: 'Un relais de données universitaire, et les archives d’un laboratoire qui a tenté avant vous, puis tout effacé.',
  stormdrain: 'Une galerie de crue où les corps des noyés de l’hiver s’accumulent contre la grille.',
  sorting: 'Des colis non réclamés, dont certains, réfrigérés, portent la mention « matériel biologique ».'
};

export const EXPLICIT_TISSUE = {
  critical: 'Les jonctions se décollent, la chair noircit autour des points et l’odeur de putréfaction ne quitte plus la pièce. Des fragments de peau restent sur les draps.',
  danger: 'Plusieurs coutures suintent un liquide trouble. La peau des membres greffés se marbre et des zones commencent à se nécroser.',
  watch: 'Les cicatrices sont rouges et gonflées. Un léger suintement rosé tache les bandages chaque matin.',
  stable: 'Les points tiennent. La peau reste grise et froide, mais les bords des greffes se soudent lentement.',
  good: 'Les coutures sont sèches et propres ; seules les différences de teinte entre donneurs trahissent l’assemblage.'
};

export const EXPLICIT_SURGERY = {
  framework: 'Les os des membres sont alignés et broches sur le tronc ; le craquement des articulations remplit le sous-sol.',
  vascular: 'Le NEX pousse le sang coagulé hors des vaisseaux greffés ; il déborde des jonctions en caillots sombres.',
  neural: 'Le crâne ouvert laisse voir l’encéphale du donneur, gris et humide, que les filaments raccordent à la moelle.',
  seal: 'L’aiguille courbe traverse deux peaux d’âges différents ; chaque point resserre une frontière entre deux morts.',
  pulse: 'Le cœur greffé se contracte, s’arrête, puis repart dans un spasme qui arque tout le corps sur la table.'
};

Object.assign(EXPLICIT_ENDINGS, MORGUE_ENDING_EXPLICIT, FARM_ENDING_EXPLICIT, CAMPAIGN_ENDING_EXPLICIT, GEN_ENDING_EXPLICIT);

export function explicitEnabled(stateOrSettings) {
  const settings = stateOrSettings?.settings || stateOrSettings;
  return Boolean(settings && settings.explicit === true);
}

export function explicitEvent(settings, event) {
  if (!event || !explicitEnabled(settings)) return event;
  const variant = EXPLICIT_EVENTS[event.id];
  if (!variant) return event;
  return { ...event, body: variant.body, choices: event.choices.map((choice) => ({ ...choice, text: variant.choices?.[choice.id] || choice.text })) };
}

export function explicitText(settings, group, id, fallback = '') {
  if (!explicitEnabled(settings)) return fallback;
  const table = { endings: EXPLICIT_ENDINGS, missions: EXPLICIT_MISSIONS, tissue: EXPLICIT_TISSUE, surgery: EXPLICIT_SURGERY }[group];
  return table?.[id] || fallback;
}
