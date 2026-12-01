const __LAZARUS_LOCAL_BASE__ = document.currentScript.src;
(() => {
  // src/twins.js
  var TWIN_RULES = Object.freeze({
    imitationShare: 0.3,
    jealousyGap: 0.4,
    forcedDilemmaDay: 10,
    rewardMultiplier: 1.5,
    awakeningGrant: 320,
    startingBonus: Object.freeze({ nutrients: 5, hydrationPacks: 5, antiseptic: 3, stabilizer: 2 }),
    defaultNames: ["Castor", "Pollux"]
  });
  var TWIN_KEYS = /* @__PURE__ */ new Set(["bond", "rivalry", "imitation"]);
  var TWIN_ACTIONS = [
    { id: "duo_teach", title: "Enseignement mutuel", time: 1.5, description: "L’un montre à l’autre ce qu’il a appris. Les deux progressent, et leur lien se renforce.", costs: {}, effects: { cognition: 1.4, perception: 0.6 }, twin: { bond: 5, rivalry: -2 } },
    { id: "duo_care", title: "Soin mutuel", time: 1, description: "Ils nettoient ensemble leurs jonctions sous votre contrôle.", costs: { antiseptic: 1 }, effects: { tissue: 5, infection: -8, stress: -3 }, twin: { bond: 4 } },
    { id: "duo_song", title: "Chant à deux", time: 1, minDay: 2, description: "Deux voix qui ne leur appartiennent pas, sur le même chant de chorale.", costs: {}, effects: { stress: -9, empathy: 1.2 }, twin: { bond: 6, rivalry: -3 } },
    { id: "supply_order", solo: true, title: "Commande à Vasquez", time: 0.5, description: "Deux corps, deux fois plus de vivres : une glacière livrée par coursier. Discret, mais pas invisible.", costs: { credits: 80 }, effects: { nutrients: 4, hydrationPacks: 4, antiseptic: 1, suspicion: 2 } },
    { id: "duo_compete", title: "Mise en compétition", time: 1, description: "Vous récompensez le plus rapide. Les résultats montent, la rivalité aussi.", costs: {}, effects: { strength: 1.2, mobility: 1.2, obedience: 1, stress: 5 }, twin: { rivalry: 9, bond: -3 }, ethics: -1 }
  ];
  var TWIN_EVENTS = [
    { id: "twin_song", act: 2, art: "old_song", minDay: 2, title: "Le même chant", body: "À trois heures du matin, ils chantent ensemble, à voix basse, un chant de chorale que ni l’un ni l’autre n’a appris ici.", choices: [
      { id: "join", label: "Les écouter jusqu’au bout", text: "Le chant les apaise tous les deux. Pendant une minute, ce sont deux lycéens dans un car.", effects: { stress: -10, empathy: 2, "other:stress": -10, bond: 8, ethics: 1 } },
      { id: "record", label: "Enregistrer pour l’analyse", text: "La synchronie de leurs voix est parfaite à la milliseconde. Ils s’arrêtent en voyant le micro.", effects: { research: 10, bond: 2, stress: 3 } },
      { id: "stop", label: "Les faire taire", text: "Quelqu’un pourrait entendre. Ils se taisent, et se tournent le dos.", effects: { suspicion: -3, bond: -4, rivalry: 3, stress: 4 } }
    ] },
    { id: "twin_bed", act: 2, art: "night_noise", minDay: 3, title: "Une seule couchette", body: "La seconde couchette s’est effondrée. Il n’en reste qu’une, et ils la fixent tous les deux.", choices: [
      { id: "share", label: "Les laisser la partager", text: "Ils dorment serrés, front contre front. Le matin, leurs coutures ont laissé des marques sur la peau de l’autre.", effects: { bond: 7, "other:fatigue": -10, fatigue: -10 } },
      { id: "turns", label: "Instaurer des tours", text: "Une règle juste, appliquée froidement. Ils comptent les nuits.", effects: { rivalry: 4, obedience: 1, "other:obedience": 1 } },
      { id: "reward", label: "Donner le lit au plus obéissant", text: "Celui qui dort par terre vous regarde toute la nuit.", effects: { obedience: 3, rivalry: 10, bond: -5, "other:stress": 8, ethics: -1 } }
    ] },
    { id: "twin_mirror", act: 2, art: "mirror", minDay: 4, requires: { perception: 20 }, title: "Le miroir partagé", body: "Ils se regardent dans la plaque d’acier, côte à côte, et comparent leurs coutures. L’un touche la cicatrice de l’autre comme si c’était la sienne.", choices: [
      { id: "explain", label: "Leur dire qu’ils viennent du même accident", text: "Ils comprennent qu’ils se sont peut-être connus. Ils ne se lâchent plus la main.", effects: { bond: 9, cognition: 2, "other:cognition": 2, stress: 6, ethics: 2 } },
      { id: "separate", label: "Les séparer", text: "Chacun dans son coin, chacun avec ses questions.", effects: { bond: -5, stress: 3 } },
      { id: "study", label: "Noter les différences", text: "Les données sont précieuses ; ils se sentent comparés.", effects: { research: 8, rivalry: 6 } }
    ] },
    { id: "twin_violence", act: 2, art: "door_test", minDay: 5, requiresAny: [{ aggression: 45 }, { rivalry: 35 }], title: "Imitation de la violence", body: "L’un frappe la porte du poing. L’autre le regarde, puis frappe à son tour, exactement de la même façon.", explicit: "L’un frappe la porte jusqu’à fendre la peau des phalanges. L’autre regarde le sang, puis frappe à son tour, au même endroit, de la même façon.", choices: [
      { id: "calm_both", label: "Les calmer ensemble", text: "Vous parlez lentement aux deux. Les poings se desserrent l’un après l’autre.", effects: { aggression: -4, "other:aggression": -4, trust: 3, "other:trust": 3, imitation: 3 } },
      { id: "punish", label: "Punir le premier", text: "Le second a compris la leçon. Le premier a compris autre chose.", effects: { obedience: 3, aggression: 4, rivalry: 8, ethics: -2 } },
      { id: "sedate_both", label: "Sédation des deux", text: "Le silence revient, chimique.", costs: { sedative: 2 }, effects: { stress: -20, "other:stress": -20, trust: -5, "other:trust": -5, ethics: -1 } }
    ] },
    { id: "twin_quarrel", act: 2, art: "gift", minDay: 6, requires: { rivalry: 30 }, title: "La querelle", body: "Une rondelle métallique polie, un seul objet, et deux mains qui ne veulent pas lâcher.", choices: [
      { id: "second", label: "Trouver un second objet", text: "Vous fabriquez une rondelle identique. Ils comparent, puis échangent.", costs: { scrap: 1 }, effects: { rivalry: -10, bond: 4 } },
      { id: "judge", label: "Trancher en faveur de l’un", text: "L’objet change de main. Le regard de l’autre aussi.", effects: { rivalry: 10, "other:trust": -6, trust: 3 } },
      { id: "confiscate", label: "Confisquer", text: "Personne ne l’aura. Ils se liguent contre vous, au moins.", effects: { bond: 5, rivalry: -4, trust: -4, "other:trust": -4 } }
    ] },
    { id: "one_stabilizer", act: 2, art: "fever", minDay: 10, once: true, title: "Un seul stabilisant", body: "Vasquez a coupé l’approvisionnement. Il reste une dose de NEX actif, et les deux sujets se dégradent. Ils savent tous les deux compter.", explicit: "Vasquez a coupé l’approvisionnement. Les jonctions des deux sujets suintent ; la chair du flanc de l’un a commencé à noircir. Il reste une dose.", choices: [
      { id: "active", label: "La donner à celui que vous soignez", text: "Il se rétablit. L’autre vous regarde injecter la dose sans un mot.", effects: { tissue: 28, infection: -18, "other:tissue": -18, "other:trust": -10, rivalry: 12 } },
      { id: "split", label: "Diviser la dose", text: "Une demi-mesure pour deux. Aucun n’est sauvé, aucun n’est sacrifié.", effects: { tissue: 8, "other:tissue": 8, infection: 6, "other:infection": 6, bond: 6, ethics: 2 } },
      { id: "harvest", label: "Prélever les tissus de l’un pour l’autre", text: "Vous gagnez du temps pour l’un en prenant à l’autre.", explicit: "Vous prélevez sur l’autre, encore conscient, assez de tissu pour réparer le premier. Il ne crie pas. Il fixe son jumeau.", effects: { tissue: 40, infection: -20, "other:tissue": -45, "other:trust": -25, bond: -15, ethics: -6 } }
    ] }
  ];
  var TWIN_ENDINGS = {
    twins_inseparable: { act: 2, title: "Fin — Les Inséparables", icon: "∞", tone: "hopeful", text: "Ils ne s’éloignent jamais de plus de quelques pas. Deux corps, une seule histoire : celle d’un car, d’un chant et de vous." },
    twins_choir: { act: 2, title: "Fin — Le Chœur", icon: "♫", tone: "hopeful", text: "Ils chantent chaque soir, et vous finissez par chanter avec eux. Sœur Agathe aurait reconnu l’air." },
    twins_flight: { act: 2, title: "Fin — La Fugue à deux", icon: "↝", tone: "ambiguous", text: "Une nuit, ils partent ensemble, main dans la main, par le soupirail. Ils vous ont laissé un dessin : deux silhouettes et une porte." },
    twins_conditioned: { act: 2, title: "Fin — Le Duo conditionné", icon: "!", tone: "dark", text: "Ils obéissent en miroir, au même geste, à la même seconde. ORPHÉE est enthousiaste. Vous ne dormez plus." },
    twins_report: { act: 2, title: "Fin — Le Rapport", icon: "⌁", tone: "dark", text: "Deux sujets, une étude comparative complète. Asclépios paie le double, et les sépare dès la livraison." },
    twins_survivor: { act: 2, title: "Fin — Le Survivant", icon: "◡", tone: "tragic", text: "Il reste seul. Il continue de chanter, en laissant un silence là où l’autre voix devrait être." }
  };
  var TWIN_CONSEQUENCES = {
    twins_inseparable: "Les jumeaux pourront rejoindre les Revenants libres à l’acte III.",
    twins_choir: "Sœur Agathe et les Veilleurs vous font confiance : alliés à l’acte III.",
    twins_flight: "Deux revenants errent dans Varenne. La Cellule Hermès ouvre une enquête.",
    twins_conditioned: "ORPHÉE vous confie le budget de l’acte III. Asclépios veut une démonstration.",
    twins_report: "Le protocole de réplication circule. Asclépios a de l’avance.",
    twins_survivor: "Le survivant vous suivra à l’acte III, ou vous en voudra."
  };
  var ACT2_CINEMATIC = { id: "act2", title: "Acte II — Les Jumeaux", shots: [
    { art: ["missions", "sorting"], kicker: "JOURNAL TÉLÉVISÉ // MUET", lines: ["Un car renversé sur l’A26. Quatorze lycéens, chorale Saint-Michel."], sfx: "warning" },
    { art: ["missions", "market"], kicker: "QUAIS // 03:20", lines: ["Vasquez ouvre deux glacières identiques.", "« Lot jumelé. Même accident, même groupe sanguin. Prix d’ami. »"], explicit: ["Vasquez ouvre deux glacières identiques : deux torses du même âge, les mêmes éclats de verre dans la peau.", "« Lot jumelé. Même accident, même groupe sanguin. Prix d’ami. »"], sfx: "click" },
    { art: ["core", "assembly"], kicker: "SOUS-SOL 17 // RÉAMÉNAGÉ", lines: ["Deux tables NEX, côte à côte.", "Vous assemblez le premier. Le lot fournit le second."], sfx: "ambient" },
    { art: ["core", "surgery"], kicker: "", lines: ["Les deux sujets ouvrent les yeux en même temps. Chacun tourne la tête vers l’autre."], sfx: "heartbeat" },
    { art: ["core", "habitatStanding"], kicker: "", lines: ["Ils se sont reconnus. Pas vous."], sfx: "heartbeat" }
  ] };

  // src/morgue.js
  var MORGUE_RULES = Object.freeze({
    alertPerDetection: 30,
    alertDailyDecay: 20,
    incidentThreshold: 100,
    incidentSuspicion: 15,
    detectionSuspicion: 6,
    dailySuspicion: 1,
    subjectDetection: 15,
    subjectLootBonus: 1.4,
    disguiseWear: 20,
    awakeningGrant: 150
  });
  var ROOMS = [
    { id: "morgue", label: "Chambre mortuaire", x: 60, y: 160, links: ["corridor"], base: true, description: "Votre laboratoire : quarante-huit tiroirs, dont onze non réclamés.", explicit: "Votre laboratoire : quarante-huit tiroirs, l’odeur de formol, et les sacs que vous n’avez pas encore rendus." },
    { id: "corridor", label: "Couloir B", x: 200, y: 160, links: ["morgue", "chapel", "laundry", "pharmacy", "dock"], description: "Veilleuses vertes, chariots abandonnés. Tout le monde y passe.", loot: { scrap: [0, 1], nutrients: [0, 1] }, risk: 18 },
    { id: "chapel", label: "Chapelle", x: 200, y: 60, links: ["corridor", "palliative"], description: "Les familles y veillent. On y laisse des objets pour les morts.", explicit: "Un cercueil ouvert attend la levée du corps ; la famille a laissé une photo sur la poitrine.", loot: { memoryMedia: [0, 1], credits: [5, 25] }, risk: 10 },
    { id: "laundry", label: "Buanderie", x: 340, y: 260, links: ["corridor", "dock"], description: "Blouses, uniformes d’entretien, draps. De quoi passer inaperçu.", loot: { antiseptic: [0, 1] }, risk: 10, disguises: ["blouse", "uniform"] },
    { id: "pharmacy", label: "Pharmacie centrale", x: 340, y: 160, links: ["corridor", "archives", "palliative"], description: "Antiseptiques, sédatifs, et parfois des stabilisants détournés.", loot: { antiseptic: [0, 2], sedative: [0, 1], stabilizer: [0, 1] }, risk: 26 },
    { id: "archives", label: "Archives médicales", x: 480, y: 160, links: ["pharmacy", "roof"], description: "Dossiers des décès non réclamés : de quoi identifier vos donneurs.", loot: { research: [4, 8], memoryMedia: [0, 1] }, risk: 16 },
    { id: "palliative", label: "Soins palliatifs", x: 340, y: 60, links: ["chapel", "pharmacy"], description: "Un service silencieux. Des poches d’hydratation, et des patients qui ne dorment pas.", explicit: "Un patient vous regarde passer avec un sac mortuaire vide sous le bras. Il ne dit rien. Il sait.", loot: { hydrationPacks: [1, 2], nutrients: [0, 1] }, risk: 20 },
    { id: "dock", label: "Quai de livraison", x: 340, y: 340, links: ["corridor", "laundry"], description: "Les livraisons de nuit : vivres, pièces, et le coursier de Vasquez.", loot: { nutrients: [1, 2], scrap: [0, 2], wiring: [0, 1], credits: [0, 20] }, risk: 22 },
    { id: "roof", label: "Toit technique", x: 600, y: 160, links: ["archives"], description: "La seule sortie que personne ne surveille. Le vent, la ville, et le vide.", loot: { wiring: [0, 2], scrap: [0, 1], hydrationPacks: [0, 1] }, risk: 12 }
  ];
  var GUARDS = [
    { id: "night_guard", name: "Agent de sécurité", route: [[0, "corridor"], [2, "pharmacy"], [3, "archives"], [5, "dock"], [7, "corridor"], [12, "dock"], [18, "corridor"], [22, "pharmacy"]] },
    { id: "nurse", name: "Infirmière de nuit", route: [[0, "palliative"], [1, "pharmacy"], [2, "palliative"], [4, "chapel"], [5, "palliative"], [8, "pharmacy"], [20, "palliative"]] },
    { id: "sorel", name: "Dr Nadia Sorel", route: [[0, "archives"], [3, "morgue"], [4, "corridor"], [6, "archives"], [9, "morgue"], [11, "archives"], [23, "morgue"]] }
  ];
  var SURFACE_OUTFITS = {
    anonyme: "Tenue du laboratoire",
    subject_hoodie: "Sweat à capuche",
    subject_coat: "Manteau et écharpe",
    subject_uniform: "Tenue d’entretien avec chariot"
  };
  var DISGUISES = {
    blouse: { label: "Blouse de médecin", factor: 0.6, description: "Un médecin dans un couloir n’étonne personne." },
    uniform: { label: "Uniforme d’entretien", factor: 0.5, description: "Personne ne regarde ceux qui nettoient." }
  };
  var MORGUE_EVENTS = [
    { id: "night_round", act: 3, art: "night_noise", minDay: 2, title: "La ronde de trois heures", body: "Une lampe torche balaie la porte vitrée de la chambre mortuaire. Le sujet est debout entre deux tiroirs ouverts.", explicit: "Une lampe torche balaie la porte vitrée. Le sujet est debout entre deux tiroirs ouverts, un sac mortuaire déchiré à ses pieds.", choices: [
      { id: "drawer", label: "Le cacher dans un tiroir", text: "Il entre dans le froid sans protester. Vous refermez. Il frappe une fois, doucement.", effects: { suspicion: -4, fear: 6, trust: -3, stress: 6 } },
      { id: "sheet", label: "Le coucher sous un drap", text: "Un corps de plus sur un brancard. Il retient sa respiration plus longtemps que vous ne l’auriez cru possible.", effects: { obedience: 2, stress: 4 } },
      { id: "talk", label: "Sortir parler au gardien", text: "Vous parlez d’une levée de corps tardive. Il hausse les épaules, mais note l’heure.", effects: { suspicion: 4, trust: 2 } }
    ] },
    { id: "grieving_family", act: 3, art: "neighbor", minDay: 3, title: "La famille en larmes", body: "Une femme demande à voir son frère, mort mardi. Le tiroir 22 est vide : son bras gauche est sur votre sujet.", explicit: "Une femme demande à voir son frère, mort mardi. Le tiroir 22 contient ce qui reste de lui, sans le bras gauche, que porte votre sujet.", choices: [
      { id: "lie", label: "Dire que le corps a été transféré", text: "Elle signe un formulaire sans le lire. Vous gardez le stylo dans votre poche toute la nuit.", effects: { suspicion: 2, ethics: -2 } },
      { id: "show", label: "Lui montrer le corps, apprêté", text: "Vous drapez le corps pour cacher l’absence. Elle pleure, lui parle, et repart apaisée.", effects: { ethics: 1, stress: 3, research: 2 } },
      { id: "subject", label: "Laisser le sujet la voir de loin", text: "Il la regarde à travers la vitre. Sa main gauche se lève toute seule, comme pour saluer.", effects: { empathy: 4, cognition: 2, stress: 8, suspicion: 4, ethics: 1 } }
    ] },
    { id: "sorel_drawer", act: 3, art: "investigation", minDay: 4, title: "Sorel ouvre le tiroir", body: "Le Dr Sorel tire le tiroir 31. Vide. « Il y avait un homme dedans hier. Vous savez où il est ? »", choices: [
      { id: "truth", label: "« Il est vivant, Nadia. »", text: "Elle reste longtemps immobile. Puis : « Montrez-moi. » Elle ne prévient personne. Pas encore.", effects: { suspicion: 3, ethics: 2 }, relation: { sorel: 15 } },
      { id: "cover", label: "« Une erreur de registre. »", text: "Elle vérifie le registre devant vous. L’erreur est trop propre pour être vraie.", effects: { suspicion: 6 }, relation: { sorel: -8 } },
      { id: "threat", label: "« Aidez-moi, ou je dis que c’est vous. »", text: "Son visage se décompose. Elle signera ce qu’il faudra. Elle ne vous le pardonnera jamais.", effects: { suspicion: -6, ethics: -4 }, relation: { sorel: -30 } }
    ] },
    { id: "residual_waking", act: 3, art: "fever", minDay: 5, title: "Un corps se réveille", body: "Dans le tiroir 9, un corps non réclamé bouge les doigts. Les traces de NEX que vous avez laissées dans le système de froid ont suffi.", explicit: "Dans le tiroir 9, un corps non réclamé ouvre la mâchoire et la referme, encore et encore. Les traces de NEX dans le système de froid ont suffi à réveiller des nerfs morts.", choices: [
      { id: "end", label: "Arrêter ce réveil", text: "Vous coupez le circuit et attendez que les doigts s’immobilisent. Le sujet a tout regardé.", effects: { stress: 6, trust: -2, ethics: 1 } },
      { id: "study", label: "Observer et mesurer", text: "Vingt minutes de données exceptionnelles. Le sujet tape contre la vitre pour que vous arrêtiez.", effects: { research: 12, stress: 8, trust: -4, ethics: -2 } },
      { id: "subject_calm", label: "Laisser le sujet tenir sa main", text: "Le sujet prend la main froide jusqu’à ce qu’elle s’arrête. Il ne lâche qu’après.", effects: { empathy: 4, attachment: 3, stress: 4, ethics: 2 } }
    ] },
    { id: "curious_intern", act: 3, art: "memory_fragment", minDay: 6, minSuspicion: 20, title: "L’interne curieux", body: "Un interne vous a vu sortir de la pharmacie avec un sac. Il pose des questions faussement anodines à la cafétéria.", choices: [
      { id: "friend", label: "Lui offrir un café et une histoire", text: "Une histoire de protocole de conservation. Il est impressionné, et un peu jaloux.", costs: { credits: 15 }, effects: { suspicion: -6 } },
      { id: "report", label: "Le signaler pour vol à votre place", text: "Il est suspendu. Personne ne le croira plus.", effects: { suspicion: -10, ethics: -4 } },
      { id: "ignore", label: "Ne rien faire", text: "Il continue de poser ses questions.", effects: { suspicion: 6 } }
    ] },
    { id: "badge_revoked", act: 3, art: "final_audit", minDay: 9, minSuspicion: 45, once: true, title: "Le badge révoqué", body: "Votre badge clignote rouge au portique. La sécurité a ouvert une enquête interne.", choices: [
      { id: "sorel_badge", label: "Utiliser le badge du Dr Sorel", text: "Elle vous l’a laissé « par erreur ». Si elle tombe, elle tombe avec vous.", effects: { suspicion: -12 }, relation: { sorel: 5 }, requiresRelation: { sorel: 20 } },
      { id: "roof_route", label: "Passer désormais par le toit", text: "Plus long, plus froid, plus discret.", effects: { suspicion: -6, fatigue: 10, mobility: 1 } },
      { id: "forge", label: "Fabriquer un faux badge", text: "Du câblage, une imprimante et deux heures de travail.", costs: { wiring: 2 }, effects: { suspicion: -9 } }
    ] }
  ];
  var MORGUE_TOPICS = [
    { id: "sorel_unclaimed", npc: "sorel", act: 3, title: "Le Dr Sorel au café", requires: { minDay: 2 }, nodes: {
      start: { line: { gestural: "« Vous savez ce que ça me fait, de signer des certificats pour des gens que personne ne réclame ? »", fragments: "« Vous savez ce que ça me fait, de signer des certificats pour des gens que personne ne réclame ? »", speech: "« Vous savez ce que ça me fait, de signer des certificats pour des gens que personne ne réclame ? »" }, replies: [
        { id: "listen", text: "Écouter, sans rien promettre.", effects: { stress: -2 }, relation: { sorel: 6 }, next: "names" },
        { id: "cynic", text: "« Au moins, ils servent à quelque chose. »", effects: { ethics: -2 }, relation: { sorel: -10 }, close: "Elle pose son gobelet et s’en va sans finir sa phrase." },
        { id: "deflect", text: "Parler d’autre chose.", relation: { sorel: -1 }, close: "Vous parlez des gardes, des plannings, du distributeur en panne. Elle n’est pas dupe." }
      ] },
      names: { line: { gestural: "« Je garde leurs noms dans un carnet. Quand il y en a. Sinon, je note ce qu’ils portaient. »", fragments: "« Je garde leurs noms dans un carnet. Quand il y en a. Sinon, je note ce qu’ils portaient. »", speech: "« Je garde leurs noms dans un carnet. Quand il y en a. Sinon, je note ce qu’ils portaient. »" }, explicit: "« Un tatouage, une alliance, un plombage en or. Le reste, on le brûle. Je ne veux pas qu’on oublie qu’ils avaient des dents. »", replies: [
        { id: "notebook", text: "Lui demander de voir le carnet.", effects: { research: 4, ethics: 1 }, relation: { sorel: 8 }, close: "Elle vous le tend. Trois de vos donneurs y sont. Vous ne dites rien." },
        { id: "thanks", text: "« Quelqu’un devrait le faire. Merci. »", relation: { sorel: 5 }, close: "Elle sourit pour la première fois depuis que vous la connaissez." }
      ] }
    } },
    { id: "sorel_sees", npc: "sorel", act: 3, title: "Sorel a vu le sujet", requires: { minDay: 6 }, requiresRelation: { sorel: 15 }, nodes: {
      start: { line: { gestural: "« Je l’ai vu. Le 31. Il m’a regardée. Dites-moi que je suis folle. »", fragments: "« Je l’ai vu. Le 31. Il m’a regardée. Dites-moi que je suis folle. »", speech: "« Je l’ai vu. Le 31. Il m’a regardée. Dites-moi que je suis folle. »" }, explicit: "« Je l’ai vu. Le 31. Avec les coutures que j’ai faites moi-même à l’autopsie. Il m’a regardée. »", replies: [
        { id: "introduce", text: "Lui présenter le sujet.", effects: { trust: 3, stress: 6, suspicion: 2, ethics: 2 }, relation: { sorel: 18 }, close: "Elle s’agenouille devant lui et lui prend le pouls par réflexe. Il se laisse faire. Elle pleure." },
        { id: "deny", text: "« Vous êtes épuisée, Nadia. »", relation: { sorel: -15 }, effects: { suspicion: 5 }, close: "Elle recule. Elle va chercher des preuves, maintenant." }
      ] }
    } },
    { id: "gendre_visit", npc: "gendre", act: 3, title: "Un visiteur poli", requires: { minDay: 8, suspicion: 35 }, nodes: {
      start: { line: { gestural: "« Commandant Gendre. Je ne suis pas là pour vous arrêter, docteur. Je suis là pour comprendre. Ensuite, quelqu’un d’autre viendra. »", fragments: "« Commandant Gendre. Je ne suis pas là pour vous arrêter, docteur. Je suis là pour comprendre. Ensuite, quelqu’un d’autre viendra. »", speech: "« Commandant Gendre. Je ne suis pas là pour vous arrêter, docteur. Je suis là pour comprendre. Ensuite, quelqu’un d’autre viendra. »" }, replies: [
        { id: "calm", text: "Répondre calmement, sans rien donner.", effects: { suspicion: -4 }, relation: { gendre: 2 }, next: "lazare" },
        { id: "lawyer", text: "« Je ne parle qu’en présence d’un avocat. »", effects: { suspicion: 6 }, relation: { gendre: -4 }, close: "« Bien sûr. » Il sourit et laisse sa carte sur le tiroir 31." }
      ] },
      lazare: { line: { gestural: "« Le Projet LAZARE a coûté la vie à un technicien en 1996. J’ai porté son cercueil. Je n’ai pas envie d’en porter un autre. »", fragments: "« Le Projet LAZARE a coûté la vie à un technicien en 1996. J’ai porté son cercueil. Je n’ai pas envie d’en porter un autre. »", speech: "« Le Projet LAZARE a coûté la vie à un technicien en 1996. J’ai porté son cercueil. Je n’ai pas envie d’en porter un autre. »" }, replies: [
        { id: "orpheus", text: "Lui parler d’ORPHÉE.", effects: { suspicion: -8, research: -4 }, relation: { gendre: 10 }, close: "Il note un seul mot dans son carnet. « Merci, docteur. Vous venez de gagner du temps. »" },
        { id: "silence", text: "Ne rien dire de plus.", relation: { gendre: -2 }, close: "Il part. Sa voiture reste garée devant l’hôpital jusqu’au matin." }
      ] }
    } },
    { id: "lazarus_returns", npc: "lazarus", act: 3, title: "Une silhouette sur le quai", requires: { minDay: 5 }, requiresFlag: "lazarusAlly", nodes: {
      start: { line: { gestural: "Une silhouette en col roulé et gants vous attend sur le quai de livraison. Vous reconnaissez sa démarche avant son visage : Lazarus.", fragments: "Une silhouette en col roulé et gants vous attend sur le quai de livraison. Vous reconnaissez sa démarche avant son visage : Lazarus.", speech: "Une silhouette en col roulé et gants vous attend sur le quai de livraison. Vous reconnaissez sa démarche avant son visage : Lazarus." }, explicit: "Lazarus vous attend sur le quai. Ses coutures du cou ont été refaites, maladroitement, par quelqu’un d’autre que vous.", replies: [
        { id: "ally", text: "« Aide-moi. Il y en a un autre, maintenant. »", effects: { trust: 4, stress: -4, research: 4 }, relation: { lazarus: 15 }, close: "« Je sais. Nous sommes plusieurs, dehors. » Il vous laisse une adresse, sous le pont de la Lys." },
        { id: "away", text: "« Tu ne devrais pas être ici. »", relation: { lazarus: -6 }, close: "Il hoche la tête et disparaît entre les camions. Il reviendra." }
      ] }
    } }
  ];
  var MORGUE_ENDINGS = {
    morgue_named: { act: 3, title: "Fin — Les Noms rendus", icon: "◡", tone: "hopeful", text: "Vous rendez à chaque tiroir un nom, et au sujet le droit de les porter. Le carnet du Dr Sorel devient un registre public." },
    morgue_accomplice: { act: 3, title: "Fin — La Complice", icon: "∞", tone: "ambiguous", text: "Nadia Sorel signe désormais les certificats en connaissance de cause. Vous êtes deux à porter ce secret, et le sujet a deux gardiens." },
    morgue_drawer: { act: 3, title: "Fin — Le Tiroir", icon: "▤", tone: "dark", text: "Le sujet vit dans le tiroir 31, sorti la nuit, rangé le jour. Il est votre meilleure donnée et votre pire secret." },
    morgue_roof: { act: 3, title: "Fin — Par les toits", icon: "↝", tone: "ambiguous", text: "Une nuit, il monte sur le toit technique et ne redescend pas. On retrouve une blouse pliée près du garde-corps." },
    morgue_revenants: { act: 3, title: "Fin — Les Revenants", icon: "◎", tone: "hopeful", text: "Lazarus vient le chercher. Sous le pont de la Lys, ils sont six à l’attendre. Vous n’êtes plus le seul à décider de ce qu’ils deviennent." },
    morgue_denounced: { act: 3, title: "Fin — La Légiste parle", icon: "!", tone: "tragic", text: "Le Dr Sorel a tout raconté. La sécurité trouve le tiroir 31 ouvert, le sujet assis à l’intérieur, qui vous attendait." }
  };
  var MORGUE_ENDING_EXPLICIT = {
    morgue_named: "Vous rendez les corps un par un, recousus, apprêtés, avec leurs noms. Le sujet porte sur lui ce qui ne peut pas être rendu.",
    morgue_accomplice: "Elle refait ses coutures avec ses propres instruments d’autopsie, la nuit, en lui parlant comme à un patient vivant.",
    morgue_drawer: "Le jour, il dort dans le tiroir réfrigéré ; sa peau marbre de froid, ses ongles noircissent. La nuit, vous le dégelez sur la table.",
    morgue_roof: "On retrouve, près du garde-corps, une blouse pliée et deux doigts arrachés à la grille. Rien en bas.",
    morgue_revenants: "Sous le pont, six corps cousus de toutes les teintes. L’un d’eux porte encore une étiquette d’orteil.",
    morgue_denounced: "La sécurité le sort du tiroir à la barre à mine. Une couture du ventre lâche sur le carrelage, devant elle."
  };
  var MORGUE_EPILOGUES = {
    morgue_named: ["Une femme dépose des fleurs devant le tiroir 22.", "Le sujet les regarde longtemps. Son bras gauche tremble."],
    morgue_accomplice: ["Deux tasses sur la paillasse, chaque nuit à trois heures.", "Elle ne parle jamais de vous comme d’un criminel. Pas devant lui."],
    morgue_drawer: ["Le tiroir 31 est le seul qui reste fermé à clé.", "Parfois, la nuit, on entend frapper doucement de l’intérieur."],
    morgue_roof: ["Le vent fait claquer la porte du toit.", "Vous laissez la blouse là où elle est."],
    morgue_revenants: ["Lazarus vous fait un signe depuis l’autre rive.", "Pour la première fois, vous êtes celui qu’on observe."],
    morgue_denounced: ["Les néons du couloir B se rallument un par un.", "Il ne résiste pas. Il vous cherche du regard."]
  };
  var MORGUE_CONSEQUENCES = {
    morgue_named: "Les Veilleurs deviennent vos alliés : les familles vous aideront à l’acte IV.",
    morgue_accomplice: "Le Dr Sorel vous suivra à l’acte IV avec ses instruments.",
    morgue_drawer: "Vos données sont uniques. Asclépios vous propose la ferme de l’acte IV.",
    morgue_roof: "Un revenant de plus dans Varenne. Hermès élargit son enquête.",
    morgue_revenants: "Les Revenants libres existent. Ils pèseront sur la fin de la campagne.",
    morgue_denounced: "Votre nom est dans le rapport Hermès : départ de l’acte IV sous forte pression."
  };
  var ACT3_CINEMATIC = { id: "act3", title: "Acte III — La Morgue", shots: [
    { art: ["core", "title"], kicker: "SOUS-SOL 17 // INCENDIE", lines: ["Le Sous-sol 17 brûle. Vous regardez les flammes depuis l’autre trottoir.", "ORPHÉE avait tout prévu, même ça."], sfx: "warning" },
    { art: ["missions", "basement"], kicker: "CHU SAINT-AUBERT // 23:40", lines: ["Un badge plastifié : « Technicien de chambre mortuaire »."], sfx: "click" },
    { art: ["missions", "basement"], kicker: "", lines: ["Le couloir aux veilleuses vertes ; vos pas résonnent."], sfx: "ambient" },
    { art: ["missions", "coldstore"], kicker: "CHAMBRE MORTUAIRE", lines: ["Quarante-huit tiroirs. Onze non réclamés.", "Personne ne viendra les chercher. Vous, si."], explicit: ["Quarante-huit tiroirs. Onze non réclamés. Vous les ouvrez un par un et choisissez sur pièce.", "Personne ne viendra les chercher. Vous, si."], sfx: "click" },
    { art: ["events", "investigation"], kicker: "", lines: ["Une femme en blouse, de dos, signe un registre.", "« Vous êtes nouveau ? »"], sfx: "heartbeat" }
  ] };

  // src/farm.js
  var FARM_RULES = Object.freeze({
    winterPowerDrain: 12,
    woodPower: 24,
    woodTime: 2,
    awakeningGrant: 120,
    murderEthics: -15,
    dailySuspicion: 1
  });
  var SOURCES = [
    { id: "coop", title: "Coopérative agricole", time: 2, risk: 8, costs: { credits: 75 }, rewards: { nutrients: [1, 3], hydrationPacks: [1, 2], antiseptic: [0, 1] }, suspicion: 4, description: "On paie, on charge le pick-up, on ne parle pas. Les gens du village regardent quand même." },
    { id: "hunt", title: "Chasse en lisière", time: 3, risk: 14, rewards: { nutrients: [1, 2], scrap: [0, 1] }, suspicion: 3, subjectSkill: "perception", description: "Un fusil prêté par Delorme et la neige fraîche pour suivre les traces.", explicit: "Vous dépecez le chevreuil sur place ; le sujet plonge les mains dans la cavité encore chaude et ne veut plus les retirer." },
    { id: "abattoir", title: "Abattoir de la vallée", time: 2.5, risk: 18, rewards: { hydrationPacks: [1, 2], nutrients: [0, 2], research: [2, 4] }, suspicion: 5, tags: ["animal"], description: "Sang, abats, tissus animaux : de quoi nourrir et réparer, à condition d’accepter ce qu’on greffe.", explicit: "Des bacs de sang de porc encore tiède, des carcasses qui se balancent. Vous remplissez des jerricans en retenant votre souffle." },
    { id: "cemetery", title: "Cimetière communal", time: 3, risk: 22, rewards: { stabilizer: [1, 2], research: [4, 8], memoryMedia: [0, 1] }, suspicion: 7, ethics: -3, description: "Les tombes récentes du canton. Le sol est gelé, le gardien dort mal.", explicit: "La pioche rebondit sur la terre gelée. Le cercueil cède ; l’odeur monte malgré le froid, et vous prélevez à la lampe frontale." },
    { id: "roadside", title: "L’auto-stoppeur de la départementale", time: 2, risk: 30, rewards: { stabilizer: [2, 3], research: [10, 16], nutrients: [1, 2] }, suspicion: 12, ethics: -15, murder: true, minDay: 4, description: "Un homme seul au bord de la route, la nuit, sous la neige. Personne ne sait qu’il est là. Rien ne vous oblige à vous arrêter.", explicit: "Vous vous arrêtez. Il monte. Quand vous redémarrez, vous savez déjà que vous ne le déposerez nulle part. Le reste, vous ne le racontez à personne." }
  ];
  var FARM_EVENTS = [
    { id: "farm_storm", act: 4, art: "power_drop", minDay: 2, title: "La tempête", body: "La neige tombe depuis douze heures. La ligne électrique a cédé ; le groupe électrogène tousse.", explicit: "La tempête coupe tout. Dans la chambre froide qui se réchauffe, les tissus de réserve commencent à suinter dans leurs sacs.", choices: [
      { id: "wood", label: "Alimenter le poêle toute la nuit", text: "Vous ne dormez pas. Le sujet vous tend les bûches une par une.", effects: { power: 12, fatigue: 15, trust: 3 } },
      { id: "fuel", label: "Brûler le gasoil de Delorme", text: "Le groupe repart. Delorme comptera ses bidons demain.", effects: { power: 25 }, relation: { delorme: -8 } },
      { id: "cold", label: "Laisser le froid entrer", text: "Le sujet passe la nuit à trembler. Ses doigts virent au blanc.", effects: { tissue: -8, stress: 8, power: 5 } }
    ] },
    { id: "village_cemetery", act: 4, art: "investigation", minDay: 4, title: "La tombe ouverte", body: "Au village, on parle d’une tombe retrouvée ouverte. Le maire réunit le conseil municipal.", choices: [
      { id: "attend", label: "Assister au conseil, l’air consterné", text: "Vous proposez même de financer une caméra. On vous remercie.", costs: { credits: 30 }, effects: { suspicion: -8 } },
      { id: "blame", label: "Accuser des rôdeurs", text: "Deux jeunes du village sont soupçonnés à votre place.", effects: { suspicion: -6, ethics: -3 } },
      { id: "stay", label: "Rester à la ferme", text: "Votre absence est remarquée.", effects: { suspicion: 5 } }
    ] },
    { id: "farm_dog", act: 4, art: "night_noise", minDay: 3, title: "Le chien de la ferme", body: "Le vieux chien de Delorme grogne contre le sujet depuis son arrivée. Ce soir, il s’est approché et l’a reniflé longuement.", explicit: "Le vieux chien renifle les coutures du sujet, puis lèche une jonction qui suinte. Le sujet le laisse faire, fasciné.", choices: [
      { id: "pet", label: "Laisser le sujet le caresser", text: "Le chien se couche contre lui. Il ne le quitte plus.", effects: { empathy: 3, stress: -8, trust: 2, attachment: 2 } },
      { id: "chase", label: "Éloigner le chien", text: "Le sujet le regarde partir longtemps.", effects: { stress: 3 } },
      { id: "test", label: "Observer sa réaction de prédateur", text: "Une seconde de trop, et ses mains se ferment. Vous notez tout.", effects: { research: 6, aggression: 3, ethics: -1 } }
    ] },
    { id: "elise_secret", act: 4, art: "gift", minDay: 5, title: "Élise sait", body: "Élise a vu le sujet par la fenêtre de la grange. Elle n’a rien dit à son père. Elle vous attend près du tracteur.", choices: [
      { id: "trust", label: "Lui dire la vérité", text: "Elle écoute sans vous interrompre. « Je peux le voir ? »", effects: { suspicion: 2, ethics: 2 }, relation: { elise: 15 } },
      { id: "lie", label: "Lui parler d’un patient contagieux", text: "Elle fait semblant de vous croire. Elle reviendra.", relation: { elise: -6 } },
      { id: "threaten", label: "La menacer de tout dire à son père", text: "Elle pâlit. Elle se taira, et vous déteste.", effects: { suspicion: -4, ethics: -3 }, relation: { elise: -20 } }
    ] },
    { id: "gendarmes", act: 4, art: "neighbor", minDay: 7, minSuspicion: 30, title: "Les gendarmes", body: "Une voiture de gendarmerie remonte le chemin. Ils enquêtent sur des disparitions dans le canton.", choices: [
      { id: "coffee", label: "Les recevoir avec un café", text: "Vous parlez de la neige, des routes, de Delorme. Ils repartent.", effects: { suspicion: -5 } },
      { id: "elise_cover", label: "Laisser Élise répondre", text: "Elle ment pour vous, mal mais avec conviction.", effects: { suspicion: -10 }, relation: { elise: 5 }, requiresRelation: { elise: 20 } },
      { id: "hide", label: "Ne pas ouvrir", text: "Ils notent la plaque du pick-up.", effects: { suspicion: 9 } }
    ] },
    { id: "coldroom_failure", act: 4, art: "fever", minDay: 6, title: "La chambre froide tombe en panne", body: "Le compresseur de la chambre froide s’est arrêté. Les réserves de tissus vont tourner.", explicit: "Le compresseur s’est arrêté. Dans les sacs, les tissus de réserve virent au vert, et des mouches d’hiver, engourdies, s’y posent déjà.", choices: [
      { id: "repair", label: "Réparer avec les pièces du tracteur", text: "Trois heures sous la machine. Delorme ne remarquera rien.", costs: { scrap: 2, wiring: 1 }, effects: { fatigue: 10 } },
      { id: "salvage", label: "Utiliser les tissus tout de suite", text: "Une séance de soins intensive, avant qu’il ne soit trop tard.", effects: { tissue: 10, infection: 8 } },
      { id: "burn", label: "Tout brûler", text: "La fumée noire se voit de la route.", effects: { suspicion: 6, ethics: 1 } }
    ] },
    { id: "ilse_transfer", act: 4, art: "final_audit", minDay: 11, once: true, title: "La demande d’Ilse", body: "ORPHÉE n’est plus une voix chiffrée : Ilse Halden, 74 ans, arrive en ambulance privée. « Mon cerveau est encore vivant. Mettez-le dans le sien. »", explicit: "Ilse Halden arrive en ambulance privée, sous oxygène. Elle pose un scalpel sur la table : « Retirez le sien. Mettez le mien. Je vous paierai ce que vous voudrez. »", choices: [
      { id: "accept", label: "Accepter le transfert", text: "Vous préparez la table. Le sujet comprend avant vous ce qu’on va lui retirer.", effects: { research: 20, ethics: -10, trust: -20, stress: 20 }, flag: "ilseAccepted" },
      { id: "refuse", label: "Refuser", text: "Elle vous regarde longtemps, puis rit. « Alors vous valez mieux que moi. » L’ambulance repart.", effects: { ethics: 6, trust: 6 } },
      { id: "subject_choice", label: "Laisser le sujet décider", text: "Il regarde la vieille femme, puis vous. Il secoue la tête. Elle comprend.", effects: { ethics: 4, trust: 8, cognition: 2, obedience: -3 } }
    ] }
  ];
  var FARM_TOPICS = [
    { id: "elise_meet", npc: "elise", act: 4, title: "Élise à la grange", requires: { minDay: 2 }, nodes: {
      start: { line: { gestural: "« Mon père dit de pas poser de questions. Moi, je pose des questions. Vous êtes vétérinaire ? »", fragments: "« Mon père dit de pas poser de questions. Moi, je pose des questions. Vous êtes vétérinaire ? »", speech: "« Mon père dit de pas poser de questions. Moi, je pose des questions. Vous êtes vétérinaire ? »" }, replies: [
        { id: "doctor", text: "« Médecin. Enfin, je l’étais. »", relation: { elise: 6 }, next: "why" },
        { id: "vet", text: "« Oui. Pour les bêtes de ton père. »", relation: { elise: 1 }, close: "Elle hoche la tête et vous regarde soigner une vache qui n’en a pas besoin." },
        { id: "cold", text: "« Ton père a raison. »", relation: { elise: -6 }, close: "Elle remonte sur le tracteur sans dire au revoir." }
      ] },
      why: { line: { gestural: "« Et pourquoi on vient se cacher ici, quand on est médecin ? »", fragments: "« Et pourquoi on vient se cacher ici, quand on est médecin ? »", speech: "« Et pourquoi on vient se cacher ici, quand on est médecin ? »" }, replies: [
        { id: "mistake", text: "« Pour réparer une erreur. »", relation: { elise: 6 }, close: "« Moi aussi, j’aimerais réparer des trucs. » Elle n’en dit pas plus." },
        { id: "secret", text: "« C’est un secret. »", relation: { elise: 2 }, effects: { suspicion: 1 }, close: "Ses yeux brillent. Un secret, ici, c’est déjà une aventure." }
      ] }
    } },
    { id: "elise_confides", npc: "elise", act: 4, title: "Élise et le sujet", requires: { minDay: 7 }, requiresRelation: { elise: 15 }, nodes: {
      start: { line: { gestural: "« Il m’a souri, hier. Personne ne me regarde comme ça, ici. Je veux l’emmener voir la mer. »", fragments: "« Il m’a souri, hier. Personne ne me regarde comme ça, ici. Je veux l’emmener voir la mer. »", speech: "« Il m’a souri, hier. Personne ne me regarde comme ça, ici. Je veux l’emmener voir la mer. »" }, explicit: "« Il m’a souri, hier. Sa lèvre a saigné un peu, je l’ai essuyée avec ma manche. Personne ne me regarde comme ça, ici. »", replies: [
        { id: "encourage", text: "« Un jour, peut-être. Avec moi. »", effects: { trust: 3, stress: -3 }, relation: { elise: 10 }, close: "Elle sourit. Elle commence à dessiner une carte de la côte." },
        { id: "warn", text: "« Il est dangereux, Élise. »", relation: { elise: -5 }, effects: { aggression: -1 }, close: "« Vous dites ça de tout ce que vous ne contrôlez pas. »" }
      ] }
    } },
    { id: "delorme_debt", npc: "delorme", act: 4, title: "Delorme et ses dettes", requires: { minDay: 3 }, nodes: {
      start: { line: { gestural: "« La banque va saisir la ferme au printemps. Vous payez le loyer, je pose pas de questions. Vous payez plus, j’oublie même ce que je vois. »", fragments: "« La banque va saisir la ferme au printemps. Vous payez le loyer, je pose pas de questions. Vous payez plus, j’oublie même ce que je vois. »", speech: "« La banque va saisir la ferme au printemps. Vous payez le loyer, je pose pas de questions. Vous payez plus, j’oublie même ce que je vois. »" }, replies: [
        { id: "pay", text: "Payer un supplément. 80 crédits.", costs: { credits: 80 }, effects: { suspicion: -8 }, relation: { delorme: 10 }, close: "Il compte les billets deux fois. « J’ai rien vu. »" },
        { id: "refuse", text: "« Le loyer, c’est tout. »", relation: { delorme: -5 }, close: "Il crache par terre et retourne à ses vaches." }
      ] }
    } },
    { id: "ilse_call", npc: "ilse", act: 4, title: "ORPHÉE démasquée", requires: { minDay: 8 }, nodes: {
      start: { line: { gestural: "« Vous m’avez assez servi pour mériter mon nom. Ilse Halden. J’ai découvert le NEX en 1987. Je vais mourir avant le printemps. »", fragments: "« Vous m’avez assez servi pour mériter mon nom. Ilse Halden. J’ai découvert le NEX en 1987. Je vais mourir avant le printemps. »", speech: "« Vous m’avez assez servi pour mériter mon nom. Ilse Halden. J’ai découvert le NEX en 1987. Je vais mourir avant le printemps. »" }, replies: [
        { id: "why", text: "« Qu’est-ce que vous attendez de moi ? »", relation: { ilse: 4 }, close: "« Un corps, docteur. Vous le savez depuis le premier jour. » Elle raccroche." },
        { id: "refuse", text: "« Je ne travaille plus pour vous. »", relation: { ilse: -10 }, effects: { ethics: 2 }, close: "« Personne ne travaille pour moi. On travaille pour ce qu’on a fait. »" }
      ] }
    } }
  ];
  var FARM_ENDINGS = {
    farm_refuge: { act: 4, title: "Fin — La Ferme refuge", icon: "⌂", tone: "hopeful", text: "Au printemps, Delorme garde sa ferme et vous gardez la grange. Le sujet apprend à traire, à réparer, à attendre le dégel." },
    farm_elise: { act: 4, title: "Fin — Élise et lui", icon: "↝", tone: "ambiguous", text: "Un matin, le pick-up a disparu. Sur le pare-brise de votre voiture, une carte de la côte et un mot : « Il voulait voir la mer. »" },
    farm_transfer: { act: 4, title: "Fin — Halden renaît", icon: "◎", tone: "dark", text: "Ilse Halden se réveille dans un corps qui n’était pas fait pour elle. Elle vous remercie avec une voix qui appartenait à quelqu’un d’autre." },
    farm_beast: { act: 4, title: "Fin — La Bête", icon: "▰", tone: "tragic", text: "Les tissus animaux ont pris le dessus. Il rôde dans les bois autour de la ferme, et les chiens du canton n’aboient plus la nuit." },
    farm_cemetery: { act: 4, title: "Fin — Le Cimetière", icon: "✝", tone: "dark", text: "Vos données sont complètes, vos mains ne tremblent plus. Le cimetière du village a moins de morts qu’il ne le croit." },
    farm_gendarmes: { act: 4, title: "Fin — Les Gendarmes", icon: "!", tone: "tragic", text: "Élise a parlé. Les gyrophares bleuissent la neige. Le sujet sort de la grange les mains en l’air, comme il l’a vu à la télévision." }
  };
  var FARM_ENDING_EXPLICIT = {
    farm_refuge: "Au dégel, vous enterrez derrière la grange tout ce que l’hiver a pourri dans la chambre froide. Le sujet plante des pommes de terre par-dessus.",
    farm_elise: "Sur la banquette arrière du pick-up abandonné, des bandages ensanglantés et le fil de suture d’Élise, maladroit, sur une plaie fraîche.",
    farm_transfer: "Le crâne du sujet, rouvert, reçoit le cerveau d’Ilse encore palpitant. L’ancien encéphale finit dans un sac, à côté de la porte.",
    farm_beast: "On retrouve des moutons éventrés dans trois fermes. Les empreintes dans la neige sont à moitié humaines.",
    farm_cemetery: "Dans la chambre froide, des pièces étiquetées par tombe et par date. Certaines n’ont jamais été enterrées.",
    farm_gendarmes: "Les gendarmes ouvrent la chambre froide. L’un d’eux s’effondre en voyant ce qui pend aux crochets."
  };
  var FARM_EPILOGUES = {
    farm_refuge: ["Le dégel fait couler la gouttière de la grange.", "Le sujet compte les gouttes, comme on compte les jours."],
    farm_elise: ["La radio du village parle d’un pick-up retrouvé près de Dieppe.", "Personne n’a vu personne."],
    farm_transfer: ["Elle fait trois pas, tombe, et rit.", "Vous ne savez plus qui vous regarde."],
    farm_beast: ["Les gens du village barricadent leurs poulaillers.", "Vous laissez la porte de la grange entrouverte, au cas où."],
    farm_cemetery: ["La neige recouvre les tombes que vous avez rouvertes.", "Au printemps, l’herbe repoussera par-dessus."],
    farm_gendarmes: ["La ferme Delorme est mise sous scellés.", "Élise ne vous regarde pas quand on vous emmène."]
  };
  var FARM_CONSEQUENCES = {
    farm_refuge: "La ferme reste un refuge : base arrière pour l’acte V.",
    farm_elise: "Élise et le sujet sont en cavale : un allié imprévisible pour l’acte V.",
    farm_transfer: "Ilse Halden vit dans un corps composite : la fin « Halden renaît » est ouverte pour la campagne.",
    farm_beast: "Un revenant sauvage hante le canton. Hermès arrive à l’acte V.",
    farm_cemetery: "Votre méthode est devenue routine. La fin « Le Chirurgien » se rapproche.",
    farm_gendarmes: "Arrêté puis relâché faute de preuves : l’acte V commence sous surveillance."
  };
  var ACT4_CINEMATIC = { id: "act4", title: "Acte IV — La Ferme", shots: [
    { art: ["missions", "stormdrain"], kicker: "ROUTE DÉPARTEMENTALE // 18:40", lines: ["Une route sous la neige, des phares, et une ferme isolée.", "La dernière lumière du canton."], sfx: "ambient" },
    { art: ["missions", "greenhouse"], kicker: "FERME DELORME", lines: ["Élise ouvre le portail.", "« Mon père a dit : pas de questions. »"], sfx: "click" },
    { art: ["missions", "coldstore"], kicker: "CHAMBRE FROIDE", lines: ["Des carcasses suspendues, une table libre au centre."], explicit: ["Des carcasses de bœuf suspendues, le sol collant de sang gelé, une table libre au centre."], sfx: "heartbeat" },
    { art: ["events", "investigation"], kicker: "MESSAGE ORPHÉE", lines: ["« Il n’y a plus de marché.", "À vous de trouver vos morts. »"], sfx: "warning" }
  ] };

  // src/caisson.js
  var CAISSON_RULES = Object.freeze({
    negotiationTime: 2,
    tapeTime: 1.5,
    hermesDailyPressure: 3.5,
    awakeningGrant: 100,
    surgeonMurders: 3
  });
  var FACTIONS = {
    hermes: { name: "Cellule Hermès", leader: "Commandant Gendre", description: "Veut récupérer les archives LAZARE et refermer l’affaire.", offer: "Livrer une partie des archives", effects: { suspicion: -12, research: -8 }, standing: 15 },
    asclepios: { name: "Fondation Asclépios", leader: "Victor Anselme", description: "Veut industrialiser le NEX pour sa clientèle privée.", offer: "Vendre des données", effects: { credits: 220, stabilizer: 1, ethics: -4, suspicion: 3 }, standing: 15 },
    watchers: { name: "Les Veilleurs", leader: "Sœur Agathe", description: "Veulent rendre les corps et les noms aux familles.", offer: "Rendre une identité", effects: { ethics: 4, suspicion: -1, trust: 3, nutrients: 1, hydrationPacks: 1 }, standing: 15, requiresEthics: -10 },
    revenants: { name: "Les Revenants libres", leader: "Lazarus", description: "Veulent une place dans le monde pour ceux qui reviennent.", offer: "Partager vos soins", effects: { stabilizer: -1, empathy: 3, trust: 4 }, standing: 18, requiresFlag: "revenantsExist" }
  };
  var TAPES = [
    { id: "tape1", title: "Bande 1 — 14 mars 1996", text: "Une voix rauque : « Est-ce que je suis quelqu’un ? » Puis la voix d’une jeune Ilse Halden : « Tu es le sujet L-7. »", explicit: "On voit la table : un corps cousu de fil noir, la cage thoracique encore ouverte. Il parle quand même.", effects: { research: 4, cognition: 2 } },
    { id: "tape2", title: "Bande 2 — 19 mars 1996", text: "L-7 récite un matricule militaire. Celui du sergent Karl Wendt, mort en manœuvre deux semaines plus tôt.", effects: { research: 4, cognition: 1, empathy: 2 } },
    { id: "tape3", title: "Bande 3 — 27 mars 1996", text: "L-7 demande une photo de sa fille, Anna. Personne ne lui répond.", explicit: "Il gratte la couture de son crâne jusqu’à ce qu’un technicien l’attache. Sur la bande, on l’entend pleurer sous le bâillon.", effects: { empathy: 3, stress: 4 } },
    { id: "tape4", title: "Bande 4 — 12 avril 1996", text: "Le technicien Marc Ferral s’approche trop près. Un cri, une chute. « C’était un accident. Il a crié, j’ai eu peur. »", explicit: "Le technicien tombe, la nuque brisée contre le caisson. L-7 le tient dans ses bras en répétant « pardon » jusqu’à la fin de la bande.", effects: { research: 6, stress: 6, trust: 2 } },
    { id: "tape5", title: "Bande 5 — 15 avril 1996", text: "Ilse Halden, seule : « On ferme. Mettez-le en stase. On ne détruit rien. Un jour, quelqu’un saura quoi faire de lui. »", effects: { research: 5, cognition: 2, ethics: 1 } }
  ];
  var CAISSON_EVENTS = [
    { id: "l7_speaks", act: 5, art: "first_word", minDay: 2, title: "L-7 parle", body: "Entre deux grésillements du haut-parleur, la voix de 1996 et celle d’aujourd’hui se superposent : « Combien de temps j’ai dormi ? »", explicit: "Sa mâchoire, tenue par du fil de fer, claque à chaque syllabe. « Combien de temps j’ai dormi ? »", choices: [
      { id: "truth", label: "« Trente-cinq ans. »", text: "Il compte sur ses doigts, s’arrête, recommence. « Anna a quarante ans, alors. »", effects: { cognition: 3, stress: 8, trust: 4, ethics: 1 } },
      { id: "soft", label: "« Longtemps. Tu es en sécurité. »", text: "Il hoche la tête. Il ne vous croit qu’à moitié.", effects: { stress: -4, trust: 2 } },
      { id: "silence", label: "Noter sa réaction", text: "Il attend une réponse qui ne vient pas, comme en 1996.", effects: { research: 6, trust: -4 } }
    ] },
    { id: "gendre_alone", act: 5, art: "investigation", minDay: 4, title: "Gendre, seul, sans arme", body: "Le Commandant Gendre descend l’escalier de service, les mains visibles. « J’ai porté le cercueil de Marc Ferral. Je veux voir celui qui l’a tué. »", choices: [
      { id: "show", label: "Le laisser voir L-7", text: "Gendre reste longtemps devant le caisson. « Il a l’air plus vieux que moi. » Il repart sans rien dire.", effects: { suspicion: -6, ethics: 2 }, relation: { hermes: 15 } },
      { id: "tapes", label: "Lui faire écouter la bande 4", text: "« C’était un accident », répète-t-il après la bande. Sa voix tremble.", effects: { suspicion: -10 }, relation: { hermes: 25 }, requiresFlag: "tape4" },
      { id: "refuse", label: "Le renvoyer", text: "« Alors je reviendrai avec d’autres. »", effects: { suspicion: 12 }, relation: { hermes: -20 } }
    ] },
    { id: "asclepios_offer", act: 5, art: "old_song", minDay: 5, title: "L’offre d’Asclépios", body: "Victor Anselme pose une mallette sur la paillasse. « Le protocole, L-7 et vos archives. Vous ne travaillerez plus jamais dans un sous-sol. »", choices: [
      { id: "accept", label: "Accepter une avance", text: "La mallette est lourde. Anselme sourit comme on signe un contrat.", effects: { credits: 400, ethics: -6 }, relation: { asclepios: 30 } },
      { id: "stall", label: "Gagner du temps", text: "« Prenez votre temps, docteur. Nous, nous en avons. »", effects: { suspicion: 2 }, relation: { asclepios: 5 } },
      { id: "refuse", label: "Refuser", text: "Il referme la mallette. « Vous le regretterez, et lui aussi. »", effects: { ethics: 3 }, relation: { asclepios: -25 } }
    ] },
    { id: "watchers_gate", act: 5, art: "neighbor", minDay: 6, title: "Les Veilleurs au portail", body: "Une vingtaine de personnes, des bougies, des photos de disparus. Sœur Agathe frappe au grillage de la caserne.", choices: [
      { id: "open", label: "Aller leur parler", text: "Vous reconnaissez trois visages sur les photos. Vous le dites. Agathe vous prend la main.", effects: { ethics: 4, suspicion: 4, stress: 3 }, relation: { watchers: 25 } },
      { id: "names", label: "Leur faire passer une liste de noms", text: "Une liste anonyme, glissée dans le grillage. Quelqu’un se met à pleurer.", effects: { ethics: 3, suspicion: -2 }, relation: { watchers: 15 } },
      { id: "ignore", label: "Les ignorer", text: "Les bougies brûlent jusqu’au matin.", effects: { suspicion: 3 }, relation: { watchers: -10 } }
    ] },
    { id: "wendt_family", act: 5, art: "old_song", minDay: 8, requires: { cognition: 30 }, title: "Le sergent Wendt", body: "Les archives donnent une adresse : Anna Wendt, 40 ans, institutrice à Varenne. L-7 vous regarde lire.", explicit: "Les archives donnent une adresse et une photo d’autopsie de 1996 : le visage de Karl Wendt, avant qu’on le découpe. L-7 vous regarde lire.", choices: [
      { id: "letter", label: "Lui écrire une lettre pour sa fille", text: "Il dicte trois lignes, efface, recommence. La lettre fait une page. Il la signe « Papa ».", effects: { empathy: 5, trust: 6, stress: -4, ethics: 2 } },
      { id: "visit", label: "Organiser une rencontre", text: "Anna vient, de nuit. Elle reconnaît la façon dont il tient sa tasse. Elle reste deux heures.", effects: { empathy: 6, trust: 8, suspicion: 8, ethics: 3 }, relation: { watchers: 10 } },
      { id: "hide", label: "Cacher l’adresse", text: "Il sait que vous savez. Il ne vous le pardonnera pas.", effects: { trust: -10, stress: 6, obedience: 2 } }
    ] },
    { id: "caisson_night", act: 5, art: "final_audit", minDay: 13, once: true, title: "La Nuit du Caisson", body: "Hermès encercle la caserne. Asclépios a un camion au portail. Les Veilleurs chantent derrière le grillage. Sous le pont, les Revenants attendent un signal. L-7 vous regarde : « À qui tu me donnes ? »", explicit: "Les projecteurs d’Hermès traversent les soupiraux. Dans le caisson, le liquide ambré a viré au brun. L-7 arrache sa perfusion : « À qui tu me donnes ? »", choices: [
      { id: "open_gates", label: "Ouvrir les portes à tout le monde", text: "Les Veilleurs entrent les premiers, puis Gendre, puis les caméras. Il n’y a plus de secret.", effects: { ethics: 6, suspicion: 10 }, relation: { watchers: 20, hermes: 10 } },
      { id: "revenants_signal", label: "Envoyer le signal aux Revenants", text: "Une lampe allumée trois fois. Sous le pont, six silhouettes se mettent en marche.", effects: { trust: 8 }, relation: { revenants: 25 }, requiresFlag: "revenantsExist" },
      { id: "asclepios_truck", label: "Charger le camion d’Asclépios", text: "L-7 monte sans résister. Il vous regarde jusqu’à ce que les portes se ferment.", effects: { credits: 300, ethics: -8, trust: -15 }, relation: { asclepios: 30 } }
    ] }
  ];
  var CAISSON_TOPICS = [
    { id: "anselme_pitch", npc: "anselme", act: 5, title: "Victor Anselme", requires: { minDay: 3 }, nodes: {
      start: { line: { gestural: "« Vous voyez des monstres. Moi, je vois des patients. Des milliers de gens qui paieraient pour ne pas mourir. »", fragments: "« Vous voyez des monstres. Moi, je vois des patients. Des milliers de gens qui paieraient pour ne pas mourir. »", speech: "« Vous voyez des monstres. Moi, je vois des patients. Des milliers de gens qui paieraient pour ne pas mourir. »" }, replies: [
        { id: "agree", text: "« Combien ? »", relation: { asclepios: 12 }, effects: { ethics: -2 }, close: "Il écrit un chiffre sur une carte de visite. Il y a beaucoup de zéros." },
        { id: "challenge", text: "« Et les donneurs ? Qui paie pour eux ? »", relation: { asclepios: -6 }, effects: { ethics: 2 }, close: "« Les morts ne paient pas, docteur. C’est ce qui les rend si pratiques. »" }
      ] }
    } },
    { id: "agathe_names", npc: "agathe", act: 5, title: "Sœur Agathe", requires: { minDay: 4 }, nodes: {
      start: { line: { gestural: "« Je ne vous demande pas de vous rendre. Je vous demande les noms. Les familles ont le droit de savoir où sont leurs morts. »", fragments: "« Je ne vous demande pas de vous rendre. Je vous demande les noms. Les familles ont le droit de savoir où sont leurs morts. »", speech: "« Je ne vous demande pas de vous rendre. Je vous demande les noms. Les familles ont le droit de savoir où sont leurs morts. »" }, explicit: "« Je ne vous demande pas de vous rendre. Je vous demande les noms. Une mère a reconnu la main de son fils sur une vidéo. Elle a le droit de savoir. »", replies: [
        { id: "give", text: "Lui donner les noms que vous connaissez.", relation: { watchers: 18 }, effects: { ethics: 3, suspicion: 3 }, close: "Elle les lit à voix basse, un par un, comme une prière." },
        { id: "later", text: "« Après. Quand il sera en sécurité. »", relation: { watchers: 4 }, close: "« Après, c’est souvent jamais. Mais je vous crois. »" }
      ] }
    } },
    { id: "gendre_deal", npc: "gendre", act: 5, title: "Le marché de Gendre", requires: { minDay: 7 }, requiresRelation: { hermes: 10 }, nodes: {
      start: { line: { gestural: "« Donnez-moi les archives. Je referme l’affaire, je fais disparaître votre nom. Lui, je ne peux rien promettre. »", fragments: "« Donnez-moi les archives. Je referme l’affaire, je fais disparaître votre nom. Lui, je ne peux rien promettre. »", speech: "« Donnez-moi les archives. Je referme l’affaire, je fais disparaître votre nom. Lui, je ne peux rien promettre. »" }, replies: [
        { id: "deal", text: "Accepter pour vous seul.", relation: { hermes: 20 }, effects: { suspicion: -15, trust: -8, ethics: -2 }, close: "Il range les bandes dans une sacoche. L-7 a tout entendu." },
        { id: "both", text: "« Lui aussi, ou rien. »", relation: { hermes: 5 }, effects: { trust: 5 }, close: "« Je ferai ce que je peux. Ce n’est pas beaucoup. »" }
      ] }
    } }
  ];
  var CAMPAIGN_ENDINGS = {
    campaign_registry: { act: 5, title: "Fin de campagne — Le Registre des noms", icon: "◡", tone: "hopeful", text: "Les corps sont rendus et nommés. Les revenants vivants témoignent devant les caméras. Le NEX devient une affaire de droits, pas de laboratoires." },
    campaign_city: { act: 5, title: "Fin de campagne — La Cité dessous", icon: "∞", tone: "hopeful", text: "Sous Varenne, dans les anciens collecteurs, une communauté de revenants s’organise. Vous êtes leur médecin, et leur gardien." },
    campaign_asclepios: { act: 5, title: "Fin de campagne — Asclépios", icon: "◈", tone: "dark", text: "Des cliniques de luxe ouvrent à Genève et à Dubaï. Les riches achètent des corps. Vous êtes directeur scientifique, et vous ne descendez plus jamais dans un sous-sol." },
    campaign_halden: { act: 5, title: "Fin de campagne — Halden renaît", icon: "◎", tone: "ambiguous", text: "Ilse Halden vit dans un corps composite et dirige le Caisson. Le monde ne sait rien. Elle vous appelle « mon fils »." },
    campaign_valmy: { act: 5, title: "Fin de campagne — Opération Valmy", icon: "!", tone: "tragic", text: "Hermès rase le Caisson. L-7 brûle avec ses bandes. Vous disparaissez dans un centre « hors registre »." },
    campaign_l7: { act: 5, title: "Fin de campagne — L-7", icon: "☼", tone: "hopeful", text: "Après trente-cinq ans, le premier revenant meurt dans la dignité, la main de sa fille dans la sienne, en entendant enfin son nom : Karl." },
    campaign_surgeon: { act: 5, title: "Fin de campagne — Le Chirurgien", icon: "✂", tone: "dark", text: "Vous êtes devenu ce que vous craigniez. Le dernier chapitre est écrit du point de vue d’un sujet, penché sur votre table, un scalpel à la main." }
  };
  var CAMPAIGN_ENDING_EXPLICIT = {
    campaign_registry: "Dans un gymnase, des tables, des draps, des noms sur des étiquettes. Les familles soulèvent les draps une par une, et certaines reconnaissent une main, un tatouage, une cicatrice.",
    campaign_city: "Dans les collecteurs, vous recousez à la lampe torche, sur des tables de fortune ; l’eau sale coule entre les pieds de vos patients.",
    campaign_asclepios: "Dans les sous-sols de la clinique, des rangées de corps sans tête attendent leurs clients, sous perfusion, étiquetés par groupe sanguin.",
    campaign_halden: "Ilse vous montre ses nouvelles mains, celles de L-7, avec les coutures de 1996. Elle rit en les faisant craquer.",
    campaign_valmy: "Le lance-flammes vide le caisson. Le corps de L-7 se tord dans le liquide ambré qui bout, et vous devez regarder.",
    campaign_l7: "Quand son cœur s’arrête, les fils de fer de sa mâchoire se relâchent. Pour la première fois, il sourit.",
    campaign_surgeon: "Le sujet vous ouvre de la gorge au pubis, avec vos propres gestes, votre propre précision. Il note tout. Il a appris de vous."
  };
  var CAMPAIGN_EPILOGUES = {
    campaign_registry: ["Une commission parlementaire porte le nom de Lucas Ferrand.", "Mme Ferrand vient, chaque année, déposer des fleurs au Caisson."],
    campaign_city: ["On entend parfois chanter, la nuit, sous les grilles de la ville.", "Les passants pensent à des enfants."],
    campaign_asclepios: ["Votre nom est sur une plaque dorée, dans un hall immaculé.", "Personne ne demande d’où viennent les corps."],
    campaign_halden: ["Elle vous offre un bureau au-dessus du Caisson.", "Par la fenêtre, on voit la caserne, et la ville qui ne sait rien."],
    campaign_valmy: ["Le dossier est classé secret défense.", "Il n’existe aucune trace de vous, sauf dans une bande que Gendre a gardée."],
    campaign_l7: ["Anna dépose une photo dans le caisson vide.", "Le premier revenant est enterré sous son vrai nom."],
    campaign_surgeon: ["La table est propre, les instruments rangés.", "Le cycle recommence."]
  };
  var ACT5_CINEMATIC = { id: "act5", title: "Acte V — Le Caisson", shots: [
    { art: ["missions", "substation"], kicker: "CASERNE VALMY // 02:10", lines: ["La caserne Valmy, murée depuis 1997.", "Un passage dans le grillage."], sfx: "ambient" },
    { art: ["missions", "basement"], kicker: "", lines: ["L’escalier de service sent l’eau stagnante."], sfx: "ambient" },
    { art: ["missions", "relay"], kicker: "LABORATOIRE LAZARE", lines: ["Des écrans cathodiques se rallument un par un."], sfx: "click" },
    { art: ["events", "memory_fragment"], kicker: "CAISSON N° 7", lines: ["Une silhouette dans le liquide ambré."], explicit: ["Une silhouette à moitié décomposée dans le liquide ambré, la mâchoire tenue par du fil de fer."], sfx: "heartbeat" },
    { art: ["missions", "relay"], kicker: "", lines: ["Un haut-parleur grésille : « … est-ce que je suis quelqu’un ? »"], sfx: "warning" },
    { art: ["effects", "awakening"], kicker: "MONITEUR", lines: ["SUJET L-7 — ACTIF — 12 847 JOURS."], sfx: "warning" }
  ] };

  // src/generations.js
  var GEN_RULES = Object.freeze({
    seasonLength: 28,
    agingStartDay: 60,
    agingPerWeek: 1,
    baseCapacity: 2,
    maxMembers: 6,
    newSubjectCost: { credits: 260, stabilizer: 1 },
    newSubjectTime: 6,
    startingCredits: 400,
    cultureCap: 15,
    seasonSuspicionRelief: 30,
    // Le laboratoire hérité de la campagne : serre, citerne et radio déjà installées.
    startingRooms: Object.freeze({ greenhouse: 1, cistern: 1, radio: 1 })
  });
  var ROLES = {
    none: { label: "Sans rôle", description: "Vit au rythme du laboratoire." },
    carer: { label: "Soigneur", description: "Chaque matin, +2 intégrité et -2 complications aux autres membres." },
    scout: { label: "Éclaireur", description: "Les sorties rapportent 20 % de plus. Il s’use plus vite (+5 fatigue par jour)." },
    guard: { label: "Gardien", description: "-1 suspicion par jour ; repousse une fuite." },
    teacher: { label: "Enseignant", description: "Transmet sa meilleure aptitude à la culture du laboratoire (+0,5 par jour)." }
  };
  var ROOMS_GEN = [
    { id: "dorm", title: "Dortoir", max: 2, costs: [{ credits: 200, scrap: 6 }, { credits: 380, scrap: 10 }], description: "+2 places par niveau dans la communauté." },
    { id: "surgery", title: "Bloc opératoire", max: 2, costs: [{ credits: 240, wiring: 4 }, { credits: 420, wiring: 8, research: 15 }], description: "Permet d’assembler un nouveau sujet ; +8 de qualité chirurgicale par niveau." },
    { id: "greenhouse", title: "Serre hydroponique", max: 2, costs: [{ credits: 180, wiring: 3 }, { credits: 320, wiring: 5 }], description: "+1 mélange nutritif par jour et par niveau." },
    { id: "cistern", title: "Citerne filtrée", max: 2, costs: [{ credits: 160, scrap: 5 }, { credits: 300, scrap: 8 }], description: "+1 poche d’hydratation par jour et par niveau." },
    { id: "infirmary", title: "Infirmerie", max: 1, costs: [{ credits: 260, wiring: 4, research: 10 }], description: "-3 complications par jour pour tous et +1 kit antiseptique par jour." },
    { id: "classroom", title: "Salle de classe", max: 1, costs: [{ credits: 220, research: 12 }], description: "La culture du laboratoire progresse deux fois plus vite." },
    { id: "music", title: "Salle de musique", max: 1, costs: [{ credits: 140, wiring: 2 }], description: "-3 stress par jour pour tous." },
    { id: "library", title: "Bibliothèque", max: 1, costs: [{ credits: 180, research: 8 }], description: "+0,4 cognition par jour pour tous." },
    { id: "stasis", title: "Caisson de stase", max: 1, costs: [{ credits: 320, wiring: 6, research: 20 }], description: "Ralentit le vieillissement de moitié." },
    { id: "radio", title: "Poste radio", max: 1, costs: [{ credits: 150, wiring: 4 }], description: "Écoute les fréquences de police : -1 suspicion par jour." },
    { id: "workshop", title: "Atelier de prothèses", max: 1, costs: [{ credits: 260, scrap: 10, wiring: 4 }], description: "Débloque la réparation : rend 10 points d’intégrité maximale à un sujet vieillissant." },
    { id: "escape", title: "Sortie dérobée", max: 1, costs: [{ credits: 300, scrap: 12 }], description: "Une fois : transforme un raid en fuite de toute la communauté." }
  ];
  var SEASON_OBJECTIVES = [
    { id: "grow", title: "Accueillir un nouveau sujet", test: "membersAdded", target: 1, reward: { research: 15, credits: 100 } },
    { id: "quiet", title: "Terminer la saison sous 50 % de suspicion", test: "suspicionBelow", target: 50, reward: { credits: 150 } },
    { id: "build", title: "Construire deux salles", test: "roomsBuilt", target: 2, reward: { research: 12, scrap: 4 } },
    { id: "mind", title: "Cognition moyenne de 45", test: "avgCognition", target: 45, reward: { research: 20 } },
    { id: "heart", title: "Confiance moyenne de 55", test: "avgTrust", target: 55, reward: { credits: 120, stabilizer: 1 } },
    { id: "nobody", title: "Aucun mort pendant la saison", test: "noDeaths", target: 0, reward: { research: 10, credits: 80 } },
    { id: "culture", title: "Culture du laboratoire à 5 points", test: "cultureTotal", target: 5, reward: { research: 18 } },
    { id: "rich", title: "Réunir 600 crédits", test: "credits", target: 600, reward: { stabilizer: 2 } }
  ];
  var GEN_EVENTS = [
    { id: "gen_burial", act: 6, art: "fever", requiresMemorial: true, title: "Le premier enterrement", body: "Pour la première fois, la communauté perd l’un des siens. Ils attendent de voir ce que vous faites du corps.", explicit: "Le corps se défait déjà sur la table, les coutures ouvertes une à une. Les autres regardent les morceaux qu’ils connaissent.", choices: [
      { id: "bury", label: "L’enterrer, tous ensemble", text: "Ils creusent à mains nues. L’un d’eux chante.", effects: { empathy: 3, trust: 4, stress: -4, ethics: 2 } },
      { id: "reuse", label: "Récupérer ses modules", text: "Rien ne se perd. Ils vous regardent démonter leur ami.", effects: { stabilizer: 1, research: 10, trust: -10, fear: 8, ethics: -4 } },
      { id: "burn", label: "L’incinérer en silence", text: "Une fumée grise. Personne ne parle pendant deux jours.", effects: { stress: 6, suspicion: 3 } }
    ] },
    { id: "gen_culture", act: 6, art: "old_song", minDay: 10, title: "Naissance d’une culture", body: "Les sujets ont inventé un geste de salut : deux doigts sur une couture. Ils le font à chaque fois que l’un d’eux revient.", choices: [
      { id: "adopt", label: "Le faire avec eux", text: "Leurs visages s’éclairent. Vous êtes des leurs, un peu.", effects: { trust: 6, attachment: 4, ethics: 1 }, culture: { empathy: 2 } },
      { id: "observe", label: "L’étudier", text: "Un comportement émergent, documenté au millimètre.", effects: { research: 12 } },
      { id: "forbid", label: "L’interdire", text: "Ils continuent, mais en cachette.", effects: { obedience: 3, trust: -6 }, culture: { obedience: 1 } }
    ] },
    { id: "gen_runaway", act: 6, art: "door_test", minDay: 15, requiresMembers: 2, title: "Une fugue", body: "Au matin, un lit est vide. La fenêtre de la réserve est forcée.", choices: [
      { id: "search", label: "Partir le chercher", text: "Vous le retrouvez sous un pont, gelé, qui attendait que quelqu’un vienne.", effects: { trust: 8, fatigue: 20, suspicion: 4 } },
      { id: "wait", label: "Attendre qu’il revienne", text: "Il revient trois jours plus tard, avec un chat.", effects: { stress: 6, empathy: 2 } },
      { id: "lock", label: "Verrouiller toutes les issues", text: "Plus personne ne fugue. Plus personne ne chante non plus.", effects: { obedience: 4, trust: -6, stress: 8 } }
    ] },
    { id: "gen_elder", act: 6, art: "memory_fragment", minDay: 20, title: "L’aîné enseigne", body: "Le plus ancien des sujets a réuni les autres autour de lui. Il leur apprend à nouer un fil de suture.", explicit: "Le plus ancien recoud la plaie d’un plus jeune, à vif, en lui expliquant chaque point. Le jeune ne crie pas : il apprend.", choices: [
      { id: "let", label: "Le laisser faire", text: "Ils apprennent plus vite de lui que de vous.", effects: { cognition: 2, trust: 3 }, culture: { cognition: 2 } },
      { id: "help", label: "Corriger ses gestes", text: "Il accepte vos corrections, puis les transmet à sa façon.", effects: { cognition: 1, obedience: 1 }, culture: { cognition: 1, obedience: 1 } },
      { id: "stop", label: "Reprendre la main", text: "Il se tait. La transmission s’arrête là.", effects: { obedience: 2, stress: 4 } }
    ] },
    { id: "gen_aging", act: 6, art: "mirror", minDay: 60, title: "La vieillesse", body: "Les coutures des plus anciens ne se referment plus. Leur peau s’amincit comme du papier.", explicit: "Les coutures des plus anciens ne tiennent plus ; la peau se détache par lambeaux au moindre frottement, et le NEX suinte noir.", choices: [
      { id: "graft", label: "Planifier des greffes secondaires", text: "Chaque module remplacé emporte un souvenir.", effects: { tissue: 12, cognition: -2, research: 6 } },
      { id: "accept", label: "Accepter leur déclin", text: "Vous leur parlez de la fin. Ils écoutent, calmes.", effects: { stress: -6, trust: 6, ethics: 2 } },
      { id: "stasis", label: "Les placer en stase la nuit", text: "Ils dorment dans le froid et se réveillent un peu moins vieux.", effects: { power: -15, tissue: 5 } }
    ] },
    { id: "gen_journalist", act: 6, art: "investigation", minDay: 30, minSuspicion: 35, title: "Le journaliste", body: "Une journaliste d’investigation a remonté la piste du Caisson. Elle propose un marché : une interview contre son silence sur l’adresse.", choices: [
      { id: "interview", label: "Accepter l’interview anonyme", text: "Le papier fait la une. Personne ne trouve l’adresse.", effects: { suspicion: -10, ethics: 2, research: 4 } },
      { id: "bribe", label: "Payer son silence", text: "Elle prend l’argent. Elle garde ses notes.", costs: { credits: 200 }, effects: { suspicion: -15 } },
      { id: "refuse", label: "Refuser", text: "L’article sort quand même, sans votre version.", effects: { suspicion: 15 } }
    ] },
    { id: "gen_festival", act: 6, art: "gift", minDay: 25, title: "La fête", body: "Les sujets ont décoré le laboratoire avec des fils de suture colorés et des étiquettes d’orteil. Ils fêtent un an de communauté.", explicit: "Les décorations sont faites de chutes : des guirlandes de fils, des étiquettes d’orteil, un crâne de 1996 en centre de table.", choices: [
      { id: "join", label: "Faire la fête avec eux", text: "Vous dansez mal. Ils rient, avec des voix qui ne sont pas les leurs.", effects: { stress: -15, trust: 8, attachment: 4, fatigue: 10 } },
      { id: "gift", label: "Leur offrir un vrai cadeau", text: "Un tourne-disque. Ils l’écoutent jusqu’au matin.", costs: { credits: 60 }, effects: { stress: -10, empathy: 3 } },
      { id: "work", label: "Les remettre au travail", text: "La fête s’arrête. La rancune commence.", effects: { obedience: 3, trust: -5, stress: 6 } }
    ] },
    { id: "gen_request_end", act: 6, art: "first_word", minDay: 90, title: "Un sujet demande à mourir", body: "Le plus vieux des sujets vous tend un papier : « J’ai assez vécu deux fois. Laissez-moi partir. »", explicit: "Le plus vieux des sujets vous montre ses mains, qui se décollent aux jointures. « J’ai assez vécu deux fois. Laissez-moi partir. »", choices: [
      { id: "grant", label: "Accepter", text: "Il s’endort entouré des autres. Ils restent jusqu’au matin.", effects: { ethics: 4, trust: 6, stress: 4 }, killOldest: true },
      { id: "refuse", label: "Refuser", text: "Il hoche la tête et ne vous demande plus jamais rien.", effects: { trust: -8, stress: 6 } },
      { id: "delay", label: "Lui demander une dernière saison", text: "Il accepte. Il passe la saison à enseigner.", effects: { cognition: 2, trust: 2 }, culture: { cognition: 2, empathy: 1 } }
    ] }
  ];
  var GEN_ENDINGS = {
    generations_legacy: { act: 6, title: "Fin — La lignée", icon: "∞", tone: "hopeful", text: "Vous refermez le registre de la communauté. Ce qui a commencé avec une main réanimée est devenu un peuple." },
    generations_flight: { act: 6, title: "Fin — La sortie dérobée", icon: "↝", tone: "ambiguous", text: "Quand le raid arrive, la communauté est déjà partie par le tunnel. Vous restez pour fermer la porte." }
  };
  var GEN_ENDING_EXPLICIT = {
    generations_legacy: "Dans l’ossuaire, chaque mort a son étiquette, son nom et ses modules. Les vivants viennent y recoudre leurs souvenirs.",
    generations_flight: "Les agents ne trouvent que les tables, les bacs et le sang séché. Et vous, assis au milieu, les mains propres pour une fois."
  };
  var GEN_EPILOGUES = {
    generations_legacy: ["Quelqu’un a gravé tous les noms sur la porte du laboratoire.", "Le vôtre est en bas, en plus petit."],
    generations_flight: ["Des mois plus tard, une carte postale sans signature : une plage, et des silhouettes cousues dans l’eau.", "Ils ont vu la mer."]
  };
  var GEN_CINEMATIC = { id: "generations", title: "Générations", shots: [
    { art: ["core", "habitatStanding"], kicker: "APRÈS LA CAMPAGNE", lines: ["La campagne est finie. La vie, non.", "Un laboratoire, des places vides, et un registre à remplir."], sfx: "ambient" },
    { art: ["events", "gen_elder"], kicker: "GÉNÉRATIONS", lines: ["Chaque saison dure vingt-huit jours.", "Les corps vieillissent. Ce qu’ils apprennent, eux, se transmet."], explicit: ["Chaque saison dure vingt-huit jours.", "Les corps pourrissent lentement. Ce qu’ils apprennent, eux, se transmet."], sfx: "heartbeat" }
  ] };

  // src/meta.js
  var DONOR_TABLES = {
    first: ["Hélène", "Karim", "Sofia", "Marek", "Aminata", "Jules", "Lucie", "Tiago", "Nadia", "Bastien", "Ines", "Youssef", "Claire", "Dariusz", "Fatou", "Hugo", "Maëlle", "Rui", "Anouk", "Samir", "Léa", "Oumar", "Zoé", "Pavel", "Camille", "Noah", "Salomé", "Idriss", "Margaux", "Andrei"],
    jobs: ["correctrice", "docker", "infirmière", "livreur", "boulangère", "étudiant", "retraité SNCF", "aide-soignante", "chauffeur VTC", "couvreur", "caissière", "professeur de piano", "militaire", "sans emploi", "pêcheur", "vigile", "danseuse", "ouvrier agricole", "serveuse", "électricien"],
    causes: ["accident de la route", "arrêt cardiaque", "noyade", "hypothermie", "overdose", "chute de chantier", "AVC", "maladie longue", "agression", "incendie"],
    traits: ["chantonne en dormant", "compte les marches", "gaucherie tenace", "peur de l’eau", "tic de langage", "connaît une recette par cœur", "murmure une prière", "protège son visage", "insomnie", "aime les chiens"]
  };
  var PROVENANCES = {
    legal: { label: "Légale", description: "Don du corps à la science, détourné d’un registre.", priceFactor: 1.15, ethics: 0, suspicion: 0 },
    grey: { label: "Grise", description: "Corps non réclamé, papiers « égarés ».", priceFactor: 1, ethics: -0.5, suspicion: 0.5 },
    criminal: { label: "Criminelle", description: "Personne ne doit savoir comment ce corps est arrivé là.", priceFactor: 0.8, ethics: -2, suspicion: 1.5 }
  };
  var TOUCH_MODES = {
    examine: { label: "Examiner", effects: { research: 1, stress: 2 }, text: "Vous palpez la jonction. Il vous laisse faire, attentif à vos doigts.", explicit: "Sous vos doigts, la couture cède un peu et laisse perler un liquide tiède." },
    soothe: { label: "Rassurer", effects: { trust: 2, stress: -4, attachment: 1 }, text: "Votre main reste posée. Sa respiration ralentit.", explicit: "Votre paume se colle à la peau humide de la jonction. Il ferme les yeux." },
    treat: { label: "Soigner localement", costs: { antiseptic: 1 }, effects: { tissue: 4, infection: -6, stress: 1 }, text: "Un nettoyage précis, point par point.", explicit: "Vous videz une petite poche de pus et refermez deux points à vif." }
  };
  var TOUCH_SLOT_REACTIONS = {
    brain: "Il incline la tête vers votre main, comme si la cicatrice circulaire se souvenait d’autres mains.",
    head: "Il ferme les yeux. Les deux teintes de peau de son visage frémissent différemment.",
    torso: "Sa cage thoracique se soulève sous votre paume, avec le rythme d’un autre.",
    heart: "Vous sentez battre un cœur qui a déjà aimé quelqu’un d’autre.",
    lungs: "Il retient son souffle, puis souffle doucement sur votre poignet.",
    leftArm: "Sa main gauche se referme sur la vôtre avec une habitude qui ne vient pas de lui.",
    rightArm: "Son bras droit se tend, prêt à frapper, puis se relâche.",
    leftLeg: "Son pied gauche se cambre, comme sur une pointe de danse.",
    rightLeg: "Sa jambe droite tressaille, prête à fuir."
  };
  var CRISIS_RULES = Object.freeze({ steps: 5, windowMs: 1600, keys: ["1", "2", "3", "4"], minStress: 75, minAggression: 70, time: 1 });
  var CRISIS_PROMPTS = ["Bloquer son bras", "Lui parler à l’oreille", "Écarter les instruments", "Tenir sa tête", "Respirer avec lui", "Desserrer les sangles", "Couvrir la lumière", "Prononcer son nom"];
  var GRAFT_RULES = Object.freeze({ time: 6, baseRejection: 18, trustCost: 8, stressCost: 15 });
  var KNOWLEDGE_NODES = [
    { id: "steady_hands", branch: "Chirurgie", title: "Mains sûres", cost: 5, description: "+5 de qualité chirurgicale à chaque éveil.", effect: { surgeryQuality: 5 } },
    { id: "symmetry", branch: "Chirurgie", title: "Sens de la symétrie", cost: 8, requires: "steady_hands", description: "+3 de compatibilité à l’assemblage.", effect: { compatibility: 3 } },
    { id: "graft_master", branch: "Chirurgie", title: "Maître greffeur", cost: 12, requires: "symmetry", description: "Risque de rejet des greffes secondaires divisé par deux.", effect: { graftRejection: 0.5 } },
    { id: "cold_chain", branch: "Chirurgie", title: "Chaîne du froid", cost: 10, requires: "steady_hands", description: "Dégradation des tissus -5 %.", effect: { decay: 0.95 } },
    { id: "nursing", branch: "Soin", title: "Soins infirmiers", cost: 5, description: "+1 kit antiseptique et +1 stabilisant au départ.", effect: { startInventory: { antiseptic: 1, stabilizer: 1 } } },
    { id: "empath", branch: "Soin", title: "Présence", cost: 6, requires: "nursing", description: "+6 de confiance du sujet à l’éveil.", effect: { trust: 6 } },
    { id: "reader", branch: "Soin", title: "Lire les visages", cost: 9, requires: "empath", description: "+4 d’empathie du sujet à l’éveil.", effect: { empathy: 4 } },
    { id: "calm_hands", branch: "Soin", title: "Mains calmes", cost: 12, requires: "reader", description: "Les crises sont plus courtes : une étape de moins.", effect: { crisisSteps: -1 } },
    { id: "quiet", branch: "Clandestinité", title: "Pas feutrés", cost: 6, description: "Suspicion des sorties -10 %.", effect: { missionSuspicion: 0.9 } },
    { id: "cover", branch: "Clandestinité", title: "Couverture", cost: 6, requires: "quiet", description: "Suspicion de départ -5.", effect: { startSuspicion: -5 } },
    { id: "informants", branch: "Clandestinité", title: "Informateurs", cost: 10, requires: "cover", description: "Suspicion -0,5 par jour.", effect: { dailySuspicion: -0.5 } },
    { id: "escape_routes", branch: "Clandestinité", title: "Issues de secours", cost: 12, requires: "informants", description: "Seuil de fuite +5.", effect: { escapeThreshold: 5 } }
  ];
  var ARCHIVES = [
    { id: "a01", title: "Rapport Halden n° 1 (1987)", text: "Phase gélifiée anormale dans le liquide interstitiel post mortem. Mémoire de forme des réseaux cellulaires. Proposition de nom : NEX." },
    { id: "a02", title: "Rapport Halden n° 4 (1989)", text: "Les tissus NEX réagissent aux stimuli électriques jusqu’à 96 h après le décès." },
    { id: "a03", title: "Note de financement (1991)", text: "Contrat de défense signé. Nom de code : LAZARE. Budget non audité." },
    { id: "a04", title: "Protocole main isolée (1992)", text: "Une main réanimée tapote un rythme pendant six jours. Le rythme correspond à une marche militaire." },
    { id: "a05", title: "Lettre d’Ilse à sa sœur (1993)", text: "« Je crois que nous ne réveillons pas les morts. Je crois que nous réveillons ce qu’ils ont appris. »" },
    { id: "a06", title: "Registre des sujets L-1 à L-6", text: "Six échecs. Durées de survie : 2 h, 9 h, 1 j, 3 j, 6 j, 11 j." },
    { id: "a07", title: "Dossier Wendt (1996)", text: "Sergent Karl Wendt, 38 ans, décédé en manœuvre. Encéphale « exceptionnellement préservé »." },
    { id: "a08", title: "Procès-verbal Ferral (1996)", text: "Technicien Marc Ferral. Fracture cervicale. Conclusion : chute accidentelle. Le sujet L-7 n’est pas mentionné." },
    { id: "a09", title: "Ordre de fermeture (1996)", text: "Arrêt immédiat. Archives à détruire. Une annotation manuscrite : « Ne rien détruire. I.H. »" },
    { id: "a10", title: "Affaire des Chambres froides (2004)", text: "Trafic de corps à Varenne. Trois condamnations. Un nom absent du procès : Vasquez." },
    { id: "a11", title: "Brochure Asclépios", text: "« La médecine de demain ne guérit pas. Elle remplace. »" },
    { id: "a12", title: "Note de la Cellule Hermès", text: "Surveiller toute consommation électrique anormale de nuit dans un rayon de 20 km autour de Valmy." },
    { id: "a13", title: "Carnet du Dr Sorel", text: "Liste de non réclamés : une alliance, un tatouage d’ancre, des chaussures rouges, un plombage en or." },
    { id: "a14", title: "Lettre de Mme Ferrand", text: "« Si quelqu’un lit ceci et sait où est Lucas, dites-lui que sa mère a gardé sa chambre. »" },
    { id: "a15", title: "Fiche d’inventaire Vasquez", text: "Lot 44 : bras gauche, femme, ~70 ans, « dextérité ». Prix au kilo barré, remplacé par « à débattre »." },
    { id: "a16", title: "Message ORPHÉE non envoyé", text: "« Si je meurs avant la fin, continuez. Pas pour moi. Pour savoir. »" },
    { id: "a17", title: "Dessin d’un revenant", text: "Une porte, deux silhouettes, et une mer. Au dos : « pour le docteur »." },
    { id: "a18", title: "Bulletin météo de la Ferme", text: "-14 °C. Routes coupées. Une ligne au crayon : « Elle voulait voir la mer. »" },
    { id: "a19", title: "Rapport d’autopsie de Lucas Ferrand", text: "Sujet non retrouvé. Un vélo, aucun sang. Dossier classé." },
    { id: "a20", title: "Dernière page du registre", text: "Une liste de noms, de toutes les écritures. La dernière ligne est vide." }
  ];
  var ACHIEVEMENTS = [
    { id: "first_wake", title: "Premier éveil", description: "Réveiller un sujet." },
    { id: "day14", title: "Quatorze jours", description: "Atteindre le jour 14." },
    { id: "person", title: "Une personne", description: "Obtenir la fin « Une personne incomplète »." },
    { id: "companion", title: "Pacte", description: "Obtenir la fin « Le pacte clandestin »." },
    { id: "weapon", title: "Arme", description: "Obtenir la fin « Conditionné »." },
    { id: "twins", title: "Inséparables", description: "Obtenir une fin de l’acte II avec deux jumeaux vivants." },
    { id: "morgue", title: "Les noms", description: "Obtenir « Les Noms rendus »." },
    { id: "farm_refuge", title: "Le dégel", description: "Obtenir « La Ferme refuge »." },
    { id: "campaign", title: "Les Cinq Corps", description: "Terminer la campagne." },
    { id: "l7", title: "Karl", description: "Obtenir la fin de campagne « L-7 »." },
    { id: "surgeon", title: "Le Chirurgien", description: "Obtenir la fin de campagne « Le Chirurgien »." },
    { id: "all_endings_act1", title: "Toutes les portes", description: "Obtenir 5 fins différentes de l’acte I." },
    { id: "symmetry", title: "Symétrie parfaite", description: "Assembler un sujet à 85 % de compatibilité ou plus." },
    { id: "nine_names", title: "Neuf noms", description: "Identifier les neuf donneurs d’un sujet." },
    { id: "pacifist", title: "Main ouverte", description: "Finir un acte sans aucune action coercitive." },
    { id: "saint", title: "Éthique exemplaire", description: "Finir un acte avec une éthique d’au moins 40." },
    { id: "monster", title: "Sans scrupules", description: "Finir un acte avec une éthique de -40 ou moins." },
    { id: "ghost", title: "Fantôme", description: "Finir un acte sans dépasser 20 % de suspicion." },
    { id: "talker", title: "Conversations", description: "Avoir 8 conversations avec un même sujet." },
    { id: "all_tapes", title: "Archiviste de 1996", description: "Écouter les cinq bandes." },
    { id: "excursion", title: "Dehors", description: "Terminer une sortie scénarisée." },
    { id: "all_excursions", title: "Arpenteur", description: "Terminer toutes les sorties scénarisées." },
    { id: "graft", title: "Seconde peau", description: "Réussir une greffe secondaire." },
    { id: "crisis", title: "Mains calmes", description: "Contenir une crise sans erreur." },
    { id: "archives10", title: "Mémoire LAZARE", description: "Trouver 10 archives." },
    { id: "archives20", title: "Tout le dossier", description: "Trouver les 20 archives." },
    { id: "knowledge", title: "Savoir", description: "Débloquer 6 nœuds de l’arbre de savoir." },
    { id: "season4", title: "Quatre saisons", description: "Atteindre la saison 4 en mode Générations." },
    { id: "six", title: "Communauté", description: "Réunir six sujets en mode Générations." },
    { id: "autopsy", title: "Autopsie", description: "Finir un acte en difficulté Autopsie." }
  ];
  var AUTOPSY_DIFFICULTY = { id: "autopsy", title: "Autopsie", icon: "✂", description: "Nouvelle partie+ : une seule sauvegarde, réanimation sans assistance, dégradation ×1,3. Débloquée après une fin de campagne.", startingCredits: 1650, startingInventory: { hydrationPacks: 3 }, decayMultiplier: 1.3, missionRisk: 8, suspicionMultiplier: 1.2, noAssist: true, locked: true };

  // src/data.js
  var GAME_VERSION = "1.19.0";
  var CAMPAIGN_DAYS = 14;
  var DIFFICULTIES = [
    { id: "story", title: "Récit", icon: "◇", description: "Des réserves plus larges et des risques atténués pour privilégier les choix narratifs.", startingCredits: 2050, startingInventory: { nutrients: 6, hydrationPacks: 6, antiseptic: 4, stabilizer: 3, sedative: 3 }, decayMultiplier: 0.82, missionRisk: -6, suspicionMultiplier: 0.8 },
    { id: "standard", title: "Protocole", icon: "◈", description: "L’équilibre prévu entre soins, ressources, exposition et progression.", startingCredits: 1850, startingInventory: {}, decayMultiplier: 1, missionRisk: 0, suspicionMultiplier: 1 },
    { id: "survival", title: "Survie", icon: "◆", description: "Une simulation experte : besoins rapides, sorties risquées et couverture fragile.", startingCredits: 1650, startingInventory: { hydrationPacks: 5 }, decayMultiplier: 1.1, missionRisk: 5, suspicionMultiplier: 1.15 }
  ];
  var SLOT_DEFS = [
    { id: "brain", label: "Encéphale", short: "Cerveau", icon: "◉", vital: true, organ: true },
    { id: "head", label: "Bloc cranio-facial", short: "Tête", icon: "⬡", vital: true },
    { id: "torso", label: "Tronc", short: "Torse", icon: "▰", vital: true },
    { id: "heart", label: "Pompe cardiaque", short: "Cœur", icon: "♥", vital: true, organ: true },
    { id: "lungs", label: "Bloc respiratoire", short: "Poumons", icon: "∞", vital: true, organ: true },
    { id: "leftArm", label: "Bras gauche", short: "Bras G.", icon: "╱", vital: false },
    { id: "rightArm", label: "Bras droit", short: "Bras D.", icon: "╲", vital: false },
    { id: "leftLeg", label: "Jambe gauche", short: "Jambe G.", icon: "⟋", vital: false },
    { id: "rightLeg", label: "Jambe droite", short: "Jambe D.", icon: "⟍", vital: false }
  ];
  var PART_BLUEPRINTS = {
    brain: [
      { label: "Sujet mnésique", trait: "Échos autobiographiques", description: "Réseaux de mémoire étonnamment préservés. Peut provoquer des souvenirs intrusifs.", quality: 78, integrity: 74, price: 285, profile: "NEX-A", tone: "#8a7b73", mods: { cognition: 16, empathy: 8, perception: 3, aggression: -4, trust: 2 } },
      { label: "Sujet analytique", trait: "Traitement logique", description: "Fonctions exécutives stables, réponses émotionnelles plus lentes.", quality: 84, integrity: 80, price: 330, profile: "NEX-B", tone: "#81746e", mods: { cognition: 20, empathy: -4, obedience: 4, fear: -3 } },
      { label: "Sujet protecteur", trait: "Réflexe d’attachement", description: "Réponses sociales et défensives marquées. S’attache vite, supporte mal l’abandon.", quality: 73, integrity: 77, price: 260, profile: "NEX-A", tone: "#927e77", mods: { empathy: 15, attachment: 14, aggression: 5, cognition: 5 } },
      { label: "Sujet instinctif", trait: "Survie prioritaire", description: "Circuits moteurs résistants, contrôle inhibiteur incomplet.", quality: 69, integrity: 85, price: 220, profile: "NEX-C", tone: "#796f6b", mods: { strength: 8, perception: 10, aggression: 16, cognition: -8, fear: -4 } },
      { label: "Sujet apaisé", trait: "Réactivité faible", description: "Peu d’agitation initiale, apprentissage plus lent mais stable.", quality: 64, integrity: 71, price: 180, profile: "NEX-B", tone: "#85736e", mods: { obedience: 12, aggression: -12, cognition: -4, trust: 6 } }
    ],
    head: [
      { label: "Bloc sensoriel intact", trait: "Regard précis", description: "Vision binoculaire et audition utilisables après calibration.", quality: 82, integrity: 79, price: 235, profile: "NEX-A", tone: "#9c8276", mods: { perception: 15, cognition: 3, stress: -2 } },
      { label: "Bloc vocal préservé", trait: "Phonation possible", description: "Larynx et articulation favorables à un langage rudimentaire.", quality: 75, integrity: 76, price: 215, profile: "NEX-B", tone: "#826f69", mods: { cognition: 7, empathy: 5, obedience: 3 } },
      { label: "Bloc facial traumatisé", trait: "Champ visuel réduit", description: "Solide mais peu expressif. La perception latérale reste limitée.", quality: 59, integrity: 84, price: 135, profile: "NEX-C", tone: "#6f6863", mods: { strength: 4, perception: -9, fear: 5 } },
      { label: "Bloc expressif", trait: "Micro-expressions", description: "Musculature faciale bien conservée, utile pour les interactions sociales.", quality: 79, integrity: 70, price: 225, profile: "NEX-A", tone: "#a48677", mods: { empathy: 11, trust: 5, aggression: -3 } },
      { label: "Bloc robuste", trait: "Résistance aux chocs", description: "Capteurs moyens, ossature exceptionnellement stable.", quality: 68, integrity: 91, price: 205, profile: "NEX-B", tone: "#786c65", mods: { tissue: 8, strength: 5, perception: -3 } }
    ],
    torso: [
      { label: "Tronc athlétique", trait: "Réserve musculaire", description: "Bonne stabilité mécanique et grande dépense énergétique.", quality: 80, integrity: 88, price: 315, profile: "NEX-A", tone: "#967a6e", mods: { strength: 18, mobility: 5, nutritionDrain: 0.7 } },
      { label: "Tronc compact", trait: "Faible consommation", description: "Moins puissant mais plus facile à maintenir au quotidien.", quality: 72, integrity: 76, price: 235, profile: "NEX-B", tone: "#7e7069", mods: { strength: 5, tissue: 8, nutritionDrain: -0.45 } },
      { label: "Tronc cicatriciel", trait: "Tolérance au rejet", description: "Tissus déjà remodelés, bonne adaptation aux greffes hétérogènes.", quality: 66, integrity: 81, price: 215, profile: "NEX-C", tone: "#756b66", mods: { tissue: 14, infection: -6, empathy: -2 } },
      { label: "Tronc gracile", trait: "Motricité fine", description: "Structure légère, adaptée à l’apprentissage moteur.", quality: 77, integrity: 70, price: 245, profile: "NEX-A", tone: "#a18477", mods: { mobility: 13, strength: -4, cognition: 2 } },
      { label: "Tronc endurant", trait: "Homéostasie lente", description: "Récupère progressivement et supporte mieux les longues périodes de repos.", quality: 74, integrity: 83, price: 280, profile: "NEX-B", tone: "#88736a", mods: { tissue: 10, stress: -4, hydrationDrain: -0.3 } }
    ],
    heart: [
      { label: "Pompe haute pression", trait: "Perfusion puissante", description: "Réponse rapide, mais génère davantage de stress systémique.", quality: 83, integrity: 81, price: 230, profile: "NEX-A", tone: "#754347", mods: { strength: 8, mobility: 6, stress: 5 } },
      { label: "Pompe stable", trait: "Rythme régulier", description: "Performances moyennes, excellente constance.", quality: 78, integrity: 88, price: 245, profile: "NEX-B", tone: "#6c4145", mods: { tissue: 12, stress: -4 } },
      { label: "Pompe économique", trait: "Faible consommation", description: "Débit limité mais entretien quotidien simplifié.", quality: 69, integrity: 75, price: 170, profile: "NEX-C", tone: "#684247", mods: { strength: -4, nutritionDrain: -0.35, hydrationDrain: -0.25 } },
      { label: "Pompe réactive", trait: "Réponse émotionnelle", description: "Le rythme varie fortement avec la peur et l’attachement.", quality: 75, integrity: 72, price: 190, profile: "NEX-A", tone: "#7b474b", mods: { empathy: 7, attachment: 8, fear: 4 } }
    ],
    lungs: [
      { label: "Bloc filtrant", trait: "Bonne oxygénation", description: "Aide la récupération et limite les complications environnementales.", quality: 84, integrity: 82, price: 225, profile: "NEX-A", tone: "#8a5f63", mods: { mobility: 8, tissue: 8, infection: -4 } },
      { label: "Bloc endurant", trait: "Effort prolongé", description: "Capacité élevée, adapté aux missions physiques.", quality: 79, integrity: 85, price: 235, profile: "NEX-B", tone: "#7c575b", mods: { mobility: 12, strength: 4, nutritionDrain: 0.25 } },
      { label: "Bloc fragilisé", trait: "Respiration audible", description: "Bon marché, mais augmente le bruit et la fatigue.", quality: 57, integrity: 66, price: 120, profile: "NEX-C", tone: "#6b5558", mods: { mobility: -7, stress: 4, suspicion: 3 } },
      { label: "Bloc lent", trait: "Métabolisme calme", description: "Moins performant, mais stabilise les crises de panique.", quality: 68, integrity: 78, price: 165, profile: "NEX-A", tone: "#826064", mods: { stress: -8, fear: -5, mobility: -2 } }
    ],
    leftArm: [],
    rightArm: [],
    leftLeg: [],
    rightLeg: []
  };
  var ARM_BLUEPRINTS = [
    { label: "Membre puissant", trait: "Force brute", description: "Masse musculaire importante, précision réduite.", quality: 77, integrity: 86, price: 195, profile: "NEX-A", tone: "#94776c", mods: { strength: 13, cognition: -1, obedience: -1 } },
    { label: "Membre précis", trait: "Dextérité", description: "Tendons et articulations favorables aux tâches fines.", quality: 81, integrity: 74, price: 205, profile: "NEX-B", tone: "#a18174", mods: { cognition: 4, perception: 3, strength: 3 } },
    { label: "Membre robuste", trait: "Faible entretien", description: "Mobilité moyenne mais très bonne tenue des sutures.", quality: 69, integrity: 91, price: 180, profile: "NEX-C", tone: "#756b65", mods: { tissue: 7, strength: 7, mobility: -1 } },
    { label: "Membre léger", trait: "Gestes rapides", description: "Réactif et peu coûteux en énergie, moins résistant.", quality: 74, integrity: 68, price: 160, profile: "NEX-A", tone: "#8f7369", mods: { mobility: 7, perception: 3, strength: -3 } },
    { label: "Membre endommagé", trait: "Réponse imprévisible", description: "Option économique. Peut provoquer tremblements et frustrations.", quality: 52, integrity: 61, price: 85, profile: "NEX-B", tone: "#6f625d", mods: { strength: 2, stress: 5, obedience: -4 } }
  ];
  var LEG_BLUEPRINTS = [
    { label: "Membre locomoteur sportif", trait: "Propulsion", description: "Excellente puissance de marche, forte consommation.", quality: 82, integrity: 84, price: 215, profile: "NEX-A", tone: "#95776b", mods: { mobility: 14, strength: 6, nutritionDrain: 0.25 } },
    { label: "Membre locomoteur stable", trait: "Équilibre", description: "Amplitude moyenne, contrôle postural fiable.", quality: 76, integrity: 87, price: 205, profile: "NEX-B", tone: "#836f67", mods: { mobility: 10, obedience: 3, tissue: 3 } },
    { label: "Membre locomoteur long", trait: "Grande foulée", description: "Rapide en ligne droite, moins à l’aise dans les espaces étroits.", quality: 72, integrity: 78, price: 175, profile: "NEX-C", tone: "#a08073", mods: { mobility: 11, perception: -1, stress: 2 } },
    { label: "Membre locomoteur compact", trait: "Faible dépense", description: "Peu rapide, mais facile à maintenir.", quality: 68, integrity: 80, price: 155, profile: "NEX-A", tone: "#776963", mods: { mobility: 5, nutritionDrain: -0.2, tissue: 4 } },
    { label: "Membre locomoteur rigidifié", trait: "Appui solide", description: "Articulation limitée, très bonne résistance aux chocs.", quality: 57, integrity: 92, price: 125, profile: "NEX-B", tone: "#6c625d", mods: { strength: 7, mobility: -5, tissue: 6 } }
  ];
  PART_BLUEPRINTS.leftArm = ARM_BLUEPRINTS;
  PART_BLUEPRINTS.rightArm = ARM_BLUEPRINTS;
  PART_BLUEPRINTS.leftLeg = LEG_BLUEPRINTS;
  PART_BLUEPRINTS.rightLeg = LEG_BLUEPRINTS;
  var SURGERY_STEPS = [
    { id: "framework", title: "Assemblage musculo-squelettique", short: "Structure", description: "Stabilisez les neuf modules corporels sans créer de tension excessive.", targetWidth: 24, passes: 2 },
    { id: "vascular", title: "Boucle de perfusion synthétique", short: "Perfusion", description: "Calibrez la circulation du fluide NEX. Le protocole est entièrement fictif.", targetWidth: 21, passes: 2 },
    { id: "neural", title: "Pontage neuro-électrique", short: "Neural", description: "Synchronisez les interfaces motrices avant la première impulsion.", targetWidth: 18, passes: 3 },
    { id: "seal", title: "Fermeture et protection", short: "Fermeture", description: "Réduisez les zones de rejet et les pertes thermiques.", targetWidth: 22, passes: 2 },
    { id: "pulse", title: "Impulsion de réanimation", short: "Impulsion", description: "Déclenchez la charge au moment où les trois courbes convergent.", targetWidth: 16, passes: 3 }
  ];
  var TABS = [
    { id: "habitat", label: "Habitat", icon: "⌂", shortcut: "1" },
    { id: "clinic", label: "Clinique", icon: "✚", shortcut: "2" },
    { id: "training", label: "Éducation", icon: "⌁", shortcut: "3" },
    { id: "city", label: "Extérieur", icon: "▦", shortcut: "4" },
    { id: "workshop", label: "Atelier", icon: "⚙", shortcut: "5" },
    { id: "records", label: "Dossier", icon: "▤", shortcut: "6" }
  ];
  var ACTIONS = {
    habitat: [
      { id: "feed", title: "Servir un mélange nutritif", icon: "◒", time: 1, description: "Restaure les réserves et soutient les tissus.", costs: { nutrients: 1 }, effects: { nutrition: 34, tissue: 3, trust: 1, stress: -2 }, tags: ["soin"] },
      { id: "hydrate", title: "Hydrater le sujet", icon: "◇", time: 0.5, description: "Réduit rapidement le déficit hydrique.", costs: { hydrationPacks: 1 }, effects: { hydration: 38, tissue: 1 }, tags: ["soin"] },
      { id: "talk", title: "Parler calmement", icon: "“", time: 1, description: "Développe l’attachement, le langage et la régulation émotionnelle.", costs: {}, effects: { trust: 8, stress: -9, cognition: 1.8, empathy: 1.2, attachment: 3, ethics: 1 }, tags: ["relation"] },
      { id: "music", title: "Séance sonore", icon: "♫", time: 1, description: "Une bande sonore lente aide à mesurer les réactions et les souvenirs.", costs: { power: 2 }, effects: { stress: -12, cognition: 1.2, empathy: 0.8, fear: -2 }, requiresUpgrade: "audioRig", tags: ["relation"] },
      { id: "roam", title: "Autoriser une marche libre", icon: "↝", time: 1.5, description: "Renforce la confiance et la mobilité, avec un risque de bruit.", costs: {}, effects: { mobility: 2.2, trust: 6, stress: -5, suspicion: 3, attachment: 1 }, min: { mobility: 18 }, tags: ["relation", "risque"] },
      { id: "observe", title: "Observation silencieuse", icon: "◉", time: 0.5, description: "Révèle l’état émotionnel et fournit un peu de recherche.", costs: {}, effects: { research: 2, stress: 1 }, tags: ["analyse"] },
      { id: "sleep", title: "Cycle de repos contrôlé", icon: "☾", time: 4, description: "Laisse le sujet récupérer. Les besoins continuent de diminuer.", costs: { power: 3 }, effects: { stress: -18, tissue: 5, fatigue: -45 }, tags: ["repos"] }
    ],
    clinic: [
      { id: "clean", title: "Nettoyer les zones de jonction", icon: "✣", time: 1, description: "Réduit les complications et améliore l’intégrité des tissus.", costs: { antiseptic: 1 }, effects: { infection: -18, tissue: 13, stress: 5, trust: -1 }, tags: ["médical"] },
      { id: "stabilize", title: "Appliquer un stabilisant NEX", icon: "⊕", time: 1, description: "Traitement fictif de stabilisation globale.", costs: { stabilizer: 1 }, effects: { tissue: 24, infection: -8, stress: 2 }, tags: ["médical"] },
      { id: "reinforce", title: "Renforcer une articulation", icon: "⌇", time: 1.5, description: "Améliore temporairement la motricité et l’intégrité mécanique.", costs: { scrap: 2, wiring: 1 }, effects: { mobility: 1.8, tissue: 8, stress: 7 }, tags: ["médical"] },
      { id: "sedate", title: "Sédation de sécurité", icon: "▽", time: 1, description: "Calme une crise, mais nuit à la confiance et à l’apprentissage.", costs: { sedative: 1 }, effects: { stress: -28, aggression: -8, trust: -6, cognition: -0.6, ethics: -1 }, tags: ["contrôle"] },
      { id: "diagnostic", title: "Diagnostic complet", icon: "⌁", time: 1, description: "Analyse la compatibilité et génère des données de recherche.", costs: { power: 4 }, effects: { research: 8, stress: 4 }, cooldown: 8, tags: ["analyse"] }
    ],
    training: [
      { id: "light", title: "Suivi de lumière", icon: "✦", time: 1, description: "Travaille l’attention visuelle et la coordination.", costs: { power: 1 }, effects: { perception: 2.4, cognition: 0.8, stress: 3, trust: 1 }, tags: ["apprentissage"] },
      { id: "balance", title: "Parcours d’équilibre", icon: "≋", time: 1.5, description: "Développe la marche sans encourager la force brute.", costs: {}, effects: { mobility: 2.8, obedience: 0.7, stress: 6, fatigue: 16 }, min: { tissue: 35 }, tags: ["apprentissage"] },
      { id: "symbols", title: "Blocs et symboles", icon: "▧", time: 1.5, description: "Associe objets, sons et intentions.", costs: {}, effects: { cognition: 2.9, perception: 0.7, stress: 4, trust: 1 }, tags: ["apprentissage"] },
      { id: "gesture", title: "Langage gestuel", icon: "⌘", time: 1.5, description: "Enseigne des demandes simples sans coercition.", costs: {}, effects: { cognition: 1.6, empathy: 1.6, obedience: 1.4, trust: 2, ethics: 1 }, tags: ["apprentissage", "relation"] },
      { id: "weights", title: "Charge progressive", icon: "▰", time: 1.5, description: "Augmente la force. Un sujet stressé peut devenir plus agressif.", costs: {}, effects: { strength: 3, aggression: 1.5, stress: 7, fatigue: 20 }, min: { nutrition: 35 }, tags: ["apprentissage"] },
      { id: "emotion", title: "Reconnaissance émotionnelle", icon: "◡", time: 1.5, description: "Images, intonations et réponses bienveillantes développent l’empathie.", costs: {}, effects: { empathy: 2.8, aggression: -1.5, fear: -1.5, trust: 3, ethics: 1 }, min: { cognition: 18 }, tags: ["apprentissage", "relation"] },
      { id: "command", title: "Conditionnement strict", icon: "!", time: 1, description: "Résultats rapides sur l’obéissance, au prix de la relation.", costs: {}, effects: { obedience: 3.2, fear: 4, trust: -5, stress: 10, aggression: 2, ethics: -2 }, tags: ["contrôle"] }
    ]
  };
  var INVENTORY_DEFS = {
    nutrients: { label: "Mélanges nutritifs", icon: "◒", max: 12 },
    hydrationPacks: { label: "Poches d’hydratation", icon: "◇", max: 12 },
    antiseptic: { label: "Kits antiseptiques", icon: "✣", max: 10 },
    stabilizer: { label: "Stabilisants NEX", icon: "⊕", max: 8 },
    sedative: { label: "Sédatifs de sécurité", icon: "▽", max: 8 },
    scrap: { label: "Pièces mécaniques", icon: "⚙", max: 30 },
    wiring: { label: "Câblage isolé", icon: "⌇", max: 20 },
    memoryMedia: { label: "Archives personnelles", icon: "▤", max: 6 }
  };
  var UPGRADES = [
    { id: "coldUnit", title: "Unité thermique renforcée", icon: "❄", levelMax: 3, description: "Ralentit la dégradation des tissus de 12 % par niveau.", costs: [{ credits: 180, scrap: 4 }, { credits: 320, scrap: 7 }, { credits: 520, scrap: 10, research: 12 }] },
    { id: "soundproofing", title: "Isolation acoustique", icon: "◌", levelMax: 3, description: "Réduit le bruit et les gains de suspicion de 15 % par niveau.", costs: [{ credits: 150, scrap: 5 }, { credits: 280, scrap: 8 }, { credits: 450, scrap: 12 }] },
    { id: "filterPump", title: "Filtration en circuit fermé", icon: "≈", levelMax: 2, description: "Réduit la progression des complications et améliore les soins.", costs: [{ credits: 240, wiring: 3, research: 8 }, { credits: 460, wiring: 6, research: 18 }] },
    { id: "reinforcedDoor", title: "Porte renforcée", icon: "▥", levelMax: 2, description: "Diminue les risques de fuite et sécurise les périodes de crise.", costs: [{ credits: 210, scrap: 7 }, { credits: 390, scrap: 11 }] },
    { id: "neuralTutor", title: "Tuteur neuro-cognitif", icon: "⌘", levelMax: 2, description: "Augmente les gains de cognition, perception et empathie.", costs: [{ credits: 260, wiring: 5, research: 10 }, { credits: 480, wiring: 8, research: 22 }] },
    { id: "audioRig", title: "Système audio basse fréquence", icon: "♫", levelMax: 1, description: "Débloque les séances sonores et réduit le stress ambiant.", costs: [{ credits: 120, wiring: 2 }] },
    { id: "generator", title: "Générateur de secours", icon: "ϟ", levelMax: 2, description: "Restaure automatiquement une partie de l’énergie chaque matin.", costs: [{ credits: 230, scrap: 4, wiring: 4 }, { credits: 420, scrap: 8, wiring: 6 }] },
    { id: "cameraBlind", title: "Masquage administratif", icon: "◎", levelMax: 2, description: "Réduit la suspicion quotidienne et les conséquences des sorties.", costs: [{ credits: 300, research: 9 }, { credits: 520, research: 20 }] },
    { id: "restraintCage", title: "Cage de contention", icon: "▦", levelMax: 2, coercive: true, description: "Barreaux scellés au béton. Réduit le risque de fuite (+6 au seuil par niveau). Coût moral à l’installation.", costs: [{ credits: 190, scrap: 8 }, { credits: 340, scrap: 12 }], onInstall: { ethics: -3, trust: -4, fear: 4 } },
    { id: "gpsCollar", title: "Collier GPS de sortie", icon: "◉", levelMax: 1, coercive: true, description: "Le sujet reste localisé et rappelable : une sortie ratée attire beaucoup moins l’attention (malus d’échec réduit de 1,55 à 1,2).", costs: [{ credits: 260, wiring: 4, research: 6 }], onInstall: { ethics: -3, trust: -3, obedience: 2 } }
  ];
  var MISSION_TEMPLATES = [
    { id: "pharmacy", title: "Annexe pharmaceutique fermée", district: "Zone hospitalière", icon: "✚", description: "Un ancien local de stockage doit être vidé avant rénovation. Les accès sont surveillés de loin.", time: 4, risk: 28, suspicion: 8, rewards: { antiseptic: [1, 3], hydrationPacks: [1, 2], credits: [40, 100] }, skills: ["perception", "cognition", "mobility"] },
    { id: "coldstore", title: "Entrepôt frigorifique", district: "Périphérie logistique", icon: "❄", description: "Des consommables non réclamés restent dans une chambre froide bientôt démantelée.", time: 5, risk: 34, suspicion: 10, rewards: { nutrients: [2, 4], stabilizer: [0, 2], credits: [50, 120] }, skills: ["strength", "mobility", "obedience"] },
    { id: "scrapyard", title: "Dépôt de maintenance", district: "Voies ferrées", icon: "⚙", description: "Des pièces électriques et mécaniques peuvent être récupérées dans un lot destiné au rebut.", time: 4, risk: 24, suspicion: 6, rewards: { scrap: [4, 9], wiring: [2, 5], credits: [20, 70] }, skills: ["strength", "perception", "cognition"] },
    { id: "archives", title: "Archives municipales", district: "Centre administratif", icon: "▤", description: "Un dossier lié à l’un des donneurs pourrait expliquer certains souvenirs résiduels.", time: 5, risk: 42, suspicion: 15, rewards: { memoryMedia: [1, 1], research: [8, 16], credits: [0, 50] }, skills: ["cognition", "perception", "empathy"] },
    { id: "basement", title: "Sous-sol d’une clinique abandonnée", district: "Ancien quartier médical", icon: "⌂", description: "Un inventaire incomplet mentionne du matériel NEX expérimental.", time: 6, risk: 48, suspicion: 13, rewards: { stabilizer: [1, 3], sedative: [1, 2], research: [5, 12] }, skills: ["perception", "strength", "obedience"] },
    { id: "market", title: "Marché nocturne clandestin", district: "Quais", icon: "◈", description: "Un intermédiaire échange des fournitures contre des composants ou des données.", time: 3, risk: 20, suspicion: 5, rewards: { nutrients: [1, 3], antiseptic: [1, 2], credits: [70, 160] }, skills: ["empathy", "cognition", "perception"] },
    { id: "substation", title: "Poste électrique désaffecté", district: "Ceinture industrielle", icon: "ϟ", description: "Des batteries intactes pourraient alimenter le laboratoire plusieurs jours.", time: 5, risk: 38, suspicion: 9, rewards: { power: [20, 45], wiring: [2, 6], scrap: [2, 5] }, skills: ["cognition", "strength", "mobility"] },
    { id: "waterworks", title: "Station de pompage secondaire", district: "Réseau souterrain", icon: "≈", description: "Une dérivation condamnée contient encore des poches de traitement, des filtres et de petites pompes sous scellés.", time: 4, risk: 26, suspicion: 6, rewards: { hydrationPacks: [2, 4], scrap: [1, 4], power: [4, 12] }, skills: ["cognition", "perception", "strength"] },
    { id: "greenhouse", title: "Serre municipale automatisée", district: "Toits techniques", icon: "☼", description: "Des cultures nutritives et leurs réserves d’irrigation doivent être détruites après l’arrêt du programme qui les entretenait.", time: 5, risk: 31, suspicion: 9, rewards: { nutrients: [2, 5], hydrationPacks: [1, 3], research: [2, 7] }, skills: ["empathy", "cognition", "mobility"] },
    { id: "relay", title: "Relais de données expérimental", district: "Quartier universitaire", icon: "⌁", description: "Un serveur isolé conserve des mesures NEX obsolètes et du matériel de transmission promis au recyclage.", time: 6, risk: 45, suspicion: 14, rewards: { research: [12, 24], wiring: [2, 5], credits: [30, 90] }, skills: ["cognition", "perception", "obedience"] },
    { id: "stormdrain", title: "Galerie de crue condamnée", district: "Collecteur nord", icon: "≋", description: "Une équipe de chantier a abandonné des renforts, des câbles étanches et plusieurs conteneurs techniques derrière une zone instable.", time: 7, risk: 56, suspicion: 7, rewards: { scrap: [7, 13], wiring: [3, 7], stabilizer: [0, 2] }, skills: ["strength", "mobility", "perception"] },
    { id: "sorting", title: "Centre de tri nocturne", district: "Couronne commerciale", icon: "▦", description: "Des colis non réclamés vont être dispersés entre plusieurs dépôts à l’aube. Une fausse réaffectation peut encore les détourner.", time: 3, risk: 32, suspicion: 12, rewards: { credits: [100, 210], nutrients: [1, 3], antiseptic: [0, 2] }, skills: ["empathy", "obedience", "cognition"] }
  ];
  var RANDOM_EVENTS = [
    { id: "night_noise", minDay: 2, title: "Bruit dans la cage d’escalier", icon: "◌", body: "Des pas s’arrêtent devant la porte du sous-sol. Le sujet se fige et vous observe.", choices: [
      { id: "calm", label: "Le rassurer à voix basse", text: "Une présence patiente vaut mieux qu’un ordre.", effects: { trust: 6, stress: -8, suspicion: 1, ethics: 1 } },
      { id: "hide", label: "Couper tout et attendre", text: "Le silence protège le laboratoire, mais renforce sa peur.", effects: { fear: 5, stress: 5, suspicion: -4 } },
      { id: "restrain", label: "Le sangler préventivement", text: "La sécurité immédiate détériore la relation.", effects: { obedience: 3, trust: -7, stress: 10, ethics: -2 } }
    ] },
    { id: "memory_fragment", minDay: 3, requires: { cognition: 22 }, title: "Fragment de mémoire", icon: "▤", body: "Le sujet trace plusieurs fois la même forme sur la buée de la vitre. Ce n’est pas un geste aléatoire.", choices: [
      { id: "listen", label: "L’encourager à continuer", text: "Vous laissez le souvenir émerger sans l’orienter.", effects: { cognition: 2.5, empathy: 2, trust: 5, research: 3, ethics: 1 } },
      { id: "record", label: "Lancer tous les capteurs", text: "Les données sont précieuses, l’attention des appareils le trouble.", effects: { research: 11, stress: 6, trust: -1 } },
      { id: "erase", label: "Interrompre le stimulus", text: "Vous privilégiez la stabilité au détriment de son identité.", effects: { stress: -4, cognition: -1, obedience: 2, ethics: -1 } }
    ] },
    { id: "power_drop", minDay: 4, title: "Chute de tension", icon: "ϟ", body: "Le réseau du quartier vacille. La régulation thermique du laboratoire passe en mode critique.", choices: [
      { id: "battery", label: "Utiliser les réserves", text: "Vous maintenez tous les systèmes.", costs: { power: 12 }, effects: { tissue: 3, stress: -3 } },
      { id: "manual", label: "Régulation manuelle", text: "Vous travaillez plusieurs heures à la lampe portative.", effects: { tissue: -5, stress: 5, trust: 4, fatigue: 12 } },
      { id: "shutdown", label: "Couper les systèmes non vitaux", text: "Le laboratoire devient froid et silencieux.", effects: { tissue: -9, stress: 9, suspicion: -2 } }
    ] },
    { id: "mirror", minDay: 5, requires: { perception: 20 }, title: "Le reflet", icon: "◇", body: "Pour la première fois, le sujet remarque son reflet dans une plaque d’acier poli. Il touche chaque jonction de son visage.", choices: [
      { id: "truth", label: "Expliquer ce que vous avez fait", text: "Des mots simples, sans mensonge.", effects: { cognition: 2, trust: 7, stress: 7, empathy: 2, ethics: 2 } },
      { id: "cover", label: "Couvrir le reflet", text: "Vous évitez la crise, mais repoussez la question.", effects: { stress: -4, fear: 3, trust: -2 } },
      { id: "object", label: "Le traiter comme un test", text: "Vous notez chaque réaction sans répondre.", effects: { research: 8, stress: 11, aggression: 3, ethics: -2 } }
    ] },
    { id: "door_test", minDay: 6, requiresAny: [{ aggression: 55 }, { trust: 28, comparison: "below" }], title: "Test de la porte", icon: "▥", body: "Le sujet pose sa main sur la poignée et attend. Il ne tire pas encore. Il regarde d’abord dans votre direction.", choices: [
      { id: "open", label: "Ouvrir vous-même", text: "Vous lui montrez que la sortie n’est pas un tabou.", effects: { trust: 11, stress: -8, obedience: -1, suspicion: 4, ethics: 2 } },
      { id: "command", label: "Ordonner de reculer", text: "Il obéit, mais mémorise la frontière.", effects: { obedience: 4, trust: -4, aggression: 3 } },
      { id: "lock", label: "Activer les verrous", text: "La menace disparaît, pas le désir de partir.", effects: { stress: 8, fear: 4, aggression: 5, ethics: -2 } }
    ] },
    { id: "old_song", minDay: 7, requiresInventory: { memoryMedia: 1 }, title: "Enregistrement retrouvé", icon: "♫", body: "Une archive personnelle contient une chanson familière au donneur de l’encéphale. Le sujet réagit dès les premières secondes.", choices: [
      { id: "play", label: "Écouter jusqu’au bout", text: "Une émotion reconnaissable traverse son visage.", costs: { memoryMedia: 1 }, effects: { empathy: 4, cognition: 3, trust: 8, stress: -6, attachment: 4, ethics: 2 } },
      { id: "sample", label: "N’utiliser qu’un extrait", text: "Vous obtenez des données sans ouvrir complètement la mémoire.", effects: { research: 8, cognition: 1, stress: 2 } },
      { id: "store", label: "Conserver l’archive", text: "Vous attendez un moment plus stable.", effects: { stress: -1 } }
    ] },
    { id: "neighbor", minDay: 8, minSuspicion: 32, title: "Une voisine insiste", icon: "⌂", body: "La voisine du rez-de-chaussée demande pourquoi les livraisons continuent la nuit. Elle dit avoir entendu une voix rauque.", choices: [
      { id: "explain", label: "Improviser une explication crédible", text: "Votre couverture tient, pour l’instant.", costs: { credits: 25 }, effects: { suspicion: -9 } },
      { id: "kind", label: "L’aider sur un problème concret", text: "La confiance sociale détourne son attention.", costs: { credits: 55 }, effects: { suspicion: -6, ethics: 1 } },
      { id: "threat", label: "La décourager sèchement", text: "Elle part, mais n’oublie pas.", effects: { suspicion: 8, aggression: 1, ethics: -2 } }
    ] },
    { id: "fever", minDay: 5, minInfection: 28, title: "Poussée inflammatoire", icon: "✚", body: "La température des jonctions augmente. Le sujet tremble et refuse le contact.", choices: [
      { id: "treat", label: "Utiliser un stabilisant", text: "La crise recule rapidement.", costs: { stabilizer: 1 }, effects: { infection: -20, tissue: 13, trust: 2 } },
      { id: "clean", label: "Nettoyage approfondi", text: "Moins efficace, mais possible avec les moyens disponibles.", costs: { antiseptic: 1 }, effects: { infection: -12, tissue: 6, stress: 7 } },
      { id: "wait", label: "Surveiller sans intervenir", text: "Vous économisez les ressources et prenez un risque.", effects: { infection: 9, tissue: -11, stress: 8 } }
    ] },
    { id: "first_word", minDay: 6, requires: { cognition: 34, trust: 38 }, once: true, title: "Premier mot", icon: "“", body: "Entre deux respirations, le sujet prononce un son clair. Il répète le nom que vous lui avez donné.", choices: [
      { id: "answer", label: "Répondre par son nom", text: "Le mot devient une relation, pas un simple test.", effects: { trust: 12, empathy: 5, cognition: 3, stress: -10, ethics: 2 } },
      { id: "question", label: "Demander qui il était", text: "La question stimule la mémoire et provoque une détresse visible.", effects: { cognition: 5, research: 8, stress: 12, trust: -2 } },
      { id: "record", label: "Répéter l’exercice", text: "La performance progresse, l’instant humain se referme.", effects: { cognition: 4, obedience: 3, trust: -3, ethics: -1 } }
    ] },
    { id: "investigation", minDay: 10, minSuspicion: 58, title: "Appel administratif", icon: "◎", body: "Un agent demande à vérifier une anomalie de consommation électrique liée au sous-sol.", choices: [
      { id: "pay", label: "Faire régulariser le dossier", text: "Une intervention coûteuse efface plusieurs incohérences.", costs: { credits: 180 }, effects: { suspicion: -20 } },
      { id: "data", label: "Falsifier les relevés", text: "Vos compétences suffisent, mais la trace numérique subsiste.", costs: { research: 8 }, effects: { suspicion: -11 } },
      { id: "deny", label: "Refuser l’accès", text: "Vous gagnez du temps et attirez l’attention.", effects: { suspicion: 18, stress: 4 } }
    ] },
    { id: "gift", minDay: 9, requires: { empathy: 30 }, title: "Un objet offert", icon: "◈", body: "Le sujet dépose devant vous une petite rondelle métallique polie. Il l’a gardée pendant plusieurs jours.", choices: [
      { id: "accept", label: "Accepter et le remercier", text: "Il comprend que son intention a été reçue.", effects: { trust: 10, empathy: 4, attachment: 5, stress: -7, ethics: 1 } },
      { id: "study", label: "Demander pourquoi", text: "Il cherche ses mots, puis désigne votre main.", effects: { cognition: 3, empathy: 2, trust: 4, research: 3 } },
      { id: "return", label: "Le rendre sans commentaire", text: "Il reprend l’objet et s’éloigne.", effects: { trust: -5, stress: 4 } }
    ] },
    { id: "final_audit", minDay: 13, once: true, title: "La dernière nuit", icon: "⌛", body: "À l’aube, une inspection du bâtiment rendra le laboratoire intenable. Le sujet comprend que cette nuit est la dernière ici et attend votre décision.", choices: [
      { id: "confess", label: "Lui dire toute la vérité", text: "Vous exposez les donneurs, le protocole et les risques. Il décidera en connaissance de cause.", effects: { cognition: 4, empathy: 3, trust: 9, stress: 7, suspicion: 5, ethics: 3 } },
      { id: "erase", label: "Effacer les traces du protocole", text: "Vous sacrifiez les données et une part de sa confiance pour réduire l’étau administratif.", costs: { research: 10 }, effects: { suspicion: -18, trust: -6, fear: 4, ethics: -2 } },
      { id: "prepare", label: "Préparer une sortie commune", text: "Vous transformez la crise en répétition générale et lui confiez un rôle actif.", effects: { mobility: 3, perception: 3, trust: 5, attachment: 3, stress: 4, suspicion: 8, ethics: 2 } }
    ] }
  ];
  var APPROACHES = [
    { id: "silent", title: "Approche discrète", icon: "◌", description: "Faible exposition. Favorise perception, cognition et mobilité.", skillBias: ["perception", "cognition", "mobility"], riskMod: -5, rewardMod: 0.92, suspicionMod: 0.65, stress: 6 },
    { id: "careful", title: "Approche méthodique", icon: "⌁", description: "Plus lente, équilibrée et sûre si le sujet obéit.", skillBias: ["obedience", "cognition", "perception"], riskMod: -2, rewardMod: 1, suspicionMod: 0.85, stress: 8 },
    { id: "force", title: "Approche directe", icon: "▰", description: "Rapide et rentable, mais bruyante. Favorise force et mobilité.", skillBias: ["strength", "mobility", "obedience"], riskMod: 7, rewardMod: 1.18, suspicionMod: 1.35, stress: 14, aggression: 2 },
    { id: "operator", title: "Sortie sans le sujet", icon: "◇", description: "Vous partez seul. Aucun stress pour lui, rendement plus faible.", skillBias: [], riskMod: 4, rewardMod: 0.72, suspicionMod: 0.8, stress: 0, operatorOnly: true }
  ];
  var ENDINGS = {
    collapse: { title: "Fin — Effondrement biologique", icon: "∅", tone: "tragic", text: "Les tissus ne répondent plus. Le laboratoire retrouve son silence, chargé de toutes les décisions qui ont précédé." },
    raid: { title: "Fin — Le sous-sol ouvert", icon: "◎", tone: "tragic", text: "Les autorités entrent avant l’aube. Le sujet est emporté comme une preuve, et votre dossier devient l’histoire officielle." },
    escape: { title: "Fin — La porte dans la nuit", icon: "↝", tone: "ambiguous", text: "La porte cède. Le sujet disparaît dans une ville qui ignore encore ce qu’elle vient d’accueillir." },
    person: { title: "Fin — Une personne incomplète", icon: "◡", tone: "hopeful", text: "Il connaît son nom, formule ses choix et comprend votre peur. Vous n’avez pas recréé les morts : vous avez accompagné une nouvelle personne." },
    companion: { title: "Fin — Le pacte clandestin", icon: "∞", tone: "hopeful", text: "Il ne retrouvera jamais une vie ordinaire, mais il choisit de rester. Le laboratoire devient un refuge partagé plutôt qu’une cage." },
    weapon: { title: "Fin — Conditionné", icon: "!", tone: "dark", text: "Il exécute chaque ordre avec une précision parfaite. Vous avez gagné le contrôle et perdu tout ce qui aurait pu répondre librement." },
    release: { title: "Fin — Le dehors", icon: "☼", tone: "ambiguous", text: "Vous effacez les traces, préparez une identité et ouvrez la porte. Son premier pas dehors n’appartient qu’à lui." },
    research: { title: "Fin — Protocole Lazarus", icon: "⌁", tone: "dark", text: "Les données sont complètes, reproductibles et vendables. Le sujet comprend trop tard qu’il n’était jamais la finalité de l’expérience." }
  };
  var TUTORIAL_STEPS = [
    { id: "hud", title: "Le temps compte", text: "Chaque action fait avancer l’horloge. Nutrition, hydratation et tissus évoluent en continu." },
    { id: "relationship", title: "Un comportement émergent", text: "Confiance, peur, agressivité et attachement changent selon votre manière de l’élever." },
    { id: "outside", title: "Le monde observe", text: "Les sorties rapportent des ressources mais augmentent la suspicion. Le laboratoire doit rester crédible." },
    { id: "goal", title: "Quatorze jours", text: "Stabilisez le sujet jusqu’au jour 14. La conclusion dépendra de sa santé, de son autonomie et de vos choix." }
  ];
  RANDOM_EVENTS.push(...TWIN_EVENTS, ...MORGUE_EVENTS, ...FARM_EVENTS, ...CAISSON_EVENTS, ...GEN_EVENTS);
  Object.assign(ENDINGS, TWIN_ENDINGS, MORGUE_ENDINGS, FARM_ENDINGS, CAMPAIGN_ENDINGS, GEN_ENDINGS);
  DIFFICULTIES.push(AUTOPSY_DIFFICULTY);

  // src/locales/en.js
  var EN = {
    difficulties: {
      story: ["Story", "Larger reserves and softer risks, to put narrative choices first."],
      standard: ["Protocol", "The intended balance between care, resources, exposure and progress."],
      survival: ["Survival", "An expert simulation: fast-moving needs, risky outings and fragile cover."],
      autopsy: ["Autopsy", "New Game+: no reanimation assistance, decay ×1.3, harsher outings. Unlocked after any campaign ending."]
    },
    slots: {
      brain: ["Encephalon", "Brain"],
      head: ["Cranio-facial block", "Head"],
      torso: ["Trunk", "Torso"],
      heart: ["Cardiac pump", "Heart"],
      lungs: ["Respiratory block", "Lungs"],
      leftArm: ["Left arm", "L. arm"],
      rightArm: ["Right arm", "R. arm"],
      leftLeg: ["Left leg", "L. leg"],
      rightLeg: ["Right leg", "R. leg"]
    },
    parts: {
      brain: [
        ["Mnemonic subject", "Autobiographical echoes", "Remarkably preserved memory networks. May trigger intrusive memories."],
        ["Analytical subject", "Logical processing", "Stable executive functions, slower emotional responses."],
        ["Protective subject", "Attachment reflex", "Strong social and defensive responses. Bonds quickly, copes badly with abandonment."],
        ["Instinctive subject", "Survival first", "Resilient motor circuits, incomplete inhibitory control."],
        ["Placid subject", "Low reactivity", "Little early agitation; slower but steady learning."]
      ],
      head: [
        ["Intact sensory block", "Precise gaze", "Binocular vision and hearing usable after calibration."],
        ["Preserved vocal block", "Speech possible", "Larynx and articulation suited to rudimentary language."],
        ["Traumatised facial block", "Reduced field of view", "Sturdy but barely expressive. Lateral perception stays limited."],
        ["Expressive block", "Micro-expressions", "Well-preserved facial muscles, useful for social interaction."],
        ["Robust block", "Impact resistance", "Average sensors, exceptionally stable bone structure."]
      ],
      torso: [
        ["Athletic trunk", "Muscle reserve", "Good mechanical stability and high energy expenditure."],
        ["Compact trunk", "Low consumption", "Less powerful but easier to maintain day to day."],
        ["Scarred trunk", "Rejection tolerance", "Already remodelled tissue, adapts well to mixed grafts."],
        ["Slender trunk", "Fine motor control", "Light frame, suited to motor learning."],
        ["Enduring trunk", "Slow homeostasis", "Recovers gradually and copes better with long rest periods."]
      ],
      heart: [
        ["High-pressure pump", "Powerful perfusion", "Fast response, but produces more systemic stress."],
        ["Steady pump", "Regular rhythm", "Average performance, excellent consistency."],
        ["Economical pump", "Low consumption", "Limited output but simpler daily upkeep."],
        ["Reactive pump", "Emotional response", "Rhythm swings strongly with fear and attachment."]
      ],
      lungs: [
        ["Filtering block", "Good oxygenation", "Helps recovery and limits environmental complications."],
        ["Enduring block", "Sustained effort", "High capacity, suited to physical outings."],
        ["Weakened block", "Audible breathing", "Cheap, but increases noise and fatigue."],
        ["Slow block", "Calm metabolism", "Less efficient, but steadies panic attacks."]
      ],
      leftArm: [
        ["Powerful limb", "Brute strength", "Heavy muscle mass, reduced precision."],
        ["Precise limb", "Dexterity", "Tendons and joints suited to fine tasks."],
        ["Robust limb", "Low upkeep", "Average mobility but sutures hold very well."],
        ["Light limb", "Quick gestures", "Responsive and energy-cheap, less resistant."],
        ["Damaged limb", "Unpredictable response", "Budget option. May cause tremors and frustration."]
      ],
      leftLeg: [
        ["Athletic locomotor limb", "Propulsion", "Excellent walking power, high consumption."],
        ["Stable locomotor limb", "Balance", "Average range, reliable postural control."],
        ["Long locomotor limb", "Long stride", "Fast in a straight line, less at ease in tight spaces."],
        ["Compact locomotor limb", "Low expenditure", "Not fast, but easy to maintain."],
        ["Stiffened locomotor limb", "Solid footing", "Limited joint range, very good impact resistance."]
      ]
    },
    surgery: {
      framework: ["Musculoskeletal assembly", "Structure", "Stabilise the nine body modules without creating excessive tension."],
      vascular: ["Synthetic perfusion loop", "Perfusion", "Calibrate the flow of NEX fluid. The protocol is entirely fictional."],
      neural: ["Neuro-electric bridge", "Neural", "Synchronise the motor interfaces before the first pulse."],
      seal: ["Closure and protection", "Closure", "Reduce rejection zones and heat loss."],
      pulse: ["Reanimation pulse", "Pulse", "Trigger the charge when the three curves converge."]
    },
    tabs: { habitat: "Habitat", clinic: "Clinic", training: "Education", city: "Outside", workshop: "Workshop", records: "File" },
    inventory: { nutrients: "Nutrient blends", hydrationPacks: "Hydration packs", antiseptic: "Antiseptic kits", stabilizer: "NEX stabilisers", sedative: "Safety sedatives", scrap: "Mechanical parts", wiring: "Insulated wiring", memoryMedia: "Personal archives" },
    actions: {
      feed: ["Serve a nutrient blend", "Restores reserves and supports the tissue."],
      hydrate: ["Hydrate the subject", "Quickly reduces the fluid deficit."],
      talk: ["Speak calmly", "Builds attachment, language and emotional regulation."],
      music: ["Sound session", "A slow soundtrack helps measure reactions and memories."],
      roam: ["Allow a free walk", "Builds trust and mobility, at the risk of noise."],
      observe: ["Silent observation", "Reveals emotional state and yields some research."],
      sleep: ["Controlled rest cycle", "Lets the subject recover. Needs keep declining."],
      clean: ["Clean the junction zones", "Reduces complications and improves tissue integrity."],
      stabilize: ["Apply a NEX stabiliser", "Fictional whole-body stabilisation treatment."],
      reinforce: ["Reinforce a joint", "Temporarily improves motor function and mechanical integrity."],
      sedate: ["Safety sedation", "Calms a crisis, but harms trust and learning."],
      diagnostic: ["Full diagnostic", "Analyses compatibility and generates research data."],
      light: ["Light tracking", "Trains visual attention and coordination."],
      balance: ["Balance course", "Develops walking without encouraging brute force."],
      symbols: ["Blocks and symbols", "Links objects, sounds and intentions."],
      gesture: ["Sign language", "Teaches simple requests without coercion."],
      weights: ["Progressive load", "Builds strength. A stressed subject may grow more aggressive."],
      emotion: ["Emotion recognition", "Images, intonation and kind responses develop empathy."],
      command: ["Strict conditioning", "Fast results on obedience, at the cost of the relationship."]
    },
    upgrades: {
      coldUnit: ["Reinforced thermal unit", "Slows tissue degradation by 12% per level."],
      soundproofing: ["Acoustic insulation", "Reduces noise and suspicion gains by 15% per level."],
      filterPump: ["Closed-loop filtration", "Slows complications and improves care."],
      reinforcedDoor: ["Reinforced door", "Lowers escape risk and secures crisis periods."],
      neuralTutor: ["Neuro-cognitive tutor", "Increases cognition, perception and empathy gains."],
      audioRig: ["Low-frequency audio rig", "Unlocks sound sessions and reduces ambient stress."],
      generator: ["Backup generator", "Automatically restores some power every morning."],
      cameraBlind: ["Administrative masking", "Reduces daily suspicion and the fallout of outings."],
      restraintCage: ["Restraint cage", "Bars sealed into the concrete. Reduces escape risk (+6 threshold per level). Moral cost on installation."],
      gpsCollar: ["GPS outing collar", "The subject stays tracked and recallable: a failed outing draws far less attention (failure penalty 1.55 → 1.2)."]
    },
    missions: {
      pharmacy: ["Closed pharmacy annex", "Hospital district", "A former storeroom is due to be cleared before renovation. Access is watched from a distance."],
      coldstore: ["Cold-storage warehouse", "Logistics outskirts", "Unclaimed supplies remain in a cold room soon to be dismantled."],
      scrapyard: ["Maintenance depot", "Railway yards", "Electrical and mechanical parts can be salvaged from a batch bound for scrap."],
      archives: ["Municipal archives", "Administrative centre", "A file linked to one of the donors might explain some residual memories."],
      basement: ["Abandoned clinic basement", "Old medical quarter", "An incomplete inventory mentions experimental NEX equipment."],
      market: ["Clandestine night market", "Docks", "A middleman trades supplies for components or data."],
      substation: ["Disused substation", "Industrial belt", "Intact batteries could power the lab for several days."],
      waterworks: ["Secondary pumping station", "Underground network", "A sealed-off bypass still holds treatment packs, filters and small pumps under seal."],
      greenhouse: ["Automated municipal greenhouse", "Rooftop plant", "Nutrient crops and their irrigation reserves are to be destroyed now the programme has ended."],
      relay: ["Experimental data relay", "University quarter", "An isolated server holds obsolete NEX readings and transmission hardware bound for recycling."],
      stormdrain: ["Condemned flood gallery", "North collector", "A work crew left braces, waterproof cables and technical containers behind an unstable zone."],
      sorting: ["Night sorting centre", "Commercial ring", "Unclaimed parcels will be scattered across several depots at dawn. A false reassignment can still divert them."]
    },
    approaches: {
      silent: ["Stealth approach", "Low exposure. Favours perception, cognition and mobility."],
      careful: ["Methodical approach", "Slower, balanced and safe if the subject obeys."],
      force: ["Direct approach", "Fast and profitable, but noisy. Favours strength and mobility."],
      operator: ["Go without the subject", "You go alone. No stress for them, lower yield."]
    },
    endings: {
      collapse: ["Ending — Biological collapse", "The tissue no longer responds. The lab falls silent again, heavy with every decision that came before."],
      raid: ["Ending — The basement opened", "The authorities come in before dawn. The subject is taken away as evidence, and your file becomes the official story."],
      escape: ["Ending — The door in the night", "The door gives way. The subject vanishes into a city that does not yet know what it has just taken in."],
      person: ["Ending — An incomplete person", "They know their name, make their own choices and understand your fear. You did not bring back the dead: you raised a new person."],
      companion: ["Ending — The clandestine pact", "They will never have an ordinary life, but they choose to stay. The lab becomes a shared refuge rather than a cage."],
      weapon: ["Ending — Conditioned", "They carry out every order with perfect precision. You gained control and lost everything that could have answered freely."],
      release: ["Ending — Outside", "You erase the traces, prepare an identity and open the door. Their first step outside belongs to them alone."],
      twins_inseparable: ["Ending — The Inseparables", "They never stray more than a few steps apart. Two bodies, one story: a coach, a song and you."],
      twins_choir: ["Ending — The Choir", "They sing every evening, and in the end you sing with them. Sister Agathe would have known the tune."],
      twins_flight: ["Ending — Flight for two", "One night they leave together, hand in hand, through the basement window. They left you a drawing: two figures and a door."],
      twins_conditioned: ["Ending — The conditioned pair", "They obey in mirror image, the same gesture at the same second. ORPHÉE is delighted. You no longer sleep."],
      twins_report: ["Ending — The Report", "Two subjects, a complete comparative study. Asclépios pays double, and separates them on delivery."],
      twins_survivor: ["Ending — The Survivor", "He is alone now. He keeps singing, leaving a silence where the other voice should be."],
      morgue_named: ["Ending — Names returned", "You give every drawer back a name, and the subject the right to carry them. Dr Sorel’s notebook becomes a public register."],
      morgue_accomplice: ["Ending — The Accomplice", "Nadia Sorel now signs the certificates knowing the truth. Two of you carry this secret, and the subject has two guardians."],
      morgue_drawer: ["Ending — The Drawer", "The subject lives in drawer 31, out at night, stored by day. He is your best data and your worst secret."],
      morgue_roof: ["Ending — Over the rooftops", "One night he climbs onto the plant roof and never comes down. A folded white coat is found by the railing."],
      morgue_revenants: ["Ending — The Revenants", "Lazarus comes for him. Under the Lys bridge, six of them are waiting. You are no longer the only one deciding what they become."],
      morgue_denounced: ["Ending — The pathologist talks", "Dr Sorel has told everything. Security finds drawer 31 open, the subject sitting inside it, waiting for you."],
      farm_refuge: ["Ending — The farm as refuge", "In spring, Delorme keeps his farm and you keep the barn. The subject learns to milk, to mend, to wait for the thaw."],
      farm_elise: ["Ending — Élise and him", "One morning the pick-up is gone. On your windscreen, a map of the coast and a note: “He wanted to see the sea.”"],
      farm_transfer: ["Ending — Halden reborn", "Ilse Halden wakes in a body that was not made for her. She thanks you in a voice that belonged to someone else."],
      farm_beast: ["Ending — The Beast", "The animal tissue has taken over. He prowls the woods around the farm, and the district’s dogs no longer bark at night."],
      farm_cemetery: ["Ending — The Cemetery", "Your data is complete, your hands no longer shake. The village cemetery holds fewer dead than it believes."],
      farm_gendarmes: ["Ending — The Gendarmes", "Élise has talked. Blue lights stain the snow. The subject walks out of the barn with his hands up, as he saw on television."],
      campaign_registry: ["Campaign ending — The Register of Names", "The bodies are returned and named. The living revenants testify on camera. NEX becomes a matter of rights, not laboratories."],
      campaign_city: ["Campaign ending — The City Below", "Under Varenne, in the old sewers, a community of revenants organises itself. You are their doctor, and their guardian."],
      campaign_asclepios: ["Campaign ending — Asclépios", "Luxury clinics open in Geneva and Dubai. The rich buy bodies. You are scientific director, and you never go down into a basement again."],
      campaign_halden: ["Campaign ending — Halden reborn", "Ilse Halden lives in a composite body and runs the Caisson. The world knows nothing. She calls you “my son”."],
      campaign_valmy: ["Campaign ending — Operation Valmy", "Hermès razes the Caisson. L-7 burns with his tapes. You disappear into an “unregistered” facility."],
      campaign_l7: ["Campaign ending — L-7", "After thirty-five years, the first revenant dies with dignity, his daughter’s hand in his, finally hearing his name: Karl."],
      campaign_surgeon: ["Campaign ending — The Surgeon", "You have become what you feared. The last chapter is told from a subject’s point of view, leaning over your table, scalpel in hand."],
      generations_legacy: ["Ending — The lineage", "You close the community register. What began with a reanimated hand has become a people."],
      generations_flight: ["Ending — The hidden exit", "When the raid comes, the community has already left through the tunnel. You stay behind to close the door."],
      research: ["Ending — Lazarus Protocol", "The data is complete, reproducible and saleable. The subject understands too late that they were never the purpose of the experiment."]
    },
    tutorial: {
      hud: ["Time matters", "Every action moves the clock forward. Nutrition, hydration and tissue change continuously."],
      relationship: ["Emergent behaviour", "Trust, fear, aggression and attachment shift with the way you raise them."],
      outside: ["The world is watching", "Outings bring resources but raise suspicion. The lab must stay credible."],
      goal: ["Fourteen days", "Keep the subject stable until day 14. The ending depends on their health, their autonomy and your choices."]
    },
    twinEvents: true,
    events: {
      gen_burial: ["The first burial", "For the first time, the community loses one of its own. They wait to see what you will do with the body.", { bury: ["Bury him, all together", "They dig with their bare hands. One of them sings."], reuse: ["Recover his modules", "Nothing is wasted. They watch you take their friend apart."], burn: ["Cremate him in silence", "Grey smoke. Nobody speaks for two days."] }],
      gen_culture: ["A culture is born", "The subjects have invented a greeting: two fingers on a seam. They do it whenever one of them comes back.", { adopt: ["Do it with them", "Their faces light up. You are one of them, a little."], observe: ["Study it", "An emergent behaviour, documented to the millimetre."], forbid: ["Forbid it", "They carry on, but in secret."] }],
      gen_runaway: ["A runaway", "In the morning, a bed is empty. The storeroom window has been forced.", { search: ["Go and look for him", "You find him under a bridge, frozen, waiting for someone to come."], wait: ["Wait for him to come back", "He comes back three days later, with a cat."], lock: ["Lock every exit", "Nobody runs away any more. Nobody sings either."] }],
      gen_elder: ["The elder teaches", "The oldest subject has gathered the others around him. He is teaching them to tie a suture.", { let: ["Let him", "They learn faster from him than from you."], help: ["Correct his technique", "He accepts your corrections, then passes them on his own way."], stop: ["Take over", "He falls silent. The teaching stops there."] }],
      gen_aging: ["Old age", "The oldest ones’ seams no longer close. Their skin is thinning like paper.", { graft: ["Plan secondary grafts", "Every module replaced takes a memory with it."], accept: ["Accept their decline", "You talk to them about the end. They listen, calm."], stasis: ["Put them in stasis at night", "They sleep in the cold and wake up a little less old."] }],
      gen_journalist: ["The journalist", "An investigative journalist has traced the Caisson. She offers a deal: an interview in exchange for keeping the address quiet.", { interview: ["Accept an anonymous interview", "The story makes the front page. Nobody finds the address."], bribe: ["Pay for her silence", "She takes the money. She keeps her notes."], refuse: ["Refuse", "The article comes out anyway, without your side."] }],
      gen_festival: ["The party", "The subjects have decorated the lab with coloured suture thread and toe tags. They are celebrating a year as a community.", { join: ["Party with them", "You dance badly. They laugh, in voices that are not their own."], gift: ["Give them a real present", "A record player. They listen until morning."], work: ["Send them back to work", "The party stops. The resentment starts."] }],
      gen_request_end: ["A subject asks to die", "The oldest subject hands you a note: “I have lived twice. That is enough. Let me go.”", { grant: ["Agree", "He falls asleep surrounded by the others. They stay until morning."], refuse: ["Refuse", "He nods and never asks you for anything again."], delay: ["Ask him for one last season", "He agrees. He spends the season teaching."] }],
      l7_speaks: ["L-7 speaks", "Between two crackles of the speaker, the voice from 1996 and today’s overlap: “How long did I sleep?”", { truth: ["“Thirty-five years.”", "He counts on his fingers, stops, starts again. “Anna is forty, then.”"], soft: ["“A long time. You’re safe.”", "He nods. He only half believes you."], silence: ["Note his reaction", "He waits for an answer that does not come, as in 1996."] }],
      gendre_alone: ["Gendre, alone and unarmed", "Commander Gendre comes down the service stairs, hands visible. “I carried Marc Ferral’s coffin. I want to see the one who killed him.”", { show: ["Let him see L-7", "Gendre stands in front of the caisson for a long time. “He looks older than me.” He leaves without a word."], tapes: ["Play him tape 4", "“It was an accident,” he repeats after the tape. His voice shakes."], refuse: ["Send him away", "“Then I’ll come back with others.”"] }],
      asclepios_offer: ["The Asclépios offer", "Victor Anselme sets a briefcase on the bench. “The protocol, L-7 and your archives. You will never work in a basement again.”", { accept: ["Accept an advance", "The briefcase is heavy. Anselme smiles the way people sign contracts."], stall: ["Play for time", "“Take your time, doctor. We have plenty.”"], refuse: ["Refuse", "He closes the briefcase. “You will regret it, and so will he.”"] }],
      watchers_gate: ["The Watchers at the gate", "Twenty or so people, candles, photos of the missing. Sister Agathe knocks on the barracks fence.", { open: ["Go and talk to them", "You recognise three faces in the photos. You say so. Agathe takes your hand."], names: ["Pass them a list of names", "An anonymous list slipped through the fence. Someone starts to cry."], ignore: ["Ignore them", "The candles burn until morning."] }],
      wendt_family: ["Sergeant Wendt", "The archives give an address: Anna Wendt, 40, a primary-school teacher in Varenne. L-7 watches you read.", { letter: ["Write a letter to his daughter with him", "He dictates three lines, rubs them out, starts again. The letter fills a page. He signs it “Dad”."], visit: ["Arrange a meeting", "Anna comes at night. She recognises the way he holds his cup. She stays two hours."], hide: ["Hide the address", "He knows you know. He will not forgive you."] }],
      caisson_night: ["The Night of the Caisson", "Hermès surrounds the barracks. Asclépios has a lorry at the gate. The Watchers are singing behind the fence. Under the bridge, the Revenants wait for a signal. L-7 looks at you: “Who are you giving me to?”", { open_gates: ["Open the gates to everyone", "The Watchers come in first, then Gendre, then the cameras. There are no secrets left."], revenants_signal: ["Signal the Revenants", "A lamp switched on three times. Under the bridge, six figures start walking."], asclepios_truck: ["Load the Asclépios lorry", "L-7 climbs in without resisting. He watches you until the doors close."] }],
      farm_storm: ["The storm", "It has been snowing for twelve hours. The power line has given way; the generator is coughing.", { wood: ["Feed the stove all night", "You don’t sleep. The subject hands you the logs one by one."], fuel: ["Burn Delorme’s diesel", "The generator restarts. Delorme will count his cans tomorrow."], cold: ["Let the cold in", "The subject spends the night shivering. His fingers turn white."] }],
      village_cemetery: ["The opened grave", "In the village, people talk about a grave found open. The mayor calls the council together.", { attend: ["Attend the council, looking appalled", "You even offer to pay for a camera. They thank you."], blame: ["Blame prowlers", "Two village youths are suspected in your place."], stay: ["Stay at the farm", "Your absence is noticed."] }],
      farm_dog: ["The farm dog", "Delorme’s old dog has growled at the subject since he arrived. Tonight it came close and sniffed him for a long time.", { pet: ["Let the subject stroke it", "The dog lies down against him. It never leaves his side again."], chase: ["Send the dog away", "The subject watches it go for a long time."], test: ["Observe his predator response", "A second too long, and his hands close. You note everything."] }],
      elise_secret: ["Élise knows", "Élise saw the subject through the barn window. She said nothing to her father. She is waiting for you by the tractor.", { trust: ["Tell her the truth", "She listens without interrupting. “Can I see him?”"], lie: ["Talk about a contagious patient", "She pretends to believe you. She will be back."], threaten: ["Threaten to tell her father everything", "She goes pale. She will keep quiet, and hate you."] }],
      gendarmes: ["The gendarmes", "A gendarmerie car comes up the track. They are investigating disappearances in the district.", { coffee: ["Welcome them with coffee", "You talk about the snow, the roads, Delorme. They leave."], elise_cover: ["Let Élise answer", "She lies for you, badly but with conviction."], hide: ["Don’t open the door", "They write down the pick-up’s number plate."] }],
      coldroom_failure: ["The cold room breaks down", "The cold-room compressor has stopped. The tissue reserves are going to turn.", { repair: ["Repair it with tractor parts", "Three hours under the machine. Delorme won’t notice a thing."], salvage: ["Use the tissue straight away", "An intensive care session, before it’s too late."], burn: ["Burn it all", "The black smoke can be seen from the road."] }],
      ilse_transfer: ["Ilse’s request", "ORPHÉE is no longer an encrypted voice: Ilse Halden, 74, arrives by private ambulance. “My brain is still alive. Put it in his.”", { accept: ["Accept the transfer", "You prepare the table. The subject understands before you do what is about to be taken from him."], refuse: ["Refuse", "She looks at you for a long time, then laughs. “Then you are better than me.” The ambulance leaves."], subject_choice: ["Let the subject decide", "He looks at the old woman, then at you. He shakes his head. She understands."] }],
      night_round: ["The three o’clock round", "A torch beam sweeps the glass door of the mortuary. The subject is standing between two open drawers.", { drawer: ["Hide him in a drawer", "He steps into the cold without protest. You close it. He knocks once, softly."], sheet: ["Lay him under a sheet", "One more body on a trolley. He holds his breath longer than you would have thought possible."], talk: ["Go out and talk to the guard", "You mention a late body collection. He shrugs, but notes the time."] }],
      grieving_family: ["The grieving family", "A woman asks to see her brother, who died on Tuesday. Drawer 22 is empty: his left arm is on your subject.", { lie: ["Say the body was transferred", "She signs a form without reading it. You keep the pen in your pocket all night."], show: ["Show her the body, prepared", "You drape the body to hide what is missing. She cries, talks to him, and leaves at peace."], subject: ["Let the subject see her from afar", "He watches her through the glass. His left hand rises by itself, as if to wave."] }],
      sorel_drawer: ["Sorel opens the drawer", "Dr Sorel pulls out drawer 31. Empty. “There was a man in here yesterday. Do you know where he is?”", { truth: ["“He’s alive, Nadia.”", "She stands still for a long time. Then: “Show me.” She tells no one. Not yet."], cover: ["“A register error.”", "She checks the register in front of you. The error is too neat to be true."], threat: ["“Help me, or I’ll say it was you.”", "Her face falls apart. She will sign whatever is needed. She will never forgive you."] }],
      residual_waking: ["A body wakes", "In drawer 9, an unclaimed body moves its fingers. The traces of NEX you left in the cooling system were enough.", { end: ["Stop this waking", "You cut the circuit and wait for the fingers to go still. The subject watched it all."], study: ["Observe and measure", "Twenty minutes of exceptional data. The subject bangs on the glass for you to stop."], subject_calm: ["Let the subject hold its hand", "The subject holds the cold hand until it stops. He only lets go afterwards."] }],
      curious_intern: ["The curious junior doctor", "A junior doctor saw you leave the pharmacy with a bag. He asks casual-sounding questions in the canteen.", { friend: ["Buy him a coffee and a story", "A story about a preservation protocol. He is impressed, and a little jealous."], report: ["Report him for theft in your place", "He is suspended. Nobody will believe him any more."], ignore: ["Do nothing", "He keeps asking his questions."] }],
      badge_revoked: ["The revoked badge", "Your badge flashes red at the gate. Security has opened an internal inquiry.", { sorel_badge: ["Use Dr Sorel’s badge", "She left it with you “by mistake”. If she falls, she falls with you."], roof_route: ["Go via the roof from now on", "Longer, colder, more discreet."], forge: ["Forge a badge", "Some wiring, a printer and two hours’ work."] }],
      twin_song: ["The same song", "At three in the morning they sing together, softly, a choir song neither of them learned here.", { join: ["Listen to the end", "The song soothes them both. For a minute they are two teenagers on a coach."], record: ["Record it for analysis", "Their voices are synchronised to the millisecond. They stop when they see the microphone."], stop: ["Make them stop", "Someone might hear. They fall silent and turn their backs on each other."] }],
      twin_bed: ["A single bunk", "The second bunk has collapsed. Only one is left, and they are both staring at it.", { share: ["Let them share it", "They sleep pressed together, forehead to forehead. By morning their stitches have marked each other’s skin."], turns: ["Set up turns", "A fair rule, coldly applied. They count the nights."], reward: ["Give the bed to the more obedient", "The one on the floor watches you all night."] }],
      twin_mirror: ["The shared mirror", "Side by side at the steel plate, they compare their seams. One touches the other’s scar as if it were his own.", { explain: ["Tell them they came from the same accident", "They realise they may have known each other. They will not let go of each other’s hand."], separate: ["Separate them", "Each in his corner, each with his questions."], study: ["Note the differences", "The data is precious; they feel compared."] }],
      twin_violence: ["Imitating violence", "One punches the door. The other watches, then punches it too, exactly the same way.", { calm_both: ["Calm them together", "You speak slowly to both. One fist unclenches, then the other."], punish: ["Punish the first", "The second has learned the lesson. The first has learned something else."], sedate_both: ["Sedate them both", "Silence returns, chemically."] }],
      twin_quarrel: ["The quarrel", "One polished washer, a single object, and two hands that will not let go.", { second: ["Make a second one", "You make an identical washer. They compare, then swap."], judge: ["Rule in favour of one", "The object changes hands. So does the other’s look."], confiscate: ["Confiscate it", "Nobody gets it. At least they team up against you."] }],
      one_stabilizer: ["A single stabiliser", "Vasquez has cut off supplies. One dose of active NEX is left, and both subjects are deteriorating. They can both count.", { active: ["Give it to the one in your care", "He recovers. The other watches you inject the dose without a word."], split: ["Split the dose", "Half a measure for two. Nobody saved, nobody sacrificed."], harvest: ["Harvest one to repair the other", "You buy time for one by taking from the other."] }],
      night_noise: ["Noise in the stairwell", "Footsteps stop outside the basement door. The subject freezes and watches you.", { calm: ["Reassure them quietly", "A patient presence is worth more than an order."], hide: ["Kill everything and wait", "Silence protects the lab, but deepens their fear."], restrain: ["Strap them in, just in case", "Immediate safety damages the relationship."] }],
      memory_fragment: ["Memory fragment", "The subject traces the same shape over and over in the fogged glass. It is not a random gesture.", { listen: ["Encourage them to go on", "You let the memory surface without steering it."], record: ["Switch on every sensor", "The data is precious; the devices’ attention unsettles them."], erase: ["Cut the stimulus", "You choose stability over their identity."] }],
      power_drop: ["Power drop", "The neighbourhood grid flickers. The lab’s thermal regulation switches to critical mode.", { battery: ["Use the reserves", "You keep every system running."], manual: ["Manual regulation", "You work for hours by torchlight."], shutdown: ["Cut non-vital systems", "The lab turns cold and silent."] }],
      mirror: ["The reflection", "For the first time, the subject notices their reflection in a polished steel plate. They touch every junction of their face.", { truth: ["Explain what you did", "Simple words, no lies."], cover: ["Cover the reflection", "You avoid the crisis but put off the question."], object: ["Treat it as a test", "You note every reaction without answering."] }],
      door_test: ["Testing the door", "The subject puts a hand on the handle and waits. They do not pull yet. They look at you first.", { open: ["Open it yourself", "You show them the way out is not taboo."], command: ["Order them back", "They obey, but remember the boundary."], lock: ["Engage the locks", "The threat goes away; the wish to leave does not."] }],
      old_song: ["Recording found", "A personal archive holds a song the brain donor knew. The subject reacts from the first seconds.", { play: ["Listen to the end", "A recognisable emotion crosses their face."], sample: ["Use only an excerpt", "You get data without fully opening the memory."], store: ["Keep the archive", "You wait for a more stable moment."] }],
      neighbor: ["A neighbour insists", "The ground-floor neighbour asks why deliveries keep coming at night. She says she heard a hoarse voice.", { explain: ["Improvise a credible story", "Your cover holds, for now."], kind: ["Help her with a real problem", "Social trust draws her attention elsewhere."], threat: ["Brush her off curtly", "She leaves, but she does not forget."] }],
      fever: ["Inflammatory flare", "The junctions are heating up. The subject shivers and refuses contact.", { treat: ["Use a stabiliser", "The crisis recedes quickly."], clean: ["Deep clean", "Less effective, but possible with what you have."], wait: ["Watch without intervening", "You save resources and take a risk."] }],
      first_word: ["First word", "Between two breaths, the subject utters a clear sound. They repeat the name you gave them.", { answer: ["Answer with their name", "The word becomes a relationship, not just a test."], question: ["Ask who they were", "The question stirs memory and visible distress."], record: ["Repeat the exercise", "Performance improves; the human moment closes."] }],
      investigation: ["Administrative call", "An officer wants to check an anomaly in power consumption linked to the basement.", { pay: ["Have the file regularised", "A costly intervention clears several inconsistencies."], data: ["Falsify the readings", "Your skills are enough, but the digital trace remains."], deny: ["Refuse access", "You buy time and draw attention."] }],
      gift: ["A gift", "The subject sets down a small polished metal washer in front of you. They have kept it for days.", { accept: ["Accept and thank them", "They understand their intention was received."], study: ["Ask why", "They search for words, then point at your hand."], return: ["Give it back without a word", "They take the object back and walk away."] }],
      final_audit: ["The last night", "At dawn, a building inspection will make the lab untenable. The subject understands this is the last night here and waits for your decision.", { confess: ["Tell them the whole truth", "You lay out the donors, the protocol and the risks. They will decide knowing everything."], erase: ["Erase the protocol’s traces", "You sacrifice the data and some of their trust to loosen the administrative grip."], prepare: ["Prepare a shared exit", "You turn the crisis into a rehearsal and give them an active role."] }]
    }
  };

  // src/i18n.js
  var LOCALES = [{ id: "fr", label: "Français" }, { id: "en", label: "English (bêta)" }];
  var LOCALE_KEY = "lazarus-assembly-locale-v1";
  function readLocale(storage = globalThis.localStorage) {
    try {
      return storage?.getItem(LOCALE_KEY) === "en" ? "en" : "fr";
    } catch {
      return "fr";
    }
  }
  function writeLocale(locale, storage = globalThis.localStorage) {
    try {
      storage?.setItem(LOCALE_KEY, locale === "en" ? "en" : "fr");
      return true;
    } catch {
      return false;
    }
  }
  var set = (target, pairs) => {
    for (const [key3, value] of pairs) if (value) target[key3] = value;
  };
  function applyContentLocale(locale) {
    if (locale !== "en") return false;
    for (const d of DIFFICULTIES) {
      const t = EN.difficulties[d.id];
      if (t) set(d, [["title", t[0]], ["description", t[1]]]);
    }
    for (const s of SLOT_DEFS) {
      const t = EN.slots[s.id];
      if (t) set(s, [["label", t[0]], ["short", t[1]]]);
    }
    for (const [slot, list] of Object.entries(PART_BLUEPRINTS)) {
      const source = EN.parts[slot] || EN.parts[slot.replace("right", "left")] || [];
      list.forEach((part, index) => {
        const t = source[index];
        if (t) set(part, [["label", t[0]], ["trait", t[1]], ["description", t[2]]]);
      });
    }
    for (const s of SURGERY_STEPS) {
      const t = EN.surgery[s.id];
      if (t) set(s, [["title", t[0]], ["short", t[1]], ["description", t[2]]]);
    }
    for (const tab of TABS) if (EN.tabs[tab.id]) tab.label = EN.tabs[tab.id];
    for (const [key3, def] of Object.entries(INVENTORY_DEFS)) if (EN.inventory[key3]) def.label = EN.inventory[key3];
    for (const action of Object.values(ACTIONS).flat()) {
      const t = EN.actions[action.id];
      if (t) set(action, [["title", t[0]], ["description", t[1]]]);
    }
    for (const u of UPGRADES) {
      const t = EN.upgrades[u.id];
      if (t) set(u, [["title", t[0]], ["description", t[1]]]);
    }
    for (const m of MISSION_TEMPLATES) {
      const t = EN.missions[m.id];
      if (t) set(m, [["title", t[0]], ["district", t[1]], ["description", t[2]]]);
    }
    for (const a of APPROACHES) {
      const t = EN.approaches[a.id];
      if (t) set(a, [["title", t[0]], ["description", t[1]]]);
    }
    for (const [id, e] of Object.entries(ENDINGS)) {
      const t = EN.endings[id];
      if (t) set(e, [["title", t[0]], ["text", t[1]]]);
    }
    for (const s of TUTORIAL_STEPS) {
      const t = EN.tutorial[s.id];
      if (t) set(s, [["title", t[0]], ["text", t[1]]]);
    }
    for (const ev of RANDOM_EVENTS) {
      const t = EN.events[ev.id];
      if (!t) continue;
      set(ev, [["title", t[0]], ["body", t[1]]]);
      for (const c of ev.choices) {
        const ct = t[2]?.[c.id];
        if (ct) set(c, [["label", ct[0]], ["text", ct[1]]]);
      }
    }
    return true;
  }

  // src/boot-locale.js
  var ACTIVE_LOCALE = readLocale();
  applyContentLocale(ACTIVE_LOCALE);
  if (typeof document !== "undefined") document.documentElement.lang = ACTIVE_LOCALE;

  // src/interaction-fx.js
  function lockTrace(scores, total) {
    if (!scores.length) return "";
    const recent = scores.slice(-total).map((score) => Math.round(Math.min(100, Math.max(0, score))));
    const bars = Array.from({ length: total }, (_, index) => {
      const score = recent[index];
      if (score === void 0) return "<i></i>";
      const tone = score < 45 ? "weak" : score >= 80 ? "precise" : "stable";
      return `<i class="captured ${tone}" style="--measure:${score}%"></i>`;
    });
    return `<figure class="nex-trace"><figcaption>Derniers verrouillages</figcaption><div class="nex-trace-bars" aria-hidden="true">${bars.join("")}</div><strong>${recent.at(-1)}/100</strong></figure>`;
  }
  function excursionCues(previous, run, result) {
    if (!previous || !run || !result.ok || result.ended || result.scene) return [];
    const cues = [];
    if (run.noise > previous.noise || run.stats.noisy > previous.noisy) cues.push("noise");
    if (run.alert > previous.alert) cues.push("alert");
    if (result.search) cues.push("search");
    return cues;
  }
  function showExcursionCues(root, cues) {
    const targets = {
      noise: ".xmeter.noise",
      alert: ".xmeter.alert, .xmeter.danger",
      search: ".xt.player"
    };
    for (const cue of cues) root.querySelector(targets[cue])?.classList.add("cue-" + cue);
  }

  // src/module-art.js
  var slots = ["brain", "head", "torso", "heart", "lungs", "leftArm", "rightArm", "leftLeg", "rightLeg"];
  var directory = "assets/art/v5/modules";
  var assets = new Map(slots.map((slot) => [slot, {
    scan: directory + "/" + slot + "-scan.jpg",
    equipment: directory + "/" + slot + "-equipment.jpg"
  }]));
  var MODULE_ART_PATHS = Object.freeze([...assets.values()].flatMap((paths) => Object.values(paths)));
  function moduleArt(slot, view = "scan") {
    const pair = assets.get(slot);
    if (!pair || view !== "scan" && view !== "equipment") return "";
    return new URL("../" + pair[view], __LAZARUS_LOCAL_BASE__).href;
  }

  // src/l10n-dom.js
  var SKIP = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "INPUT", "TEXTAREA"]);
  var ATTRS = ["aria-label", "title", "placeholder", "alt"];
  var NUMBER = /-?\d+(?:[.,]\d+)?/g;
  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function normalizeSource(text, names = {}) {
    let out = String(text);
    const tokens2 = [];
    const entries = Object.entries(names).filter(([, v]) => v && String(v).length >= 2).sort((a, b) => String(b[1]).length - String(a[1]).length);
    for (const [token, value] of entries) out = out.replace(new RegExp(escapeRegExp(String(value)), "g"), "{" + token + "}");
    out = out.replace(NUMBER, (m) => {
      tokens2.push(m);
      return "{n}";
    });
    return { key: out, numbers: tokens2 };
  }
  var PATTERN_RULES = [
    [/^Profil (NEX-[ABC]) · Donneur ([A-Z]{2}-?\d+)$/, "Profile $1 · Donor $2"],
    [/^SUJET ([A-Z0-9-]+)$/, "SUBJECT $1"],
    [/^DONNEUR ([A-Z]{2}-?\d+)$/, "DONOR $1"]
  ];
  var COMPOSED_RULES = [
    [/^(.+) terminé\.$/, (x) => x + " complete."],
    [/^(.+) terminé · rendement (\d+)% aujourd’hui\.$/, (x) => x + " complete."],
    [/^(.+) installé\.$/, (x) => x + " installed."],
    [/^S’occuper de (.+)$/, (x) => "Look after " + x],
    [/^Donneur identifié : (.+)\.$/, (x) => "Donor identified: " + x + "."],
    [/^Identité : (.+)\.$/, (x) => "Identity: " + x + "."],
    [/^CAMPAGNE ACHEVÉE — (.+)\. Rejouez n’importe quel acte pour changer l’histoire\.$/, (x) => "CAMPAIGN COMPLETE — " + x + ". Replay any act to change the story."]
  ];
  function translateText(text, dict, names = {}, segmented = true) {
    const trimmed = text.trim();
    if (!trimmed || !/[A-Za-zÀ-ÿ]/.test(trimmed)) return null;
    for (const [pattern, replacement] of PATTERN_RULES) if (pattern.test(trimmed)) return text.replace(trimmed, trimmed.replace(pattern, replacement));
    for (const [pattern, build] of COMPOSED_RULES) {
      const m = trimmed.match(pattern);
      if (m) {
        const inner = translateText(m[1], dict, names) ?? m[1];
        return text.replace(trimmed, build(inner));
      }
    }
    if (trimmed.startsWith("· ")) {
      const rest = translateText(trimmed.slice(2), dict, names);
      if (rest != null) return text.replace(trimmed, "· " + rest.trim());
    }
    if (Object.hasOwn(dict, trimmed)) return text.replace(trimmed, dict[trimmed]);
    const { key: key3, numbers } = normalizeSource(trimmed, names);
    const target = dict[key3];
    if (target == null) return segmented ? translateSegmented(text, dict, names) : null;
    let index = 0;
    let result = target.replace(/\{n\}/g, () => numbers[index++] ?? "");
    for (const [token, value] of Object.entries(names)) result = result.split("{" + token + "}").join(String(value ?? ""));
    return text.replace(trimmed, result);
  }
  var SEPARATORS = [[" — ", " — "], [" : ", ": "], [" · ", " · "], [" ; ", "; "]];
  function lookup(piece, dict, names) {
    const exact = translateText(piece, dict, names, false);
    if (exact != null) return exact;
    const m = piece.match(/^(.*?)([.!?…]+)$/);
    if (m) {
      const core = translateText(m[1], dict, names, false);
      if (core != null) return core + m[2];
    }
    return null;
  }
  function translateSegmented(text, dict, names = {}) {
    const trimmed = text.trim();
    for (const [sep, target] of SEPARATORS) {
      if (!trimmed.includes(sep)) continue;
      const parts = trimmed.split(sep);
      const out = parts.map((part) => lookup(part, dict, names) ?? translateSegmented(part, dict, names));
      if (out.some((value, index) => value != null && value !== parts[index])) return text.replace(trimmed, out.map((value, index) => value ?? parts[index]).join(target));
    }
    if (trimmed.includes(", ")) {
      const parts = trimmed.split(", ");
      const out = parts.map((part) => lookup(part, dict, names));
      if (out.every((value) => value != null)) return text.replace(trimmed, out.join(", "));
    }
    const sentences = trimmed.split(/(?<=[.!?])\s+/);
    if (sentences.length > 1) {
      const out = sentences.map((part) => lookup(part, dict, names));
      if (out.some((value) => value != null)) return text.replace(trimmed, out.map((value, index) => value ?? sentences[index]).join(" "));
    }
    return null;
  }
  function translateTree(root, dict, names = {}, missing = null) {
    if (!root || !dict) return 0;
    let count = 0;
    const walker = root.ownerDocument.createTreeWalker(root, 4 | 1);
    let node = walker.currentNode;
    while (node) {
      if (node.nodeType === 1) {
        if (!SKIP.has(node.tagName)) for (const attr of ATTRS) {
          const value = node.getAttribute?.(attr);
          if (value) {
            const t = translateText(value, dict, names);
            if (t != null) {
              node.setAttribute(attr, t);
              count += 1;
            } else if (missing && /[A-Za-zÀ-ÿ]{3}/.test(value)) missing.add(normalizeSource(value.trim(), names).key);
          }
        }
      } else if (node.nodeType === 3 && !SKIP.has(node.parentNode?.tagName)) {
        const t = translateText(node.nodeValue, dict, names);
        if (t != null) {
          node.nodeValue = t;
          count += 1;
        } else if (missing && /[A-Za-zÀ-ÿ]{3}/.test(node.nodeValue)) missing.add(normalizeSource(node.nodeValue.trim(), names).key);
      }
      node = walker.nextNode();
    }
    return count;
  }

  // src/locales/en-ui.js
  var EN_UI = {
    "CHAMBRE FROIDE": "COLD ROOM",
    "Les deux sujets ouvrent les yeux en même temps. Chacun tourne la tête vers l’autre.": "Both subjects open their eyes at the same time. Each turns towards the other.",
    "Ils se sont reconnus. Pas vous.": "They recognised each other. Not you.",
    "Un passage dans le grillage.": "A gap in the wire fence.",
    "L’escalier de service sent l’eau stagnante.": "The service stairwell smells of stagnant water.",
    "Apparence du sujet": "Subject appearance",
    "Tenue du laboratoire": "Lab clothing",
    "Sweat à capuche": "Hoodie",
    "Manteau et écharpe": "Coat and scarf",
    "Tenue d’entretien avec chariot": "Cleaning uniform with cart",
    "(Lazarus, jour {n}) · {n} partie(s)": "(Lazarus, day {n}) · {n} run(s)",
    "// ASSEMBLY": "// ASSEMBLY",
    "ANATOMIE MODULAIRE": "MODULAR ANATOMY",
    "AUCUNE SAUVEGARDE": "NO SAVE",
    "Accentue les contours et les niveaux de gris.": "Sharpens outlines and grey levels.",
    "Acceptable": "Acceptable",
    "Acte I — Lazarus": "Act I — Lazarus",
    "Acte II — Les Jumeaux": "Act II — The Twins",
    "Acte III — La Morgue": "Act III — The Morgue",
    "Acte IV — La Ferme": "Act IV — The Farm",
    "Acte V — Le Caisson": "Act V — The Caisson",
    "Affiche quatre écrans d’aide lors d’une nouvelle partie.": "Shows four help screens when a new game starts.",
    "Agressivité": "Aggression",
    "Agressivité {n}": "Aggression {n}",
    "Ambiance du laboratoire": "Lab ambience",
    "Appel de Vasquez": "Call from Vasquez",
    "Après": "Afterwards",
    "Assemblage du sujet": "Subject assembly",
    "Assemblage en cours": "Assembly in progress",
    "Assemblage équilibré : {n}% de compatibilité.": "Balanced assembly: {n}% compatibility.",
    "Assembler": "Assemble",
    "Assembler, éveiller et protéger un premier revenant pendant quatorze jours.": "Assemble, awaken and protect a first revenant for fourteen days.",
    "Assemblez un revenant à partir de neuf modules, déclenchez son éveil, puis accompagnez quatorze jours de survie clandestine. Chaque choix façonne son corps, son intelligence et ce qu’il pense de vous.": "Assemble a revenant from nine modules, trigger its awakening, then see it through fourteen days of clandestine survival. Every choice shapes its body, its mind and what it thinks of you.",
    "Assistance appliquée : mesure sécurisée mais plafonnée.": "Assistance applied: safe reading, but capped.",
    "Assistance automatique": "Automatic assistance",
    "Assumer": "Own it",
    "Attachement": "Attachment",
    "Au bout d’une heure, il vient s’asseoir à deux mètres de vous.": "After an hour, he comes and sits two metres away from you.",
    "Au dernier accord, la main reste ouverte, paume vers le haut.": "On the last chord, the hand stays open, palm up.",
    "Au jour {n}, les fins disponibles dépendent de l’autonomie, du lien, des méthodes et de la santé du sujet.": "On day {n}, the available endings depend on the subject’s autonomy, bond, methods and health.",
    "Au lever du jour, le rythme cardiaque du sujet accélère sans effort, comme pour un départ.": "At daybreak, the subject’s heart rate rises effortlessly, as if for a race start.",
    "Au matin, la peau a glissé des os par plaques et l’odeur a traversé le plafond.": "By morning the skin has slid off the bones in sheets and the smell has seeped through the ceiling.",
    "Aucune mesure.": "No reading.",
    "Aucune sauvegarde locale disponible.": "No local save available.",
    "Augmente la taille des informations importantes.": "Enlarges the important information.",
    "Avant le corps entier, ORPHÉE exige une preuve.": "Before the whole body, ORPHÉE demands proof.",
    "BIO-SIGNAL SYNTHÉTIQUE": "SYNTHETIC BIO-SIGNAL",
    "Bloc cranio-facial": "Cranio-facial block",
    "Bloc respiratoire": "Respiratory block",
    "Bourdonnement continu généré dans le navigateur.": "Continuous hum generated in the browser.",
    "Brancher les capteurs": "Plug in the sensors",
    "Bras droit": "Right arm",
    "Bras gauche": "Left arm",
    "Budget engagé": "Committed budget",
    "CAM {n} // TABLE NEX": "CAM {n} // NEX TABLE",
    "CAMPAGNE // LES CINQ CORPS": "CAMPAIGN // THE FIVE BODIES",
    "CAMÉRA // HABITAT PRINCIPAL": "CAMERA // MAIN HABITAT",
    "CATALOGUE // ENCEPHALON": "CATALOGUE // ENCEPHALON",
    "CHU SAINT-AUBERT": "SAINT-AUBERT HOSPITAL",
    "CHU Saint-Aubert": "Saint-Aubert Hospital",
    "CIRCUIT STABLE": "STABLE CIRCUIT",
    "COLIS SANS EXPÉDITEUR": "PARCEL, NO SENDER",
    "Caractéristiques du jeu": "Game features",
    "Castor": "Castor",
    "Ce nom sera le premier mot stable du dossier et pourra devenir son premier repère d’identité.": "This name will be the file’s first stable word, and may become their first anchor of identity.",
    "Ce n’est qu’un échantillon. Il ne doit pas avoir de nom.": "It’s only a sample. It mustn’t have a name.",
    "Ce que vous allez créer apprendra de vous.": "What you are about to create will learn from you.",
    "Ce sera ton choix.": "It will be your choice.",
    "Ce sera à toi de décider.": "It will be up to you.",
    "Ce sont des souvenirs, rien de plus.": "They’re memories, nothing more.",
    "Ce sont les endroits où ton corps se soude. Je vais t’aider.": "Those are the places where your body is knitting together. I’ll help you.",
    "Celui qui dort par terre arrache ses agrafes une à une, toute la nuit, en vous fixant.": "The one sleeping on the floor pulls out his staples one by one, all night, staring at you.",
    "Celui qui dort par terre vous regarde toute la nuit.": "The one sleeping on the floor watches you all night.",
    "Chacun dans son coin, chacun avec ses questions.": "Each in his corner, each with his questions.",
    "Chacun dans son coin, chacun à palper ses cicatrices dans le noir.": "Each in his corner, each feeling his scars in the dark.",
    "Changer de morceau toutes les trente secondes": "Change tracks every thirty seconds",
    "Chant à deux": "Duet",
    "Chaque acte se joue en quatorze jours. Vos fins et votre héritage se transmettent d’un corps à l’autre.": "Each act is played over fourteen days. Your endings and your legacy pass from one body to the next.",
    "Chaque nuit, il chante, en laissant un silence à la place de l’autre voix.": "Every night he sings, leaving a silence where the other voice should be.",
    "Chercher qui était « R. »": "Find out who “R.” was",
    "Choisir un module": "Choose a module",
    "Choisissez avec soin : la compatibilité ne pardonne rien.": "Choose carefully: compatibility forgives nothing.",
    "Choisissez un encéphale, une tête, un tronc, deux organes et quatre membres. Prix, qualité, profil et symétrie déterminent la compatibilité.": "Choose a brain, a head, a trunk, two organs and four limbs. Price, quality, profile and symmetry determine compatibility.",
    "Choix : L’enterrer avec son alliance. Héritage : +{n} Éthique · +{n} Confiance.": "Choice: Bury it with its ring. Legacy: +{n} Ethics · +{n} Trust.",
    "Cinématiques": "Cinematics",
    "Clavier : Espace pour verrouiller · A pour l’assistance": "Keyboard: Space to lock · A for assistance",
    "Clinic ({n})": "Clinic ({n})",
    "Cliquez sur la zone éclairée du corps ou dans la liste.": "Click the lit area of the body or pick from the list.",
    "Cohérence globale": "Overall coherence",
    "Commande à Vasquez": "Order from Vasquez",
    "Commandes": "Controls",
    "Commencer": "Start",
    "Comment fonctionne le protocole ?": "How does the protocol work?",
    "Compatibilité": "Compatibility",
    "Compatibilité anatomique": "Anatomical compatibility",
    "Compatibilité {n} pour cent": "Compatibility {n} percent",
    "Complications": "Complications",
    "Compris": "Got it",
    "Confiance": "Trust",
    "Confidentialité": "Privacy",
    "Confirmer l’assemblage": "Confirm the assembly",
    "Confisquer": "Confiscate it",
    "Contenu réservé aux adultes : images alternatives avec ecchymoses et taches séchées, descriptions crues de chair cousue, de décomposition, de sang et de violence corporelle. Les règles et l’équilibrage restent identiques.": "Adults only: alternate artwork depicting bruising and dried stains, and graphic descriptions of stitched flesh, decay, blood and bodily violence. Rules and balance are unchanged.",
    "Contraste renforcé": "Enhanced contrast",
    "Couper la musique net": "Cut the music dead",
    "Coût": "Cost",
    "Crédits": "Credits",
    "Créer, éveiller, élever": "Create, awaken, raise",
    "Côte à côte devant l’acier, ils comparent leurs coutures : les mêmes éclats de verre sous la peau, aux mêmes endroits, venus du même pare-brise.": "Side by side at the steel, they compare their seams: the same shards of glass under the skin, in the same places, from the same windscreen.",
    "C’est une désignation de protocole.": "It’s a protocol designation.",
    "DERNIÈRE DÉCISION AVANT L’ÉVEIL": "LAST DECISION BEFORE THE AWAKENING",
    "DIALOGUE // GESTES": "DIALOGUE // GESTURES",
    "DOSSIER D’ORIENTATION": "ORIENTATION FILE",
    "DOSSIER {n}": "FILE {n}",
    "Dans le caisson de transport, il frappe encore contre la paroi.": "In the transport caisson, he is still banging against the wall.",
    "Dans le fourgon, il cherche votre visage parmi les uniformes.": "In the van, he searches for your face among the uniforms.",
    "Dans le fourgon, il saigne des poignets là où les menottes ont ouvert les sutures.": "In the van, his wrists bleed where the handcuffs have opened the sutures.",
    "Dans le noir, vous n’entendez plus que le goutte-à-goutte de la perfusion et le frottement de ses ongles sur l’acier.": "In the dark, all you can hear is the drip of the infusion and his nails scraping the steel.",
    "Dehors, on te ferait du mal.": "Outside, they would hurt you.",
    "Derniers verrouillages": "Final locks",
    "Dernière fin :": "Last ending:",
    "Des colis non réclamés, dont certains, réfrigérés, portent la mention « matériel biologique ».": "Unclaimed parcels, some of them refrigerated, marked “biological material”.",
    "Des dossiers de décès non réclamés. Chaque nom pourrait correspondre à une pièce de votre sujet.": "Files of unclaimed deaths. Every name could match a piece of your subject.",
    "Des nutriments en sacs, entre les plants automatisés. L’engrais organique a une odeur reconnaissable.": "Bagged nutrients between the automated beds. The organic fertiliser has a recognisable smell.",
    "Des pas s’arrêtent devant la porte. Le sujet se fige ; une suture du cou se tend et suinte un filet rosâtre le long de la clavicule pendant qu’il vous fixe sans cligner.": "Footsteps stop outside the door. The subject freezes; a neck suture pulls taut and oozes a pinkish trickle down the collarbone as he stares at you without blinking.",
    "Des pièces mécaniques pour les attelles et les broches, au milieu des carcasses rouillées et des chiens errants.": "Mechanical parts for splints and pins, among rusting carcasses and stray dogs.",
    "Deux aiguilles, deux corps qui s’affaissent dans leurs propres fluides.": "Two needles, two bodies slumping into their own fluids.",
    "Deux caissons, deux bordereaux, deux destinations.": "Two caissons, two dockets, two destinations.",
    "Deux corps, deux fois plus de vivres : une glacière livrée par coursier. Discret, mais pas invisible.": "Two bodies, twice the supplies: a cool box delivered by courier. Discreet, but not invisible.",
    "Deux revenants errent dans Varenne. La Cellule Hermès ouvre une enquête.": "Two revenants roam Varenne. Cellule Hermès opens an inquiry.",
    "Deux sujets issus du même accident, qui partagent les mêmes souvenirs. Débloqué après une fin de l’acte I.": "Two subjects from the same accident, sharing the same memories. Unlocked after any Act I ending.",
    "Deux sujets, une étude comparative complète. Asclépios paie le double, et les sépare dès la livraison.": "Two subjects, a complete comparative study. Asclépios pays double, and separates them on delivery.",
    "Deux tables NEX, côte à côte.": "Two NEX tables, side by side.",
    "Deux voix qui ne leur appartiennent pas, sur le même chant de chorale.": "Two voices that do not belong to them, on the same choir song.",
    "Disponible : {n} {n} CR": "Available: {n} {n} CR",
    "Diviser la dose": "Split the dose",
    "Donner le lit au plus obéissant": "Give the bed to the more obedient",
    "Donnez-lui un nom.": "Give them a name.",
    "Du câblage récupérable dans un poste désaffecté. Un squatteur électrocuté y pourrit depuis des semaines.": "Salvageable wiring in a disused substation. An electrocuted squatter has been rotting there for weeks.",
    "DÉSIGNATION DU SUJET": "SUBJECT DESIGNATION",
    "Déclencher l’éveil": "Trigger the awakening",
    "D’où viennent-ils, exactement ?": "Where exactly do they come from?",
    "EN DIRECT": "LIVE",
    "EN PRODUCTION": "IN PRODUCTION",
    "ENREGISTREMENT // {n} MARS {n} // PROJET LAZARE": "RECORDING // {n} MARCH {n} // PROJECT LAZARE",
    "ENREGISTREMENT ACTIF": "RECORDING ACTIVE",
    "Education ({n})": "Education ({n})",
    "Effacer les fantômes": "Erase the ghosts",
    "Effets sonores": "Sound effects",
    "Elle hoche la tête, pas tout à fait convaincue, et redescend.": "She nods, not entirely convinced, and goes back downstairs.",
    "Elle joue. Trois notes. Toujours les mêmes.": "It plays. Three notes. Always the same ones.",
    "Elle ne réagit qu’à une seule pièce. Vous notez le titre.": "It reacts to one piece only. You note the title.",
    "Elle restera dans le caisson, battant sa mesure. Le premier sujet l’entendra peut-être.": "It will stay in the caisson, beating time. The first subject may hear it.",
    "Elle vous serre la main. Derrière la porte, quelqu’un respire très doucement.": "She squeezes your hand. Behind the door, someone is breathing very softly.",
    "Encéphale": "Encephalon",
    "Engager cet assemblage ?": "Commit to this assembly?",
    "Enregistrer le rythme pour l’analyser.": "Record the rhythm for analysis.",
    "Enregistrer pour l’analyse": "Record it for analysis",
    "Enseignement mutuel": "Mutual teaching",
    "Entre deux respirations sifflantes, à travers des lèvres cousues de deux teintes différentes, il prononce un son clair : le nom que vous lui avez donné.": "Between two wheezing breaths, through lips stitched from two different skin tones, he utters a clear sound: the name you gave him.",
    "Entrez boire un thé… à l’étage, chez vous.": "Come and have a cup of tea… upstairs, at your place.",
    "Et une adresse : Sous-sol {n}.": "And an address: Basement {n}.",
    "FERME DELORME": "DELORME FARM",
    "Fatigue": "Fatigue",
    "Favorable": "Favourable",
    "Ferme Delorme": "Delorme Farm",
    "Fermer": "Close",
    "File ({n})": "File ({n})",
    "Fin — La Fugue à deux": "Ending — Flight for two",
    "Fin — Le Chœur": "Ending — The Choir",
    "Fin — Le Duo conditionné": "Ending — The conditioned pair",
    "Fin — Le Rapport": "Ending — The Report",
    "Fin — Le Survivant": "Ending — The Survivor",
    "Fin — Les Inséparables": "Ending — The Inseparables",
    "Force {n}": "Strength {n}",
    "Fragile": "Fragile",
    "Fragments": "Fragments",
    "Fraîcheur": "Freshness",
    "Fredonner avec lui.": "Hum along with him.",
    "GLACIÈRE N° {n}": "COOL BOX No. {n}",
    "Gestes": "Gestures",
    "Graine de simulation": "Simulation seed",
    "HABITAT // RELATION ET BESOINS": "HABITAT // RELATIONSHIP AND NEEDS",
    "Habitat ({n})": "Habitat ({n})",
    "Homéostasie favorable": "Favourable homeostasis",
    "Hydratation": "Hydration",
    "Héritage : +{n} Recherche · +{n} Empathie": "Legacy: +{n} Research · +{n} Empathy",
    "Héritage : +{n} Recherche · {n} Éthique": "Legacy: +{n} Research · {n} Ethics",
    "Héritage : +{n} Éthique · +{n} Confiance": "Legacy: +{n} Ethics · +{n} Trust",
    "Héritage de campagne : +{n} Éthique · +{n} Confiance.": "Campaign legacy: +{n} Ethics · +{n} Trust.",
    "IMPULSION // T+{n}:{n}": "PULSE // T+{n}:{n}",
    "IMPULSION ACCEPTÉE": "PULSE ACCEPTED",
    "INTERFACE NEURALE": "NEURAL INTERFACE",
    "Ignorer": "Skip",
    "Il a vu l’enveloppe. Il a compris avant vous.": "He has seen the envelope. He understood before you did.",
    "Il accepte. Il vous regarde préparer la seringue avec une confiance qui vous gêne.": "He accepts. He watches you prepare the syringe with a trust that unsettles you.",
    "Il apprend à lacer ses chaussures. Il apprend à rire.": "He learns to tie his shoelaces. He learns to laugh.",
    "Il appuie son front contre votre épaule. Il est froid, et il pleure sans larmes.": "He presses his forehead against your shoulder. He is cold, and he cries without tears.",
    "Il appuie sur une jonction de l’épaule et grimace, puis vous montre l’endroit.": "He presses a junction on his shoulder and winces, then shows you the spot.",
    "Il arrache un fil de suture desséché et le regarde, perplexe.": "He pulls out a dried suture thread and looks at it, puzzled.",
    "Il attend dans le noir, debout, immobile, depuis des heures.": "He waits in the dark, standing, motionless, for hours.",
    "Il attend une réponse qui ne vient pas, puis détourne les yeux.": "He waits for an answer that does not come, then looks away.",
    "Il attend votre décision. Cette fois, il pourrait ne pas obéir.": "He is waiting for your decision. This time, he might not obey.",
    "Il baisse les yeux. Vous avez gagné un sujet docile et perdu quelque chose.": "He lowers his eyes. You have gained a docile subject and lost something.",
    "Il brise une nuque sur un geste de votre main et attend l’ordre suivant, du sang jusqu’aux coudes, sans rien dans le regard. Vous avez fabriqué exactement ce que vous vouliez.": "He breaks a neck at a gesture of your hand and waits for the next order, blood up to the elbows, nothing in his eyes. You made exactly what you wanted.",
    "Il dessine une porte sur le sol poussiéreux, puis un chemin derrière.": "He draws a door on the dusty floor, then a path behind it.",
    "Il découvre son reflet dans l’acier poli : la mâchoire d’un autre, la paupière gauche d’une troisième personne, les points noirs qui courent du front au menton. Il tire sur un fil pour voir si cela s’enlève.": "He discovers his reflection in the polished steel: someone else’s jaw, a third person’s left eyelid, black stitches running from forehead to chin. He tugs at a thread to see if it comes off.",
    "Il dépose une rondelle métallique polie… et, à côté, un ongle soigneusement détaché de sa propre main, nettoyé, comme une offrande.": "He sets down a polished metal washer… and beside it, a fingernail carefully detached from his own hand, cleaned, like an offering.",
    "Il désigne votre main, puis la sienne, mutilée. Pour lui, c’est un échange.": "He points at your hand, then at his own, mutilated. To him, it is an exchange.",
    "Il efface la porte avec son pied.": "He rubs out the door with his foot.",
    "Il efface la porte et en dessine deux.": "He rubs out the door and draws two.",
    "Il est à toi. Seulement à toi.": "It’s yours. Only yours.",
    "Il ferme les yeux et bouge les doigts, comme s’il marchait dans la rue avec eux.": "He closes his eyes and moves his fingers, as if he were walking down the street with them.",
    "Il ferme les yeux, et pour la première fois s’endort sans sursauter.": "He closes his eyes and, for the first time, falls asleep without flinching.",
    "Il fixe le placard des mélanges nutritifs.": "He stares at the cupboard of nutrient blends.",
    "Il fixe le soupirail. Un rai de lumière orange traverse la poussière ; il tend la main pour l’attraper.": "He stares at the basement window. A shaft of orange light crosses the dust; he reaches out to catch it.",
    "Il fredonne avec une gorge qui n’est pas la sienne. Le son est rauque, mouillé, mais juste.": "He hums with a throat that is not his own. The sound is hoarse, wet, but in tune.",
    "Il garde la main levée vers la lumière jusqu’à ce qu’elle disparaisse.": "He keeps his hand raised towards the light until it fades.",
    "Il garde la seconde couchette intacte.": "He keeps the second bunk untouched.",
    "Il garde près de sa couchette une main de son jumeau, que vous n’avez pas eu le courage de lui retirer.": "He keeps one of his twin’s hands by his bunk; you never had the heart to take it from him.",
    "Il gratte la couture de son avant-bras jusqu’à l’ouvrir d’un centimètre, comme pour regarder qui est dessous.": "He scratches the seam on his forearm until it opens a centimetre, as if to see who is underneath.",
    "Il hoche la tête lentement. Il préfère la vérité à une promesse.": "He nods slowly. He prefers the truth to a promise.",
    "Il hoche la tête, grave. Il comprend le prix du dehors.": "He nods gravely. He understands the price of the outside.",
    "Il hoche la tête. C’est la réponse qu’il attendait.": "He nods. It is the answer he was waiting for.",
    "Il le répète à voix basse, en entier, comme on essaie un vêtement neuf.": "He repeats it under his breath, in full, the way you try on new clothes.",
    "Il ne comprend pas tout, mais il retient le ton.": "He does not understand everything, but he remembers the tone.",
    "Il ne marchera jamais au soleil sans col roulé ni gants. Il refait lui-même ses points, chaque soir, à côté de vous. Le sous-sol sent toujours le désinfectant et la chair, mais c’est chez lui.": "He will never walk in the sun without a polo neck and gloves. He redoes his own stitches every evening, next to you. The basement still smells of disinfectant and flesh, but it is home.",
    "Il ne prononce plus son nom de la journée.": "He does not say his name again all day.",
    "Il ne s’approche pas, mais il arrête de reculer.": "He does not come closer, but he stops backing away.",
    "Il note quelque chose et regarde longuement la poubelle, où dépasse un sac taché.": "He writes something down and stares at the bin for a long time, where a stained bag is poking out.",
    "Il n’insiste pas, mais il ne vous croit pas tout à fait.": "He does not insist, but he does not quite believe you.",
    "Il n’y a que toi.": "There is only you.",
    "Il observe ses mains, l’une après l’autre, comme deux inconnues.": "He studies his hands, one after the other, like two strangers.",
    "Il observe une mouche morte sur le rebord, la pousse du doigt, puis vous regarde.": "He looks at a dead fly on the ledge, nudges it with a finger, then looks at you.",
    "Il passe sa langue sur des lèvres craquelées.": "He runs his tongue over cracked lips.",
    "Il porte la main à sa bouche, puis à son ventre.": "He raises his hand to his mouth, then to his stomach.",
    "Il porte ses cicatrices comme on porte un nom. Le corps est un patchwork de morts, mais ce qui l’habite est quelqu’un de nouveau, et il vous regarde avec des yeux qui ont choisi de rester.": "He wears his scars the way you wear a name. The body is a patchwork of the dead, but what lives in it is someone new, and he looks at you with eyes that have chosen to stay.",
    "Il pose la main sur son cœur greffé et compte les battements.": "He places his hand on his grafted heart and counts the beats.",
    "Il pose sa paume à plat sur la vôtre. Elle est froide et ne tremble pas.": "He lays his palm flat against yours. It is cold and does not tremble.",
    "Il presse une couture et ferme les yeux.": "He presses on a seam and closes his eyes.",
    "Il range la mouche dans sa main fermée et ne la rouvre plus.": "He closes the fly inside his fist and never opens it again.",
    "Il range les lunettes dans votre poche, sans insister.": "He puts the glasses back in your pocket without insisting.",
    "Il rappelle deux fois. Vous ne décrochez pas.": "He calls back twice. You do not pick up.",
    "Il recule contre le mur quand vous passez près des sangles.": "He backs against the wall when you walk past the straps.",
    "Il recule dès que vous approchez. Ses épaules se lèvent et ses mains se ferment.": "He backs away as soon as you approach. His shoulders rise and his hands clench.",
    "Il recule. La poignée garde l’empreinte humide de sa paume.": "He steps back. The handle keeps the damp print of his palm.",
    "Il regarde son dessin longtemps, comme une carte.": "He looks at his drawing for a long time, like a map.",
    "Il regarde vos instruments, puis vous. Il imite votre geste de prise de notes.": "He looks at your instruments, then at you. He mimics the way you take notes.",
    "Il reprend les objets et presse l’ongle contre le bout de son doigt à vif, comme pour le remettre.": "He takes the objects back and presses the nail against his raw fingertip, as if to put it back.",
    "Il reste seul. Il continue de chanter, en laissant un silence là où l’autre voix devrait être.": "He is alone now. He keeps singing, leaving a silence where the other voice should be.",
    "Il revient à l’aube, du sang d’un autre jusqu’aux coudes, et attend l’ordre suivant.": "He comes back at dawn, someone else’s blood up to the elbows, and waits for the next order.",
    "Il ronge le bord de ses propres doigts jusqu’à ce que vous l’arrêtiez.": "He gnaws at the edges of his own fingers until you stop him.",
    "Il réfléchit longtemps. Puis : « Pas maintenant. Celui-là d’abord. »": "He thinks for a long time. Then: “Not now. That one first.”",
    "Il réfléchit, puis pose sa main recousue sur la vôtre. « Moi, vous ne m’avez pas tué. »": "He thinks, then lays his stitched hand on yours. “Me, you didn’t kill.”",
    "Il réfléchit. « Je leur dois au moins de m’en souvenir. »": "He thinks. “At the very least, I owe it to them to remember.”",
    "Il se balance d’avant en arrière, les mains sur les oreilles.": "He rocks back and forth, hands over his ears.",
    "Il se rallonge sans un geste de plus.": "He lies back down without another gesture.",
    "Il se recroqueville et se balance doucement.": "He curls up and rocks gently.",
    "Il se retourne une seule fois au coin de la rue.": "He turns round only once, at the street corner.",
    "Il se rétablit. L’autre gratte la nécrose de son flanc en vous regardant injecter.": "He recovers. The other scratches at the necrosis on his flank, watching you inject.",
    "Il se rétablit. L’autre vous regarde injecter la dose sans un mot.": "He recovers. The other watches you inject the dose without a word.",
    "Il serre les dents. Il ne vous montrera plus ses douleurs.": "He clenches his teeth. He will never show you his pain again.",
    "Il sourit. Vous savez que vous devrez un jour corriger ce mensonge.": "He smiles. You know that one day you will have to correct this lie.",
    "Il suit une mouche du regard, fasciné.": "He follows a fly with his eyes, fascinated.",
    "Il suit votre main des yeux. Quand vous parlez, il incline la tête, comme pour isoler votre voix du bourdonnement.": "He follows your hand with his eyes. When you speak, he tilts his head, as if to separate your voice from the hum.",
    "Il s’arrête dès qu’il voit le micro.": "He stops as soon as he sees the microphone.",
    "Il s’éloigne du soupirail et n’y retourne plus.": "He moves away from the basement window and never goes back.",
    "Il tapote un rythme régulier sur le bord de la couchette, toujours le même.": "He taps a steady rhythm on the edge of the bunk, always the same one.",
    "Il tend la main vers votre visage ; un fil de suture pend de son poignet et laisse une trace humide sur votre joue.": "He reaches towards your face; a suture thread hangs from his wrist and leaves a damp trail on your cheek.",
    "Il touche successivement son bras, sa jambe, son visage, puis compte sur ses doigts.": "He touches his arm, his leg, his face in turn, then counts on his fingers.",
    "Il trace la même forme sur la vitre embuée avec un doigt dont l’ongle s’est décollé à moitié. La marque laisse une traînée brunâtre qu’il ne remarque pas.": "He traces the same shape on the fogged glass with a finger whose nail has half come away. It leaves a brownish smear he does not notice.",
    "Il vous laisse examiner l’épaule sans se raidir.": "He lets you examine the shoulder without stiffening.",
    "Il vous regarde longtemps, puis retourne compter ses doigts.": "He looks at you for a long time, then goes back to counting his fingers.",
    "Il vous suit des yeux, détendu, et tapote la place à côté de lui.": "He follows you with his eyes, relaxed, and pats the space beside him.",
    "Il vous tend vos propres lunettes, oubliées, et attend.": "He hands you your own glasses, forgotten, and waits.",
    "Ils attendent, debout, parfaitement symétriques.": "They wait, standing, perfectly symmetrical.",
    "Ils brisent les doigts d’un intrus en miroir, chacun une main, à la même seconde, puis attendent l’ordre suivant.": "They break an intruder’s fingers in mirror image, one hand each, at the same second, then wait for the next order.",
    "Ils chantent avec des gorges qui suintent, et vous changez leurs pansements entre deux couplets.": "They sing through oozing throats, and you change their dressings between verses.",
    "Ils chantent chaque soir, et vous finissez par chanter avec eux. Sœur Agathe aurait reconnu l’air.": "They sing every evening, and in the end you sing with them. Sister Agathe would have known the tune.",
    "Ils comprennent qu’ils se sont connus. L’un retire un éclat de verre de sa joue et le pose dans la main de l’autre.": "They realise they knew each other. One pulls a shard of glass from his cheek and places it in the other’s hand.",
    "Ils comprennent qu’ils se sont peut-être connus. Ils ne se lâchent plus la main.": "They realise they may have known each other. They will not let go of each other’s hand.",
    "Ils dorment dos à dos, chacun réglant sa respiration sur l’autre.": "They sleep back to back, each matching his breathing to the other’s.",
    "Ils dorment serrés, front contre front ; au matin, leurs sutures ont collé à la peau de l’autre et se déchirent quand ils se séparent.": "They sleep pressed together, forehead to forehead; by morning their sutures have stuck to each other’s skin and tear when they separate.",
    "Ils dorment serrés, front contre front. Le matin, leurs coutures ont laissé des marques sur la peau de l’autre.": "They sleep pressed together, forehead to forehead. By morning their stitches have marked each other’s skin.",
    "Ils ne s’éloignent jamais de plus de quelques pas. Deux corps, une seule histoire : celle d’un car, d’un chant et de vous.": "They never stray more than a few steps apart. Two bodies, one story: a coach, a song and you.",
    "Ils nettoient ensemble leurs jonctions sous votre contrôle.": "They clean each other’s junctions under your supervision.",
    "Ils obéissent en miroir, au même geste, à la même seconde. ORPHÉE est enthousiaste. Vous ne dormez plus.": "They obey in mirror image, the same gesture at the same second. ORPHÉE is delighted. You no longer sleep.",
    "Ils partent par le soupirail. Une traînée de deux mains sanglantes sur le rebord : l’une a forcé le grillage pour l’autre.": "They leave through the basement window. Two bloody handprints on the ledge: one forced the mesh open for the other.",
    "Ils se liguent contre vous. L’un crache une salive rose à vos pieds.": "They team up against you. One spits pink saliva at your feet.",
    "Ils se reconnaîtront avant de vous reconnaître.": "They will recognise each other before they recognise you.",
    "Ils se recousent mutuellement chaque soir, chacun avec le fil de l’autre. Leurs cicatrices finissent par se ressembler.": "Every evening they stitch each other up, each with the other’s thread. Their scars end up looking alike.",
    "Ils se regardent dans la plaque d’acier, côte à côte, et comparent leurs coutures. L’un touche la cicatrice de l’autre comme si c’était la sienne.": "They look at each other in the steel plate, side by side, and compare their seams. One touches the other’s scar as if it were his own.",
    "Ils se taisent. L’un gratte sa couture du cou jusqu’au sang, dos à l’autre.": "They fall silent. One scratches his neck seam until it bleeds, his back to the other.",
    "Ils vous trouvent. Ils ne vous quittent plus.": "They find you. They never let you go.",
    "Imitation de la violence": "Imitating violence",
    "Indice composite {n}": "Composite index {n}",
    "Initialiser le protocole": "Initialise the protocol",
    "Instaurer des tours": "Set up turns",
    "Intensité de la campagne": "Campaign intensity",
    "Introduction": "Introduction",
    "Intégrité": "Integrity",
    "JOUER LE PROLOGUE": "PLAY THE PROLOGUE",
    "JOUR {n} // {n}:{n}": "DAY {n} // {n}:{n}",
    "JOURNAL TÉLÉVISÉ // MUET": "TV NEWS // MUTED",
    "Jambe droite": "Right leg",
    "Jambe gauche": "Left leg",
    "Je dois te surveiller. C’est mon travail.": "I have to watch you. It’s my job.",
    "Je fais des recherches. Rien de dangereux.": "I’m doing research. Nothing dangerous.",
    "Je ne peux pas tout promettre.": "I can’t promise everything.",
    "Je ne sais pas. Personne ne sait.": "I don’t know. Nobody knows.",
    "Je peux t’endormir quand ça arrive.": "I can put you to sleep when it happens.",
    "Je reste. Tu n’es pas seul.": "I’m staying. You’re not alone.",
    "Je suis désolé. Bonne nuit.": "I’m sorry. Good night.",
    "Je te demande pardon.": "I’m asking you to forgive me.",
    "Je te réparerai toujours.": "I will always repair you.",
    "Je vous préviendrai. Promis.": "I’ll let you know. I promise.",
    "J’achète quand même.": "I’ll buy anyway.",
    "J’achète. {n} crédits.": "I’ll buy. {n} credits.",
    "J’étais chirurgien. J’ai tué un patient par erreur.": "I was a surgeon. I killed a patient by mistake.",
    "Keep the subject stable until day {n}. The ending depends on their health, their autonomy and your choices.": "Keep the subject stable until day {n}. The ending depends on their health, their autonomy and your choices.",
    "LABORATOIRE LAZARE": "LAZARE LABORATORY",
    "LAZARUS // ASSEMBLY": "LAZARUS // ASSEMBLY",
    "LAZARUS // ASSEMBLY est une simulation narrative solo. Elle ne cherche pas à enseigner une procédure réelle.": "LAZARUS // ASSEMBLY is a single-player narrative simulation. It does not attempt to teach any real procedure.",
    "La Cellule Hermès ouvre un dossier à votre nom. La pression administrative de départ augmentera.": "Cellule Hermès opens a file in your name. Starting administrative pressure will increase.",
    "La Main": "The Hand",
    "La chanson démarre. Le visage cousu se crispe, et des larmes troubles, teintées de NEX, coulent d’un œil qui appartenait à quelqu’un qui aimait cet air.": "The song starts. The stitched face tightens, and cloudy, NEX-tinged tears run from an eye that belonged to someone who loved this tune.",
    "La cicatrice chirurgicale du genou, celle qui l’a brisée, croise maintenant votre propre suture en une croix boursouflée.": "The surgical scar on the knee, the one that broke her, now crosses your own suture in a swollen cross.",
    "La correctrice": "The proofreader",
    "La coureuse": "The runner",
    "La danseuse": "The dancer",
    "La dernière nuit": "The last night",
    "La disséquer pour comprendre": "Dissect it to understand",
    "La donner à celui que vous soignez": "Give it to the one in your care",
    "La douleur": "Pain",
    "La garder en stase": "Keep it in stasis",
    "La jambe droite tressaille au bruit des sirènes, prête à courir.": "The right leg twitches at the sound of sirens, ready to run.",
    "La main gauche du sujet démonte et remonte les petits mécanismes avec une précision qu’il ne comprend pas.": "The subject’s left hand takes small mechanisms apart and puts them back together with a precision he does not understand.",
    "La main se débat une minute, puis s’immobilise. Le rythme reprend, plus faible.": "The hand struggles for a minute, then goes still. The rhythm resumes, fainter.",
    "La main tapote le plateau d’acier : trois notes, une pause, trois notes. Le rythme ne change pas quand vous approchez.": "The hand taps on the steel tray: three notes, a pause, three notes. The rhythm does not change when you come closer.",
    "La main tapote le plateau d’acier ; à chaque note, un peu de liquide rosé perle à la coupe du poignet.": "The hand taps on the steel tray; with each note, a little pinkish fluid beads at the cut of the wrist.",
    "La mort": "Death",
    "La musique": "Music",
    "La peau du bras, plus vieille de cinquante ans que le reste, se fripe et se déchire au moindre frottement des sangles.": "The skin of the arm, fifty years older than the rest, wrinkles and tears at the slightest rub of the straps.",
    "La peur": "Fear",
    "La porte cède sous un coup qui disloque l’épaule qui le porte. Une traînée sombre mène à la rue. Les journaux du lendemain parlent d’un agresseur « défiguré ».": "The door gives way under a blow that dislocates the shoulder behind it. A dark trail leads to the street. The next day’s papers talk about a “disfigured” attacker.",
    "La procédure NEX est une mécanique de science-fiction abstraite, sans correspondance médicale réelle.": "The NEX procedure is an abstract science-fiction mechanic with no real medical equivalent.",
    "La querelle": "The quarrel",
    "La sangler au plateau": "Strap it to the tray",
    "La seconde couchette s’est effondrée sous le poids d’un corps lourd de NEX. Il n’en reste qu’une, tachée de leurs deux suintements.": "The second bunk has collapsed under the weight of a NEX-heavy body. Only one is left, stained with both their seepage.",
    "La seconde couchette s’est effondrée. Il n’en reste qu’une, et ils la fixent tous les deux.": "The second bunk has collapsed. Only one is left, and they are both staring at it.",
    "La synchronie de leurs voix est parfaite à la milliseconde. Ils s’arrêtent en voyant le micro.": "Their voices are synchronised to the millisecond. They stop when they see the microphone.",
    "La synchronie est parfaite. L’un tousse une glaire sombre sur le micro, puis se tait.": "Perfect synchrony. One coughs dark phlegm onto the microphone, then falls silent.",
    "La séparation se fait à la scie, sur la table où ils sont nés. Le rapport précise : « réaction de détresse bilatérale ».": "The separation is done with a saw, on the table where they were born. The report states: “bilateral distress response”.",
    "La vidéo de la dissection, jointe au rapport, dure quarante minutes. Il est conscient pendant trente.": "The dissection video attached to the report runs for forty minutes. He is conscious for thirty.",
    "La ville avale sa silhouette en trois rues.": "The city swallows his silhouette within three streets.",
    "La ville dort mal.": "The city sleeps badly.",
    "La voisine parle de livraisons nocturnes, d’une voix rauque, et d’une odeur de viande dans la cage d’escalier. Elle regarde vos ongles, encore cernés de brun.": "The neighbour talks about night deliveries, a hoarse voice, and a smell of meat in the stairwell. She looks at your fingernails, still rimmed with brown.",
    "Laboratoire LAZARE": "LAZARE laboratory",
    "Laboratoire de {lab}": "{lab} laboratory",
    "Laisser jouer jusqu’au bout": "Let it play to the end",
    "Langue": "Language",
    "Langue / Language": "Langue / Language",
    "Lazarus restera à vos côtés et pourra aider aux soins de l’acte II.": "Lazarus will stay by your side and can help with care in Act II.",
    "Lazarus reviendra comme allié à l’acte III. Mme Ferrand apprend peut-être la vérité.": "Lazarus will return as an ally in Act III. Mrs Ferrand may learn the truth.",
    "Le NEX chasse les caillots hors des jonctions, en filets sombres sur l’acier.": "The NEX drives the clots out of the junctions, in dark threads across the steel.",
    "Le NEX pousse le sang coagulé hors des vaisseaux greffés ; il déborde des jonctions en caillots sombres.": "The NEX pushes coagulated blood out of the grafted vessels; it spills from the junctions in dark clots.",
    "Le NEX remplit les veines greffées. Rien.": "The NEX fills the grafted veins. Nothing.",
    "Le boxeur": "The boxer",
    "Le chant les apaise tous les deux. Pendant une minute, ce sont deux lycéens dans un car.": "The song soothes them both. For a minute they are two teenagers on a coach.",
    "Le chant les apaise. Pendant une minute, ce sont deux lycéens dans un car, avant le verre et la tôle.": "The song soothes them. For a minute they are two teenagers on a coach, before the glass and the metal.",
    "Le chant traverse le plafond. La voisine du dessus ne se plaint plus : elle écoute.": "The singing rises through the ceiling. The upstairs neighbour no longer complains: she listens.",
    "Le chanteur": "The singer",
    "Le compresseur démarre. L’air sent le formol et la poussière chaude.": "The compressor starts. The air smells of formalin and warm dust.",
    "Le compresseur démarre. L’air sent le formol, le sang vieux et la chair froide.": "The compressor starts. The air smells of formalin, old blood and cold flesh.",
    "Le contenu de jeu est traduit ; l’interface anglaise est en cours (bêta). Rechargement automatique.": "Game content is translated; the English interface is in progress (beta). The page reloads automatically.",
    "Le crâne ouvert laisse voir l’encéphale du donneur, gris et humide, que les filaments raccordent à la moelle.": "The open skull reveals the donor’s brain, grey and wet, wired to the spinal cord by filaments.",
    "Le cœur d’un inconnu frappe une fois, deux fois, puis trouve son rythme.": "A stranger’s heart beats once, twice, then finds its rhythm.",
    "Le cœur est le seul organe intact ; le reste du corps avait été traîné sur quarante mètres.": "The heart is the only intact organ; the rest of the body had been dragged forty metres.",
    "Le cœur greffé se contracte, s’arrête, puis repart dans un spasme qui arque tout le corps sur la table.": "The grafted heart contracts, stops, then restarts in a spasm that arches the whole body on the table.",
    "Le dehors": "Outside",
    "Le docker": "The docker",
    "Le dossier ORPHÉE": "The ORPHÉE file",
    "Le dossier mentionne une mâchoire fracturée par une portière. Les points sous le menton s’ouvrent quand le sujet tente ce sourire.": "The file mentions a jaw broken by a car door. The stitches under the chin open when the subject attempts that smile.",
    "Le fluide NEX, les greffes, la réanimation et leurs instruments sont volontairement abstraits et impossibles à reproduire.": "The NEX fluid, the grafts, the reanimation and their instruments are deliberately abstract and impossible to reproduce.",
    "Le froid gagne. Au matin, les doigts de sa main gauche ont viré au violet et la peau du dos se marbre.": "The cold sets in. By morning the fingers of his left hand have turned purple and the skin of his back is mottled.",
    "Le fugitif": "The fugitive",
    "Le miroir partagé": "The shared mirror",
    "Le monde ne saura jamais. C’est le prix, et c’est le cadeau.": "The world will never know. That is the price, and that is the gift.",
    "Le même chant": "The same song",
    "Le poing droit se serre tout seul quand quelqu’un élève la voix.": "The right fist clenches by itself when someone raises their voice.",
    "Le premier saigne encore quand vous le sanglez. Le second apprend la leçon.": "The first is still bleeding when you strap him down. The second learns the lesson.",
    "Le protocole circule. Asclépios a une avance et vous doit une faveur.": "The protocol is circulating. Asclépios has a head start and owes you a favour.",
    "Le protocole de réplication circule. Asclépios a de l’avance.": "The replication protocol is circulating. Asclépios has a head start.",
    "Le protocole est vendu avec les échantillons. Le dernier prélèvement se fait à vif. Il comprend, au moment où la scie entame le crâne, qu’il n’était qu’une étape.": "The protocol is sold along with the samples. The last harvest is done while he is conscious. As the saw bites into his skull, he understands he was only a step.",
    "Le rythme correspond à une mélodie : un réflexe moteur appris pendant des années.": "The rhythm matches a melody: a motor reflex learned over years.",
    "Le réseau vacille. Sans régulation, l’odeur douceâtre des tissus en souffrance remplit le sous-sol en moins d’une heure.": "The grid flickers. Without regulation, the sickly-sweet smell of suffering tissue fills the basement in under an hour.",
    "Le second a compris la leçon. Le premier a compris autre chose.": "The second has learned the lesson. The first has learned something else.",
    "Le silence revient, chimique.": "Silence returns, chemically.",
    "Le soupirail est ouvert, le grillage plié vers l’extérieur.": "The basement window is open, the mesh bent outwards.",
    "Le sous-sol devient une maison : des livres, une plante, deux tasses.": "The basement becomes a home: books, a plant, two mugs.",
    "Le stabilisant agit en quelques minutes : l’œdème se résorbe, le suintement se tarit.": "The stabiliser works within minutes: the swelling subsides, the seepage dries up.",
    "Le sujet aligne les objets au millimètre et corrige les étiquettes mal orthographiées du laboratoire.": "The subject lines objects up to the millimetre and corrects the lab’s misspelt labels.",
    "Le sujet fredonne des intervalles justes sur une respiration rauque et sifflante.": "The subject hums in-tune intervals on a hoarse, wheezing breath.",
    "Le sujet se cambre pour soulever des poids imaginaires et grimace aux mêmes endroits du dos.": "The subject arches his back to lift imaginary weights and winces at the same spots.",
    "Le sujet se met sur la pointe du pied gauche quand il croit que personne ne regarde.": "The subject goes up on the toes of his left foot when he thinks nobody is watching.",
    "Le sujet sourit d’une manière qui ne lui appartient pas, puis se couvre la bouche, gêné.": "The subject smiles in a way that is not his own, then covers his mouth, embarrassed.",
    "Le survivant vous suivra à l’acte III, ou vous en voudra.": "The survivor will follow you into Act III, or hold it against you.",
    "Le virement arrive à {n} h {n}.": "The transfer arrives at {n}:{n}.",
    "Le visage prêté": "The borrowed face",
    "Lecture comportementale": "Behaviour reading",
    "Les actes biologiques montrés sont abstraits, fictifs et non reproductibles. Le jeu traite surtout de responsabilité, de santé et de relation.": "The biological acts shown are abstract, fictional and impossible to reproduce. The game is mostly about responsibility, health and relationships.",
    "Les agents vomissent dans la cage d’escalier en découvrant les bacs.": "The officers vomit in the stairwell when they find the tubs.",
    "Les autorités enfoncent la porte. Ils trouvent les bacs, les sacs, les membres refusés étiquetés. Le sujet est sanglé, les mains encore rouges, et devient la pièce à conviction principale.": "The authorities break the door down. They find the tubs, the bags, the rejected limbs with their labels. The subject is strapped down, hands still red, and becomes the main exhibit.",
    "Les autres": "The others",
    "Les besoins continuent d’évoluer.": "Needs keep changing.",
    "Les calmer ensemble": "Calm them together",
    "Les cicatrices sont rouges et gonflées. Un léger suintement rosé tache les bandages chaque matin.": "The scars are red and swollen. A faint pinkish seepage stains the bandages every morning.",
    "Les coutures cèdent l’une après l’autre. La peau se détache par plaques, le NEX noircit dans les veines greffées, et ce qui reste sur la table n’est plus qu’un assemblage de morts qui se défait.": "The seams give way one after another. The skin comes off in sheets, the NEX blackens in the grafted veins, and what is left on the table is only an assembly of the dead coming apart.",
    "Les coutures sont sèches et propres ; seules les différences de teinte entre donneurs trahissent l’assemblage.": "The seams are dry and clean; only the differences in skin tone between donors betray the assembly.",
    "Les deux frappent contre la paroi au même rythme.": "Both bang against the wall in the same rhythm.",
    "Les doigts se crispent et grattent l’acier.": "The fingers tense and scrape the steel.",
    "Les doigts se referment sur le drap.": "The fingers close on the sheet.",
    "Les doigts se referment sur le vôtre, sans serrer.": "The fingers close around yours, without squeezing.",
    "Les doigts se replient un par un, comme sur un clavier.": "The fingers fold one by one, as if on a keyboard.",
    "Les données sont précieuses ; ils se sentent comparés.": "The data is precious; they feel compared.",
    "Les dossiers brûlent. Chaque fois qu’un geste étranger revient, vous claquez des doigts jusqu’à ce qu’il se fige. Les gestes disparaissent ; quelque chose d’autre aussi.": "The files burn. Every time a stranger’s gesture returns, you snap your fingers until he freezes. The gestures disappear; so does something else.",
    "Les faire taire": "Make them stop",
    "Les gestes ordinaires modifient autant le sujet que les interventions techniques.": "Ordinary gestures change the subject as much as technical interventions.",
    "Les gyrophares éclairent le soupirail en bleu.": "The flashing lights turn the basement window blue.",
    "Les jonctions chauffent et gonflent. Un liquide jaunâtre perle le long de la couture de l’épaule, et la chair autour vire au rouge sombre. Il tremble et vous repousse.": "The junctions heat up and swell. A yellowish fluid beads along the shoulder seam, and the flesh around it turns dark red. He shivers and pushes you away.",
    "Les jonctions des deux sujets suintent ; la chair du flanc de l’un a commencé à noircir et l’odeur emplit le sous-sol. Il reste une dose.": "Both subjects’ junctions are oozing; the flesh on one’s flank has started to blacken and the smell fills the basement. One dose is left.",
    "Les jonctions se décollent, la chair noircit autour des points et l’odeur de putréfaction ne quitte plus la pièce. Des fragments de peau restent sur les draps.": "The junctions come apart, the flesh blackens around the stitches and the smell of putrefaction never leaves the room. Scraps of skin stay on the sheets.",
    "Les jumeaux pourront rejoindre les Revenants libres à l’acte III.": "The twins may join the Free Revenants in Act III.",
    "Les laisser la partager": "Let them share it",
    "Les neuf modules doivent être sélectionnés.": "All nine modules must be selected.",
    "Les neuf modules seront achetés et scellés. Le catalogue ne sera plus accessible pendant ce protocole.": "The nine modules will be bought and sealed. The catalogue will no longer be available during this protocol.",
    "Les options d’accessibilité sont appliquées immédiatement.": "Accessibility options apply immediately.",
    "Les orteils étaient noirs de gelure : vous en avez amputé deux avant la greffe. Le sujet compte encore jusqu’à cinq en les touchant.": "The toes were black with frostbite: you amputated two before the graft. The subject still counts to five when touching them.",
    "Les os des membres sont alignés et broches sur le tronc ; le craquement des articulations remplit le sous-sol.": "The limb bones are aligned and pinned to the trunk; the cracking of joints fills the basement.",
    "Les paupières s’ouvrent sur des yeux qui n’ont pas la même couleur.": "The eyelids open on eyes that are not the same colour.",
    "Les phalanges sont soudées par d’anciennes fractures ; l’ongle du majeur a été arraché pendant le dernier combat et n’a jamais repoussé.": "The knuckles are fused by old fractures; the middle fingernail was torn out in the last fight and never grew back.",
    "Les points tiennent. La peau reste grise et froide, mais les bords des greffes se soudent lentement.": "The stitches hold. The skin stays grey and cold, but the edges of the grafts are slowly knitting.",
    "Les poumons gardent la suie de trente ans de tabac ; le sujet tousse parfois une glaire noire qu’il regarde avec curiosité.": "The lungs still hold the soot of thirty years of smoking; the subject sometimes coughs up black phlegm and looks at it with curiosity.",
    "Les ressources viennent de sorties en ville. Plus elles sont directes, plus la suspicion et le danger augmentent.": "Resources come from outings in the city. The more direct they are, the more suspicion and danger rise.",
    "Les réserves d’une annexe fermée : antiseptiques, sutures, et un frigo de poches qui n’ont pas toutes été détruites.": "The stock of a closed annex: antiseptics, sutures, and a fridge of bags that were not all destroyed.",
    "Les réserves sont stables : choisissez une mission et une approche adaptées au profil du sujet.": "Reserves are stable: choose a mission and an approach suited to the subject’s profile.",
    "Les réserves tiennent. L’odeur reflue, la peau garde sa teinte gris-olive.": "The reserves hold. The smell recedes; the skin keeps its grey-olive tone.",
    "Les sangles mordent les jonctions fraîches. Une couture du poignet lâche en partie ; il ne crie pas, il retient.": "The straps bite into the fresh junctions. A wrist seam partly gives way; he does not cry out, he holds it in.",
    "Les séparer": "Separate them",
    "Les tendons se contractent sous la peau grise ; les doigts se replient un par un, comme sur un clavier.": "The tendons contract under the grey skin; the fingers fold one by one, as if on a keyboard.",
    "Les verrous claquent. Il frappe la porte une fois, si fort que deux phalanges se déboîtent sous la peau.": "The locks slam. He hits the door once, so hard that two knuckles dislocate under the skin.",
    "Les écouter jusqu’au bout": "Listen to the end",
    "Les électrodes collées au cuir chevelu recousu grésillent. Il gratte la peau jusqu’au sang pour les arracher.": "The electrodes stuck to the stitched scalp crackle. He scratches the skin bloody to tear them off.",
    "Leur dire qu’ils viennent du même accident": "Tell them they came from the same accident",
    "Lui décrire la rue, les gens, la ville.": "Describe the street, the people, the city to him.",
    "L’aiguille courbe traverse deux peaux d’âges différents ; chaque point resserre une frontière entre deux morts.": "The curved needle passes through two skins of different ages; each stitch tightens a border between two of the dead.",
    "L’alliance est gravée : « Pour R., toujours ». La main se dégrade déjà : sans corps, le NEX ne tiendra pas une semaine.": "The ring is engraved: “For R., always”. The hand is already deteriorating: without a body, the NEX will not last a week.",
    "L’alliance est gravée : « Pour R., toujours ». La peau du dos de la main se marbre de vert et l’odeur commence à monter.": "The ring is engraved: “For R., always”. The back of the hand is mottling green and the smell is starting to rise.",
    "L’archive retourne au tiroir. Il fixe le tiroir pendant une heure.": "The archive goes back in the drawer. He stares at the drawer for an hour.",
    "L’enterrer avec son alliance": "Bury it with its ring",
    "L’horlogère": "The watchmaker",
    "L’incinérateur tourne jusqu’au matin. L’odeur de graisse brûlée imprègne vos vêtements et ses narines greffées.": "The incinerator runs until morning. The smell of burnt fat soaks into your clothes and his grafted nostrils.",
    "L’objet change de main. Le regard de l’autre aussi.": "The object changes hands. So does the other’s look.",
    "L’objet change de main. L’autre se mord l’intérieur de la joue jusqu’au sang.": "The object changes hands. The other bites the inside of his cheek until it bleeds.",
    "L’un frappe la porte du poing. L’autre le regarde, puis frappe à son tour, exactement de la même façon.": "One punches the door. The other watches, then punches it too, exactly the same way.",
    "L’un frappe la porte jusqu’à fendre la peau des phalanges. L’autre regarde le sang, puis frappe à son tour, au même endroit, de la même façon.": "One hits the door until the skin over his knuckles splits. The other looks at the blood, then hits it too, in the same place, the same way.",
    "L’un montre à l’autre ce qu’il a appris. Les deux progressent, et leur lien se renforce.": "One shows the other what he has learned. Both progress, and their bond grows stronger.",
    "L’échec reste dans les archives : ORPHÉE réduira votre budget au prochain acte.": "The failure stays in the archives: ORPHÉE will cut your budget for the next act.",
    "L’éveil": "The awakening",
    "MESSAGE ORPHÉE // CHIFFRÉ": "ORPHÉE MESSAGE // ENCRYPTED",
    "MODULES // {n}/{n}": "MODULES // {n}/{n}",
    "Mini-jeu de calibration": "Calibration mini-game",
    "Mise en compétition": "Competition",
    "Mme Ferrand": "Mrs Ferrand",
    "Mode Explicite ({n}+)": "Explicit Mode ({n}+)",
    "Modules": "Modules",
    "Modules corporels": "Body modules",
    "NEX/{n}{n}": "NEX/{n}{n}",
    "NOTE NEX": "NEX NOTE",
    "NOUVEAU PROTOCOLE": "NEW PROTOCOL",
    "NUIT {n}": "NIGHT {n}",
    "Ne rien chercher": "Don’t look for anything",
    "Ne rien dire et noter sa réaction.": "Say nothing and note his reaction.",
    "Neuf décisions": "Nine decisions",
    "Neuf modules. Neuf morts.": "Nine modules. Nine dead.",
    "Neuf morts, découpés, étiquetés, conservés au froid.": "Nine dead, cut up, labelled, kept cold.",
    "Nom de l’opérateur": "Operator name",
    "Nom du laboratoire": "Laboratory name",
    "Non attribué": "Unassigned",
    "Non, personne ne verrait rien.": "No, nobody would notice a thing.",
    "Noter les différences": "Note the differences",
    "Nourrissez, soignez, dialoguez et enseignez. Besoins, aptitudes et personnalité évoluent en continu.": "Feed, treat, talk and teach. Needs, aptitudes and personality change continuously.",
    "Nouveau catalogue": "New catalogue",
    "Nutrition": "Nutrition",
    "OBJECTIF PRIORITAIRE": "PRIORITY OBJECTIVE",
    "ORPHÉE est satisfait. La Fondation Asclépios s’intéresse désormais à vous.": "ORPHÉE is satisfied. The Asclépios Foundation is now interested in you.",
    "ORPHÉE vous confie le budget de l’acte III. Asclépios veut une démonstration.": "ORPHÉE entrusts you with the Act III budget. Asclépios wants a demonstration.",
    "OUVERTURE D’UN DOSSIER CLANDESTIN": "OPENING A CLANDESTINE FILE",
    "On frappe à la porte": "A knock at the door",
    "On l’a retrouvée face contre les épreuves, le sang de l’oreille séché sur le papier. Le sujet passe le doigt sur son propre conduit auditif, encore et encore.": "She was found face down on the proofs, blood from her ear dried on the paper. The subject runs a finger along his own ear canal, again and again.",
    "On partira ensemble.": "We’ll leave together.",
    "On portera ça ensemble.": "We’ll carry it together.",
    "Oui, sans doute. C’est pour ça qu’il faut attendre.": "Yes, probably. That’s why we have to wait.",
    "Oui. Ils sont morts, et une part d’eux vit en toi.": "Yes. They are dead, and part of them lives in you.",
    "Outside ({n})": "Outside ({n})",
    "Ouverture du protocole": "Opening the protocol",
    "Ouvrir le catalogue biologique": "Open the biological catalogue",
    "PASSAGE {n}/{n}": "PASS {n}/{n}",
    "POINT DE NON-RETOUR": "POINT OF NO RETURN",
    "PRISE EN MAIN": "GETTING STARTED",
    "PROJECTION MORPHOLOGIQUE": "MORPHOLOGICAL PROJECTION",
    "PROLOGUE // DÉCISION": "PROLOGUE // DECISION",
    "PROLOGUE // FIN": "PROLOGUE // END",
    "PROLOGUE // NUIT {n}": "PROLOGUE // NIGHT {n}",
    "PROTOCOLE NEX": "NEX PROTOCOL",
    "PROTOCOLE NEX // RÉANIMATION": "NEX PROTOCOL // REANIMATION",
    "Paramètres": "Settings",
    "Parler avec {name}": "Talk with {name}",
    "Parole": "Speech",
    "Pas aujourd’hui.": "Not today.",
    "Passer (Échap)": "Skip (Esc)",
    "Passer à {n}:{n}": "Skip to {n}:{n}",
    "Pendant des semaines, vous lirez les faits divers en tremblant.": "For weeks you will read the crime pages with trembling hands.",
    "Personne ne l’aura. Ils se liguent contre vous, au moins.": "Nobody gets it. At least they team up against you.",
    "Personne ne viendra réclamer ce corps. Pas même vous.": "Nobody will come to claim this body. Not even you.",
    "Peur {n}": "Fear {n}",
    "Plein écran (F)": "Full screen (F)",
    "Plus de marché. Trouver soi-même ses morts, en plein hiver.": "No more market. Find your own dead, in the depths of winter.",
    "Plusieurs coutures suintent un liquide trouble. La peau des membres greffés se marbre et des zones commencent à se nécroser.": "Several seams ooze a cloudy fluid. The skin of the grafted limbs is mottling and patches are starting to necrotise.",
    "Pollux": "Pollux",
    "Pompe cardiaque": "Cardiac pump",
    "Poser un doigt sur sa paume": "Rest a finger on its palm",
    "Pour l’instant, oui.": "For now, yes.",
    "Premier contact": "First contact",
    "Projection": "Projection",
    "Prologue — Fin": "Prologue — End",
    "Prologue — La Main": "Prologue — The Hand",
    "Promis.": "I promise.",
    "Précision manuelle": "Manual precision",
    "Prélever le NEX restant": "Harvest the remaining NEX",
    "Prélever les tissus de l’un pour l’autre": "Harvest one to repair the other",
    "Préparer une sortie": "Prepare an outing",
    "Puis il marche, comme quelqu’un qui sait où il va.": "Then he walks on, like someone who knows where he is going.",
    "Punir le premier": "Punish the first",
    "QUAIS // {n}:{n}": "DOCKS // {n}:{n}",
    "Qualité": "Quality",
    "Qualité projetée": "Projected quality",
    "Qualité, intégrité, fraîcheur et symétrie": "Quality, integrity, freshness and symmetry",
    "Quand vous prononcez son nom, il touche sa poitrine, puis la vôtre, interrogatif.": "When you say his name, he touches his chest, then yours, questioning.",
    "Quatorze jours avant que le monde ne frappe à la porte.": "Fourteen days before the world knocks at the door.",
    "Que faire de la main ?": "What to do with the hand?",
    "Quelques billets et un formulaire signé. L’agent ne descendra pas.": "A few banknotes and a signed form. The officer will not come down.",
    "Quelqu’un pourrait entendre. Ils se taisent, et se tournent le dos.": "Someone might hear. They fall silent and turn their backs on each other.",
    "Qui étais-tu ? Il porte la main à son crâne, à la cicatrice circulaire, et gémit.": "Who were you? He raises a hand to his skull, to the circular scar, and moans.",
    "REJET PROJETÉ": "PROJECTED REJECTION",
    "Raccrocher.": "Hang up.",
    "Ralentit ou supprime les animations décoratives.": "Slows down or removes decorative animations.",
    "Receleur des quais": "Dockside fence",
    "Recherche": "Research",
    "Rendre un nom": "Give back a name",
    "Requiert : Low-frequency audio rig.": "Requires: Low-frequency audio rig.",
    "Ressources essentielles": "Essential resources",
    "Reste": "Stay",
    "Rester caché": "Stay hidden",
    "Retour": "Back",
    "Revoir les modules": "Review the modules",
    "Revoir l’introduction": "Replay the introduction",
    "Règle les signaux et l’ambiance sans modifier leur équilibre.": "Adjusts signals and ambience without changing their balance.",
    "Réanimer": "Reanimate",
    "Réduire les mouvements": "Reduce motion",
    "Réparer le premier revenant, conservé depuis {n}.": "Repair the first revenant, preserved since {n}.",
    "Réserves": "Reserves",
    "SAUVEGARDE LOCALE · JOUABLE HORS LIGNE": "LOCAL SAVE · PLAYABLE OFFLINE",
    "SCIENCE ENTIÈREMENT FICTIONNELLE": "ENTIRELY FICTIONAL SCIENCE",
    "SIGNAL // ABSENT": "SIGNAL // NONE",
    "SIMULATION NARRATIVE // PROTOCOLE FICTIF": "NARRATIVE SIMULATION // FICTIONAL PROTOCOL",
    "SOUS-SOL {n}": "BASEMENT {n}",
    "SOUS-SOL {n} // JOUR {n}": "BASEMENT {n} // DAY {n}",
    "SOUS-SOL {n} // RÉAMÉNAGÉ": "BASEMENT {n} // REFITTED",
    "SOUS-SOL {n} // {n}:{n}": "BASEMENT {n} // {n}:{n}",
    "SOUS-SOL {n} RÉAMÉNAGÉ": "BASEMENT {n}, REFITTED",
    "STATUT // EN ATTENTE": "STATUS // STANDBY",
    "SYSTÈME": "SYSTEM",
    "Sa main se pose sur la poignée. Les tendons greffés saillent sous une peau trop fine ; vous entendez le métal grincer sous la pression. Il n’a pas encore tiré.": "His hand settles on the handle. The grafted tendons stand out under skin that is too thin; you hear the metal creak under the pressure. He has not pulled yet.",
    "Sans ressource": "No resources",
    "Sauvegarder": "Save",
    "Science-fiction responsable": "Responsible science fiction",
    "Sections du laboratoire": "Lab sections",
    "Ses paupières tombent ; il lutte pour les garder ouvertes.": "His eyelids droop; he fights to keep them open.",
    "Ses réactions sont encore fragmentaires, dominées par les besoins immédiats.": "His reactions are still fragmented, dominated by immediate needs.",
    "Seulement si tu désobéis.": "Only if you disobey.",
    "Signaux procéduraux de l’interface.": "Procedural interface signals.",
    "Soin mutuel": "Mutual care",
    "Son nom": "His name",
    "Son visage se ferme. Le lendemain, elle parle au gardien.": "Her face closes. The next day, she talks to the caretaker.",
    "Souris, tactile, clavier ou manette. Touches {n} à {n} ou LB/RB : onglets. Échap ou B : fermer. F ou Select : plein écran. Espace : faire avancer une cinématique.": "Mouse, touch, keyboard or gamepad. Keys {n} to {n} or LB/RB: tabs. Esc or B: close. F or Select: full screen. Space: advance a cinematic.",
    "Sous la pression de ses doigts, la jonction laisse perler un liquide clair et rosé ; il le goûte, perplexe.": "Under the pressure of his fingers, the junction beads a clear, pinkish fluid; he tastes it, puzzled.",
    "Sous un immeuble des années soixante, un sous-sol que plus personne ne visite.": "Beneath a sixties block of flats, a basement nobody visits any more.",
    "Sous-sol {n}": "Basement {n}",
    "Sous-sol {n} réaménagé": "Basement {n}, refitted",
    "Stress": "Stress",
    "Suivant": "Next",
    "Sujet complet": "Full subject",
    "Sur la table, un dessin : deux silhouettes et une porte.": "On the table, a drawing: two figures and a door.",
    "Sur l’image, des points noirs ferment une bouche qui n’était pas faite pour ce visage.": "In the footage, black stitches close a mouth that was not made for that face.",
    "Suspicion": "Suspicion",
    "SÉLECTIONNÉ": "SELECTED",
    "SÉQUENCE OPÉRATOIRE": "SURGICAL SEQUENCE",
    "Sédation des deux": "Sedate them both",
    "Sélection équilibrée": "Balanced selection",
    "Sélectionner Bloc cranio-facial": "Select Cranio-facial block",
    "Sélectionner Bloc respiratoire": "Select Respiratory block",
    "Sélectionner Bras droit": "Select Right arm",
    "Sélectionner Bras gauche": "Select Left arm",
    "Sélectionner Encéphale": "Select Encephalon",
    "Sélectionner Jambe droite": "Select Right leg",
    "Sélectionner Jambe gauche": "Select Left leg",
    "Sélectionner Pompe cardiaque": "Select Cardiac pump",
    "Sélectionner Tronc": "Select Trunk",
    "Séquences d’introduction, d’éveil, de dernière nuit et d’épilogue. Toujours passables avec Échap.": "Introduction, awakening, last-night and epilogue sequences. Always skippable with Esc.",
    "Sœur Agathe et les Veilleurs vous font confiance : alliés à l’acte III.": "Sister Agathe and the Watchers trust you: allies in Act III.",
    "S’asseoir par terre, à sa hauteur, sans parler.": "Sit on the floor at his level, without speaking.",
    "TABLE NEX": "NEX TABLE",
    "TEMPS {n} h": "TIME {n} h",
    "TEMPS {n} h {n} min": "TIME {n} h {n} min",
    "TEMPS {n} min": "TIME {n} min",
    "TEMPÉRATURE": "TEMPERATURE",
    "Terminé": "Done",
    "Texte agrandi": "Larger text",
    "Tout ce que vous ferez, il s’en souviendra.": "Everything you do, he will remember.",
    "Trancher en faveur de l’un": "Rule in favour of one",
    "Trois jours dans un conteneur en plein été : le tronc portait déjà les marbrures vertes du ventre quand il a été prélevé.": "Three days in a container in midsummer: the trunk already bore the green marbling of the belly when it was harvested.",
    "Trois nuits avec une main réanimée. Votre décision fixe l’héritage de départ de la campagne.": "Three nights with a reanimated hand. Your decision sets the campaign’s starting legacy.",
    "Trois secondes. Cinq. Dix.": "Three seconds. Five. Ten.",
    "Trois secondes. Cinq. Dix. Rien.": "Three seconds. Five. Ten. Nothing.",
    "Tronc": "Trunk",
    "Trouver un second objet": "Make a second one",
    "Tu dois apprendre à le supporter.": "You have to learn to bear it.",
    "Tu es beaucoup plus que ça.": "You are much more than that.",
    "Tu feras ce que je dirai.": "You will do as I say.",
    "Tu fonctionnes. C’est tout ce qui compte.": "You function. That’s all that matters.",
    "Tu ne leur dois rien.": "You owe them nothing.",
    "Tu pourras en choisir un autre un jour.": "One day you can choose another.",
    "Tu respires, tu choisis, tu ressens. Tu es vivant.": "You breathe, you choose, you feel. You are alive.",
    "Tutoriel au réveil": "Tutorial on awakening",
    "UN JEU DE CRÉATION, DE SOIN ET DE RESPONSABILITÉ": "A GAME OF CREATION, CARE AND RESPONSIBILITY",
    "Un agent veut voir le sous-sol. Derrière la porte, une odeur de formol et de chair tiède filtre malgré les ventilateurs.": "An officer wants to see the basement. Behind the door, a smell of formalin and warm flesh seeps through despite the fans.",
    "Un avis de décès : un pianiste de bar, mort d’un AVC à cinquante-huit ans. Personne n’a réclamé le corps.": "A death notice: a bar pianist, dead of a stroke at fifty-eight. Nobody claimed the body.",
    "Un boxeur amateur mort après un combat clandestin.": "An amateur boxer who died after an illegal fight.",
    "Un car renversé sur l’A{n}. Quatorze lycéens, chorale Saint-Michel.": "A coach overturned on the A{n}. Fourteen teenagers, Saint-Michel choir.",
    "Un chanteur de bar, fumeur, mort d’une overdose dans une loge.": "A bar singer, a smoker, dead of an overdose in a dressing room.",
    "Un coursier dépose une glacière une heure plus tard. Elle est encore froide.": "A courier drops off a cool box an hour later. It is still cold.",
    "Un docker des quais, quarante ans de charges lourdes, mort d’un arrêt cardiaque dans un conteneur.": "A dockside docker, forty years of heavy loads, dead of a heart attack inside a container.",
    "Un entrepôt frigorifique où l’on stocke plus que de la viande animale. Le froid y conserve tout, même ce qu’on veut oublier.": "A cold-storage warehouse that holds more than animal meat. The cold preserves everything, even what you want to forget.",
    "Un homme recherché, mort de froid sous un pont en fuyant la police.": "A wanted man, dead of cold under a bridge while running from the police.",
    "Un intermédiaire des quais vend « à la découpe ». Il ne pose pas de questions et n’accepte pas qu’on en pose.": "A dockside middleman sells “by the cut”. He asks no questions and allows none.",
    "Un jeune homme sans papiers, identifié seulement par une photo d’hôpital.": "A young undocumented man, identified only by a hospital photo.",
    "Un jour, il vous demande de lui raconter le jour de sa naissance.": "One day he asks you to tell him about the day he was born.",
    "Un jour. Quand tu seras prêt.": "One day. When you’re ready.",
    "Un mauvais assemblage ne meurt pas tout de suite. Il souffre d’abord.": "A bad assembly does not die straight away. It suffers first.",
    "Un relais de données universitaire, et les archives d’un laboratoire qui a tenté avant vous, puis tout effacé.": "A university data relay, and the archives of a lab that tried before you, then erased everything.",
    "Un revenant erre dans Varenne. Il pourrait rejoindre les Revenants libres à l’acte III.": "A revenant roams Varenne. He might join the Free Revenants in Act III.",
    "Un revenant vit libre sous une fausse identité. Les Veilleurs s’en souviendront.": "A revenant lives free under a false identity. The Watchers will remember.",
    "Un seul corps à coudre et à réveiller.": "A single body to stitch and awaken.",
    "Un seul corps à réveiller.": "A single body to awaken.",
    "Un seul stabilisant": "A single stabiliser",
    "Un soir, elle laisse un bouquet devant la porte.": "One evening she leaves a bouquet outside the door.",
    "Un spasme arque tout le corps ; une couture du flanc cède et se referme sous la pression.": "A spasm arches the whole body; a flank seam gives way and closes again under the pressure.",
    "Un spasme. Le cœur d’un inconnu frappe une fois, deux fois, puis trouve son rythme.": "A spasm. A stranger’s heart beats once, twice, then finds its rhythm.",
    "Un sujet fait de corps que personne n’a réclamés, au cœur d’un hôpital en activité.": "A subject made of bodies nobody claimed, inside a working hospital.",
    "Un vieux congélateur et la radio, madame Ferrand.": "An old freezer and the radio, Mrs Ferrand.",
    "Une alliance que personne n’a pensé à retirer.": "A wedding ring nobody thought to remove.",
    "Une clinique abandonnée : bacs de formol renversés, matériel chirurgical oxydé, et des taches sur le carrelage que personne n’a nettoyées.": "An abandoned clinic: overturned formalin tubs, oxidised surgical equipment, and stains on the tiles that nobody cleaned.",
    "Une clé. Une carte prépayée. Une clé USB marquée d’un seul mot : ORPHÉE.": "A key. A prepaid card. A USB stick marked with a single word: ORPHÉE.",
    "Une conversation dure {n} min. Ses réponses dépendent de son langage, de sa confiance et de ce que vous lui avez déjà dit.": "A conversation lasts {n} min. His answers depend on his language, his trust and what you have already told him.",
    "Une correctrice de nuit dans une imprimerie, morte d’un anévrisme à son poste.": "A night proofreader at a printworks, dead of an aneurysm at her desk.",
    "Une coureuse de fond fauchée à l’aube par un chauffard.": "A long-distance runner mown down at dawn by a reckless driver.",
    "Une danseuse de ballet, suicidée après une blessure qui avait mis fin à sa carrière.": "A ballet dancer who took her own life after an injury ended her career.",
    "Une demi-dose chacun. La pourriture ralentit, sans s’arrêter.": "Half a dose each. The rot slows, without stopping.",
    "Une demi-mesure pour deux. Aucun n’est sauvé, aucun n’est sacrifié.": "Half a measure for two. Nobody saved, nobody sacrificed.",
    "Une enveloppe sous la porte : inspection du bâtiment à l’aube.": "An envelope under the door: building inspection at dawn.",
    "Une galerie de crue où les corps des noyés de l’hiver s’accumulent contre la grille.": "A flood gallery where the bodies of the winter’s drowned pile up against the grate.",
    "Une horlogère gauchère, retraitée, morte de vieillesse.": "A left-handed watchmaker, retired, who died of old age.",
    "Une main droite, tranchée net au poignet, l’os blanc au centre d’un anneau de chair sombre.": "A right hand, cut clean at the wrist, white bone at the centre of a ring of dark flesh.",
    "Une main droite. Les ongles propres.": "A right hand. Clean nails.",
    "Une mosaïque reconnue": "A recognised mosaic",
    "Une nuit, ils partent ensemble, main dans la main, par le soupirail. Ils vous ont laissé un dessin : deux silhouettes et une porte.": "One night they leave together, hand in hand, through the basement window. They left you a drawing: two figures and a door.",
    "Une rondelle métallique polie, un seul objet, et deux mains qui ne veulent pas lâcher.": "One polished metal washer, a single object, and two hands that will not let go.",
    "Une rondelle polie, un seul objet, et deux mains qui serrent jusqu’à ce qu’un ongle se retourne.": "One polished washer, a single object, and two hands squeezing until a fingernail bends back.",
    "Une règle froide. Celui qui dort par terre se réveille avec la hanche marbrée de violet.": "A cold rule. The one sleeping on the floor wakes with a hip mottled purple.",
    "Une règle juste, appliquée froidement. Ils comptent les nuits.": "A fair rule, coldly applied. They count the nights.",
    "Une seconde rondelle. L’ongle arraché reste sur le sol jusqu’au soir.": "A second washer. The torn nail stays on the floor until evening.",
    "Une seule couchette": "A single bunk",
    "Une seule pièce. Un seul réveil.": "A single piece. A single awakening.",
    "Une station de pompage aux eaux stagnantes. Ce qui flotte dans les bassins n’est pas toujours des déchets.": "A pumping station full of stagnant water. What floats in the tanks is not always rubbish.",
    "Une voix rauque, enregistrée il y a trente-cinq ans :": "A hoarse voice, recorded thirty-five years ago:",
    "VARENNE-SUR-LYS // {n} // {n}:{n}": "VARENNE-SUR-LYS // {n} // {n}:{n}",
    "VERROUILLER AU SIGNAL": "LOCK ON THE SIGNAL",
    "VERSION {n}.{n}": "VERSION {n}.{n}",
    "Valider l’assemblage": "Confirm the assembly",
    "Vasquez": "Vasquez",
    "Vasquez a coupé l’approvisionnement. Il reste une dose de NEX actif, et les deux sujets se dégradent. Ils savent tous les deux compter.": "Vasquez has cut off supplies. One dose of active NEX is left, and both subjects are deteriorating. They can both count.",
    "Vasquez a coupé l’approvisionnement. Les jonctions des deux sujets suintent ; la chair du flanc de l’un a commencé à noircir. Il reste une dose.": "Vasquez has cut off supplies. Both subjects’ junctions are oozing; the flesh on one’s flank has started to blacken. One dose is left.",
    "Vasquez ouvre deux glacières identiques : deux torses du même âge, les mêmes éclats de verre dans la peau.": "Vasquez opens two identical cool boxes: two torsos of the same age, the same shards of glass in the skin.",
    "Vasquez ouvre deux glacières identiques.": "Vasquez opens two identical cool boxes.",
    "Verrouillez douze calibrations. Votre précision se combine à la compatibilité pour créer l’état de départ du sujet.": "Lock twelve calibrations. Your precision combines with compatibility to set the subject’s starting state.",
    "Vivre avec ce que vous avez créé": "Living with what you created",
    "Voir l’objectif : Préparer une sortie": "View objective: Prepare an outing",
    "Voisine du rez-de-chaussée": "Ground-floor neighbour",
    "Volume général": "Master volume",
    "Votre identité n’a qu’une fonction narrative. Le laboratoire et le sujet seront sauvegardés sur cet appareil.": "Your identity is purely narrative. The lab and the subject are saved on this device.",
    "Votre passé": "Your past",
    "Vous acceptez les deux. Il hoche la tête : il vous a donné quelque chose qui était à lui.": "You accept both. He nods: he has given you something that was his.",
    "Vous apprenez tout ce qu’une main peut enseigner sur le NEX. Le rythme s’arrête sous la lame.": "You learn everything a hand can teach about NEX. The rhythm stops under the blade.",
    "Vous assemblez le premier. Le lot fournit le second.": "You assemble the first. The batch provides the second.",
    "Vous attendez. Au matin, l’odeur est celle d’un fruit pourri et la couture s’est ouverte sur deux centimètres.": "You wait. By morning the smell is that of rotten fruit and the seam has opened two centimetres.",
    "Vous bandez les deux mains ensanglantées, l’une après l’autre. Les poings se desserrent.": "You bandage both bloodied hands, one after the other. The fists unclench.",
    "Vous brûlez les dossiers, maquillez les coutures du visage et lui donnez des papiers. Sous le fond de teint, la chair est grise ; mais son premier pas dehors n’appartient qu’à lui.": "You burn the files, cover the facial seams with make-up and give him papers. Under the foundation the flesh is grey; but his first step outside belongs to him alone.",
    "Vous coupez après le refrain. Il reste bouche ouverte, un filet de salive rosée au menton.": "You cut it after the chorus. He stays open-mouthed, a thread of pink saliva on his chin.",
    "Vous coupez le stimulus. Il essuie la vitre de sa paume et regarde la traînée sombre comme une faute.": "You cut the stimulus. He wipes the glass with his palm and looks at the dark smear as if it were a mistake.",
    "Vous découpez ce qui reste pour l’incinérateur, sans pouvoir arrêter vos mains de trembler.": "You cut up what is left for the incinerator, unable to stop your hands shaking.",
    "Vous désignez la donneuse de l’encéphale comme son identité « véritable » et l’orientez vers sa vie passée.": "You name the brain donor as his “true” identity and steer him towards her past life.",
    "Vous détruisez les dossiers et conditionnez le sujet à ignorer les souvenirs intrusifs.": "You destroy the files and condition the subject to ignore intrusive memories.",
    "Vous entendez des choses, madame Ferrand.": "You’re hearing things, Mrs Ferrand.",
    "Vous fabriquez une rondelle identique. Ils comparent, puis échangent.": "You make an identical washer. They compare, then swap.",
    "Vous gagnez du temps pour l’un en prenant à l’autre.": "You buy time for one by taking from the other.",
    "Vous jetez une bâche sur l’acier. Il continue de toucher son visage, plus fort, jusqu’à rouvrir une commissure.": "You throw a tarp over the steel. He keeps touching his face, harder, until a corner of his mouth reopens.",
    "Vous le laissez dessiner. La forme devient une fenêtre, une maison : un souvenir qui n’était pas à lui il y a huit jours.": "You let him draw. The shape becomes a window, a house: a memory that was not his eight days ago.",
    "Vous lui apprenez à bander lui-même ses coutures et à masquer les jonctions du cou sous un col roulé.": "You teach him to bandage his own seams and hide the neck junctions under a polo neck.",
    "Vous lui avez donné un nom. Il ne sait pas encore ce que c’est.": "You gave him a name. He does not yet know what it is.",
    "Vous lui claquez la porte au nez. Derrière vous, le sujet a entendu le ton et grogne doucement.": "You slam the door in her face. Behind you, the subject heard the tone and growls softly.",
    "Vous lui faites répéter. Dix fois. Vingt. Le mot finit par ressembler à une plaie.": "You make him repeat it. Ten times. Twenty. The word ends up looking like a wound.",
    "Vous lui montrez la photo de la correctrice et répétez son nom. Il le répète, en caressant la cicatrice circulaire de son crâne, puis pleure avec les yeux d’un autre.": "You show him the proofreader’s photo and repeat her name. He repeats it, stroking the circular scar on his skull, then cries with someone else’s eyes.",
    "Vous lui montrez les sacs, les fiches, les noms. Il ouvre un sac et reconnaît une main qui ressemble à la sienne.": "You show him the bags, the forms, the names. He opens a bag and recognises a hand that looks like his own.",
    "Vous lui racontez chaque donneur et l’aidez à faire de ces fragments une histoire qui est la sienne.": "You tell him about each donor and help him turn these fragments into a story that is his own.",
    "Vous l’avez traitée comme quelqu’un. Le NEX ne tiendra plus longtemps.": "You treated it like someone. The NEX will not hold much longer.",
    "Vous l’enterrez sous un arbre du square, à quatre heures du matin. Vous savez au moins ce que vous ne voulez pas devenir.": "You bury it under a tree in the square at four in the morning. At least you know what you do not want to become.",
    "Vous l’ouvrez de la paume au poignet et suivez le NEX jusque dans les gaines des tendons. Le rythme s’arrête sous la lame, à la deuxième note.": "You open it from palm to wrist and follow the NEX into the tendon sheaths. The rhythm stops under the blade, on the second note.",
    "Vous l’écoutez parler de Lucas pendant une heure. Vous retenez tout.": "You listen to her talk about Lucas for an hour. You remember every word.",
    "Vous mesurez chaque éclat. Ils se sentent disséqués, et ils n’ont pas tort.": "You measure every shard. They feel dissected, and they are not wrong.",
    "Vous mettez un vieux disque de piano. La main s’arrête, puis suit la musique avec un temps de retard, comme si elle reconnaissait l’air.": "You put on an old piano record. The hand stops, then follows the music a beat behind, as if it knew the tune.",
    "Vous nommez chaque pièce, chaque donneur. Il écoute en palpant les coutures, comme on compte des cicatrices.": "You name each piece, each donor. He listens while feeling his seams, the way you count scars.",
    "Vous notez tout. Il s’arrache un fil de la tempe et le dépose sur la table, devant vous, sans un mot.": "You note everything. He pulls a thread from his temple and lays it on the table in front of you, without a word.",
    "Vous n’arrivez plus à savoir lequel vous regarde.": "You can no longer tell which one is looking at you.",
    "Vous n’avez jamais su lequel des deux avait parlé en premier.": "You never knew which of the two spoke first.",
    "Vous n’osez plus éteindre la lumière.": "You no longer dare turn off the light.",
    "Vous ouvrez. Il reste sur le seuil, la lumière de l’escalier révélant chaque reprise de chair de son corps.": "You open it. He stays on the threshold, the stairwell light revealing every patch of flesh on his body.",
    "Vous parlez d’un congélateur en panne et de gibier. Elle grimace, mais repart.": "You mention a broken freezer and some game meat. She grimaces, but leaves.",
    "Vous parlez lentement aux deux. Les poings se desserrent l’un après l’autre.": "You speak slowly to both. One fist unclenches, then the other.",
    "Vous payez. Vous évitez de regarder l’étiquette sur la glacière.": "You pay. You avoid looking at the label on the cool box.",
    "Vous posez la main sur l’épaule froide, là où deux peaux de donneurs se rejoignent. Il se laisse faire.": "You lay your hand on the cold shoulder, where two donors’ skins meet. He lets you.",
    "Vous posez sa main sur chaque couture en nommant la personne morte de l’autre côté du fil. Il apprend la carte de son corps comme on apprend un cimetière.": "You place his hand on each seam, naming the dead person on the other side of the thread. He learns the map of his body the way you learn a cemetery.",
    "Vous prélevez sur l’autre, encore conscient, assez de tissu pour réparer le premier. Il ne crie pas. Il fixe son jumeau.": "You take from the other, still conscious, enough tissue to repair the first. He does not cry out. He stares at his twin.",
    "Vous refermez. Vous restez longtemps le front contre la porte.": "You close the door. You stay a long time with your forehead against it.",
    "Vous restez assis à côté de la table jusqu’au matin.": "You sit beside the table until morning.",
    "Vous récompensez le plus rapide. Les résultats montent, la rivalité aussi.": "You reward the fastest. Results go up, and so does the rivalry.",
    "Vous récupérez quelques millilitres de gel encore actif.": "You recover a few millilitres of still-active gel.",
    "Vous réparez sa chaudière. Elle oublie l’odeur en vous offrant un café.": "You fix her boiler. She forgets the smell and offers you a coffee.",
    "Vous répétez son nom. Il sourit ; la suture de la joue tire, saigne un peu, et il continue de sourire.": "You repeat his name. He smiles; the cheek suture pulls, bleeds a little, and he keeps smiling.",
    "Vous réécrivez les relevés. Le compteur dira ce que vous voulez.": "You rewrite the readings. The meter will say whatever you want.",
    "Vous trouvez l’air ensemble. Il chante faux, avec une gorge qui n’est pas la sienne, et sourit.": "You find the tune together. He sings out of key, with a throat that is not his own, and smiles.",
    "Vous videz la poche purulente et nettoyez la plaie à vif. Il serre la table à en tordre le métal.": "You drain the pus pocket and clean the raw wound. He grips the table hard enough to bend the metal.",
    "Workshop ({n})": "Workshop ({n})",
    "ZONE STABLE": "STABLE ZONE",
    "Zones du sujet assemblé": "Areas of the assembled subject",
    "assistance": "assistance",
    "axes comportementaux émergents": "emergent behavioural axes",
    "compatibilité": "compatibility",
    "conclusions selon votre conduite": "endings shaped by your conduct",
    "jours de simulation continue": "days of continuous simulation",
    "modules corporels aux effets croisés": "body modules with cross-cutting effects",
    "optionnelle": "optional",
    "qualité": "quality",
    "score plafonné à {n}": "score capped at {n}",
    "{lab}": "{lab}",
    "{lab} // JOUR {n}": "{lab} // DAY {n}",
    "{lab} · Protocol": "{lab} · Protocol",
    "{name}": "{name}",
    "{name} // JOUR {n}": "{name} // DAY {n}",
    "{name} se tient debout au milieu du laboratoire, les bandages tachés de brun.": "{name} stands in the middle of the lab, his bandages stained brown.",
    "{name} se tient debout au milieu du laboratoire.": "{name} stands in the middle of the lab.",
    "{n} Hydratation": "{n} Hydration",
    "{n} Mélanges nutritifs": "{n} Nutrient blends",
    "{n} h sans prise en charge": "{n} h without care",
    "{n} profils": "{n} profiles",
    "{n} unités": "{n} units",
    "{n} verrouillages": "{n} locks",
    "{n} · ASSEMBLAGE": "{n} · ASSEMBLY",
    "{n} · SOURCING": "{n} · SOURCING",
    "{n} · ÉVEIL": "{n} · AWAKENING",
    "{n} Énergie": "{n} Power",
    "{n}/{n} acquis": "{n}/{n} acquired",
    "{n}/{n} calibrations": "{n}/{n} calibrations",
    "{n}° NEX": "{n}° NEX",
    "{n} {n} crédits": "{n} {n} credits",
    "{operator} ouvre le catalogue de Vasquez : photos de membres sur papier glacé, prix au kilo.": "{operator} opens Vasquez’s catalogue: photos of limbs on glossy paper, priced by the kilo.",
    "{operator} ouvre le catalogue de Vasquez. Chaque fiche est une personne qui n’a pas choisi d’être là.": "{operator} opens Vasquez’s catalogue. Every listing is a person who did not choose to be there.",
    "{operator} · {lab}": "{operator} · {lab}",
    "« Alors je dois vivre pour eux aussi. C’est lourd. »": "“Then I have to live for them too. It’s heavy.”",
    "« Alors je n’ai pas besoin d’avoir peur quand la lumière s’éteint. »": "“Then I don’t need to be afraid when the light goes out.”",
    "« Après… quoi ? Après ici ? »": "“After… what? After here?”",
    "« Bonsoir docteur. Excusez-moi… vous travaillez la nuit ? J’entends des machines. Et parfois… une voix. »": "“Good evening, doctor. Excuse me… do you work at night? I hear machines. And sometimes… a voice.”",
    "« Bruit dehors. Pluie ? »": "“Noise outside. Rain?”",
    "« Combien… de temps ? »": "“How… long?”",
    "« Comme vous voulez. Les prix montent, docteur. Toujours. »": "“As you like. Prices are going up, doctor. Always.”",
    "« Docteur ! Arrivage frais ce matin. Ne me demandez pas d’où, je ne vous demande pas pourquoi. Deux stabilisants, prix d’ami. »": "“Doctor! Fresh delivery this morning. Don’t ask me where from, I won’t ask you why. Two stabilisers, mate’s rates.”",
    "« Dormir… peur de dormir. »": "“Sleep… scared to sleep.”",
    "« Elle… finie. Moi aussi, un jour ? »": "“It… finished. Me too, one day?”",
    "« Est-ce que je suis quelqu’un ? »": "“Am I someone?”",
    "« Est-ce que la faim, c’est la mienne ou la sienne ? »": "“Is the hunger mine, or theirs?”",
    "« Faim. Encore. »": "“Hungry. Again.”",
    "« Gorge… colle. »": "“Throat… sticks.”",
    "« Il pleut. J’aime le bruit, je ne sais pas pourquoi. »": "“It’s raining. I like the sound, I don’t know why.”",
    "« Il y a des gens à l’intérieur de moi. Je les sens quand je dors. Est-ce qu’ils sont morts ? »": "“There are people inside me. I feel them when I sleep. Are they dead?”",
    "« Il y a un air que je connais sans l’avoir jamais entendu. Vous pouvez le chanter ? »": "“There’s a tune I know without ever having heard it. Can you sing it?”",
    "« Je rêve d’un endroit où je ne suis jamais allé. »": "“I dream of a place I’ve never been.”",
    "« Je suis fait de morts. Est-ce que je suis vivant, ou juste moins mort qu’eux ? »": "“I’m made of the dead. Am I alive, or just less dead than they are?”",
    "« Je suis votre travail. Est-ce que je suis aussi autre chose ? »": "“I’m your job. Am I anything else as well?”",
    "« Je vous offre la seule opération qui ne peut pas échouer deux fois. »": "“I am offering you the only operation that cannot fail twice.”",
    "« J’ai la gorge en papier de verre. »": "“My throat feels like sandpaper.”",
    "« J’ai le ventre vide d’un autre. »": "“My stomach is someone else’s, and it’s empty.”",
    "« J’entends des voix au-dessus. Des enfants. Est-ce que je peux les voir ? »": "“I hear voices upstairs. Children. Can I see them?”",
    "« Les coutures brûlent quand je bouge. »": "“The seams burn when I move.”",
    "« Les coutures me font mal quand il fait froid. Est-ce que ça s’arrêtera ? »": "“The seams hurt when it’s cold. Will it stop?”",
    "« Les inspecteurs vont venir, n’est-ce pas ? Qu’est-ce qu’on devient, vous et moi ? »": "“The inspectors are coming, aren’t they? What becomes of us, you and me?”",
    "« Lot jumelé. Même accident, même groupe sanguin. Prix d’ami. »": "“Twin batch. Same accident, same blood group. Mate’s rates.”",
    "« Là-haut… bruit. Gens ? »": "“Up there… noise. People?”",
    "« Ma main gauche est plus vieille que moi. »": "“My left hand is older than me.”",
    "« Mains… pas pareilles. »": "“Hands… not the same.”",
    "« Mon fils Lucas a disparu il y a trois semaines. La police dit qu’il est majeur, qu’il reviendra. Si vous voyez quelque chose… n’importe quoi… »": "“My son Lucas disappeared three weeks ago. The police say he’s an adult, he’ll come back. If you see anything… anything at all…”",
    "« Même si ce n’est plus moi ? » Vous n’avez pas de réponse.": "“Even if it isn’t me any more?” You have no answer.",
    "« Ne prenez pas les sangles. S’il vous plaît. »": "“Don’t take the straps. Please.”",
    "« On a retrouvé son vélo près des quais. Ils ont dit qu’il n’y avait pas de sang. Comme si c’était une bonne nouvelle. »": "“They found his bike near the docks. They said there was no blood. As if that were good news.”",
    "« Pas les sangles. »": "“Not the straps.”",
    "« Pas seul. » Il répète le mot deux fois, pour le garder.": "“Not alone.” He repeats the word twice, to keep it.",
    "« Pas seulement moi. D’autres… dedans. »": "“Not only me. Others… inside.”",
    "« Quand vous prenez les sangles, est-ce que c’est pour me punir ? »": "“When you take the straps, is it to punish me?”",
    "« Quelque chose coule de mon épaule. Ça sent mauvais. »": "“Something is running out of my shoulder. It smells bad.”",
    "« Qui dort à ma place quand je dors ? »": "“Who sleeps in my place when I sleep?”",
    "« Reste. Encore un peu. »": "“Stay. A bit longer.”",
    "« Restez encore un peu. Je préfère quand vous êtes là. »": "“Stay a bit longer. I prefer it when you’re here.”",
    "« Si je me dégrade, vous me laisserez partir, ou vous me recoudrez encore ? »": "“If I deteriorate, will you let me go, or stitch me up again?”",
    "« Si je mettais un manteau, est-ce qu’ils verraient que je suis cousu ? »": "“If I wore a coat, would they see I’m stitched together?”",
    "« Si je pourris, vous me couperez en morceaux pour en faire un autre ? » Il désigne les bacs de chutes au fond de la pièce.": "“If I rot, will you cut me into pieces to make another?” He points at the tubs of offcuts at the back of the room.",
    "« Toi… avant ? Avant moi ? »": "“You… before? Before me?”",
    "« Toi… fais mal ? »": "“You… hurt?”",
    "« Toi… ici. Toujours ici ? »": "“You… here. Always here?”",
    "« Travail. Moi… travail ? »": "“Work. Me… work?”",
    "« Triste… pour eux. »": "“Sad… for them.”",
    "« Trop de lumière. Trop de bruit. Faites que ça s’arrête. »": "“Too much light. Too much noise. Make it stop.”",
    "« Trop. Trop de bruit. »": "“Too much. Too much noise.”",
    "« Une clinique qui ferme, des familles qui ne réclament pas. Tout le monde y gagne. Sauf ceux qui sont déjà morts, et ils ne se plaignent pas. »": "“A clinic closing down, families who don’t claim. Everyone wins. Except those already dead, and they don’t complain.”",
    "« Une clinique qui ferme. Un incendie de squat. Un type sur les quais qui ne s’est pas relevé. Je ne tue personne, docteur, je ramasse. »": "“A clinic closing down. A squat fire. A bloke on the docks who didn’t get up. I don’t kill anyone, doctor, I collect.”",
    "« Ventre… vide. »": "“Belly… empty.”",
    "« Ville. Grande. Moi… dedans ? »": "“City. Big. Me… inside?”",
    "« Vous avez l’air fatigué. Vous devriez dormir, vous aussi. »": "“You look tired. You should sleep too.”",
    "« Vous avez été radié pour une erreur qui n’était pas la vôtre. »": "“You were struck off for a mistake that wasn’t yours.”",
    "« Vous connaissez tout de moi. Moi, je ne sais rien de vous. Qui étiez-vous avant ? »": "“You know everything about me. I know nothing about you. Who were you before?”",
    "« Vous êtes là chaque fois que j’ouvre les yeux. Pourquoi ? »": "“You’re there every time I open my eyes. Why?”",
    "« {name}. Vous l’avez choisi. Est-ce qu’il était à quelqu’un d’autre avant moi ? »": "“{name}. You chose it. Did it belong to someone else before me?”",
    "« {name}… c’est moi ? Qui a dit ? »": "“{name}… is that me? Who said?”",
    "« Ça brûle. Là. »": "“It burns. There.”",
    "« Ça… dans la tête. Tam, tam-tam. »": "“That… in my head. Tum, tum-tum.”",
    "« Ça… tire. Ici. Pourquoi ça tire ? »": "“That… pulls. Here. Why does it pull?”",
    "À la lampe portative, vous épongez les jonctions qui suintent et resserrez les points qui cèdent, un par un, pendant des heures.": "By torchlight, you mop the oozing junctions and tighten the failing stitches, one by one, for hours.",
    "À l’aube, l’inspection. Cette nuit, il faudra brûler les bacs, les sacs, les chutes de chair des modules refusés. Il regarde les sacs et comprend ce qu’ils contiennent.": "At dawn, the inspection. Tonight the tubs, the bags, the offcuts of rejected modules must be burned. He looks at the bags and understands what they contain.",
    "À trois heures du matin, ils chantent ensemble, à voix basse, un chant de chorale que ni l’un ni l’autre n’a appris ici.": "At three in the morning they sing together, softly, a choir song neither of them learned here.",
    "À trois heures du matin, ils chantent ensemble. Leurs voix sifflent à travers des trachées recousues, et un filet rosé coule de la commissure de l’un à chaque note haute.": "At three in the morning they sing together. Their voices whistle through restitched windpipes, and a pink trickle runs from the corner of one’s mouth on every high note.",
    "Ça n’a pas d’importance.": "It doesn’t matter.",
    "ÉNERGIE {n}%": "POWER {n}%",
    "ÉTAPE {n}": "STEP {n}",
    "Élever": "Raise",
    "Énergie": "Power",
    "État biologique": "Biological state",
    "Éveil incomplet": "Incomplete awakening",
    "SUITE": "NEXT",
    "CAMPAGNE": "CAMPAIGN",
    "CONTINUER": "CONTINUE",
    "JOUER": "PLAY",
    "IMPULSION": "PULSE",
    "REJOUER": "REPLAY",
    "ATTRIBUER": "ASSIGN",
    "RETIRER": "REMOVE",
    "CALIBRATION": "CALIBRATION",
    "OUI": "YES",
    "NON": "NO",
    "JOUR": "DAY",
    "REPOS": "REST",
    "VOIR": "VIEW",
    "Mobilité {n}": "Mobility {n}",
    "Cognition {n}": "Cognition {n}",
    "Perception {n}": "Perception {n}",
    "Obéissance {n}": "Obedience {n}",
    "Empathie {n}": "Empathy {n}",
    "Confiance {n}": "Trust {n}",
    "Curiosité {n}": "Curiosity {n}",
    "Attachement {n}": "Attachment {n}",
    "Terminer la conversation": "End the conversation",
    "Amélioration inconnue.": "Unknown upgrade.",
    "Anomalies remarquées": "Anomalies noticed",
    "Assemblage engagé": "Assembly committed",
    "compatibilité projetée {n} %.": "projected compatibility {n}%.",
    "Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie.": "No arc has reached its threshold; this outcome remains the most developed.",
    "Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie du dossier.": "No arc has reached its threshold; this outcome remains the most developed in the file.",
    "Aucun nouveau sujet de conversation pour l’instant : faites-le progresser.": "No new topic for now: help him progress.",
    "Aucun sujet éveillé.": "No awakened subject.",
    "Aucune donnée": "No data",
    "Aucune réanimation en cours.": "No reanimation in progress.",
    "Aucune sauvegarde valide trouvée.": "No valid save found.",
    "Aucune sortie n’est possible maintenant.": "No outing is possible right now.",
    "Autonomie physique et mentale suffisante pour le dehors.": "Enough physical and mental autonomy for the outside.",
    "Autonomie à deux et faible exposition.": "Autonomy as a pair and low exposure.",
    "Budget insuffisant": "Insufficient budget",
    "{n} crédits manquants.": "{n} credits short.",
    "Catalogue renouvelé. Les anciens choix ont été libérés.": "Catalogue renewed. Previous choices have been released.",
    "Ce sujet de conversation n’est pas disponible.": "This topic is not available.",
    "Cet événement n’est plus actif.": "This event is no longer active.",
    "Cette action est indisponible.": "This action is unavailable.",
    "Cette sortie a déjà été effectuée.": "This outing has already been done.",
    "Choisir une conclusion": "Choose an ending",
    "Cognition, empathie, confiance et choix bienveillants.": "Cognition, empathy, trust and kind choices.",
    "Communication intentionnelle observée.": "Intentional communication observed.",
    "Connexion rétablie.": "Connection restored.",
    "Consolider le protocole": "Consolidate the protocol",
    "Construire la confiance": "Build trust",
    "Couverture crédible": "Credible cover",
    "Cycle nocturne de {n} h terminé.": "Night cycle of {n} h complete.",
    "Cycle nocturne de {n} h {n} min terminé.": "Night cycle of {n} h {n} min complete.",
    "Cycle nocturne de {n} min terminé.": "Night cycle of {n} min complete.",
    "Donneur identifié": "Donor identified",
    "Données, reproductibilité et valeur scientifique clandestine.": "Data, reproducibility and clandestine scientific value.",
    "Dossier JSON exporté.": "JSON file exported.",
    "Dossier importé avec succès.": "File imported successfully.",
    "Dossier sauvegardé localement.": "File saved locally.",
    "Dossier sauvegardé. Retour au titre.": "File saved. Back to the title screen.",
    "Début du jour {n}": "Start of day {n}",
    "Dégradation rapide. Une intervention immédiate est indispensable.": "Rapid deterioration. Immediate intervention is essential.",
    "Développer l’autonomie": "Develop autonomy",
    "Empathie, cognition et lien : ils chantent ensemble.": "Empathy, cognition and bond: they sing together.",
    "Enquête probable": "Investigation likely",
    "Exige la mort de l’un des jumeaux.": "Requires the death of one twin.",
    "Exige deux sujets vivants.": "Requires two living subjects.",
    "Force et obéissance obtenues par le conditionnement.": "Strength and obedience obtained through conditioning.",
    "Homéostasie avancée": "Advanced homeostasis",
    "Homéostasie avancée atteinte.": "Advanced homeostasis reached.",
    "Héritage de campagne": "Campaign legacy",
    "Héritage du prologue appliqué": "Prologue legacy applied",
    "Identité": "Identity",
    "Identité résiduelle": "Residual identity",
    "Il a besoin de silence. Nouvelle conversation dans {n} h.": "He needs silence. Next conversation in {n} h.",
    "Il a besoin de silence. Nouvelle conversation dans {n} h {n} min.": "He needs silence. Next conversation in {n} h {n} min.",
    "Il a besoin de silence. Nouvelle conversation dans {n} min.": "He needs silence. Next conversation in {n} min.",
    "Il comprend davantage qu’il ne vous fait confiance. Il observe les issues.": "He understands more than he trusts you. He watches the exits.",
    "Il faut deux sujets vivants.": "Two living subjects are needed.",
    "Il faut identifier au moins {n} donneurs ({n}/{n}).": "At least {n} donors must be identified ({n}/{n}).",
    "Il recherche le contact, comprend les émotions et initie des échanges.": "He seeks contact, understands emotions and starts exchanges.",
    "Il teste, mémorise et commence à prévoir les conséquences.": "He tests, memorises and starts to anticipate consequences.",
    "Il évite les stimuli nouveaux et surveille constamment vos gestes.": "He avoids new stimuli and constantly watches your movements.",
    "Import refusé : le fichier est invalide, incomplet ou trop volumineux.": "Import refused: the file is invalid, incomplete or too large.",
    "Initialisation d’un nouveau protocole.": "Initialising a new protocol.",
    "Instabilité majeure": "Major instability",
    "Intégrité tissulaire trop faible.": "Tissue integrity too low.",
    "Jour {n}.": "Day {n}.",
    "De nouvelles possibilités apparaissent à l’extérieur.": "New opportunities appear outside.",
    "La couverture du laboratoire est fragile. Évitez les approches directes et améliorez le camouflage.": "The lab’s cover is fragile. Avoid direct approaches and improve concealment.",
    "La déshydratation accélère les complications et la perte d’intégrité.": "Dehydration speeds up complications and loss of integrity.",
    "La force est devenue sa première réponse à l’incertitude.": "Force has become his first response to uncertainty.",
    "La peur et la douleur sont proches de déclencher une réaction violente.": "Fear and pain are close to triggering a violent reaction.",
    "La question de son identité a déjà été tranchée.": "The question of his identity has already been settled.",
    "La sauvegarde locale est indisponible. Exportez le dossier avant de quitter.": "Local save is unavailable. Export the file before leaving.",
    "La sauvegarde locale n’a pas pu être effacée sur cet appareil.": "The local save could not be deleted on this device.",
    "La survie est assurée pour l’instant ; la qualité de la relation déterminera les conclusions possibles.": "Survival is assured for now; the quality of the relationship will decide the possible endings.",
    "Le catalogue est fermé.": "The catalogue is closed.",
    "Le protocole attend sa conclusion.": "The protocol awaits its ending.",
    "Le protocole attend votre conclusion.": "The protocol awaits your ending.",
    "Le protocole attend votre décision finale.": "The protocol awaits your final decision.",
    "Le protocole chirurgical est déjà terminé.": "The surgical protocol is already complete.",
    "Le protocole est arrivé à son terme. Consultez les issues rendues possibles par vos décisions.": "The protocol has reached its end. Review the outcomes your decisions have made possible.",
    "Le protocole n’a pas encore produit de sujet.": "The protocol has not yet produced a subject.",
    "Le quatorzième jour est atteint.": "The fourteenth day has been reached.",
    "Le protocole exige une conclusion.": "The protocol demands an ending.",
    "Le silence retombe.": "Silence falls again.",
    "Le sujet est trop épuisé.": "The subject is too exhausted.",
    "Le sujet n’est pas disponible.": "The subject is not available.",
    "Le sujet n’est pas encore éveillé.": "The subject is not awake yet.",
    "Le temps ne peut pas être avancé maintenant.": "Time cannot be advanced right now.",
    "Les archives des donneurs ne sont accessibles qu’à partir du jour {n}.": "Donor archives are only accessible from day {n}.",
    "Les jonctions sont propres et la perfusion synthétique reste régulière.": "The junctions are clean and the synthetic perfusion stays steady.",
    "Les ordres sont suivis rapidement, surtout pour éviter une conséquence.": "Orders are followed quickly, mainly to avoid consequences.",
    "Les réserves sont basses. Nourrir le sujet protège les prochaines heures.": "Reserves are low. Feeding the subject protects the coming hours.",
    "Les tissus répondent au protocole avec une marge de sécurité modérée.": "The tissue responds to the protocol with a moderate safety margin.",
    "Lien affectif, stabilité et volonté de rester.": "Emotional bond, stability and the will to stay.",
    "Lien des jumeaux": "Twin bond",
    "Lien d’attachement réciproque établi.": "Mutual attachment established.",
    "Lien fort entre les jumeaux, confiance et santé.": "Strong bond between the twins, trust and health.",
    "Lien réciproque": "Mutual bond",
    "Lucide et méfiant": "Lucid and wary",
    "L’assemblage n’est plus modifiable.": "The assembly can no longer be changed.",
    "L’export a échoué sur cet appareil.": "Export failed on this device.",
    "L’intégrité biologique devient prioritaire. Un diagnostic ou un soin évitera une cascade de complications.": "Biological integrity is now the priority. A diagnostic or treatment will prevent a cascade of complications.",
    "L’un des jumeaux est mort ; l’autre reste.": "One twin is dead; the other remains.",
    "L’état reste récupérable, mais les réserves sont limitées.": "The condition is still recoverable, but reserves are limited.",
    "Maintenez les besoins, diversifiez les interactions et préparez plusieurs issues avant le jour {n}.": "Keep needs up, vary interactions and prepare several outcomes before day {n}.",
    "Marche autonome observée.": "Independent walking observed.",
    "Mode hors ligne actif · la campagne reste jouable.": "Offline mode active · the campaign remains playable.",
    "Mélanges nutritifs": "Nutrient blends",
    "Nouveau catalogue biologique reçu.": "New biological catalogue received.",
    "Sélection réinitialisée.": "Selection reset.",
    "ORPHÉE verse une avance de {n} crédits pour l’entretien du second sujet.": "ORPHÉE advances {n} credits for the upkeep of the second subject.",
    "Obéissance et force obtenues par le conditionnement.": "Obedience and strength obtained through conditioning.",
    "Plusieurs jonctions perdent leur cohésion et les complications progressent.": "Several junctions are losing cohesion and complications are progressing.",
    "Premier réveil": "First awakening",
    "Protocole ouvert.": "Protocol opened.",
    "Neuf modules biologiques doivent être sélectionnés.": "Nine biological modules must be selected.",
    "Renseignez l’opérateur et le laboratoire.": "Enter the operator and the laboratory.",
    "Réanimation prête.": "Reanimation ready.",
    "Qualité opératoire {n} %.": "Surgical quality {n}%.",
    "Réanimation terminée. Nommez le sujet.": "Reanimation complete. Name the subject.",
    "Récupération exceptionnelle": "Exceptional recovery",
    "Réduire l’exposition": "Reduce exposure",
    "Réplique inconnue.": "Unknown reply.",
    "Réponse empathique": "Empathic response",
    "Réponse empathique stable observée.": "Stable empathic response observed.",
    "Résolvez d’abord la situation en cours.": "Resolve the current situation first.",
    "Rétablir la nutrition": "Restore nutrition",
    "Rétablir l’hydratation": "Restore hydration",
    "Sauvegarde locale effacée.": "Local save deleted.",
    "Social émergent": "Emerging social",
    "Sortie réussie": "Successful outing",
    "Stabiliser les tissus": "Stabilise the tissue",
    "Stabilité fragile": "Fragile stability",
    "Surveillance renforcée": "Close monitoring",
    "Tous les donneurs ont été identifiés.": "All donors have been identified.",
    "Toutes les calibrations doivent être terminées.": "All calibrations must be completed.",
    "Un apprentissage mesuré ouvre des solutions au-delà du simple contrôle.": "Measured learning opens solutions beyond mere control.",
    "Une erreur inattendue a interrompu cette action.": "An unexpected error interrupted this action.",
    "Une fois par jour.": "Once a day.",
    "Une seule enquête par jour : les recoupements demandent du temps.": "One investigation per day: cross-checking takes time.",
    "Une situation urgente doit d’abord être résolue.": "An urgent situation must be resolved first.",
    "VALIDER LA MESURE STATIQUE": "CONFIRM THE STATIC READING",
    "Verrouillage précis": "Precise lock",
    "Votre présence constitue son principal repère de sécurité.": "Your presence is his main anchor of safety.",
    "Vous l’avez traitée comme quelqu’un.": "You treated it like someone.",
    "Vous l’avez traitée comme une donnée.": "You treated it like data.",
    "Vous l’avez traitée comme une menace.": "You treated it like a threat.",
    "Le NEX ne tiendra plus longtemps.": "The NEX will not hold much longer.",
    "Vous vous occupez maintenant de {name}.": "You are now caring for {name}.",
    "Vue générale": "Overview",
    "{name} a été délaissé hier.": "{name} was neglected yesterday.",
    "{name2} a été délaissé hier.": "{name2} was neglected yesterday.",
    "La jalousie monte entre les jumeaux.": "Jealousy is growing between the twins.",
    "{name2} s’éveille sur la seconde table.": "{name2} wakes on the second table.",
    "Les deux sujets se regardent avant de vous regarder.": "The two subjects look at each other before they look at you.",
    "{dead} est mort.": "{dead} is dead.",
    "{name} reste seul, et ne quitte plus la table vide.": "{name} is left alone, and never leaves the empty table.",
    "résultat partiel": "partial result",
    "réussite exceptionnelle": "exceptional success",
    "réussite": "success",
    "échec": "failure",
    "installé": "installed",
    "niveau {n}.": "level {n}.",
    "{name} ouvre les yeux.": "{name} opens his eyes.",
    "Le jour {n} commence.": "Day {n} begins.",
    "terminé.": "complete.",
    "{name} et {name2}.": "{name} and {name2}.",
    "aucun changement notable.": "no notable change.",
    "Récupération minimale.": "Minimal recovery.",
    "Conversation": "Conversation",
    "Écran titre.": "Title screen.",
    "État du protocole": "Protocol status",
    "Étude comparative complète, valeur pour Asclépios.": "Complete comparative study, valuable to Asclépios.",
    "Éveil récent": "Recent awakening",
    "Le sujet n’est pas assez stable.": "The subject is not stable enough.",
    "Exportez d’abord le dossier depuis l’onglet Sauvegardes si vous souhaitez le conserver.": "Export the file from the Saves tab first if you want to keep it.",
    "Disponible à partir du jour {n}.": "Available from day {n}.",
    "Mode Explicite — Contenu réservé aux adultes : images alternatives avec ecchymoses et taches séchées, descriptions crues de chair cousue, de décomposition, de sang et de violence corporelle. Les règles et l’équilibrage restent identiques.": "Explicit Mode — Adults only: alternate artwork depicting bruising and dried stains, and graphic descriptions of stitched flesh, decay, blood and bodily violence. Rules and balance are unchanged.",
    "+{n} Crédits": "+{n} Credits",
    "{n} Crédits": "{n} Credits",
    "+{n} Crédits (jumeau)": "+{n} Credits (twin)",
    "{n} Crédits (jumeau)": "{n} Credits (twin)",
    "+{n} Recherche": "+{n} Research",
    "{n} Recherche": "{n} Research",
    "+{n} Recherche (jumeau)": "+{n} Research (twin)",
    "{n} Recherche (jumeau)": "{n} Research (twin)",
    "+{n} Suspicion": "+{n} Suspicion",
    "{n} Suspicion": "{n} Suspicion",
    "+{n} Suspicion (jumeau)": "+{n} Suspicion (twin)",
    "{n} Suspicion (jumeau)": "{n} Suspicion (twin)",
    "+{n} Énergie": "+{n} Power",
    "+{n} Énergie (jumeau)": "+{n} Power (twin)",
    "{n} Énergie (jumeau)": "{n} Power (twin)",
    "+{n} Éthique": "+{n} Ethics",
    "{n} Éthique": "{n} Ethics",
    "Éthique": "Ethics",
    "+{n} Éthique (jumeau)": "+{n} Ethics (twin)",
    "{n} Éthique (jumeau)": "{n} Ethics (twin)",
    "+{n} Hydratation": "+{n} Hydration",
    "+{n} Hydratation (jumeau)": "+{n} Hydration (twin)",
    "{n} Hydratation (jumeau)": "{n} Hydration (twin)",
    "+{n} Antiseptiques": "+{n} Antiseptics",
    "{n} Antiseptiques": "{n} Antiseptics",
    "Antiseptiques": "Antiseptics",
    "+{n} Antiseptiques (jumeau)": "+{n} Antiseptics (twin)",
    "{n} Antiseptiques (jumeau)": "{n} Antiseptics (twin)",
    "+{n} Stabilisants": "+{n} Stabilisers",
    "{n} Stabilisants": "{n} Stabilisers",
    "Stabilisants": "Stabilisers",
    "+{n} Stabilisants (jumeau)": "+{n} Stabilisers (twin)",
    "{n} Stabilisants (jumeau)": "{n} Stabilisers (twin)",
    "+{n} Sédatifs": "+{n} Sedatives",
    "{n} Sédatifs": "{n} Sedatives",
    "Sédatifs": "Sedatives",
    "+{n} Sédatifs (jumeau)": "+{n} Sedatives (twin)",
    "{n} Sédatifs (jumeau)": "{n} Sedatives (twin)",
    "+{n} Pièces": "+{n} Parts",
    "{n} Pièces": "{n} Parts",
    "Pièces": "Parts",
    "+{n} Pièces (jumeau)": "+{n} Parts (twin)",
    "{n} Pièces (jumeau)": "{n} Parts (twin)",
    "+{n} Câblage": "+{n} Wiring",
    "{n} Câblage": "{n} Wiring",
    "Câblage": "Wiring",
    "+{n} Câblage (jumeau)": "+{n} Wiring (twin)",
    "{n} Câblage (jumeau)": "{n} Wiring (twin)",
    "+{n} Archives": "+{n} Archives",
    "{n} Archives": "{n} Archives",
    "Archives": "Archives",
    "+{n} Archives (jumeau)": "+{n} Archives (twin)",
    "{n} Archives (jumeau)": "{n} Archives (twin)",
    "+{n} Nutrition": "+{n} Nutrition",
    "{n} Nutrition": "{n} Nutrition",
    "+{n} Nutrition (jumeau)": "+{n} Nutrition (twin)",
    "{n} Nutrition (jumeau)": "{n} Nutrition (twin)",
    "+{n} Intégrité": "+{n} Integrity",
    "{n} Intégrité": "{n} Integrity",
    "+{n} Intégrité (jumeau)": "+{n} Integrity (twin)",
    "{n} Intégrité (jumeau)": "{n} Integrity (twin)",
    "+{n} Complications": "+{n} Complications",
    "{n} Complications": "{n} Complications",
    "+{n} Complications (jumeau)": "+{n} Complications (twin)",
    "{n} Complications (jumeau)": "{n} Complications (twin)",
    "+{n} Stress": "+{n} Stress",
    "{n} Stress": "{n} Stress",
    "+{n} Stress (jumeau)": "+{n} Stress (twin)",
    "{n} Stress (jumeau)": "{n} Stress (twin)",
    "+{n} Fatigue": "+{n} Fatigue",
    "{n} Fatigue": "{n} Fatigue",
    "+{n} Fatigue (jumeau)": "+{n} Fatigue (twin)",
    "{n} Fatigue (jumeau)": "{n} Fatigue (twin)",
    "+{n} Force": "+{n} Strength",
    "{n} Force": "{n} Strength",
    "Force": "Strength",
    "+{n} Force (jumeau)": "+{n} Strength (twin)",
    "{n} Force (jumeau)": "{n} Strength (twin)",
    "+{n} Mobilité": "+{n} Mobility",
    "{n} Mobilité": "{n} Mobility",
    "Mobilité": "Mobility",
    "+{n} Mobilité (jumeau)": "+{n} Mobility (twin)",
    "{n} Mobilité (jumeau)": "{n} Mobility (twin)",
    "+{n} Cognition": "+{n} Cognition",
    "{n} Cognition": "{n} Cognition",
    "Cognition": "Cognition",
    "+{n} Cognition (jumeau)": "+{n} Cognition (twin)",
    "{n} Cognition (jumeau)": "{n} Cognition (twin)",
    "+{n} Perception": "+{n} Perception",
    "{n} Perception": "{n} Perception",
    "Perception": "Perception",
    "+{n} Perception (jumeau)": "+{n} Perception (twin)",
    "{n} Perception (jumeau)": "{n} Perception (twin)",
    "+{n} Obéissance": "+{n} Obedience",
    "{n} Obéissance": "{n} Obedience",
    "Obéissance": "Obedience",
    "+{n} Obéissance (jumeau)": "+{n} Obedience (twin)",
    "{n} Obéissance (jumeau)": "{n} Obedience (twin)",
    "+{n} Empathie": "+{n} Empathy",
    "{n} Empathie": "{n} Empathy",
    "Empathie": "Empathy",
    "+{n} Empathie (jumeau)": "+{n} Empathy (twin)",
    "{n} Empathie (jumeau)": "{n} Empathy (twin)",
    "+{n} Agressivité": "+{n} Aggression",
    "{n} Agressivité": "{n} Aggression",
    "+{n} Agressivité (jumeau)": "+{n} Aggression (twin)",
    "{n} Agressivité (jumeau)": "{n} Aggression (twin)",
    "+{n} Curiosité": "+{n} Curiosity",
    "{n} Curiosité": "{n} Curiosity",
    "Curiosité": "Curiosity",
    "+{n} Curiosité (jumeau)": "+{n} Curiosity (twin)",
    "{n} Curiosité (jumeau)": "{n} Curiosity (twin)",
    "+{n} Attachement": "+{n} Attachment",
    "{n} Attachement": "{n} Attachment",
    "+{n} Attachement (jumeau)": "+{n} Attachment (twin)",
    "{n} Attachement (jumeau)": "{n} Attachment (twin)",
    "+{n} Peur": "+{n} Fear",
    "{n} Peur": "{n} Fear",
    "Peur": "Fear",
    "+{n} Peur (jumeau)": "+{n} Fear (twin)",
    "{n} Peur (jumeau)": "{n} Fear (twin)",
    "+{n} Confiance": "+{n} Trust",
    "{n} Confiance": "{n} Trust",
    "+{n} Confiance (jumeau)": "+{n} Trust (twin)",
    "{n} Confiance (jumeau)": "{n} Trust (twin)",
    "+{n} Lien des jumeaux": "+{n} Twin bond",
    "{n} Lien des jumeaux": "{n} Twin bond",
    "+{n} Lien des jumeaux (jumeau)": "+{n} Twin bond (twin)",
    "{n} Lien des jumeaux (jumeau)": "{n} Twin bond (twin)",
    "+{n} Rivalité": "+{n} Rivalry",
    "{n} Rivalité": "{n} Rivalry",
    "Rivalité": "Rivalry",
    "+{n} Rivalité (jumeau)": "+{n} Rivalry (twin)",
    "{n} Rivalité (jumeau)": "{n} Rivalry (twin)",
    "+{n} Imitation": "+{n} Imitation",
    "{n} Imitation": "{n} Imitation",
    "Imitation": "Imitation",
    "+{n} Imitation (jumeau)": "+{n} Imitation (twin)",
    "{n} Imitation (jumeau)": "{n} Imitation (twin)",
    "+{n} Mélanges nutritifs": "+{n} Nutrient blends",
    "+{n} Mélanges nutritifs (jumeau)": "+{n} Nutrient blends (twin)",
    "{n} Mélanges nutritifs (jumeau)": "{n} Nutrient blends (twin)",
    "{name2} et {name}.": "{name2} and {name}.",
    "{name} s’éveille sur la seconde table.": "{name} wakes on the second table.",
    "+{n} recherche.": "+{n} research.",
    "{name2} ouvre les yeux.": "{name2} opens his eyes.",
    "{name2} reste seul, et ne quitte plus la table vide.": "{name2} is left alone, and never leaves the empty table.",
    "{name2} se tient debout au milieu du laboratoire.": "{name2} stands in the middle of the lab.",
    "Parler avec {name2}": "Talk with {name2}",
    "Vous vous occupez maintenant de {name2}.": "You are now caring for {name2}.",
    "S’occuper de {name2}": "Look after {name2}",
    "S’occuper de {name}": "Look after {name}",
    "Actif": "Active",
    "Jumeaux": "Twins",
    "Seul": "Alone",
    "À deux": "Together",
    "intégrité {n} %": "integrity {n}%",
    "nutrition {n} %": "nutrition {n}%",
    "stress {n} %": "stress {n}%",
    "Lien": "Bond",
    "Fin — Effondrement biologique": "Ending — Biological collapse",
    "Fin — Le sous-sol ouvert": "Ending — The basement opened",
    "Fin — La porte dans la nuit": "Ending — The door in the night",
    "Fin — Une personne incomplète": "Ending — An incomplete person",
    "Fin — Le pacte clandestin": "Ending — The clandestine pact",
    "Fin — Conditionné": "Ending — Conditioned",
    "Fin — Le dehors": "Ending — Outside",
    "Fin — Protocole Lazarus": "Ending — Lazarus Protocol",
    "LOT JUMELÉ — vous assemblez le premier sujet ; le second sera composé automatiquement à partir des modules voisins du même accident.": "TWIN BATCH — you assemble the first subject; the second is composed automatically from neighbouring modules from the same accident.",
    "SECOND SUJET": "SECOND SUBJECT",
    "TERMINEZ L’ACTE I": "FINISH ACT I",
    "Commande à Vasquez.": "Order from Vasquez.",
    "Identités": "Identities",
    "Les morts qui l’habitent": "The dead who live in him",
    "ENQUÊTER SUR UN DONNEUR": "INVESTIGATE A DONOR",
    "Aucun donneur identifié pour l’instant.": "No donor identified yet.",
    "À QUI APPARTIENT CE CORPS ?": "WHO DOES THIS BODY BELONG TO?",
    "Décider de son identité": "Decide his identity",
    "Décision irréversible. Elle oriente durablement sa personnalité.": "Irreversible decision. It shapes his personality for good.",
    "IDENTITÉ TRANCHÉE": "IDENTITY SETTLED",
    "Recoupez registres, avis de décès et dossiers de prélèvement pour découvrir qui étaient les donneurs. Chaque révélation éveille des souvenirs qui ne lui appartiennent pas.": "Cross-check registers, death notices and harvest files to find out who the donors were. Each revelation wakes memories that are not his own.",
    "Anatomie": "Anatomy",
    "Journal": "Journal",
    "Sauvegardes": "Saves",
    "Conclusion": "Ending",
    "Journal chronologique": "Chronological journal",
    "{n} entrées conservées localement.": "{n} entries kept locally.",
    "Nutrition doit atteindre {n}.": "Nutrition must reach {n}.",
    "Nutrition trop basse.": "Nutrition too low.",
    "Hydratation doit atteindre {n}.": "Hydration must reach {n}.",
    "Hydratation trop basse.": "Hydration too low.",
    "Intégrité doit atteindre {n}.": "Integrity must reach {n}.",
    "Intégrité trop basse.": "Integrity too low.",
    "Complications doit atteindre {n}.": "Complications must reach {n}.",
    "Complications trop basse.": "Complications too low.",
    "Stress doit atteindre {n}.": "Stress must reach {n}.",
    "Stress trop basse.": "Stress too low.",
    "Fatigue doit atteindre {n}.": "Fatigue must reach {n}.",
    "Fatigue trop basse.": "Fatigue too low.",
    "Force doit atteindre {n}.": "Strength must reach {n}.",
    "Force trop basse.": "Strength too low.",
    "Mobilité doit atteindre {n}.": "Mobility must reach {n}.",
    "Mobilité trop basse.": "Mobility too low.",
    "Cognition doit atteindre {n}.": "Cognition must reach {n}.",
    "Cognition trop basse.": "Cognition too low.",
    "Perception doit atteindre {n}.": "Perception must reach {n}.",
    "Perception trop basse.": "Perception too low.",
    "Obéissance doit atteindre {n}.": "Obedience must reach {n}.",
    "Obéissance trop basse.": "Obedience too low.",
    "Empathie doit atteindre {n}.": "Empathy must reach {n}.",
    "Empathie trop basse.": "Empathy too low.",
    "Agressivité doit atteindre {n}.": "Aggression must reach {n}.",
    "Agressivité trop basse.": "Aggression too low.",
    "Curiosité doit atteindre {n}.": "Curiosity must reach {n}.",
    "Curiosité trop basse.": "Curiosity too low.",
    "Attachement doit atteindre {n}.": "Attachment must reach {n}.",
    "Attachement trop basse.": "Attachment too low.",
    "Peur doit atteindre {n}.": "Fear must reach {n}.",
    "Peur trop basse.": "Fear too low.",
    "Confiance doit atteindre {n}.": "Trust must reach {n}.",
    "Confiance trop basse.": "Trust too low.",
    "Énergie doit atteindre {n}.": "Power must reach {n}.",
    "Énergie trop basse.": "Power too low.",
    "Recherche doit atteindre {n}.": "Research must reach {n}.",
    "Recherche trop basse.": "Research too low.",
    "Crédits doit atteindre {n}.": "Credits must reach {n}.",
    "Crédits trop basse.": "Credits too low.",
    "Agent de sécurité": "Security guard",
    "Antiseptiques, sédatifs, et parfois des stabilisants détournés.": "Antiseptics, sedatives, and sometimes diverted stabilisers.",
    "Archives médicales": "Medical records",
    "Arrêter ce réveil": "Stop this waking",
    "Blouse de médecin": "Doctor’s white coat",
    "Blouses, uniformes d’entretien, draps. De quoi passer inaperçu.": "Coats, cleaning uniforms, sheets. Enough to go unnoticed.",
    "Cellule Hermès": "Cellule Hermès",
    "Dans le tiroir {n}, un corps non réclamé bouge les doigts. Les traces de NEX que vous avez laissées dans le système de froid ont suffi.": "In drawer {n}, an unclaimed body moves its fingers. The traces of NEX you left in the cooling system were enough.",
    "Dans le tiroir {n}, un corps non réclamé ouvre la mâchoire et la referme, encore et encore. Les traces de NEX dans le circuit de froid ont suffi à réveiller des nerfs morts.": "In drawer {n}, an unclaimed body opens its jaw and closes it, again and again. The traces of NEX in the cooling circuit were enough to wake dead nerves.",
    "Dans le tiroir {n}, un corps non réclamé ouvre la mâchoire et la referme, encore et encore. Les traces de NEX dans le système de froid ont suffi à réveiller des nerfs morts.": "In drawer {n}, an unclaimed body opens its jaw and closes it, again and again. The traces of NEX in the cooling system were enough to wake dead nerves.",
    "Deux tasses sur la paillasse, chaque nuit à trois heures.": "Two mugs on the bench, every night at three.",
    "Dire que le corps a été transféré": "Say the body was transferred",
    "Dossiers des décès non réclamés : de quoi identifier vos donneurs.": "Records of unclaimed deaths: enough to identify your donors.",
    "Du câblage, une imprimante et deux heures de travail.": "Some wiring, a printer and two hours’ work.",
    "Elle essuie la flaque avec une compresse, la sent, et la garde dans un sachet.": "She wipes up the puddle with a swab, smells it, and keeps it in a bag.",
    "Elle ne parle jamais de vous comme d’un criminel. Pas devant lui.": "She never talks about you as a criminal. Not in front of him.",
    "Elle pose son gobelet et s’en va sans finir sa phrase.": "She puts down her cup and leaves without finishing her sentence.",
    "Elle recule. Elle va chercher des preuves, maintenant.": "She steps back. She is going to look for proof now.",
    "Elle refait ses coutures avec ses propres instruments d’autopsie, la nuit, en lui parlant comme à un patient vivant.": "She redoes his seams with her own autopsy instruments, at night, talking to him like a living patient.",
    "Elle regarde la flaque, puis vous. « Montrez-moi. » Ses mains tremblent quand elle enfile ses gants.": "She looks at the puddle, then at you. “Show me.” Her hands shake as she pulls on her gloves.",
    "Elle reste longtemps immobile. Puis : « Montrez-moi. » Elle ne prévient personne. Pas encore.": "She stands still for a long time. Then: “Show me.” She tells no one. Not yet.",
    "Elle signe le formulaire de transfert. Le bras de son frère, à trois mètres d’elle, se crispe derrière la porte.": "She signs the transfer form. Her brother’s arm, three metres away, tenses behind the door.",
    "Elle signe un formulaire sans le lire. Vous gardez le stylo dans votre poche toute la nuit.": "She signs a form without reading it. You keep the pen in your pocket all night.",
    "Elle sourit pour la première fois depuis que vous la connaissez.": "She smiles for the first time since you have known her.",
    "Elle s’agenouille devant lui et lui prend le pouls par réflexe. Il se laisse faire. Elle pleure.": "She kneels in front of him and takes his pulse out of habit. He lets her. She cries.",
    "Elle vomit dans l’évier de la salle d’autopsie, puis signe. Elle ne vous regarde plus jamais en face.": "She vomits into the autopsy-room sink, then signs. She never looks you in the eye again.",
    "Elle vous le tend. Trois de vos donneurs y sont. Vous ne dites rien.": "She hands it to you. Three of your donors are in it. You say nothing.",
    "Elle vous l’a laissé « par erreur ». Si elle tombe, elle tombe avec vous.": "She left it with you “by mistake”. If she falls, she falls with you.",
    "Elle vérifie le registre devant vous. L’erreur est trop propre pour être vraie.": "She checks the register in front of you. The error is too neat to be true.",
    "Fabriquer un faux badge": "Forge a badge",
    "Fin — La Complice": "Ending — The Accomplice",
    "Fin — La Légiste parle": "Ending — The pathologist talks",
    "Fin — Le Tiroir": "Ending — The Drawer",
    "Fin — Les Noms rendus": "Ending — Names returned",
    "Fin — Les Revenants": "Ending — The Revenants",
    "Fin — Par les toits": "Ending — Over the rooftops",
    "Il continue de poser ses questions, et de regarder vos ongles.": "He keeps asking his questions, and looking at your fingernails.",
    "Il continue de poser ses questions.": "He keeps asking his questions.",
    "Il entre dans le froid sans protester. Vous refermez. Il frappe une fois, doucement.": "He steps into the cold without protest. You close it. He knocks once, softly.",
    "Il entre dans le froid, nu, à côté d’un corps qui n’a pas été réclamé. Vous refermez. Il frappe une fois, doucement, puis plus rien.": "He steps into the cold, naked, beside a body nobody claimed. You close it. He knocks once, softly, then nothing.",
    "Il est suspendu pour vol. Vous retrouvez sa blouse, avec son nom, dans votre casier : utile.": "He is suspended for theft. You find his white coat, with his name on it, in your locker: useful.",
    "Il est suspendu. Personne ne le croira plus.": "He is suspended. Nobody will believe him any more.",
    "Il hoche la tête et disparaît entre les camions. Il reviendra.": "He nods and disappears between the lorries. He will be back.",
    "Il la regarde à travers la vitre. Sa main gauche se lève toute seule, comme pour saluer.": "He watches her through the glass. His left hand rises by itself, as if to wave.",
    "Il ne résiste pas. Il vous cherche du regard.": "He does not resist. He looks for you.",
    "Il note un seul mot dans son carnet. « Merci, docteur. Vous venez de gagner du temps. »": "He writes a single word in his notebook. “Thank you, doctor. You have just bought some time.”",
    "Il part. Sa voiture reste garée devant l’hôpital jusqu’au matin.": "He leaves. His car stays parked outside the hospital until morning.",
    "Infirmière de nuit": "Night nurse",
    "La famille en larmes": "The grieving family",
    "La ronde de trois heures": "The three o’clock round",
    "La seule sortie que personne ne surveille. Le vent, la ville, et le vide.": "The only exit nobody watches. The wind, the city, and the drop.",
    "La sécurité le sort du tiroir à la barre à mine. Une couture du ventre lâche sur le carrelage, devant elle.": "Security prise him out of the drawer with a crowbar. A belly seam gives way on the tiles, in front of her.",
    "Laisser le sujet la voir de loin": "Let the subject see her from afar",
    "Laisser le sujet tenir sa main": "Let the subject hold its hand",
    "Lazarus vient le chercher. Sous le pont de la Lys, ils sont six à l’attendre. Vous n’êtes plus le seul à décider de ce qu’ils deviennent.": "Lazarus comes for him. Under the Lys bridge, six of them are waiting. You are no longer the only one deciding what they become.",
    "Lazarus vous attend sur le quai. Ses coutures du cou ont été refaites, maladroitement, par quelqu’un d’autre que vous.": "Lazarus is waiting for you on the dock. His neck seams have been redone, clumsily, by someone other than you.",
    "Lazarus vous fait un signe depuis l’autre rive.": "Lazarus waves at you from the other bank.",
    "Le Dr Sorel a tout raconté. La sécurité trouve le tiroir {n} ouvert, le sujet assis à l’intérieur, qui vous attendait.": "Dr Sorel has told everything. Security finds drawer {n} open, the subject sitting inside it, waiting for you.",
    "Le Dr Sorel au café": "Dr Sorel at the coffee machine",
    "Le Dr Sorel tire le tiroir {n}. Vide, à part un fil de suture et une flaque rosée sur l’inox. « Il y avait un homme dedans hier. »": "Dr Sorel pulls out drawer {n}. Empty, apart from a suture thread and a pinkish puddle on the steel. “There was a man in here yesterday.”",
    "Le Dr Sorel tire le tiroir {n}. Vide. « Il y avait un homme dedans hier. Vous savez où il est ? »": "Dr Sorel pulls out drawer {n}. Empty. “There was a man in here yesterday. Do you know where he is?”",
    "Le Dr Sorel vous suivra à l’acte IV avec ses instruments.": "Dr Sorel will follow you into Act IV with her instruments.",
    "Le Sous-sol {n} brûle. Vous regardez les flammes depuis l’autre trottoir.": "Basement {n} is burning. You watch the flames from across the street.",
    "Le badge révoqué": "The revoked badge",
    "Le cacher dans un tiroir": "Hide him in a drawer",
    "Le coucher sous un drap": "Lay him under a sheet",
    "Le couloir aux veilleuses vertes ; vos pas résonnent.": "The corridor with its green night lights; your footsteps echo.",
    "Le jour, il dort dans le tiroir réfrigéré ; sa peau marbre de froid, ses ongles noircissent. La nuit, vous le dégelez sur la table.": "By day he sleeps in the refrigerated drawer; his skin mottles with cold, his nails blacken. At night you thaw him out on the table.",
    "Le signaler pour vol à votre place": "Report him for theft in your place",
    "Le sujet les regarde longtemps. Son bras gauche tremble.": "The subject looks at them for a long time. His left arm trembles.",
    "Le sujet prend la main froide jusqu’à ce qu’elle s’arrête. Il ne lâche qu’après.": "The subject holds the cold hand until it stops. He only lets go afterwards.",
    "Le sujet prend la main froide, gluante, jusqu’à ce qu’elle cesse de se refermer sur la sienne.": "The subject holds the cold, sticky hand until it stops closing around his own.",
    "Le sujet vit dans le tiroir {n}, sorti la nuit, rangé le jour. Il est votre meilleure donnée et votre pire secret.": "The subject lives in drawer {n}, out at night, stored by day. He is your best data and your worst secret.",
    "Le tiroir {n} est le seul qui reste fermé à clé.": "Drawer {n} is the only one that stays locked.",
    "Le vent fait claquer la porte du toit.": "The wind slams the roof door.",
    "Les Revenants libres existent. Ils pèseront sur la fin de la campagne.": "The Free Revenants exist. They will weigh on the end of the campaign.",
    "Les Veilleurs deviennent vos alliés : les familles vous aideront à l’acte IV.": "The Watchers become your allies: the families will help you in Act IV.",
    "Les familles y veillent. On y laisse des objets pour les morts.": "Families keep vigil here. People leave objects for the dead.",
    "Les livraisons de nuit : vivres, pièces, et le coursier de Vasquez.": "Night deliveries: food, parts, and Vasquez’s courier.",
    "Les néons du couloir B se rallument un par un.": "The neon lights of corridor B come back on one by one.",
    "Lui demander de voir le carnet.": "Ask to see the notebook.",
    "Lui montrer le corps, apprêté": "Show her the body, prepared",
    "Lui offrir un café et une histoire": "Buy him a coffee and a story",
    "Lui parler d’ORPHÉE.": "Tell him about ORPHÉE.",
    "Lui présenter le sujet.": "Introduce her to the subject.",
    "Médecin légiste, CHU Saint-Aubert": "Pathologist, Saint-Aubert Hospital",
    "Nadia Sorel signe désormais les certificats en connaissance de cause. Vous êtes deux à porter ce secret, et le sujet a deux gardiens.": "Nadia Sorel now signs the certificates knowing the truth. Two of you carry this secret, and the subject has two guardians.",
    "Ne rien dire de plus.": "Say nothing more.",
    "Ne rien faire": "Do nothing",
    "ORPHÉE avait tout prévu, même ça.": "ORPHÉE had planned everything, even this.",
    "Observer et mesurer": "Observe and measure",
    "On retrouve, près du garde-corps, une blouse pliée et deux doigts arrachés à la grille. Rien en bas.": "By the railing they find a folded white coat and two fingers torn off on the mesh. Nothing below.",
    "Parfois, la nuit, on entend frapper doucement de l’intérieur.": "Sometimes, at night, you hear soft knocking from inside.",
    "Passer désormais par le toit": "Go via the roof from now on",
    "Personne ne regarde ceux qui nettoient.": "Nobody looks at the people who clean.",
    "Personne ne viendra les chercher. Vous, si.": "Nobody will come for them. You will.",
    "Plus long, plus froid : le sujet laisse des lambeaux de peau gelée sur la rambarde.": "Longer, colder: the subject leaves strips of frozen skin on the railing.",
    "Pour la première fois, vous êtes celui qu’on observe.": "For the first time, you are the one being watched.",
    "Quai de livraison": "Loading dock",
    "Quarante-huit tiroirs. Onze non réclamés.": "Forty-eight drawers. Eleven unclaimed.",
    "Quarante-huit tiroirs. Onze non réclamés. Vous les ouvrez un par un et choisissez sur pièce.": "Forty-eight drawers. Eleven unclaimed. You open them one by one and choose by inspection.",
    "Répondre calmement, sans rien donner.": "Answer calmly, giving nothing away.",
    "Son badge, encore tiède de sa poche. Si elle tombe, elle tombe avec vous.": "Her badge, still warm from her pocket. If she falls, she falls with you.",
    "Son visage se décompose. Elle signera ce qu’il faudra. Elle ne vous le pardonnera jamais.": "Her face falls apart. She will sign whatever is needed. She will never forgive you.",
    "Sorel a vu le sujet": "Sorel has seen the subject",
    "Sorel ouvre le tiroir": "Sorel opens the drawer",
    "Sous le pont, six corps cousus de toutes les teintes. L’un d’eux porte encore une étiquette d’orteil.": "Under the bridge, six stitched bodies of every skin tone. One still wears a toe tag.",
    "Un badge plastifié : « Technicien de chambre mortuaire ».": "A laminated badge: “Mortuary technician”.",
    "Un cercueil ouvert attend la levée du corps ; la famille a laissé une photo sur la poitrine.": "An open coffin awaits collection; the family has left a photo on the chest.",
    "Un corps de plus sur un brancard, sous un drap qui colle à ses sutures humides. Il ne respire plus pendant quatre minutes.": "One more body on a trolley, under a sheet that sticks to his wet sutures. He does not breathe for four minutes.",
    "Un corps de plus sur un brancard. Il retient sa respiration plus longtemps que vous ne l’auriez cru possible.": "One more body on a trolley. He holds his breath longer than you would have thought possible.",
    "Un corps se réveille": "A body wakes",
    "Un interne vous a vu sortir de la pharmacie avec un sac qui gouttait. Il pose des questions faussement anodines à la cafétéria.": "A junior doctor saw you leave the pharmacy with a dripping bag. He asks casual-sounding questions in the canteen.",
    "Un interne vous a vu sortir de la pharmacie avec un sac. Il pose des questions faussement anodines à la cafétéria.": "A junior doctor saw you leave the pharmacy with a bag. He asks casual-sounding questions in the canteen.",
    "Un médecin dans un couloir n’étonne personne.": "A doctor in a corridor surprises nobody.",
    "Un patient vous regarde passer avec un sac mortuaire vide sous le bras. Il ne dit rien. Il sait.": "A patient watches you walk past with an empty body bag under your arm. He says nothing. He knows.",
    "Un revenant de plus dans Varenne. Hermès élargit son enquête.": "One more revenant in Varenne. Hermès widens its inquiry.",
    "Un service silencieux. Des poches d’hydratation, et des patients qui ne dorment pas.": "A quiet ward. Hydration packs, and patients who do not sleep.",
    "Un sujet fait de corps que personne n’a réclamés, au cœur d’un hôpital en activité. Débloqué après une fin de l’acte II.": "A subject made of bodies nobody claimed, inside a working hospital. Unlocked after any Act II ending.",
    "Un visiteur poli": "A polite visitor",
    "Une femme demande à voir son frère, mort mardi. Le tiroir {n} contient ce qui reste de lui, sans le bras gauche, que porte votre sujet.": "A woman asks to see her brother, who died on Tuesday. Drawer {n} holds what is left of him, minus the left arm your subject is wearing.",
    "Une femme demande à voir son frère, mort mardi. Le tiroir {n} est vide : son bras gauche est sur votre sujet.": "A woman asks to see her brother, who died on Tuesday. Drawer {n} is empty: his left arm is on your subject.",
    "Une femme dépose des fleurs devant le tiroir {n}.": "A woman lays flowers in front of drawer {n}.",
    "Une femme en blouse, de dos, signe un registre.": "A woman in a white coat, back turned, signs a register.",
    "Une histoire de conservation des tissus, avec des détails assez écœurants pour qu’il cesse de demander.": "A story about tissue preservation, with details revolting enough that he stops asking.",
    "Une histoire de protocole de conservation. Il est impressionné, et un peu jaloux.": "A story about a preservation protocol. He is impressed, and a little jealous.",
    "Une lampe torche balaie la porte vitrée de la chambre mortuaire. Le sujet est debout entre deux tiroirs ouverts.": "A torch beam sweeps the glass door of the mortuary. The subject is standing between two open drawers.",
    "Une lampe torche balaie la porte vitrée. Le sujet est debout entre deux tiroirs ouverts, un sac mortuaire déchiré à ses pieds, les mains poisseuses de fluide de conservation.": "A torch beam sweeps the glass door. The subject is standing between two open drawers, a torn body bag at his feet, hands sticky with preservation fluid.",
    "Une lampe torche balaie la porte vitrée. Le sujet est debout entre deux tiroirs ouverts, un sac mortuaire déchiré à ses pieds.": "A torch beam sweeps the glass door. The subject is standing between two open drawers, a torn body bag at his feet.",
    "Une nuit, il monte sur le toit technique et ne redescend pas. On retrouve une blouse pliée près du garde-corps.": "One night he climbs onto the plant roof and never comes down. A folded white coat is found by the railing.",
    "Une photo, du câblage, et la puce d’un badge pris sur un corps de la chambre froide.": "A photo, some wiring, and the chip from a badge taken off a body in the cold room.",
    "Une silhouette en col roulé et gants vous attend sur le quai de livraison. Vous reconnaissez sa démarche avant son visage : Lazarus.": "A figure in a polo neck and gloves is waiting for you on the loading dock. You recognise the walk before the face: Lazarus.",
    "Une silhouette sur le quai": "A figure on the dock",
    "Utiliser le badge du Dr Sorel": "Use Dr Sorel’s badge",
    "Veilleuses vertes, chariots abandonnés. Tout le monde y passe.": "Green night lights, abandoned trolleys. Everyone passes through.",
    "Vingt minutes de données exceptionnelles. Le sujet tape contre la vitre pour que vous arrêtiez.": "Twenty minutes of exceptional data. The subject taps on the glass for you to stop.",
    "Vingt minutes de mesures pendant que les dents claquent contre l’inox. Le sujet frappe la vitre jusqu’à s’ouvrir les phalanges.": "Twenty minutes of readings while the teeth chatter against the steel. The subject bangs on the glass until his knuckles split.",
    "Vos données sont uniques. Asclépios vous propose la ferme de l’acte IV.": "Your data is unique. Asclépios offers you the farm for Act IV.",
    "Votre badge clignote rouge au portique. La sécurité a ouvert une enquête interne.": "Your badge flashes red at the gate. Security has opened an internal inquiry.",
    "Votre badge clignote rouge au portique. Sur l’écran du vigile, une capture de vous poussant un chariot d’où dépasse un pied.": "Your badge flashes red at the gate. On the guard’s screen, a still of you pushing a trolley with a foot sticking out.",
    "Votre laboratoire : quarante-huit tiroirs, dont onze non réclamés.": "Your lab: forty-eight drawers, eleven of them unclaimed.",
    "Votre laboratoire : quarante-huit tiroirs, l’odeur de formol, et les sacs que vous n’avez pas encore rendus.": "Your lab: forty-eight drawers, the smell of formalin, and the bags you have not yet returned.",
    "Votre nom est dans le rapport Hermès : départ de l’acte IV sous forte pression.": "Your name is in the Hermès report: Act IV starts under heavy pressure.",
    "Vous bourrez la manche vide de compresses et drapez le moignon. Elle embrasse le front froid sans rien remarquer.": "You stuff the empty sleeve with swabs and drape the stump. She kisses the cold forehead without noticing anything.",
    "Vous coupez le circuit et attendez que les doigts s’immobilisent. Le sujet a tout regardé.": "You cut the circuit and wait for the fingers to go still. The subject watched it all.",
    "Vous drapez le corps pour cacher l’absence. Elle pleure, lui parle, et repart apaisée.": "You drape the body to hide what is missing. She cries, talks to him, and leaves at peace.",
    "Vous laissez la blouse là où elle est.": "You leave the white coat where it is.",
    "Vous parlez des gardes, des plannings, du distributeur en panne. Elle n’est pas dupe.": "You talk about shifts, rotas, the broken vending machine. She is not fooled.",
    "Vous parlez d’une levée de corps tardive, les manches encore tachées. Le gardien regarde vos poignets, puis note l’heure.": "You mention a late body collection, your sleeves still stained. The guard looks at your wrists, then notes the time.",
    "Vous parlez d’une levée de corps tardive. Il hausse les épaules, mais note l’heure.": "You mention a late body collection. He shrugs, but notes the time.",
    "Vous rendez les corps un par un, recousus, apprêtés, avec leurs noms. Le sujet porte sur lui ce qui ne peut pas être rendu.": "You return the bodies one by one, restitched, prepared, with their names. The subject carries what cannot be returned.",
    "Vous rendez à chaque tiroir un nom, et au sujet le droit de les porter. Le carnet du Dr Sorel devient un registre public.": "You give every drawer back a name, and the subject the right to carry them. Dr Sorel’s notebook becomes a public register.",
    "Vous sectionnez la moelle au scalpel. La mâchoire s’arrête au milieu d’un mouvement. Le sujet a tout regardé.": "You sever the cord with a scalpel. The jaw stops mid-movement. The subject watched it all.",
    "« Aide-moi. Il y en a un autre, maintenant. »": "“Help me. There’s another one now.”",
    "« Aidez-moi, ou je dis que c’est vous. »": "“Help me, or I’ll say it was you.”",
    "« Au moins, ils servent à quelque chose. »": "“At least they’re useful for something.”",
    "« Bien sûr. » Il sourit et laisse sa carte sur le tiroir {n}.": "“Of course.” He smiles and leaves his card on drawer {n}.",
    "« Commandant Gendre. Je ne suis pas là pour vous arrêter, docteur. Je suis là pour comprendre. Ensuite, quelqu’un d’autre viendra. »": "“Commander Gendre. I’m not here to arrest you, doctor. I’m here to understand. Someone else will come afterwards.”",
    "« Il est vivant, Nadia. »": "“He’s alive, Nadia.”",
    "« Je garde leurs noms dans un carnet. Quand il y en a. Sinon, je note ce qu’ils portaient. »": "“I keep their names in a notebook. When there are names. Otherwise I write down what they were wearing.”",
    "« Je l’ai vu. Le {n}. Avec les coutures que j’ai faites moi-même à l’autopsie. Il m’a regardée. »": "“I saw him. Number {n}. With the stitches I did myself at the autopsy. He looked at me.”",
    "« Je l’ai vu. Le {n}. Il m’a regardée. Dites-moi que je suis folle. »": "“I saw him. Number {n}. He looked at me. Tell me I’m mad.”",
    "« Je ne parle qu’en présence d’un avocat. »": "“I’ll only talk with a lawyer present.”",
    "« Je sais. Nous sommes plusieurs, dehors. » Il vous laisse une adresse, sous le pont de la Lys.": "“I know. There are several of us, outside.” He leaves you an address, under the Lys bridge.",
    "« Le Projet LAZARE a coûté la vie à un technicien en {n}. J’ai porté son cercueil. Je n’ai pas envie d’en porter un autre. »": "“Project LAZARE cost a technician his life in {n}. I carried his coffin. I have no wish to carry another.”",
    "« Quelqu’un devrait le faire. Merci. »": "“Someone should do it. Thank you.”",
    "« Tu ne devrais pas être ici. »": "“You shouldn’t be here.”",
    "« Un tatouage, une alliance, un plombage en or. Le reste, on le brûle. Je ne veux pas qu’on oublie qu’ils avaient des dents. »": "“A tattoo, a wedding ring, a gold filling. The rest gets burned. I don’t want people to forget they had teeth.”",
    "« Une erreur de registre. »": "“A register error.”",
    "« Vous savez ce que ça me fait, de signer des certificats pour des gens que personne ne réclame ? »": "“Do you know what it does to me, signing certificates for people nobody claims?”",
    "« Vous êtes nouveau ? »": "“Are you new?”",
    "« Vous êtes épuisée, Nadia. »": "“You’re exhausted, Nadia.”",
    "À travers la vitre, la main gauche du sujet se lève, la main de son frère, avec la cicatrice qu’elle connaît par cœur. Elle hurle.": "Through the glass, the subject’s left hand rises — her brother’s hand, with the scar she knows by heart. She screams.",
    "Écouter, sans rien promettre.": "Listen, without promising anything.",
    "Chambre mortuaire": "Mortuary",
    "Couloir B": "Corridor B",
    "Chapelle": "Chapel",
    "Buanderie": "Laundry",
    "Pharmacie centrale": "Central pharmacy",
    "Soins palliatifs": "Palliative care",
    "Toit technique": "Plant roof",
    "Uniforme d’entretien": "Cleaning uniform",
    "Dr Nadia Sorel": "Dr Nadia Sorel",
    "Commandant Gendre": "Commander Gendre",
    "Revenant libre": "Free revenant",
    "CHU SAINT-AUBERT // NUIT": "SAINT-AUBERT HOSPITAL // NIGHT",
    "Se déplacer sans être vu": "Moving unseen",
    "Chaque salle se fouille une fois par nuit. Les rondes suivent un horaire : attendez le bon moment, déguisez-vous, ou passez seul.": "Each room can be searched once a night. Rounds follow a schedule: wait for the right moment, put on a disguise, or go alone.",
    "Alerte": "Alert",
    "{n} incident(s) · Sorel {n}": "{n} incident(s) · Sorel {n}",
    "DESTINATION": "DESTINATION",
    "Trajet": "Travel",
    "Arrivée": "Arrival",
    "Détection": "Detection",
    "Présents": "Present",
    "personne": "nobody",
    "Butin possible": "Possible loot",
    "déguisements": "disguises",
    "rien": "nothing",
    "Déguisement": "Disguise",
    "Aucun": "None",
    "Y ALLER": "GO",
    "Choisissez une salle sur le plan. Les points indiquent le personnel de nuit à l’heure actuelle ; ses rondes changent d’heure en heure.": "Pick a room on the map. The dots show the night staff at the current hour; their rounds change hour by hour.",
    "Choisissez une salle sur le plan.": "Pick a room on the map.",
    "Déjà fouillée cette nuit.": "Already searched tonight.",
    "Déguisement indisponible : passez par la buanderie.": "Disguise unavailable: go through the laundry.",
    "Destination inconnue.": "Unknown destination.",
    "Le plan de nuit n’existe qu’à l’acte III.": "The night map only exists in Act III.",
    "À l’acte III, l’hôpital est votre seul terrain : utilisez le plan de nuit.": "In Act III the hospital is your only ground: use the night map.",
    "Relation insuffisante.": "Relationship too weak.",
    "Incident de sécurité au CHU : la direction ouvre une enquête interne.": "Security incident at the hospital: management opens an internal inquiry.",
    "repéré.": "spotted.",
    "passage discret.": "unseen.",
    "Rien de récupérable.": "Nothing salvageable.",
    "CHU SAINT-AUBERT — les modules proviennent des onze tiroirs non réclamés de la chambre mortuaire.": "SAINT-AUBERT HOSPITAL — the modules come from the eleven unclaimed drawers in the mortuary.",
    "TERMINEZ L’ACTE II": "FINISH ACT II",
    "Le Dr Sorel ne vous a pas encore remarqué. ORPHÉE verse {n} crédits pour « frais de service ».": "Dr Sorel has not noticed you yet. ORPHÉE pays {n} credits in “service fees”.",
    "SOUS-SOL {n} // INCENDIE": "BASEMENT {n} // FIRE",
    "CHU SAINT-AUBERT // {n}:{n}": "SAINT-AUBERT HOSPITAL // {n}:{n}",
    "CHAMBRE MORTUAIRE": "MORTUARY",
    "Exige une relation d’au moins {n} avec le Dr Sorel.": "Requires a relationship of at least {n} with Dr Sorel.",
    "Exige le retour de Lazarus (fin bienveillante de l’acte I) et son alliance.": "Requires Lazarus’s return (a kind Act I ending) and his alliance.",
    "Donneurs identifiés, éthique et confiance.": "Donors identified, ethics and trust.",
    "Le Dr Sorel vous fait confiance.": "Dr Sorel trusts you.",
    "Obéissance, recherche et méthodes froides.": "Obedience, research and cold methods.",
    "Autonomie et faible alerte dans l’hôpital.": "Autonomy and low alert in the hospital.",
    "Lazarus et les Revenants libres.": "Lazarus and the Free Revenants.",
    "Le Dr Sorel s’est retournée contre vous.": "Dr Sorel has turned against you.",
    "Plan de nuit du CHU : salles, couloirs et positions du personnel à {n}:{n}": "Hospital night map: rooms, corridors and staff positions at {n}:{n}",
    "Emmener {name} (butin ×{n},{n}, détection +{n})": "Bring {name} (loot ×{n}.{n}, detection +{n})",
    "Visite // Médecin légiste, CHU Saint-Aubert": "Visit // Pathologist, Saint-Aubert Hospital",
    "VISITE // MÉDECIN LÉGISTE, CHU SAINT-AUBERT": "VISIT // PATHOLOGIST, SAINT-AUBERT HOSPITAL",
    "VISITE // CELLULE HERMÈS": "VISIT // CELLULE HERMÈS",
    "VISITE // REVENANT LIBRE": "VISIT // FREE REVENANT",
    "VISITE // VOISINE DU REZ-DE-CHAUSSÉE": "VISIT // GROUND-FLOOR NEIGHBOUR",
    "VISITE // RECELEUR DES QUAIS": "VISIT // DOCKSIDE FENCE",
    "Parler d’autre chose.": "Talk about something else.",
    "Soin": "Care",
    "Contrôle": "Control",
    "Blouse de médecin ({n} %)": "Doctor’s white coat ({n}%)",
    "Uniforme d’entretien ({n} %)": "Cleaning uniform ({n}%)",
    "Abattoir de la vallée": "Valley abattoir",
    "Accepter le transfert": "Accept the transfer",
    "Accuser des rôdeurs": "Blame prowlers",
    "Alimenter le poêle toute la nuit": "Feed the stove all night",
    "Arrêté puis relâché faute de preuves : l’acte V commence sous surveillance.": "Arrested, then released for lack of evidence: Act V starts under surveillance.",
    "Assister au conseil, l’air consterné": "Attend the council, looking appalled",
    "Au dégel, vous enterrez derrière la grange tout ce que l’hiver a pourri dans la chambre froide. Le sujet plante des pommes de terre par-dessus.": "At the thaw, you bury behind the barn everything the winter rotted in the cold room. The subject plants potatoes on top.",
    "Au matin, deux doigts du sujet sont noirs de gelure ; il les regarde, puis vous regarde.": "By morning two of the subject’s fingers are black with frostbite; he looks at them, then at you.",
    "Au printemps, Delorme garde sa ferme et vous gardez la grange. Le sujet apprend à traire, à réparer, à attendre le dégel.": "In spring, Delorme keeps his farm and you keep the barn. The subject learns to milk, to mend, to wait for the thaw.",
    "Au village, on parle d’une tombe retrouvée ouverte, le cercueil fracturé, le corps « incomplet ». Le maire réunit le conseil.": "In the village, people talk about a grave found open, the coffin smashed, the body “incomplete”. The mayor calls the council together.",
    "Au village, on parle d’une tombe retrouvée ouverte. Le maire réunit le conseil municipal.": "In the village, people talk about a grave found open. The mayor calls the council together.",
    "Brûler le gasoil de Delorme": "Burn Delorme’s diesel",
    "Chasse en lisière": "Hunting at the edge of the woods",
    "Cimetière communal": "Village cemetery",
    "Coopérative agricole": "Farmers’ cooperative",
    "Dans la chambre froide, des pièces étiquetées par tombe et par date. Certaines n’ont jamais été enterrées.": "In the cold room, parts labelled by grave and by date. Some were never buried.",
    "Delorme et ses dettes": "Delorme and his debts",
    "Des bacs de sang de porc encore tiède, des carcasses qui se balancent. Vous remplissez des jerricans en retenant votre souffle.": "Tubs of still-warm pig’s blood, swinging carcasses. You fill jerrycans holding your breath.",
    "Des carcasses de bœuf suspendues, le sol collant de sang gelé, une table libre au centre.": "Hanging beef carcasses, the floor sticky with frozen blood, a free table in the middle.",
    "Des carcasses suspendues, une table libre au centre.": "Hanging carcasses, a free table in the middle.",
    "Deux jeunes du village sont soupçonnés à votre place.": "Two village youths are suspected in your place.",
    "Deux jeunes du village sont soupçonnés. L’un d’eux se fait tabasser par le frère du défunt.": "Two village youths are suspected. One of them is beaten up by the dead man’s brother.",
    "Elle fait semblant de vous croire, en fixant le sang sous vos ongles.": "She pretends to believe you, staring at the blood under your nails.",
    "Elle fait semblant de vous croire. Elle reviendra.": "She pretends to believe you. She will be back.",
    "Elle fait trois pas, tombe, et rit.": "She takes three steps, falls, and laughs.",
    "Elle hoche la tête et vous regarde soigner une vache qui n’en a pas besoin.": "She nods and watches you treat a cow that doesn’t need it.",
    "Elle ment pour vous, mal mais avec conviction.": "She lies for you, badly but with conviction.",
    "Elle pâlit, se tait, et pleure dans le foin quand vous êtes parti.": "She goes pale, falls silent, and cries in the hay once you have gone.",
    "Elle pâlit. Elle se taira, et vous déteste.": "She goes pale. She will keep quiet, and hate you.",
    "Elle remonte sur le tracteur sans dire au revoir.": "She climbs back onto the tractor without saying goodbye.",
    "Elle rit, tousse du sang dans son masque, et l’ambulance repart.": "She laughs, coughs blood into her mask, and the ambulance leaves.",
    "Elle sourit. Elle commence à dessiner une carte de la côte.": "She smiles. She starts drawing a map of the coast.",
    "Elle vous regarde longtemps, puis rit. « Alors vous valez mieux que moi. » L’ambulance repart.": "She looks at you for a long time, then laughs. “Then you are better than me.” The ambulance leaves.",
    "Elle écoute sans vous interrompre. « Je peux le voir ? »": "She listens without interrupting. “Can I see him?”",
    "Elle écoute tout, même la chambre froide. Elle ne vomit pas. « Je peux le voir ? »": "She listens to everything, even the cold room. She does not throw up. “Can I see him?”",
    "English (bêta)": "English (beta)",
    "Fille des fermiers": "The farmers’ daughter",
    "Fin — Halden renaît": "Ending — Halden reborn",
    "Fin — La Bête": "Ending — The Beast",
    "Fin — La Ferme refuge": "Ending — The farm as refuge",
    "Fin — Le Cimetière": "Ending — The Cemetery",
    "Fin — Les Gendarmes": "Ending — The Gendarmes",
    "Fin — Élise et lui": "Ending — Élise and him",
    "Français": "Français",
    "Il compte les billets deux fois. « J’ai rien vu. »": "He counts the notes twice. “I saw nothing.”",
    "Il crache par terre et retourne à ses vaches.": "He spits on the ground and goes back to his cows.",
    "Il regarde la vieille femme, puis vous. Il secoue la tête. Elle comprend.": "He looks at the old woman, then at you. He shakes his head. She understands.",
    "Il regarde la vieille femme, son masque, ses mains tavelées. Il secoue la tête.": "He looks at the old woman, her mask, her liver-spotted hands. He shakes his head.",
    "Ils notent la plaque du pick-up.": "They write down the pick-up’s number plate.",
    "Ilse Halden arrive en ambulance privée, sous oxygène. Elle pose un scalpel sur la table : « Retirez le sien. Mettez le mien. Je vous paierai ce que vous voudrez. »": "Ilse Halden arrives by private ambulance, on oxygen. She lays a scalpel on the table: “Take his out. Put mine in. I will pay whatever you want.”",
    "Ilse Halden arrive en ambulance privée, sous oxygène. Elle pose un scalpel sur la table : « Retirez le sien. Mettez le mien. »": "Ilse Halden arrives by private ambulance, on oxygen. She lays a scalpel on the table: “Take his out. Put mine in.”",
    "Ilse Halden se réveille dans un corps qui n’était pas fait pour elle. Elle vous remercie avec une voix qui appartenait à quelqu’un d’autre.": "Ilse Halden wakes in a body that was not made for her. She thanks you in a voice that belonged to someone else.",
    "Ilse Halden vit dans un corps composite : la fin « Halden renaît » est ouverte pour la campagne.": "Ilse Halden lives in a composite body: the “Halden reborn” ending is open for the campaign.",
    "La chambre froide tombe en panne": "The cold room breaks down",
    "La demande d’Ilse": "Ilse’s request",
    "La dernière lumière du canton.": "The last light in the district.",
    "La ferme Delorme est mise sous scellés.": "The Delorme farm is placed under seal.",
    "La ferme reste un refuge : base arrière pour l’acte V.": "The farm remains a refuge: a fallback base for Act V.",
    "La fumée noire se voit de la route.": "The black smoke can be seen from the road.",
    "La menacer de tout dire à son père": "Threaten to tell her father everything",
    "La neige recouvre les tombes que vous avez rouvertes.": "Snow covers the graves you reopened.",
    "La neige tombe depuis douze heures. La ligne électrique a cédé ; le groupe électrogène tousse.": "It has been snowing for twelve hours. The power line has given way; the generator is coughing.",
    "La pioche rebondit sur la terre gelée. Le cercueil cède ; l’odeur monte malgré le froid, et vous prélevez à la lampe frontale.": "The pickaxe bounces off the frozen ground. The coffin gives way; the smell rises despite the cold, and you harvest by headlamp.",
    "La radio du village parle d’un pick-up retrouvé près de Dieppe.": "The village radio mentions a pick-up found near Dieppe.",
    "La tempête": "The storm",
    "La tempête coupe tout. Dans la chambre froide qui se réchauffe, les tissus de réserve commencent à suinter dans leurs sacs, et la grange sent la viande.": "The storm cuts everything off. In the warming cold room, the reserve tissue starts to ooze in its bags, and the barn smells of meat.",
    "La tempête coupe tout. Dans la chambre froide qui se réchauffe, les tissus de réserve commencent à suinter dans leurs sacs.": "The storm cuts everything off. In the warming cold room, the reserve tissue starts to ooze in its bags.",
    "La tombe ouverte": "The opened grave",
    "Laisser le froid entrer": "Let the cold in",
    "Laisser le sujet décider": "Let the subject decide",
    "Laisser le sujet le caresser": "Let the subject stroke it",
    "Laisser Élise répondre": "Let Élise answer",
    "Le chien de la ferme": "The farm dog",
    "Le chien part en grognant ; il a du sang rosé sur le museau.": "The dog leaves growling; there is pinkish blood on its muzzle.",
    "Le chien se couche contre lui et lèche ses mains recousues jusqu’à les nettoyer.": "The dog lies down against him and licks his stitched hands until they are clean.",
    "Le chien se couche contre lui. Il ne le quitte plus.": "The dog lies down against him. It never leaves his side again.",
    "Le compresseur de la chambre froide s’est arrêté. Les réserves de tissus vont tourner.": "The cold-room compressor has stopped. The tissue reserves are going to turn.",
    "Le compresseur s’est arrêté. Dans les sacs, les tissus de réserve virent au vert, et des mouches d’hiver, engourdies, s’y posent déjà.": "The compressor has stopped. In the bags, the reserve tissue is turning green, and sluggish winter flies are already settling on it.",
    "Le crâne du sujet, rouvert, reçoit le cerveau d’Ilse encore palpitant. L’ancien encéphale finit dans un sac, à côté de la porte.": "The subject’s skull, reopened, receives Ilse’s still-pulsing brain. The old brain ends up in a bag by the door.",
    "Le dégel fait couler la gouttière de la grange.": "The thaw sets the barn gutter running.",
    "Le groupe repart. Delorme comptera ses bidons demain.": "The generator restarts. Delorme will count his cans tomorrow.",
    "Le groupe repart. Les sacs de la chambre froide ont déjà laissé une flaque brune sur le sol.": "The generator restarts. The bags in the cold room have already left a brown puddle on the floor.",
    "Le sujet compte les gouttes, comme on compte les jours.": "The subject counts the drops, the way you count days.",
    "Le sujet le regarde partir longtemps.": "The subject watches it go for a long time.",
    "Le sujet passe la nuit à trembler. Ses doigts virent au blanc.": "The subject spends the night shivering. His fingers turn white.",
    "Le vieux chien de Delorme grogne contre le sujet depuis son arrivée. Ce soir, il s’est approché et l’a reniflé longuement.": "Delorme’s old dog has growled at the subject since he arrived. Tonight it came close and sniffed him for a long time.",
    "Le vieux chien renifle les coutures du sujet, puis lèche une jonction qui suinte. Le sujet le laisse faire, fasciné.": "The old dog sniffs the subject’s seams, then licks an oozing junction. The subject lets it, fascinated.",
    "Les gendarmes": "The gendarmes",
    "Les gendarmes ouvrent la chambre froide. L’un d’eux s’effondre en voyant ce qui pend aux crochets.": "The gendarmes open the cold room. One of them collapses at the sight of what hangs from the hooks.",
    "Les gens du village barricadent leurs poulaillers.": "The villagers barricade their henhouses.",
    "Les recevoir avec un café": "Welcome them with coffee",
    "Les tissus animaux ont pris le dessus. Il rôde dans les bois autour de la ferme, et les chiens du canton n’aboient plus la nuit.": "The animal tissue has taken over. He prowls the woods around the farm, and the district’s dogs no longer bark at night.",
    "Les tombes récentes du canton. Le sol est gelé, le gardien dort mal.": "The district’s recent graves. The ground is frozen, the caretaker sleeps badly.",
    "Lui dire la vérité": "Tell her the truth",
    "Lui parler d’un patient contagieux": "Talk about a contagious patient",
    "L’auto-stoppeur de la départementale": "The hitchhiker on the country road",
    "L’odeur de chair brûlée se répand jusqu’au village.": "The smell of burnt flesh spreads to the village.",
    "MESSAGE ORPHÉE": "ORPHÉE MESSAGE",
    "Ne pas ouvrir": "Don’t open the door",
    "ORPHÉE": "ORPHÉE",
    "ORPHÉE démasquée": "ORPHÉE unmasked",
    "ORPHÉE n’est plus une voix chiffrée : Ilse Halden, {n} ans, arrive en ambulance privée. « Mon cerveau est encore vivant. Mettez-le dans le sien. »": "ORPHÉE is no longer an encrypted voice: Ilse Halden, {n}, arrives by private ambulance. “My brain is still alive. Put it in his.”",
    "Observer sa réaction de prédateur": "Observe his predator response",
    "On paie, on charge le pick-up, on ne parle pas. Les gens du village regardent quand même.": "You pay, load the pick-up and say nothing. The villagers watch anyway.",
    "On retrouve des moutons éventrés dans trois fermes. Les empreintes dans la neige sont à moitié humaines.": "Disembowelled sheep are found on three farms. The prints in the snow are half human.",
    "Par la fenêtre, le sujet les regarde noter la plaque, la bouche entrouverte.": "Through the window, the subject watches them write down the plate, mouth half open.",
    "Payer un supplément. {n} crédits.": "Pay extra. {n} credits.",
    "Plus de marché. Trouver soi-même ses morts, en plein hiver. Débloqué après une fin de l’acte III.": "No more market. Find your own dead, in the depths of winter. Unlocked after any Act III ending.",
    "Propriétaire de la ferme": "Farm owner",
    "ROUTE DÉPARTEMENTALE // {n}:{n}": "COUNTRY ROAD // {n}:{n}",
    "Rester à la ferme": "Stay at the farm",
    "Réparer avec les pièces du tracteur": "Repair it with tractor parts",
    "Sang, abats, tissus animaux : de quoi nourrir et réparer, à condition d’accepter ce qu’on greffe.": "Blood, offal, animal tissue: enough to feed and repair, provided you accept what you are grafting.",
    "Ses mains se ferment sur le cou du chien une seconde de trop. Le chien boite, après.": "His hands close around the dog’s neck a second too long. The dog limps afterwards.",
    "Ses yeux brillent. Un secret, ici, c’est déjà une aventure.": "Her eyes shine. Around here, a secret is already an adventure.",
    "Sur la banquette arrière du pick-up abandonné, des bandages ensanglantés et le fil de suture d’Élise, maladroit, sur une plaie fraîche.": "On the back seat of the abandoned pick-up, bloody bandages and Élise’s clumsy stitching on a fresh wound.",
    "Tout brûler": "Burn it all",
    "Trois heures allongé dans le jus de décongélation, sous la machine.": "Three hours lying in thaw water, under the machine.",
    "Trois heures sous la machine. Delorme ne remarquera rien.": "Three hours under the machine. Delorme won’t notice a thing.",
    "Un fusil prêté par Delorme et la neige fraîche pour suivre les traces.": "A rifle lent by Delorme and fresh snow to follow the tracks.",
    "Un homme seul au bord de la route, la nuit, sous la neige. Personne ne sait qu’il est là. Rien ne vous oblige à vous arrêter.": "A man alone by the roadside, at night, in the snow. Nobody knows he is there. Nothing obliges you to stop.",
    "Un matin, le pick-up a disparu. Sur le pare-brise de votre voiture, une carte de la côte et un mot : « Il voulait voir la mer. »": "One morning the pick-up is gone. On your windscreen, a map of the coast and a note: “He wanted to see the sea.”",
    "Un revenant sauvage hante le canton. Hermès arrive à l’acte V.": "A wild revenant haunts the district. Hermès arrives in Act V.",
    "Une route sous la neige, des phares, et une ferme isolée.": "A road under the snow, headlights, and an isolated farm.",
    "Une seconde de trop, et ses mains se ferment. Vous notez tout.": "A second too long, and his hands close. You note everything.",
    "Une séance de soins intensive, avant qu’il ne soit trop tard.": "An intensive care session, before it’s too late.",
    "Une voiture de gendarmerie remonte le chemin. Ils enquêtent sur des disparitions dans le canton.": "A gendarmerie car comes up the track. They are investigating disappearances in the district.",
    "Une voiture de gendarmerie remonte le chemin. Ils enquêtent sur des disparitions, et sur des carcasses retrouvées éventrées dans le canton.": "A gendarmerie car comes up the track. They are investigating disappearances, and carcasses found disembowelled in the district.",
    "Utiliser les tissus tout de suite": "Use the tissue straight away",
    "Vos données sont complètes, vos mains ne tremblent plus. Le cimetière du village a moins de morts qu’il ne le croit.": "Your data is complete, your hands no longer shake. The village cemetery holds fewer dead than it believes.",
    "Votre absence est remarquée.": "Your absence is noticed.",
    "Votre méthode est devenue routine. La fin « Le Chirurgien » se rapproche.": "Your method has become routine. The “Surgeon” ending is drawing closer.",
    "Vous dépecez le chevreuil sur place ; le sujet plonge les mains dans la cavité encore chaude et ne veut plus les retirer.": "You skin the roe deer on the spot; the subject plunges his hands into the still-warm cavity and won’t take them out.",
    "Vous greffez à la hâte des lambeaux qui sentent déjà. Le sujet serre les dents.": "You hastily graft scraps that already smell. The subject clenches his teeth.",
    "Vous laissez la porte de la grange entrouverte, au cas où.": "You leave the barn door ajar, just in case.",
    "Vous lavez la pioche pendant le conseil. La terre gelée ne part pas.": "You wash the pickaxe during the council. The frozen earth won’t come off.",
    "Vous leur servez un café dans la cuisine, à deux mètres de la porte de la chambre froide.": "You serve them coffee in the kitchen, two metres from the cold-room door.",
    "Vous ne dormez pas. Le sujet vous tend les bûches une par une.": "You don’t sleep. The subject hands you the logs one by one.",
    "Vous ne dormez pas. Le sujet vous tend les bûches, les paumes écorchées, et ne lâche pas la hache.": "You don’t sleep. The subject hands you the logs, palms scraped raw, and won’t let go of the axe.",
    "Vous ne savez plus qui vous regarde.": "You no longer know who is looking at you.",
    "Vous parlez de la neige, des routes, de Delorme. Ils repartent.": "You talk about the snow, the roads, Delorme. They leave.",
    "Vous proposez même de financer une caméra. On vous remercie.": "You even offer to pay for a camera. They thank you.",
    "Vous préparez la table. Le sujet comprend avant vous ce qu’on va lui retirer.": "You prepare the table. The subject understands before you do what is about to be taken from him.",
    "Vous rasez le crâne du sujet pendant qu’il vous regarde. Il ne se débat pas. C’est pire.": "You shave the subject’s head while he watches you. He does not struggle. That is worse.",
    "Vous vous arrêtez. Il monte. Quand vous redémarrez, vous savez déjà que vous ne le déposerez nulle part. Le reste, vous ne le racontez à personne.": "You stop. He gets in. When you pull away, you already know you will not drop him anywhere. The rest, you tell no one.",
    "Vous écoutez décrire la tombe que vous avez ouverte, en hochant la tête aux bons moments.": "You listen to them describe the grave you opened, nodding at the right moments.",
    "« C’est un secret. »": "“It’s a secret.”",
    "« Et pourquoi on vient se cacher ici, quand on est médecin ? »": "“And why would a doctor come and hide here?”",
    "« Il est dangereux, Élise. »": "“He’s dangerous, Élise.”",
    "« Il m’a souri, hier. Personne ne me regarde comme ça, ici. Je veux l’emmener voir la mer. »": "“He smiled at me yesterday. Nobody looks at me like that around here. I want to take him to see the sea.”",
    "« Il m’a souri, hier. Sa lèvre a saigné un peu, je l’ai essuyée avec ma manche. Personne ne me regarde comme ça, ici. »": "“He smiled at me yesterday. His lip bled a bit, I wiped it with my sleeve. Nobody looks at me like that around here.”",
    "« Il n’y a plus de marché.": "“There’s no more market.",
    "« Je ne travaille plus pour vous. »": "“I don’t work for you any more.”",
    "« La banque va saisir la ferme au printemps. Vous payez le loyer, je pose pas de questions. Vous payez plus, j’oublie même ce que je vois. »": "“The bank will repossess the farm in spring. You pay the rent, I ask no questions. You pay more, I even forget what I see.”",
    "« Le loyer, c’est tout. »": "“The rent, that’s all.”",
    "« Moi aussi, j’aimerais réparer des trucs. » Elle n’en dit pas plus.": "“I’d like to fix things too.” She says nothing more.",
    "« Mon père a dit : pas de questions. »": "“My father said: no questions.”",
    "« Mon père dit de pas poser de questions. Moi, je pose des questions. Vous êtes vétérinaire ? »": "“My father says not to ask questions. I ask questions. Are you a vet?”",
    "« Médecin. Enfin, je l’étais. »": "“A doctor. Well, I used to be.”",
    "« Oui. Pour les bêtes de ton père. »": "“Yes. For your father’s animals.”",
    "« Personne ne travaille pour moi. On travaille pour ce qu’on a fait. »": "“Nobody works for me. People work for what they’ve done.”",
    "« Pour réparer une erreur. »": "“To make up for a mistake.”",
    "« Qu’est-ce que vous attendez de moi ? »": "“What do you want from me?”",
    "« Ton père a raison. »": "“Your father’s right.”",
    "« Un corps, docteur. Vous le savez depuis le premier jour. » Elle raccroche.": "“A body, doctor. You have known since the first day.” She hangs up.",
    "« Un jour, peut-être. Avec moi. »": "“One day, maybe. With me.”",
    "« Vous dites ça de tout ce que vous ne contrôlez pas. »": "“You say that about everything you can’t control.”",
    "« Vous m’avez assez servi pour mériter mon nom. Ilse Halden. J’ai découvert le NEX en {n}. Je vais mourir avant le printemps. »": "“You have served me well enough to deserve my name. Ilse Halden. I discovered NEX in {n}. I will die before spring.”",
    "À vous de trouver vos morts. »": "Find your own dead.”",
    "Élise Delorme": "Élise Delorme",
    "Élise a parlé. Les gyrophares bleuissent la neige. Le sujet sort de la grange les mains en l’air, comme il l’a vu à la télévision.": "Élise has talked. Blue lights stain the snow. The subject walks out of the barn with his hands up, as he saw on television.",
    "Élise a vu le sujet par la fenêtre de la grange, torse nu, pendant que vous refaisiez ses coutures. Elle vous attend près du tracteur, les yeux rouges.": "Élise saw the subject through the barn window, bare-chested, while you were redoing his seams. She is waiting for you by the tractor, eyes red.",
    "Élise a vu le sujet par la fenêtre de la grange. Elle n’a rien dit à son père. Elle vous attend près du tracteur.": "Élise saw the subject through the barn window. She said nothing to her father. She is waiting for you by the tractor.",
    "Élise et le sujet": "Élise and the subject",
    "Élise et le sujet sont en cavale : un allié imprévisible pour l’acte V.": "Élise and the subject are on the run: an unpredictable ally for Act V.",
    "Élise ment pour vous, la voix tremblante, les mains derrière le dos pour cacher le sang.": "Élise lies for you, voice trembling, hands behind her back to hide the blood.",
    "Élise ne vous regarde pas quand on vous emmène.": "Élise does not look at you as they take you away.",
    "Élise ouvre le portail.": "Élise opens the gate.",
    "Élise sait": "Élise knows",
    "FERME DELORME // HIVER": "DELORME FARM // WINTER",
    "Trouver soi-même ses morts": "Finding your own dead",
    "Plus de ville, plus de marché. Chaque source se visite une fois par jour. L’hiver consomme l’énergie : coupez du bois, ou le froid entrera dans la grange.": "No more city, no more market. Each source can be visited once a day. Winter eats power: chop wood, or the cold will get into the barn.",
    "-{n} par nuit · Élise {n}": "-{n} per night · Élise {n}",
    "{n} par nuit · Élise {n}": "{n} per night · Élise {n}",
    "Couper du bois": "Chop wood",
    "COUPER": "CHOP",
    "PARTIR": "GO",
    "S’ARRÊTER": "STOP",
    "Réussite {n} %": "Success {n}%",
    "Butin": "Loot",
    "Éthique {n}": "Ethics {n}",
    "Emmener {name} (sources : butin ×{n},{n})": "Bring {name} (sources: loot ×{n}.{n})",
    "FERME DELORME — la chambre froide garde ce qu’ORPHÉE a pu faire livrer avant la neige. Ensuite, il faudra se débrouiller.": "DELORME FARM — the cold room holds what ORPHÉE managed to deliver before the snow. After that, you are on your own.",
    "TERMINEZ L’ACTE III": "FINISH ACT III",
    "Les sources n’existent qu’à l’acte IV.": "Sources only exist in Act IV.",
    "Source inconnue.": "Unknown source.",
    "Déjà fait aujourd’hui.": "Already done today.",
    "Uniquement à l’acte IV.": "Act IV only.",
    "Le bois est déjà coupé pour aujourd’hui.": "The wood is already chopped for today.",
    "À l’acte IV, il n’y a plus de ville : utilisez les sources autour de la ferme.": "In Act IV there is no city any more: use the sources around the farm.",
    "Plus d’énergie : le froid gagne la grange et les tissus souffrent.": "No power left: the cold reaches the barn and the tissue suffers.",
    "Bois coupé pour la nuit.": "Wood chopped for the night.",
    "Bois coupé avec le sujet. Il manie la hache avec une précision inquiétante.": "Wood chopped with the subject. He handles the axe with worrying precision.",
    "Bois coupé.": "Wood chopped.",
    "retour sans encombre.": "back without trouble.",
    "ça a mal tourné.": "it went badly.",
    "Delorme encaisse le loyer de l’hiver. Il vous reste {n} crédits.": "Delorme pockets the winter rent. You have {n} credits left.",
    "Confiance, discrétion et méthodes bienveillantes.": "Trust, discretion and kind methods.",
    "Exige une relation d’au moins {n} avec Élise.": "Requires a relationship of at least {n} with Élise.",
    "Élise et le sujet se sont choisis.": "Élise and the subject have chosen each other.",
    "Exige d’avoir accepté la demande d’Ilse Halden.": "Requires having accepted Ilse Halden’s request.",
    "Le transfert a eu lieu.": "The transfer has taken place.",
    "Exige au moins cinq apports de tissus animaux et une agressivité de {n}.": "Requires at least five animal-tissue grafts and aggression of {n}.",
    "Tissus animaux et agressivité.": "Animal tissue and aggression.",
    "Recherche, profanations et méthodes extrêmes.": "Research, desecration and extreme methods.",
    "Élise s’est retournée contre vous, ou le canton sait.": "Élise has turned against you, or the district knows.",
    "VISITE // FILLE DES FERMIERS": "VISIT // THE FARMERS’ DAUGHTER",
    "VISITE // PROPRIÉTAIRE DE LA FERME": "VISIT // FARM OWNER",
    "VISITE // ORPHÉE": "VISIT // ORPHÉE",
    "FERME DELORME // {n}:{n}": "DELORME FARM // {n}:{n}",
    "Jean Delorme": "Jean Delorme",
    "Ce choix est irréversible et lourd de conséquences. Continuer ?": "This choice is irreversible and heavy with consequences. Continue?",
    "Élise à la grange": "Élise at the barn",
    "Éloigner le chien": "Send the dog away",
    "Emmener {name} (sources : butin ×{n})": "Bring {name} (sources: loot ×{n})",
    "Emmener {name} (butin ×{n}, détection +{n})": "Bring {name} (loot ×{n}, detection +{n})",
    "{n} h · +{n} énergie (+{n} avec le sujet).": "{n} h · +{n} power (+{n} with the subject).",
    "Accepter pour vous seul.": "Accept for yourself alone.",
    "Accepter une avance": "Accept an advance",
    "Anna dépose une photo dans le caisson vide.": "Anna lays a photo in the empty caisson.",
    "Anna dépose une photo dans le caisson vide. Le premier revenant est enterré sous son vrai nom.": "Anna lays a photo in the empty caisson. The first revenant is buried under his real name.",
    "Anna vient, de nuit. Elle ne regarde ni les coutures ni l’odeur. Elle regarde la façon dont il tient sa tasse.": "Anna comes at night. She looks neither at the seams nor at the smell. She looks at the way he holds his cup.",
    "Anna vient, de nuit. Elle reconnaît la façon dont il tient sa tasse. Elle reste deux heures.": "Anna comes at night. She recognises the way he holds his cup. She stays two hours.",
    "Après trente-cinq ans, le premier revenant meurt dans la dignité, la main de sa fille dans la sienne, en entendant enfin son nom : Karl.": "After thirty-five years, the first revenant dies with dignity, his daughter’s hand in his, finally hearing his name: Karl.",
    "Charger le camion d’Asclépios": "Load the Asclépios lorry",
    "Dans les collecteurs, vous recousez à la lampe torche, sur des tables de fortune ; l’eau sale coule entre les pieds de vos patients.": "In the sewers, you stitch by torchlight on makeshift tables; dirty water runs between your patients’ feet.",
    "Dans les sous-sols de la clinique, des rangées de corps sans tête attendent leurs clients, sous perfusion, étiquetés par groupe sanguin.": "In the clinic basements, rows of headless bodies await their clients, on drips, labelled by blood group.",
    "Dans un gymnase, des tables, des draps, des noms sur des étiquettes. Les familles soulèvent les draps une par une, et certaines reconnaissent une main, un tatouage, une cicatrice.": "In a gymnasium: tables, sheets, names on tags. Families lift the sheets one by one, and some recognise a hand, a tattoo, a scar.",
    "Des cliniques de luxe ouvrent à Genève et à Dubaï. Les riches achètent des corps. Vous êtes directeur scientifique, et vous ne descendez plus jamais dans un sous-sol.": "Luxury clinics open in Geneva and Dubai. The rich buy bodies. You are scientific director, and you never go down into a basement again.",
    "Des écrans cathodiques se rallument un par un.": "Cathode-ray screens flicker back on one by one.",
    "Elle les lit à voix basse, un par un, comme une prière.": "She reads them under her breath, one by one, like a prayer.",
    "Elle vous offre un bureau au-dessus du Caisson.": "She offers you an office above the Caisson.",
    "Elle vous offre un bureau au-dessus du Caisson. Par la fenêtre, on voit la caserne, et la ville qui ne sait rien.": "She offers you an office above the Caisson. From the window you can see the barracks, and the city that knows nothing.",
    "Entre deux grésillements du haut-parleur, la voix de {n} et celle d’aujourd’hui se superposent : « Combien de temps j’ai dormi ? »": "Between two crackles of the speaker, the voice from {n} and today’s overlap: “How long did I sleep?”",
    "Envoyer le signal aux Revenants": "Signal the Revenants",
    "Fin de campagne — Asclépios": "Campaign ending — Asclépios",
    "Fin de campagne — Halden renaît": "Campaign ending — Halden reborn",
    "Fin de campagne — La Cité dessous": "Campaign ending — The City Below",
    "Fin de campagne — Le Chirurgien": "Campaign ending — The Surgeon",
    "Fin de campagne — Le Registre des noms": "Campaign ending — The Register of Names",
    "Fin de campagne — L{n}": "Campaign ending — L{n}",
    "Fin de campagne — Opération Valmy": "Campaign ending — Operation Valmy",
    "Fondation Asclépios": "Asclépios Foundation",
    "Gagner du temps": "Play for time",
    "Gendre reste devant le caisson, devant le corps à moitié décomposé qui flotte. « Il a l’air plus vieux que moi. »": "Gendre stands in front of the caisson, before the half-decomposed body floating inside. “He looks older than me.”",
    "Gendre reste longtemps devant le caisson. « Il a l’air plus vieux que moi. » Il repart sans rien dire.": "Gendre stands in front of the caisson for a long time. “He looks older than me.” He leaves without a word.",
    "Hermès encercle la caserne. Asclépios a un camion au portail. Les Veilleurs chantent derrière le grillage. Sous le pont, les Revenants attendent un signal. L{n} vous regarde : « À qui tu me donnes ? »": "Hermès surrounds the barracks. Asclépios has a lorry at the gate. The Watchers are singing behind the fence. Under the bridge, the Revenants wait for a signal. L{n} looks at you: “Who are you giving me to?”",
    "Hermès rase le Caisson. L{n} brûle avec ses bandes. Vous disparaissez dans un centre « hors registre ».": "Hermès razes the Caisson. L{n} burns with his tapes. You disappear into an “unregistered” facility.",
    "Il attend une réponse qui ne vient pas, comme en {n}.": "He waits for an answer that does not come, as in {n}.",
    "Il attend, la bouche entrouverte sur des dents brunies, comme en {n}.": "He waits, mouth half open on browned teeth, as in {n}.",
    "Il compte les billets à côté du bocal, sans le regarder.": "He counts the notes beside the jar, without looking at it.",
    "Il compte sur des doigts dont deux n’ont plus d’ongles. « Anna a quarante ans, alors. »": "He counts on fingers, two of which have lost their nails. “Anna is forty, then.”",
    "Il compte sur ses doigts, s’arrête, recommence. « Anna a quarante ans, alors. »": "He counts on his fingers, stops, starts again. “Anna is forty, then.”",
    "Il dicte trois lignes ; une couture de sa main lâche sur le papier. Il signe « Papa » dans une tache brune.": "He dictates three lines; a seam on his hand gives way over the paper. He signs “Dad” in a brown stain.",
    "Il dicte trois lignes, efface, recommence. La lettre fait une page. Il la signe « Papa ».": "He dictates three lines, rubs them out, starts again. The letter fills a page. He signs it “Dad”.",
    "Il gratte la couture de son crâne jusqu’à ce qu’un technicien l’attache. Sur la bande, on l’entend pleurer sous le bâillon.": "He scratches at his skull seam until a technician ties him down. On the tape you can hear him crying under the gag.",
    "Il hoche la tête ; le fil de fer de sa mâchoire grince. Il ne vous croit qu’à moitié.": "He nods; the wire in his jaw creaks. He only half believes you.",
    "Il hoche la tête. Il ne vous croit qu’à moitié.": "He nods. He only half believes you.",
    "Il n’existe aucune trace de vous, sauf dans une bande que Gendre a gardée.": "There is no trace of you anywhere, except on one tape Gendre kept.",
    "Il range les bandes dans une sacoche. L{n} a tout entendu.": "He packs the tapes into a satchel. L{n} heard everything.",
    "Il referme la mallette et tapote le bocal. « Vous le regretterez, et lui aussi. »": "He closes the briefcase and taps the jar. “You will regret it, and so will he.”",
    "Il referme la mallette. « Vous le regretterez, et lui aussi. »": "He closes the briefcase. “You will regret it, and so will he.”",
    "Il sait que vous savez. Il ne vous le pardonnera pas.": "He knows you know. He will not forgive you.",
    "Il trouve l’adresse dans la corbeille, froissée, et la garde contre sa poitrine ouverte.": "He finds the address crumpled in the bin, and keeps it against his open chest.",
    "Il écrit un chiffre sur une carte de visite. Il y a beaucoup de zéros.": "He writes a figure on a business card. There are a lot of zeros.",
    "Ilse Halden vit dans un corps composite et dirige le Caisson. Le monde ne sait rien. Elle vous appelle « mon fils ».": "Ilse Halden lives in a composite body and runs the Caisson. The world knows nothing. She calls you “my son”.",
    "Ilse Halden, seule : « On ferme. Mettez-le en stase. On ne détruit rien. Un jour, quelqu’un saura quoi faire de lui. »": "Ilse Halden, alone: “We’re closing. Put him in stasis. We destroy nothing. One day, someone will know what to do with him.”",
    "Ilse vous montre ses nouvelles mains, celles de L{n}, avec les coutures de {n}. Elle rit en les faisant craquer.": "Ilse shows you her new hands, L{n}’s, with the stitches from {n}. She laughs as she cracks the knuckles.",
    "La Nuit du Caisson": "The Night of the Caisson",
    "La caserne Valmy, murée depuis {n}.": "The Valmy barracks, walled up since {n}.",
    "La mallette est lourde. Anselme sourit comme on signe un contrat.": "The briefcase is heavy. Anselme smiles the way people sign contracts.",
    "La table est propre, les instruments rangés.": "The table is clean, the instruments put away.",
    "La table est propre, les instruments rangés. Le cycle recommence.": "The table is clean, the instruments put away. The cycle begins again.",
    "Le Commandant Gendre descend l’escalier de service, les mains visibles, une photo de Marc Ferral dans sa poche de poitrine. « Je veux voir celui qui l’a tué. »": "Commander Gendre comes down the service stairs, hands visible, a photo of Marc Ferral in his breast pocket. “I want to see the one who killed him.”",
    "Le Commandant Gendre descend l’escalier de service, les mains visibles. « J’ai porté le cercueil de Marc Ferral. Je veux voir celui qui l’a tué. »": "Commander Gendre comes down the service stairs, hands visible. “I carried Marc Ferral’s coffin. I want to see the one who killed him.”",
    "Le cycle recommence.": "The cycle begins again.",
    "Le dossier est classé secret défense.": "The file is classified top secret.",
    "Le dossier est classé secret défense. Il n’existe aucune trace de vous, sauf dans une bande que Gendre a gardée.": "The file is classified top secret. There is no trace of you anywhere, except on one tape Gendre kept.",
    "Le laisser voir L{n}": "Let him see L{n}",
    "Le lance-flammes vide le caisson. Le corps de L{n} se tord dans le liquide ambré qui bout, et vous devez regarder.": "The flamethrower empties the caisson. L{n}’s body writhes in the boiling amber fluid, and you have to watch.",
    "Le marché de Gendre": "Gendre’s deal",
    "Le premier revenant est enterré sous son vrai nom.": "The first revenant is buried under his real name.",
    "Le renvoyer": "Send him away",
    "Le sergent Wendt": "Sergeant Wendt",
    "Le sujet vous ouvre de la gorge au pubis, avec vos propres gestes, votre propre précision. Il note tout. Il a appris de vous.": "The subject opens you from throat to pubis, with your own gestures, your own precision. He notes everything. He learned from you.",
    "Le technicien Marc Ferral s’approche trop près. Un cri, une chute. « C’était un accident. Il a crié, j’ai eu peur. »": "Technician Marc Ferral gets too close. A shout, a fall. “It was an accident. He shouted, I was scared.”",
    "Le technicien tombe, la nuque brisée contre le caisson. L{n} le tient dans ses bras en répétant « pardon » jusqu’à la fin de la bande.": "The technician falls, neck broken against the caisson. L{n} holds him in his arms repeating “sorry” until the end of the tape.",
    "Les Revenants libres": "The Free Revenants",
    "Les Veilleurs": "The Watchers",
    "Les Veilleurs au portail": "The Watchers at the gate",
    "Les Veilleurs entrent les premiers, puis Gendre, puis les caméras. Il n’y a plus de secret.": "The Watchers come in first, then Gendre, then the cameras. There are no secrets left.",
    "Les archives donnent une adresse : Anna Wendt, {n} ans, institutrice à Varenne. L{n} vous regarde lire.": "The archives give an address: Anna Wendt, {n}, a primary-school teacher in Varenne. L{n} watches you read.",
    "Les archives donnent une adresse et une photo d’autopsie de {n} : le visage de Karl Wendt, avant qu’on le découpe. L{n} vous regarde lire.": "The archives give an address and an autopsy photo from {n}: Karl Wendt’s face, before he was cut up. L{n} watches you read.",
    "Les bougies brûlent jusqu’au matin.": "The candles burn until morning.",
    "Les bougies fondent sur les photos jusqu’au matin.": "The candles melt onto the photos until morning.",
    "Les caméras filment tout : les bacs, les sacs, les bocaux, et le premier revenant debout au milieu.": "The cameras film everything: the tubs, the bags, the jars, and the first revenant standing in the middle.",
    "Les corps sont rendus et nommés. Les revenants vivants témoignent devant les caméras. Le NEX devient une affaire de droits, pas de laboratoires.": "The bodies are returned and named. The living revenants testify on camera. NEX becomes a matter of rights, not laboratories.",
    "Les ignorer": "Ignore them",
    "Les passants pensent à des enfants.": "Passers-by think it is children.",
    "Les projecteurs d’Hermès traversent les soupiraux. Dans le caisson, le liquide ambré a viré au brun. L{n} arrache sa perfusion : « À qui tu me donnes ? »": "Hermès searchlights cut through the basement windows. In the caisson, the amber fluid has turned brown. L{n} tears out his drip: “Who are you giving me to?”",
    "Les projecteurs d’Hermès traversent les soupiraux. Dans le caisson, le liquide ambré a viré au brun. L{n} arrache sa perfusion, et le sang de {n} coule sur le carrelage : « À qui tu me donnes ? »": "Hermès searchlights cut through the basement windows. In the caisson, the amber fluid has turned brown. L{n} tears out his drip, and blood from {n} runs across the tiles: “Who are you giving me to?”",
    "Leur faire passer une liste de noms": "Pass them a list of names",
    "Livrer une partie des archives": "Hand over part of the archives",
    "Lui donner les noms que vous connaissez.": "Give her the names you know.",
    "Lui faire écouter la bande {n}": "Play him tape {n}",
    "Lui écrire une lettre pour sa fille": "Write a letter to his daughter with him",
    "L{n} demande une photo de sa fille, Anna. Personne ne lui répond.": "L{n} asks for a photo of his daughter, Anna. Nobody answers him.",
    "L{n} monte sans résister. Il vous regarde jusqu’à ce que les portes se ferment.": "L{n} climbs in without resisting. He watches you until the doors close.",
    "L{n} récite un matricule militaire. Celui du sergent Karl Wendt, mort en manœuvre deux semaines plus tôt.": "L{n} recites a service number. Sergeant Karl Wendt’s, who died on manoeuvres two weeks earlier.",
    "L’offre d’Asclépios": "The Asclépios offer",
    "Mme Ferrand vient, chaque année, déposer des fleurs au Caisson.": "Every year, Mrs Ferrand comes to lay flowers at the Caisson.",
    "Noter sa réaction": "Note his reaction",
    "On entend parfois chanter, la nuit, sous les grilles de la ville.": "Sometimes, at night, singing can be heard under the city’s gratings.",
    "On entend parfois chanter, la nuit, sous les grilles de la ville. Les passants pensent à des enfants.": "Sometimes, at night, singing can be heard under the city’s gratings. Passers-by think it is children.",
    "On le sangle sur un brancard réfrigéré. Il ne se débat pas. Il vous regarde jusqu’à ce que les portes se ferment.": "They strap him to a refrigerated stretcher. He does not struggle. He watches you until the doors close.",
    "On voit la table : un corps cousu de fil noir, la cage thoracique encore ouverte. Il parle quand même.": "You see the table: a body stitched with black thread, the ribcage still open. He speaks anyway.",
    "Organiser une rencontre": "Arrange a meeting",
    "Ouvrir les portes à tout le monde": "Open the gates to everyone",
    "Par la fenêtre, on voit la caserne, et la ville qui ne sait rien.": "From the window you can see the barracks, and the city that knows nothing.",
    "Personne ne demande d’où viennent les corps.": "Nobody asks where the bodies come from.",
    "Quand son cœur s’arrête, les fils de fer de sa mâchoire se relâchent. Pour la première fois, il sourit.": "When his heart stops, the wires in his jaw slacken. For the first time, he smiles.",
    "Rendre une identité": "Return an identity",
    "Réparer le premier revenant, conservé depuis {n}. Toutes les factions convergent. Débloqué après une fin de l’acte IV.": "Repair the first revenant, preserved since {n}. Every faction converges. Unlocked after any Act IV ending.",
    "Sa mâchoire, tenue par du fil de fer rouillé, claque à chaque syllabe ; un liquide ambré coule du coin de sa bouche. « Combien de temps j’ai dormi ? »": "His jaw, held by rusted wire, clacks at every syllable; amber fluid runs from the corner of his mouth. “How long did I sleep?”",
    "Sa mâchoire, tenue par du fil de fer, claque à chaque syllabe. « Combien de temps j’ai dormi ? »": "His jaw, held by wire, clacks at every syllable. “How long did I sleep?”",
    "Six silhouettes cousues traversent la cour sous les projecteurs, et personne n’ose tirer.": "Six stitched figures cross the yard under the searchlights, and nobody dares fire.",
    "Sous Varenne, dans les anciens collecteurs, une communauté de revenants s’organise. Vous êtes leur médecin, et leur gardien.": "Under Varenne, in the old sewers, a community of revenants organises itself. You are their doctor, and their guardian.",
    "Sur la bande, la nuque de Ferral craque contre le caisson. Gendre écoute jusqu’au bout, les mâchoires serrées.": "On the tape, Ferral’s neck cracks against the caisson. Gendre listens to the end, jaw clenched.",
    "Sœur Agathe": "Sister Agathe",
    "Un haut-parleur grésille : « … est-ce que je suis quelqu’un ? »": "A speaker crackles: “… am I someone?”",
    "Un passage dans le grillage, un escalier de service.": "A gap in the fence, a service staircase.",
    "Une commission parlementaire porte le nom de Lucas Ferrand.": "A parliamentary commission bears Lucas Ferrand’s name.",
    "Une commission parlementaire porte le nom de Lucas Ferrand. Mme Ferrand vient, chaque année, déposer des fleurs au Caisson.": "A parliamentary commission bears Lucas Ferrand’s name. Every year, Mrs Ferrand comes to lay flowers at the Caisson.",
    "Une lampe allumée trois fois. Sous le pont, six silhouettes se mettent en marche.": "A lamp switched on three times. Under the bridge, six figures start walking.",
    "Une liste anonyme, glissée dans le grillage. Quelqu’un se met à pleurer.": "An anonymous list slipped through the fence. Someone starts to cry.",
    "Une liste glissée dans le grillage. Une femme reconnaît le nom de son mari et s’effondre sur le gravier.": "A list slipped through the fence. A woman recognises her husband’s name and collapses on the gravel.",
    "Une silhouette dans le liquide ambré.": "A figure in the amber fluid.",
    "Une silhouette à moitié décomposée dans le liquide ambré, la mâchoire tenue par du fil de fer.": "A half-decomposed figure in the amber fluid, its jaw held by wire.",
    "Une vingtaine de personnes, des bougies, des photos de disparus. Certaines sont des photos d’autopsie, imprimées depuis une fuite d’archives. Sœur Agathe frappe au grillage.": "Twenty or so people, candles, photos of the missing. Some are autopsy photos, printed from an archive leak. Sister Agathe knocks on the fence.",
    "Une vingtaine de personnes, des bougies, des photos de disparus. Sœur Agathe frappe au grillage de la caserne.": "Twenty or so people, candles, photos of the missing. Sister Agathe knocks on the barracks fence.",
    "Une voix rauque : « Est-ce que je suis quelqu’un ? » Puis la voix d’une jeune Ilse Halden : « Tu es le sujet L{n}. »": "A hoarse voice: “Am I someone?” Then a young Ilse Halden’s voice: “You are subject L{n}.”",
    "Vendre des données": "Sell data",
    "Veulent rendre les corps et les noms aux familles.": "They want to return the bodies and names to the families.",
    "Veulent une place dans le monde pour ceux qui reviennent.": "They want a place in the world for those who come back.",
    "Veut industrialiser le NEX pour sa clientèle privée.": "It wants to industrialise NEX for its private clients.",
    "Veut récupérer les archives LAZARE et refermer l’affaire.": "It wants to recover the LAZARE archives and close the case.",
    "Victor Anselme pose une mallette sur la paillasse, à côté d’un bocal où flotte une main de {n}. « Le protocole, L{n} et vos archives. »": "Victor Anselme sets a briefcase on the bench, beside a jar in which a hand from {n} floats. “The protocol, L{n} and your archives.”",
    "Victor Anselme pose une mallette sur la paillasse. « Le protocole, L{n} et vos archives. Vous ne travaillerez plus jamais dans un sous-sol. »": "Victor Anselme sets a briefcase on the bench. “The protocol, L{n} and your archives. You will never work in a basement again.”",
    "Votre nom est sur une plaque dorée, dans un hall immaculé.": "Your name is on a gold plaque in a spotless lobby.",
    "Votre nom est sur une plaque dorée, dans un hall immaculé. Personne ne demande d’où viennent les corps.": "Your name is on a gold plaque in a spotless lobby. Nobody asks where the bodies come from.",
    "Vous reconnaissez trois visages sur les photos. Vous le dites. Agathe vous prend la main.": "You recognise three faces in the photos. You say so. Agathe takes your hand.",
    "Vous reconnaissez trois visages, et sur l’un d’eux, l’oreille que porte votre sujet. Vous le dites.": "You recognise three faces, and on one of them, the ear your subject is wearing. You say so.",
    "Vous êtes devenu ce que vous craigniez. Le dernier chapitre est écrit du point de vue d’un sujet, penché sur votre table, un scalpel à la main.": "You have become what you feared. The last chapter is told from a subject’s point of view, leaning over your table, scalpel in hand.",
    "« Alors je reviendrai avec d’autres, et des lance-flammes. »": "“Then I’ll come back with others, and flamethrowers.”",
    "« Alors je reviendrai avec d’autres. »": "“Then I’ll come back with others.”",
    "« Après, c’est souvent jamais. Mais je vous crois. »": "“Afterwards often means never. But I believe you.”",
    "« Après. Quand il sera en sécurité. »": "“Afterwards. When he’s safe.”",
    "« C’était un accident », répète-t-il après la bande. Sa voix tremble.": "“It was an accident,” he repeats after the tape. His voice shakes.",
    "« Donnez-moi les archives. Je referme l’affaire, je fais disparaître votre nom. Lui, je ne peux rien promettre. »": "“Give me the archives. I close the case and make your name disappear. Him, I can’t promise anything.”",
    "« Et les donneurs ? Qui paie pour eux ? »": "“And the donors? Who pays for them?”",
    "« Je ferai ce que je peux. Ce n’est pas beaucoup. »": "“I’ll do what I can. It isn’t much.”",
    "« Je ne vous demande pas de vous rendre. Je vous demande les noms. Les familles ont le droit de savoir où sont leurs morts. »": "“I’m not asking you to surrender. I’m asking for the names. Families have the right to know where their dead are.”",
    "« Je ne vous demande pas de vous rendre. Je vous demande les noms. Une mère a reconnu la main de son fils sur une vidéo. Elle a le droit de savoir. »": "“I’m not asking you to surrender. I’m asking for the names. A mother recognised her son’s hand in a video. She has the right to know.”",
    "« Les morts ne paient pas, docteur. C’est ce qui les rend si pratiques. »": "“The dead don’t pay, doctor. That’s what makes them so convenient.”",
    "« Longtemps. Tu es en sécurité. »": "“A long time. You’re safe.”",
    "« Vous voyez des monstres. Moi, je vois des patients. Des milliers de gens qui paieraient pour ne pas mourir. »": "“You see monsters. I see patients. Thousands of people who would pay not to die.”",
    "LABORATOIRE LAZARE // CONVERGENCE": "LAZARE LABORATORY // CONVERGENCE",
    "Tout le monde veut le premier revenant": "Everyone wants the first revenant",
    "Une négociation par jour, une bande de {n} par jour. Hermès resserre l’étau chaque nuit. Au jour {n}, toutes les factions frappent à la porte.": "One negotiation a day, one tape from {n} a day. Hermès tightens its grip every night. On day {n}, every faction comes knocking.",
    "Bandes": "Tapes",
    "Hermès {n} · Veilleurs {n}": "Hermès {n} · Watchers {n}",
    "Bandes de {n}": "Tapes from {n}",
    "Écouter avec L{n} réveille sa mémoire, au prix de son calme.": "Listening with L{n} wakes his memory, at the cost of his calm.",
    "ÉCOUTER LA SUIVANTE": "PLAY THE NEXT ONE",
    "NÉGOCIER": "NEGOTIATE",
    "Relation {n}": "Relationship {n}",
    "Interlocuteur : Commandant Gendre": "Contact: Commander Gendre",
    "Interlocuteur : Victor Anselme": "Contact: Victor Anselme",
    "Interlocuteur : Sœur Agathe": "Contact: Sister Agathe",
    "Interlocuteur : Lazarus": "Contact: Lazarus",
    "Partager vos soins": "Share your care",
    "Uniquement à l’acte V.": "Act V only.",
    "Toutes les bandes ont été écoutées.": "All the tapes have been played.",
    "Une bande par jour : L{n} a besoin de temps pour encaisser.": "One tape a day: L{n} needs time to take it in.",
    "Faction inconnue.": "Unknown faction.",
    "Une seule négociation par jour.": "One negotiation per day.",
    "Ces interlocuteurs n’existent pas dans votre campagne.": "These people do not exist in your campaign.",
    "Ils refusent de traiter avec vous : votre éthique est trop basse.": "They refuse to deal with you: your ethics are too low.",
    "Condition non remplie.": "Condition not met.",
    "Le moniteur du Caisson affiche une nouvelle ligne : SUJET RÉPARÉ — JOUR {n}.": "The Caisson monitor shows a new line: SUBJECT REPAIRED — DAY {n}.",
    "LABORATOIRE LAZARE — vous reconstruisez L{n} : chaque module remplace une pièce de {n} qui a pourri dans le caisson.": "LAZARE LABORATORY — you are rebuilding L{n}: each module replaces a piece from {n} that rotted in the caisson.",
    "TERMINEZ L’ACTE IV": "FINISH ACT IV",
    "CASERNE VALMY // {n}:{n}": "VALMY BARRACKS // {n}:{n}",
    "CAISSON N° {n}": "CAISSON No. {n}",
    "MONITEUR": "MONITOR",
    "SUJET L{n} — ACTIF — {n} {n} JOURS.": "SUBJECT L{n} — ACTIVE — {n},{n} DAYS.",
    "Les Veilleurs, l’éthique et les noms rendus.": "The Watchers, ethics and returned names.",
    "Exige que des revenants libres existent dans votre campagne.": "Requires free revenants to exist in your campaign.",
    "Les Revenants libres vous suivent.": "The Free Revenants follow you.",
    "Asclépios, l’argent et les compromis.": "Asclépios, money and compromise.",
    "Exige qu’Ilse Halden ait été transférée à l’acte IV.": "Requires Ilse Halden to have been transferred in Act IV.",
    "Ilse Halden vit, dans un autre corps.": "Ilse Halden lives, in another body.",
    "Confiance, empathie et mémoire retrouvée de L{n}.": "Trust, empathy and L{n}’s recovered memory.",
    "Exige au moins {n} meurtres au cours de la campagne.": "Requires at least {n} murders over the campaign.",
    "Vous avez tué pour obtenir des corps.": "You killed to obtain bodies.",
    "Hermès a perdu patience.": "Hermès has lost patience.",
    "VISITE // FONDATION ASCLÉPIOS": "VISIT // ASCLÉPIOS FOUNDATION",
    "VISITE // LES VEILLEURS": "VISIT // THE WATCHERS",
    "Victor Anselme": "Victor Anselme",
    "« Combien ? »": "“How much?”",
    "« Il a l’air plus vieux que moi. »": "“He looks older than me.”",
    "« Prenez votre temps, docteur. Nous, nous en avons. »": "“Take your time, doctor. We have plenty.”",
    "« Prenez votre temps. Lui, en revanche, pourrit. »": "“Take your time. He, on the other hand, is rotting.”",
    "« Lui aussi, ou rien. »": "“Him too, or nothing.”",
    "« Trente-cinq ans. »": "“Thirty-five years.”",
    "Bande 1 — 14 mars 1996": "Tape 1 — 14 March 1996",
    "Bande {n} — {n} mars {n}": "Tape {n} — {n} March {n}",
    "Bande {n} — {n} avril {n}": "Tape {n} — {n} April {n}",
    "+{n} cognition par jour pour tous.": "+{n} cognition per day for everyone.",
    "+{n} mélange nutritif par jour et par niveau.": "+{n} nutrient blend per day per level.",
    "+{n} places par niveau dans la communauté.": "+{n} places per level in the community.",
    "+{n} poche d’hydratation par jour et par niveau.": "+{n} hydration pack per day per level.",
    "APRÈS LA CAMPAGNE": "AFTER THE CAMPAIGN",
    "Accepter leur déclin": "Accept their decline",
    "Accueillir un nouveau sujet": "Welcome a new subject",
    "Atelier de prothèses": "Prosthetics workshop",
    "Attendre qu’il revienne": "Wait for him to come back",
    "Au matin, un lit est vide, le drap taché. La fenêtre de la réserve est forcée, avec des lambeaux de peau accrochés au cadre.": "In the morning, a bed is empty, the sheet stained. The storeroom window has been forced, with scraps of skin caught on the frame.",
    "Au matin, un lit est vide. La fenêtre de la réserve est forcée.": "In the morning, a bed is empty. The storeroom window has been forced.",
    "Aucun mort pendant la saison": "No deaths this season",
    "Bac à sable sans fin : saisons, vieillissement, salles, communauté de six sujets et culture transmise. Débloqué après une fin de campagne.": "Endless sandbox: seasons, ageing, rooms, a community of six subjects and a culture passed on. Unlocked after any campaign ending.",
    "Bibliothèque": "Library",
    "Bloc opératoire": "Operating theatre",
    "Caisson de stase": "Stasis caisson",
    "Chaque matin, +{n} intégrité et {n} complications aux autres membres.": "Every morning, +{n} integrity and {n} complications for the other members.",
    "Chaque module remplacé emporte un souvenir.": "Every module replaced takes a memory with it.",
    "Citerne filtrée": "Filtered cistern",
    "Cognition moyenne de {n}": "Average cognition of {n}",
    "Confiance moyenne de {n}": "Average trust of {n}",
    "Culture du laboratoire à {n} points": "Lab culture at {n} points",
    "Dans l’ossuaire, chaque mort a son étiquette, son nom et ses modules. Les vivants viennent y recoudre leurs souvenirs.": "In the ossuary, every dead subject has a tag, a name and their modules. The living come to stitch their memories back together.",
    "Des mois plus tard, une carte postale sans signature : une plage, et des silhouettes cousues dans l’eau.": "Months later, an unsigned postcard: a beach, and stitched figures in the water.",
    "Des mois plus tard, une carte postale sans signature : une plage, et des silhouettes cousues dans l’eau. Ils ont vu la mer.": "Months later, an unsigned postcard: a beach, and stitched figures in the water. They saw the sea.",
    "Débloque la réparation : rend {n} points d’intégrité maximale à un sujet vieillissant.": "Unlocks repairs: restores {n} points of maximum integrity to an ageing subject.",
    "Elle prend l’argent et garde les photos dans un coffre.": "She takes the money and keeps the photos in a safe.",
    "Elle prend l’argent. Elle garde ses notes.": "She takes the money. She keeps her notes.",
    "Faire la fête avec eux": "Party with them",
    "Fin — La lignée": "Ending — The lineage",
    "Fin — La sortie dérobée": "Ending — The hidden exit",
    "GÉNÉRATIONS": "GENERATIONS",
    "Générations": "Generations",
    "Il accepte vos corrections, puis les transmet à sa façon.": "He accepts your corrections, then passes them on his own way.",
    "Il accepte. Il passe la saison à enseigner.": "He agrees. He spends the season teaching.",
    "Il continue de se défaire, lentement, en silence, sous vos yeux.": "He keeps coming apart, slowly, silently, before your eyes.",
    "Il hoche la tête et ne vous demande plus jamais rien.": "He nods and never asks you for anything again.",
    "Il passe sa dernière saison à apprendre aux plus jeunes à recoudre ce qui tombe.": "He spends his last season teaching the young ones to stitch back what falls off.",
    "Il revient trois jours plus tard, avec un chat mort serré contre lui.": "He comes back three days later, a dead cat clutched to his chest.",
    "Il revient trois jours plus tard, avec un chat.": "He comes back three days later, with a cat.",
    "Il se tait. La transmission s’arrête là.": "He falls silent. The teaching stops there.",
    "Il s’endort entouré des autres. Ils restent jusqu’au matin.": "He falls asleep surrounded by the others. They stay until morning.",
    "Ils apprennent plus vite de lui que de vous.": "They learn faster from him than from you.",
    "Ils continuent en cachette, sous les bandages.": "They carry on in secret, under the bandages.",
    "Ils creusent à mains nues dans la terre froide ; les ongles de l’un d’eux restent dans la fosse.": "They dig with their bare hands in the cold earth; one of them leaves his fingernails in the grave.",
    "Ils creusent à mains nues. L’un d’eux chante.": "They dig with their bare hands. One of them sings.",
    "Ils dorment dans le froid et se réveillent un peu moins vieux.": "They sleep in the cold and wake up a little less old.",
    "Ils ont vu la mer.": "They saw the sea.",
    "LE LABORATOIRE, APRÈS": "THE LAB, AFTERWARDS",
    "La campagne est finie. La vie, non.": "The campaign is over. Life is not.",
    "La culture du laboratoire progresse deux fois plus vite.": "Lab culture grows twice as fast.",
    "La fête": "The party",
    "La fête s’arrête. La rancune commence.": "The party stops. The resentment starts.",
    "La vieillesse": "Old age",
    "Le corps se défait déjà sur la table, les coutures ouvertes une à une. Les autres regardent les morceaux qu’ils connaissent, et certains reconnaissent leurs propres donneurs.": "The body is already coming apart on the table, its seams opening one by one. The others look at pieces they know, and some recognise their own donors.",
    "Le corps se défait déjà sur la table, les coutures ouvertes une à une. Les autres regardent les morceaux qu’ils connaissent.": "The body is already coming apart on the table, its seams opening one by one. The others look at pieces they know.",
    "Le faire avec eux": "Do it with them",
    "Le froid de la stase marbre leur peau de violet, mais la pourriture ralentit.": "The cold of stasis mottles their skin purple, but the rot slows.",
    "Le journaliste": "The journalist",
    "Le laboratoire, après": "The lab, afterwards",
    "Le laisser faire": "Let him",
    "Le papier fait la une. Personne ne trouve l’adresse.": "The story makes the front page. Nobody finds the address.",
    "Le plus ancien des sujets a réuni les autres autour de lui. Il leur apprend à nouer un fil de suture.": "The oldest subject has gathered the others around him. He is teaching them to tie a suture.",
    "Le plus ancien recoud la plaie d’un plus jeune, à vif, en lui expliquant chaque point. Le jeune ne crie pas : il apprend.": "The oldest stitches a younger one’s raw wound, explaining every stitch. The younger one does not cry out: he learns.",
    "Le plus vieux des sujets vous montre ses mains, qui se décollent aux jointures. « J’ai assez vécu deux fois. Laissez-moi partir. »": "The oldest subject shows you his hands, coming apart at the joints. “I have lived twice. That is enough. Let me go.”",
    "Le plus vieux des sujets vous tend un papier : « J’ai assez vécu deux fois. Laissez-moi partir. »": "The oldest subject hands you a note: “I have lived twice. That is enough. Let me go.”",
    "Le premier enterrement": "The first burial",
    "Le vôtre est en bas, en plus petit.": "Yours is at the bottom, smaller.",
    "Les agents ne trouvent que les tables, les bacs et le sang séché. Et vous, assis au milieu, les mains propres pour une fois.": "The officers find only the tables, the tubs and dried blood. And you, sitting in the middle, hands clean for once.",
    "Les barreaux neufs portent bientôt des traces d’ongles.": "The new bars soon bear fingernail marks.",
    "Les corps pourrissent lentement. Ce qu’ils apprennent, eux, se transmet.": "The bodies rot slowly. What they learn is passed on.",
    "Les corps vieillissent. Ce qu’ils apprennent, eux, se transmet.": "The bodies age. What they learn is passed on.",
    "Les coutures des plus anciens ne se referment plus. Leur peau s’amincit comme du papier.": "The oldest ones’ seams no longer close. Their skin is thinning like paper.",
    "Les coutures des plus anciens ne tiennent plus ; la peau se détache par lambeaux au moindre frottement, et le NEX suinte noir.": "The oldest ones’ seams no longer hold; the skin peels off in strips at the slightest rub, and the NEX oozes black.",
    "Les décorations sont faites de chutes : des guirlandes de fils de suture, des étiquettes d’orteil, un crâne de {n} en centre de table.": "The decorations are made of offcuts: garlands of suture thread, toe tags, a skull from {n} as a centrepiece.",
    "Les décorations sont faites de chutes : des guirlandes de fils, des étiquettes d’orteil, un crâne de {n} en centre de table.": "The decorations are made of offcuts: garlands of thread, toe tags, a skull from {n} as a centrepiece.",
    "Les placer en stase la nuit": "Put them in stasis at night",
    "Les points sont irréguliers, mais ils tiennent. Le jeune s’entraîne ensuite sur son propre bras.": "The stitches are uneven, but they hold. The younger one then practises on his own arm.",
    "Les remettre au travail": "Send them back to work",
    "Les sorties rapportent {n} % de plus. Il s’use plus vite (+{n} fatigue par jour).": "Outings bring back {n}% more. He wears out faster (+{n} fatigue per day).",
    "Les sujets ont décoré le laboratoire avec des fils de suture colorés et des étiquettes d’orteil. Ils fêtent un an de communauté.": "The subjects have decorated the lab with coloured suture thread and toe tags. They are celebrating a year as a community.",
    "Les sujets ont inventé un geste de salut : deux doigts posés sur une couture ouverte, jusqu’à ce qu’elle saigne un peu.": "The subjects have invented a greeting: two fingers on an open seam, until it bleeds a little.",
    "Les sujets ont inventé un geste de salut : deux doigts sur une couture. Ils le font à chaque fois que l’un d’eux revient.": "The subjects have invented a greeting: two fingers on a seam. They do it whenever one of them comes back.",
    "Leur offrir un vrai cadeau": "Give them a real present",
    "Leurs visages s’éclairent. Vous êtes des leurs, un peu.": "Their faces light up. You are one of them, a little.",
    "Lui demander une dernière saison": "Ask him for one last season",
    "L’article sort avec les photos, floutées au mauvais endroit.": "The article comes out with the photos, blurred in the wrong place.",
    "L’article sort quand même, sans votre version.": "The article comes out anyway, without your side.",
    "L’aîné enseigne": "The elder teaches",
    "L’incinérer en silence": "Cremate him in silence",
    "L’odeur de graisse brûlée imprègne le laboratoire pendant une semaine.": "The smell of burnt fat soaks the lab for a week.",
    "L’étudier": "Study it",
    "Naissance d’une culture": "A culture is born",
    "Partir le chercher": "Go and look for him",
    "Permet d’assembler un nouveau sujet ; +{n} de qualité chirurgicale par niveau.": "Lets you assemble a new subject; +{n} surgical quality per level.",
    "Planifier des greffes secondaires": "Plan secondary grafts",
    "Plus personne ne fugue. Plus personne ne chante non plus.": "Nobody runs away any more. Nobody sings either.",
    "Pour la première fois, la communauté perd l’un des siens. Ils attendent de voir ce que vous faites du corps.": "For the first time, the community loses one of its own. They wait to see what you will do with the body.",
    "Quand le raid arrive, la communauté est déjà partie par le tunnel. Vous restez pour fermer la porte.": "When the raid comes, the community has already left through the tunnel. You stay behind to close the door.",
    "Quelqu’un a gravé tous les noms sur la porte du laboratoire.": "Someone has carved every name on the lab door.",
    "Quelqu’un a gravé tous les noms sur la porte du laboratoire. Le vôtre est en bas, en plus petit.": "Someone has carved every name on the lab door. Yours is at the bottom, smaller.",
    "Ralentit le vieillissement de moitié.": "Halves the rate of ageing.",
    "Reprendre la main": "Take over",
    "Rien ne se perd. Ils vous regardent démonter leur ami.": "Nothing is wasted. They watch you take their friend apart.",
    "Récupérer ses modules": "Recover his modules",
    "Réunir {n} crédits": "Gather {n} credits",
    "Salle de classe": "Classroom",
    "Salle de musique": "Music room",
    "Sans rôle": "No role",
    "Sortie dérobée": "Hidden exit",
    "Terminer la saison sous {n} % de suspicion": "End the season under {n}% suspicion",
    "Transmet sa meilleure aptitude à la culture du laboratoire (+{n} par jour).": "Passes his best aptitude on to the lab culture (+{n} per day).",
    "Un comportement émergent, documenté au millimètre.": "An emergent behaviour, documented to the millimetre.",
    "Un laboratoire, des places vides, et un registre à remplir.": "A lab, empty places, and a register to fill.",
    "Un sujet demande à mourir": "A subject asks to die",
    "Un tourne-disque, posé à côté du crâne. Ils l’écoutent jusqu’au matin.": "A record player, set down beside the skull. They listen until morning.",
    "Un tourne-disque. Ils l’écoutent jusqu’au matin.": "A record player. They listen until morning.",
    "Une dose, une main dans la sienne. Quand son cœur s’arrête, ses coutures se relâchent toutes à la fois.": "A dose, a hand in his. When his heart stops, all his seams slacken at once.",
    "Une fois : transforme un raid en fuite de toute la communauté.": "Once: turns a raid into the escape of the whole community.",
    "Une fugue": "A runaway",
    "Une fumée grise. Personne ne parle pendant deux jours.": "Grey smoke. Nobody speaks for two days.",
    "Une journaliste a remonté la piste du Caisson. Elle a des photos : un bras recousu, une étiquette d’orteil, un sac qui goutte.": "A journalist has traced the Caisson. She has photos: a restitched arm, a toe tag, a dripping bag.",
    "Une journaliste d’investigation a remonté la piste du Caisson. Elle propose un marché : une interview contre son silence sur l’adresse.": "An investigative journalist has traced the Caisson. She offers a deal: an interview in exchange for keeping the address quiet.",
    "Verrouiller toutes les issues": "Lock every exit",
    "Vit au rythme du laboratoire.": "Lives at the lab’s pace.",
    "Vous changez leurs pansements matin et soir, et les laissez pourrir doucement, en paix.": "You change their dressings morning and night, and let them rot gently, in peace.",
    "Vous dansez au milieu des guirlandes de chair séchée. Ils rient aux éclats.": "You dance among garlands of dried flesh. They roar with laughter.",
    "Vous dansez mal. Ils rient, avec des voix qui ne sont pas les leurs.": "You dance badly. They laugh, in voices that are not their own.",
    "Vous décrochez les guirlandes vous-même ; elles se brisent comme du parchemin.": "You take down the garlands yourself; they crumble like parchment.",
    "Vous démontez leur ami pièce par pièce, et rangez les modules utilisables dans la chambre froide. Ils regardent tout.": "You take their friend apart piece by piece and store the usable modules in the cold room. They watch everything.",
    "Vous greffez des lambeaux frais sur de la chair qui ne veut plus prendre.": "You graft fresh strips onto flesh that no longer wants to take.",
    "Vous guidez la main tremblante de l’aîné. L’aiguille traverse la chair plus proprement.": "You guide the elder’s trembling hand. The needle goes through the flesh more cleanly.",
    "Vous le retrouvez sous un pont, gelé, qui attendait que quelqu’un vienne.": "You find him under a bridge, frozen, waiting for someone to come.",
    "Vous le retrouvez sous un pont, les doigts gelés et noirs, qui attendait que quelqu’un vienne.": "You find him under a bridge, fingers frozen black, waiting for someone to come.",
    "Vous leur parlez de la fin. Ils écoutent, calmes.": "You talk to them about the end. They listen, calm.",
    "Vous mesurez la fréquence des saignements rituels. Ils s’en aperçoivent.": "You measure the frequency of the ritual bleeding. They notice.",
    "Vous posez deux doigts sur votre propre cicatrice d’opération. Ils hochent la tête, émus.": "You lay two fingers on your own surgical scar. They nod, moved.",
    "Vous racontez tout, sans adresse. Elle vomit après l’enregistrement, puis publie.": "You tell everything, without the address. She throws up after the recording, then publishes.",
    "Vous refermez la plaie vous-même. L’aîné range son aiguille sans un mot.": "You close the wound yourself. The elder puts his needle away without a word.",
    "Vous refermez le registre de la communauté. Ce qui a commencé avec une main réanimée est devenu un peuple.": "You close the community register. What began with a reanimated hand has become a people.",
    "{n} complications par jour pour tous et +{n} kit antiseptique par jour.": "{n} complications per day for everyone and +{n} antiseptic kit per day.",
    "{n} stress par jour pour tous.": "{n} stress per day for everyone.",
    "{n} suspicion par jour ; repousse une fuite.": "{n} suspicion per day; repels an escape.",
    "Éclaireur": "Scout",
    "Écoute les fréquences de police : {n} suspicion par jour.": "Listens to police frequencies: {n} suspicion per day.",
    "Dortoir": "Dormitory",
    "Serre hydroponique": "Hydroponic greenhouse",
    "Infirmerie": "Infirmary",
    "Poste radio": "Radio post",
    "Soigneur": "Carer",
    "Gardien": "Guard",
    "Enseignant": "Teacher",
    "Rôle": "Role",
    "ACTIF": "ACTIVE",
    "S’OCCUPER DE LUI": "LOOK AFTER HIM",
    "PROTHÈSE": "PROSTHESIS",
    "NOUVEAU SUJET": "NEW SUBJECT",
    "ASSEMBLER ({n} CR, {n} STABILISANT)": "ASSEMBLE ({n} CR, {n} STABILISER)",
    "Clore la lignée": "Close the lineage",
    "Objectifs de saison": "Season objectives",
    "La communauté ({n}/{n})": "The community ({n}/{n})",
    "GÉNÉRATIONS // SAISON {n} · JOUR {n}/{n}": "GENERATIONS // SEASON {n} · DAY {n}/{n}",
    "Âge {n} j · intégrité {n} / {n} · nutrition {n} % · stress {n} %": "Age {n} d · integrity {n} / {n} · nutrition {n}% · stress {n}%",
    "Culture": "Culture",
    "aucune pour l’instant": "none yet",
    "Ossuaire ({n})": "Ossuary ({n})",
    "Salles du laboratoire": "Lab rooms",
    "NIV. {n}/{n}": "LVL {n}/{n}",
    "CONSTRUIRE": "BUILD",
    "MAXIMUM": "MAXIMUM",
    "Construisez d’abord un bloc opératoire.": "Build an operating theatre first.",
    "Plus de place : agrandissez le dortoir.": "No room left: expand the dormitory.",
    "Construisez l’atelier de prothèses.": "Build the prosthetics workshop.",
    "Une réparation par jour.": "One repair per day.",
    "Aucune usure à réparer.": "No wear to repair.",
    "Membre introuvable.": "Member not found.",
    "Rôle inconnu.": "Unknown role.",
    "Salle inconnue.": "Unknown room.",
    "Uniquement en mode Générations.": "Generations mode only.",
    "Terminez au moins une saison avant de clore la lignée.": "Finish at least one season before closing the lineage.",
    "Générations : la saison {n} commence. Le registre de la communauté est ouvert.": "Generations: season {n} begins. The community register is open.",
    "Fin de la saison {n} : {n}/{n} objectifs atteints.": "End of season {n}: {n}/{n} objectives met.",
    "{name} rejoint la communauté.": "{name} joins the community.",
    "Clore la lignée ? La partie Générations se terminera et sera consignée dans la campagne.": "Close the lineage? The Generations game will end and be recorded in the campaign.",
    "effondrement": "collapse",
    "à sa demande": "at his own request",
    "Apprenant": "Learner",
    "Craintif": "Fearful",
    "Défensif": "Defensive",
    "Attaché": "Attached",
    "Conditionné": "Conditioned",
    "Volatile": "Volatile",
    "Aucun sujet": "No subject",
    "SAISON": "SEASON",
    "Pronostic critique": "Critical prognosis",
    "Premier éveil": "First waking",
    "Réveiller un sujet.": "Wake a subject.",
    "Quatorze jours": "Fourteen days",
    "Atteindre le jour 14.": "Reach day 14.",
    "Une personne": "A person",
    "Obtenir la fin « Une personne incomplète ».": "Get the ending “An incomplete person”.",
    "Pacte": "Pact",
    "Obtenir la fin « Le pacte clandestin ».": "Get the ending “The clandestine pact”.",
    "Arme": "Weapon",
    "Obtenir la fin « Conditionné ».": "Get the ending “Conditioned”.",
    "Inséparables": "Inseparable",
    "Obtenir une fin de l’acte II avec deux jumeaux vivants.": "Get an Act II ending with both twins alive.",
    "Les noms": "The names",
    "Obtenir « Les Noms rendus ».": "Get “The Names Returned”.",
    "Le dégel": "The thaw",
    "Obtenir « La Ferme refuge ».": "Get “The Refuge Farm”.",
    "Les Cinq Corps": "The Five Bodies",
    "Terminer la campagne.": "Finish the campaign.",
    "Karl": "Karl",
    "Obtenir la fin de campagne « L-7 ».": "Get the campaign ending “L-7”.",
    "Le Chirurgien": "The Surgeon",
    "Obtenir la fin de campagne « Le Chirurgien ».": "Get the campaign ending “The Surgeon”.",
    "Toutes les portes": "Every door",
    "Obtenir 5 fins différentes de l’acte I.": "Get 5 different Act I endings.",
    "Symétrie parfaite": "Perfect symmetry",
    "Assembler un sujet à 85 % de compatibilité ou plus.": "Assemble a subject at 85% compatibility or more.",
    "Neuf noms": "Nine names",
    "Identifier les neuf donneurs d’un sujet.": "Identify all nine donors of a subject.",
    "Main ouverte": "Open hand",
    "Finir un acte sans aucune action coercitive.": "Finish an act without any coercive action.",
    "Éthique exemplaire": "Exemplary ethics",
    "Finir un acte avec une éthique d’au moins 40.": "Finish an act with ethics of at least 40.",
    "Sans scrupules": "No scruples",
    "Finir un acte avec une éthique de -40 ou moins.": "Finish an act with ethics of -40 or lower.",
    "Fantôme": "Ghost",
    "Finir un acte sans dépasser 20 % de suspicion.": "Finish an act without exceeding 20% suspicion.",
    "Conversations": "Conversations",
    "Avoir 8 conversations avec un même sujet.": "Have 8 conversations with the same subject.",
    "Archiviste de 1996": "Archivist of 1996",
    "Écouter les cinq bandes.": "Listen to all five tapes.",
    "Dehors": "Outside",
    "Terminer une sortie scénarisée.": "Complete a scripted outing.",
    "Arpenteur": "Wanderer",
    "Terminer toutes les sorties scénarisées.": "Complete every scripted outing.",
    "Seconde peau": "Second skin",
    "Réussir une greffe secondaire.": "Succeed at a secondary graft.",
    "Mains calmes": "Calm hands",
    "Contenir une crise sans erreur.": "Contain a crisis without a mistake.",
    "Mémoire LAZARE": "LAZARUS memory",
    "Trouver 10 archives.": "Find 10 archives.",
    "Tout le dossier": "The whole file",
    "Trouver les 20 archives.": "Find all 20 archives.",
    "Savoir": "Knowledge",
    "Débloquer 6 nœuds de l’arbre de savoir.": "Unlock 6 nodes of the knowledge tree.",
    "Quatre saisons": "Four seasons",
    "Atteindre la saison 4 en mode Générations.": "Reach season 4 in Generations mode.",
    "Communauté": "Community",
    "Réunir six sujets en mode Générations.": "Gather six subjects in Generations mode.",
    "Autopsie": "Autopsy",
    "Finir un acte en difficulté Autopsie.": "Finish an act on Autopsy difficulty.",
    "Rapport Halden n° 1 (1987)": "Halden report no. 1 (1987)",
    "Phase gélifiée anormale dans le liquide interstitiel post mortem. Mémoire de forme des réseaux cellulaires. Proposition de nom : NEX.": "Abnormal gel phase in post-mortem interstitial fluid. Shape memory of cellular networks. Proposed name: NEX.",
    "Rapport Halden n° 4 (1989)": "Halden report no. 4 (1989)",
    "Les tissus NEX réagissent aux stimuli électriques jusqu’à 96 h après le décès.": "NEX tissue responds to electrical stimuli up to 96 h after death.",
    "Note de financement (1991)": "Funding memo (1991)",
    "Contrat de défense signé. Nom de code : LAZARE. Budget non audité.": "Defence contract signed. Code name: LAZARUS. Budget unaudited.",
    "Protocole main isolée (1992)": "Isolated hand protocol (1992)",
    "Une main réanimée tapote un rythme pendant six jours. Le rythme correspond à une marche militaire.": "A reanimated hand taps a rhythm for six days. The rhythm matches a military march.",
    "Lettre d’Ilse à sa sœur (1993)": "Ilse’s letter to her sister (1993)",
    "« Je crois que nous ne réveillons pas les morts. Je crois que nous réveillons ce qu’ils ont appris. »": "“I don’t think we wake the dead. I think we wake what they learned.”",
    "Registre des sujets L-1 à L-6": "Register of subjects L-1 to L-6",
    "Six échecs. Durées de survie : 2 h, 9 h, 1 j, 3 j, 6 j, 11 j.": "Six failures. Survival times: 2 h, 9 h, 1 d, 3 d, 6 d, 11 d.",
    "Dossier Wendt (1996)": "Wendt file (1996)",
    "Sergent Karl Wendt, 38 ans, décédé en manœuvre. Encéphale « exceptionnellement préservé ».": "Sergeant Karl Wendt, 38, died on manoeuvres. Brain “exceptionally preserved”.",
    "Procès-verbal Ferral (1996)": "Ferral report (1996)",
    "Technicien Marc Ferral. Fracture cervicale. Conclusion : chute accidentelle. Le sujet L-7 n’est pas mentionné.": "Technician Marc Ferral. Cervical fracture. Conclusion: accidental fall. Subject L-7 is not mentioned.",
    "Ordre de fermeture (1996)": "Closure order (1996)",
    "Arrêt immédiat. Archives à détruire. Une annotation manuscrite : « Ne rien détruire. I.H. »": "Immediate shutdown. Archives to be destroyed. A handwritten note: “Destroy nothing. I.H.”",
    "Affaire des Chambres froides (2004)": "Cold Rooms case (2004)",
    "Trafic de corps à Varenne. Trois condamnations. Un nom absent du procès : Vasquez.": "Body trafficking in Varenne. Three convictions. One name missing from the trial: Vasquez.",
    "Brochure Asclépios": "Asclepios brochure",
    "« La médecine de demain ne guérit pas. Elle remplace. »": "“Tomorrow’s medicine does not heal. It replaces.”",
    "Note de la Cellule Hermès": "Hermes Unit memo",
    "Surveiller toute consommation électrique anormale de nuit dans un rayon de 20 km autour de Valmy.": "Monitor any abnormal night-time power consumption within 20 km of Valmy.",
    "Carnet du Dr Sorel": "Dr Sorel’s notebook",
    "Liste de non réclamés : une alliance, un tatouage d’ancre, des chaussures rouges, un plombage en or.": "Unclaimed list: a wedding ring, an anchor tattoo, red shoes, a gold filling.",
    "Lettre de Mme Ferrand": "Mrs Ferrand’s letter",
    "« Si quelqu’un lit ceci et sait où est Lucas, dites-lui que sa mère a gardé sa chambre. »": "“If anyone reads this and knows where Lucas is, tell him his mother kept his room.”",
    "Fiche d’inventaire Vasquez": "Vasquez inventory sheet",
    "Lot 44 : bras gauche, femme, ~70 ans, « dextérité ». Prix au kilo barré, remplacé par « à débattre ».": "Lot 44: left arm, female, ~70, “dexterity”. Price per kilo crossed out, replaced by “negotiable”.",
    "Message ORPHÉE non envoyé": "Unsent ORPHEUS message",
    "« Si je meurs avant la fin, continuez. Pas pour moi. Pour savoir. »": "“If I die before the end, carry on. Not for me. To know.”",
    "Dessin d’un revenant": "A revenant’s drawing",
    "Une porte, deux silhouettes, et une mer. Au dos : « pour le docteur ».": "A door, two figures, and a sea. On the back: “for the doctor”.",
    "Bulletin météo de la Ferme": "Farm weather bulletin",
    "-14 °C. Routes coupées. Une ligne au crayon : « Elle voulait voir la mer. »": "-14 °C. Roads cut off. A pencilled line: “She wanted to see the sea.”",
    "Rapport d’autopsie de Lucas Ferrand": "Lucas Ferrand autopsy report",
    "Sujet non retrouvé. Un vélo, aucun sang. Dossier classé.": "Subject not found. A bicycle, no blood. Case closed.",
    "Dernière page du registre": "Last page of the register",
    "Une liste de noms, de toutes les écritures. La dernière ligne est vide.": "A list of names, in every handwriting. The last line is blank.",
    "Nouvelle partie+ : une seule sauvegarde, réanimation sans assistance, dégradation ×1,3. Débloquée après une fin de campagne.": "New Game+: a single save, unassisted reanimation, decay ×1.3. Unlocked after any campaign ending.",
    "Bloquer son bras": "Pin his arm",
    "Lui parler à l’oreille": "Speak into his ear",
    "Écarter les instruments": "Push the instruments away",
    "Tenir sa tête": "Hold his head",
    "Respirer avec lui": "Breathe with him",
    "Desserrer les sangles": "Loosen the straps",
    "Couvrir la lumière": "Cover the light",
    "Prononcer son nom": "Say his name",
    "infirmière": "nurse",
    "boulangère": "baker",
    "étudiant": "student",
    "retraité SNCF": "retired railway worker",
    "aide-soignante": "care assistant",
    "chauffeur VTC": "rideshare driver",
    "caissière": "cashier",
    "professeur de piano": "piano teacher",
    "sans emploi": "unemployed",
    "pêcheur": "fisherman",
    "ouvrier agricole": "farmhand",
    "électricien": "electrician",
    "accident de la route": "road accident",
    "arrêt cardiaque": "cardiac arrest",
    "chute de chantier": "fall on a building site",
    "AVC": "stroke",
    "maladie longue": "long illness",
    "chantonne en dormant": "hums in sleep",
    "compte les marches": "counts the stairs",
    "gaucherie tenace": "stubborn left-handedness",
    "peur de l’eau": "fear of water",
    "tic de langage": "verbal tic",
    "connaît une recette par cœur": "knows a recipe by heart",
    "murmure une prière": "murmurs a prayer",
    "protège son visage": "shields their face",
    "aime les chiens": "loves dogs",
    "Chirurgie": "Surgery",
    "Mains sûres": "Steady hands",
    "+5 de qualité chirurgicale à chaque éveil.": "+5 surgical quality at each waking.",
    "Sens de la symétrie": "Sense of symmetry",
    "+3 de compatibilité à l’assemblage.": "+3 compatibility at assembly.",
    "Maître greffeur": "Master grafter",
    "Risque de rejet des greffes secondaires divisé par deux.": "Secondary graft rejection risk halved.",
    "Chaîne du froid": "Cold chain",
    "Dégradation des tissus -5 %.": "Tissue decay -5%.",
    "Soins infirmiers": "Nursing",
    "+1 kit antiseptique et +1 stabilisant au départ.": "+1 antiseptic kit and +1 stabiliser at start.",
    "Présence": "Presence",
    "+6 de confiance du sujet à l’éveil.": "+6 subject trust at waking.",
    "Lire les visages": "Reading faces",
    "+4 d’empathie du sujet à l’éveil.": "+4 subject empathy at waking.",
    "Les crises sont plus courtes : une étape de moins.": "Crises are shorter: one step fewer.",
    "Clandestinité": "Clandestinity",
    "Pas feutrés": "Soft steps",
    "Suspicion des sorties -10 %.": "Outing suspicion -10%.",
    "Couverture": "Cover story",
    "Suspicion de départ -5.": "Starting suspicion -5.",
    "Informateurs": "Informants",
    "Suspicion -0,5 par jour.": "Suspicion -0.5 per day.",
    "Issues de secours": "Emergency exits",
    "Seuil de fuite +5.": "Escape threshold +5.",
    "Légale": "Legal",
    "Don du corps à la science, détourné d’un registre.": "Body donated to science, diverted from a register.",
    "Grise": "Grey",
    "Corps non réclamé, papiers « égarés ».": "Unclaimed body, papers “mislaid”.",
    "Criminelle": "Criminal",
    "Personne ne doit savoir comment ce corps est arrivé là.": "No one must know how this body got here.",
    "Examiner": "Examine",
    "Vous palpez la jonction. Il vous laisse faire, attentif à vos doigts.": "You palpate the junction. He lets you, attentive to your fingers.",
    "Sous vos doigts, la couture cède un peu et laisse perler un liquide tiède.": "Under your fingers the seam gives a little and beads with warm fluid.",
    "Rassurer": "Reassure",
    "Votre main reste posée. Sa respiration ralentit.": "Your hand stays where it is. His breathing slows.",
    "Votre paume se colle à la peau humide de la jonction. Il ferme les yeux.": "Your palm sticks to the damp skin of the junction. He closes his eyes.",
    "Soigner localement": "Treat locally",
    "Un nettoyage précis, point par point.": "A precise cleaning, stitch by stitch.",
    "Vous videz une petite poche de pus et refermez deux points à vif.": "You drain a small pocket of pus and close two stitches raw.",
    "Il incline la tête vers votre main, comme si la cicatrice circulaire se souvenait d’autres mains.": "He tilts his head towards your hand, as if the circular scar remembered other hands.",
    "Il ferme les yeux. Les deux teintes de peau de son visage frémissent différemment.": "He closes his eyes. The two skin tones of his face quiver differently.",
    "Sa cage thoracique se soulève sous votre paume, avec le rythme d’un autre.": "His ribcage rises under your palm, to someone else’s rhythm.",
    "Vous sentez battre un cœur qui a déjà aimé quelqu’un d’autre.": "You feel a heart beating that has already loved someone else.",
    "Il retient son souffle, puis souffle doucement sur votre poignet.": "He holds his breath, then breathes softly on your wrist.",
    "Sa main gauche se referme sur la vôtre avec une habitude qui ne vient pas de lui.": "His left hand closes on yours with a habit that isn’t his.",
    "Son bras droit se tend, prêt à frapper, puis se relâche.": "His right arm tenses, ready to strike, then relaxes.",
    "Son pied gauche se cambre, comme sur une pointe de danse.": "His left foot arches, as if en pointe.",
    "Sa jambe droite tressaille, prête à fuir.": "His right leg twitches, ready to run.",
    "La chambre de Lucas": "Lucas’s room",
    "Immeuble du Sous-sol 17, 3e étage": "Basement 17 building, 3rd floor",
    "Mme Ferrand est chez sa sœur pour la nuit. La porte de la chambre de Lucas n’est pas fermée à clé.": "Mrs Ferrand is at her sister’s for the night. The door to Lucas’s room isn’t locked.",
    "L’escalier sent la cire et le chou. Le sujet monte derrière vous, une marche à la fois, la main sur la rampe comme quelqu’un qui connaît chaque marche.": "The stairwell smells of wax and cabbage. The subject climbs behind you, one step at a time, hand on the rail like someone who knows every step.",
    "Monter sans bruit": "Climb silently",
    "Pas un craquement. La porte s’ouvre sur une chambre figée.": "Not a creak. The door opens onto a frozen room.",
    "Une marche grince. Une porte s’entrouvre au deuxième, puis se referme.": "A step creaks. A door on the second floor opens a crack, then closes.",
    "Le laisser passer devant": "Let him go first",
    "Il s’arrête au troisième sans hésiter, devant la bonne porte.": "He stops on the third floor without hesitating, at the right door.",
    "Posters, un skate contre le mur, un lit fait au carré par une mère qui attend. Le sujet s’assied sur le lit et ne bouge plus.": "Posters, a skateboard against the wall, a bed made tight by a mother who is waiting. The subject sits on the bed and doesn’t move.",
    "Le sujet s’assied sur le lit. Sa jambe droite, celle de Lucas, se met à trembler toute seule contre le cadre.": "The subject sits on the bed. His right leg, Lucas’s, starts trembling on its own against the frame.",
    "Regarder les photos avec lui": "Look at the photos with him",
    "Il pose le doigt sur un garçon qui rit, puis sur son propre visage.": "He puts a finger on a laughing boy, then on his own face.",
    "Fouiller le bureau": "Search the desk",
    "Dans un tiroir, une lettre de sa mère jamais postée.": "In a drawer, a letter from his mother, never posted.",
    "Rien qu’un désordre d’adolescent.": "Nothing but teenage mess.",
    "Le sujet prend un vieux sweat sur la chaise et le serre contre lui. Il vous regarde : il veut l’emporter.": "The subject takes an old sweatshirt from the chair and hugs it. He looks at you: he wants to take it.",
    "Le laisser l’emporter": "Let him take it",
    "Mme Ferrand remarquera peut-être. Lui, il ne le quittera plus.": "Mrs Ferrand may notice. He will never let go of it.",
    "Remettre le sweat en place": "Put the sweatshirt back",
    "Il le replie avec soin, comme quelqu’un qui l’a déjà fait cent fois.": "He folds it carefully, like someone who has done it a hundred times.",
    "Le marché des quais": "The dockside market",
    "Quais de la Lys, 3 h du matin": "Lys docks, 3 a.m.",
    "Vasquez vous a donné rendez-vous en personne. Il y a toujours un prix, et rarement celui qu’on croit.": "Vasquez wants to meet in person. There is always a price, and rarely the one you think.",
    "Des conteneurs ouverts, des glacières sur des palettes, des hommes qui ne se regardent pas. Vasquez fume sous un lampadaire mort.": "Open containers, cool boxes on pallets, men who don’t look at each other. Vasquez smokes under a dead streetlight.",
    "Marchander des stabilisants": "Haggle for stabilisers",
    "« Pour vous, docteur, prix d’ami. » Ce n’est jamais un prix d’ami.": "“For you, doctor, a friend’s price.” It’s never a friend’s price.",
    "Faire le tour des glacières": "Walk past the cool boxes",
    "Des étiquettes, des dates, un prénom griffonné sur un couvercle.": "Labels, dates, a first name scrawled on a lid.",
    "Vasquez ouvre une glacière à part. « Celle-là, je ne la vends pas à n’importe qui. Fraîche de cette nuit. »": "Vasquez opens a separate cool box. “This one I don’t sell to just anyone. Fresh tonight.”",
    "Vasquez ouvre une glacière à part : une main encore tiède, l’alliance encore au doigt, le sang pas encore figé.": "Vasquez opens a separate cool box: a hand still warm, the ring still on the finger, the blood not yet set.",
    "Acheter sans poser de questions": "Buy without asking questions",
    "Vous repartez avec une glacière lourde et une question que vous ne poserez jamais.": "You leave with a heavy cool box and a question you will never ask.",
    "Demander d’où elle vient": "Ask where it came from",
    "Vous reconnaissez le protocole de conservation : il vient de l’hôpital. Vasquez a un complice au CHU.": "You recognise the preservation protocol: it comes from the hospital. Vasquez has an accomplice at the university hospital.",
    "« La curiosité, docteur, c’est mauvais pour les affaires. » Il referme la glacière.": "“Curiosity, doctor, is bad for business.” He closes the cool box.",
    "Partir": "Leave",
    "Il hausse les épaules. « Vous reviendrez. Tout le monde revient. »": "He shrugs. “You’ll be back. Everyone comes back.”",
    "Veillée au cimetière": "Vigil at the cemetery",
    "Cimetière de l’Est": "East Cemetery",
    "Le sujet veut voir « où dorment les autres ». Il insiste depuis trois jours.": "The subject wants to see “where the others sleep”. He has insisted for three days.",
    "La grille est basse. Le sujet la franchit avant vous, en silence, et marche entre les tombes comme dans une rue connue.": "The gate is low. The subject climbs over before you, silently, and walks among the graves like a familiar street.",
    "Le suivre": "Follow him",
    "Il s’arrête devant une tombe récente, sans fleurs.": "He stops in front of a recent grave, without flowers.",
    "Vous le perdez de vue dix minutes. Vous le retrouvez à genoux devant une tombe récente.": "You lose sight of him for ten minutes. You find him kneeling at a recent grave.",
    "Le rappeler à voix basse": "Call him back softly",
    "Il revient vers vous, puis vous prend la main pour vous guider.": "He comes back to you, then takes your hand to guide you.",
    "Le nom sur la plaque correspond à l’un des codes de donneur du dossier. Le sujet trace les lettres du doigt.": "The name on the plaque matches one of the donor codes in the file. The subject traces the letters with his finger.",
    "La terre est fraîchement retournée. Le sujet gratte, et la terre noircit sous ses ongles avant que vous l’arrêtiez.": "The earth is freshly turned. The subject digs, and the soil blackens under his nails before you stop him.",
    "Rester en silence avec lui": "Stay silent with him",
    "Il pose son front contre la pierre froide. Vous restez jusqu’à l’aube.": "He rests his forehead on the cold stone. You stay until dawn.",
    "Noter le nom pour l’enquête": "Note the name for the investigation",
    "Un nom de plus dans le carnet. Il vous regarde écrire.": "One more name in the notebook. He watches you write.",
    "Une lampe torche, au loin. Le gardien fait sa ronde.": "A torch, far off. The caretaker is on his rounds.",
    "Se cacher derrière un caveau": "Hide behind a vault",
    "Le faisceau passe sur vous sans s’arrêter.": "The beam passes over you without stopping.",
    "Le gardien vous voit de loin et crie. Vous courez.": "The caretaker sees you from afar and shouts. You run.",
    "Aller lui parler": "Go and talk to him",
    "Un deuil, une insomnie : il comprend. Il ne regarde pas trop le sujet, resté dans l’ombre.": "A bereavement, insomnia: he understands. He doesn’t look too closely at the subject, who stays in the shadows.",
    "Les archives de l’hôpital": "The hospital archives",
    "CHU Saint-Aubert, sous-sol B": "Saint-Aubert University Hospital, basement B",
    "Un badge emprunté, une nuit de garde réduite : les dossiers de l’affaire des Chambres froides sont dans un carton.": "A borrowed badge, a skeleton night shift: the Cold Rooms case files are in a box.",
    "Des étagères jusqu’au plafond, la poussière, un néon qui grésille.": "Shelves up to the ceiling, dust, a buzzing neon tube.",
    "Chercher méthodiquement": "Search methodically",
    "Deux heures, et le bon carton.": "Two hours, and the right box.",
    "Aller vite": "Be quick",
    "Vous trouvez un carton, pas forcément le bon.": "You find a box, not necessarily the right one.",
    "Sous le carton des Chambres froides, un autre, plus ancien : « LAZARE — NE PAS DÉTRUIRE ».": "Under the Cold Rooms box, another, older one: “LAZARUS — DO NOT DESTROY”.",
    "L’ouvrir": "Open it",
    "Des rapports jaunis, signés I. H.": "Yellowed reports, signed I. H.",
    "Emporter tout le carton": "Take the whole box",
    "Lourd, voyant, mais complet.": "Heavy, conspicuous, but complete.",
    "Des pas dans l’escalier. Un vigile.": "Footsteps on the stairs. A guard.",
    "Jouer le technicien pressé": "Play the hurried technician",
    "« Inventaire. » Il hoche la tête et repart.": "“Inventory.” He nods and leaves.",
    "Attendre dans le noir": "Wait in the dark",
    "Vingt minutes immobile. Il ne descend pas.": "Twenty minutes motionless. He doesn’t come down.",
    "Sous le pont de la Lys": "Under the Lys bridge",
    "Berges de la Lys": "Banks of the Lys",
    "Une rumeur : des silhouettes recousues se réunissent sous le pont. Le sujet veut les voir.": "A rumour: stitched figures gather under the bridge. The subject wants to see them.",
    "Un feu dans un bidon, six ombres autour. L’une se lève : c’est un revenant que vous n’avez jamais vu.": "A fire in a barrel, six shadows around it. One stands up: a revenant you have never seen.",
    "Un feu dans un bidon. Six ombres autour, recousues de toutes les teintes ; l’une porte encore une étiquette d’orteil.": "A fire in a barrel. Six shadows around it, stitched from every skin tone; one still wears a toe tag.",
    "Laisser le sujet s’approcher seul": "Let the subject approach alone",
    "Ils se touchent les coutures, comme un salut. Quelqu’un rit.": "They touch each other’s seams, like a greeting. Someone laughs.",
    "Le sujet hésite, recule. Les autres le regardent avec méfiance.": "The subject hesitates, steps back. The others eye him warily.",
    "S’avancer en premier": "Step forward first",
    "« Le docteur », dit l’un d’eux. Ils savent qui vous êtes.": "“The doctor,” says one of them. They know who you are.",
    "Ils parlent de l’hiver, des soins qui manquent, d’un dessin d’une porte et d’une mer qu’ils se passent de main en main.": "They talk about winter, the care they lack, a drawing of a door and a sea that they pass from hand to hand.",
    "Leur laisser des soins": "Leave them supplies",
    "Ils vous remercient d’un geste : deux doigts sur une couture.": "They thank you with a gesture: two fingers on a seam.",
    "Les examiner un par un": "Examine them one by one",
    "Des données précieuses. Ils vous laissent faire, sans rien dire.": "Precious data. They let you, without a word.",
    "La maison d’Ilse Halden": "Ilse Halden’s house",
    "Villa aux volets clos, quartier de la gare": "Shuttered villa, station district",
    "L’adresse d’ORPHÉE a fini par vous parvenir. La maison semble vide.": "ORPHEUS’s address finally reached you. The house seems empty.",
    "Une serre morte, des volets clos, une porte de service mal fermée.": "A dead greenhouse, closed shutters, a service door left ajar.",
    "Entrer par la serre": "Enter through the greenhouse",
    "Des plantes sèches, une odeur de papier et de désinfectant.": "Dry plants, a smell of paper and disinfectant.",
    "Un bureau couvert de dossiers. Une photo d’une jeune femme en blouse devant un caisson : Ilse, 1991.": "A desk covered in files. A photo of a young woman in a lab coat in front of a casket: Ilse, 1991.",
    "Lire les lettres": "Read the letters",
    "Des lettres à une sœur, jamais envoyées.": "Letters to a sister, never sent.",
    "Fouiller les tiroirs": "Search the drawers",
    "Un ordre de fermeture, annoté à la main.": "A closure order, annotated by hand.",
    "Un coffre ouvert. Dedans, un seul feuillet, et une enveloppe à votre nom.": "An open safe. Inside, a single sheet, and an envelope with your name on it.",
    "Ouvrir l’enveloppe": "Open the envelope",
    "Brûler l’enveloppe sans la lire": "Burn the envelope unread",
    "Vous ne saurez jamais. C’est peut-être mieux.": "You will never know. Perhaps that’s for the best.",
    "(déjà regreffé)": "(already regrafted)",
    "Avec le sujet": "With the subject",
    "TERMINÉE": "COMPLETED",
    "avant la fin du compte à rebours": "before the countdown ends",
    "(mode statique : pas de minuteur)": "(static mode: no timer)",
    "Crise contenue :": "Crisis contained:",
    "% de gestes justes.": "% correct gestures.",
    "Greffe secondaire : opération de 6 heures, irréversible. Continuer ?": "Secondary graft: a 6-hour, irreversible operation. Continue?",
    "Rejet partiel : complications en hausse.": "Partial rejection: complications rising.",
    "Greffe réussie.": "Graft successful.",
    "Sortie terminée.": "Outing complete.",
    "Savoir acquis :": "Knowledge acquired:",
    "ans": "years old",
    "Savoir inconnu.": "Unknown knowledge.",
    "Déjà acquis.": "Already acquired.",
    "Exige «": "Requires “",
    "Points de savoir insuffisants (": "Not enough knowledge points (",
    "Difficulté Autopsie : aucune assistance.": "Autopsy difficulty: no assistance.",
    "Archive LAZARE trouvée :": "LAZARUS archive found:",
    "Zone inconnue.": "Unknown area.",
    "Geste inconnu.": "Unknown gesture.",
    "Déjà touché aujourd’hui.": "Already touched today.",
    "Aucune crise en cours (stress": "No crisis under way (stress",
    "ou agressivité": "or aggression",
    "requis).": "required).",
    "Crise contenue (": "Crisis contained (",
    "% de gestes justes).": "% correct gestures).",
    "Module greffé": "Grafted module",
    "Cet emplacement a déjà été regreffé dans ce protocole.": "This slot has already been regrafted in this protocol.",
    "Module indisponible aujourd’hui.": "Module unavailable today.",
    "Intégrité trop faible pour opérer.": "Integrity too low to operate.",
    "Budget insuffisant :": "Insufficient budget:",
    "crédits manquants.": "credits missing.",
    "Le souvenir lié à l’ancien module s’efface avec lui.": "The memory tied to the old module fades with it.",
    "Greffe secondaire :": "Secondary graft:",
    "— rejet partiel.": "— partial rejection.",
    "— prise réussie.": "— graft took.",
    "Sortie inconnue.": "Unknown outing.",
    "Pas dans cet acte.": "Not in this act.",
    "Déjà faite dans cette partie.": "Already done in this run.",
    "Une sortie est déjà en cours.": "An outing is already under way.",
    "Disponible à partir du jour": "Available from day",
    "Cette piste n’existe pas dans votre campagne.": "This lead doesn’t exist in your campaign.",
    "Choix inconnu.": "Unknown choice.",
    "Sortie :": "Outing:",
    "— terminée.": "— complete.",
    "Aucune sortie en cours.": "No outing under way.",
    "Sortie abandonnée :": "Outing abandoned:",
    "Crise contenue ({n} % de gestes justes).": "Crisis contained ({n}% correct gestures).",
    "Budget insuffisant : {n} crédits manquants.": "Insufficient budget: {n} credits missing.",
    "Points de savoir insuffisants ({n}/{n}).": "Not enough knowledge points ({n}/{n}).",
    "Aucune crise en cours (stress {n} ou agressivité {n} requis).": "No crisis under way (stress {n} or aggression {n} required).",
    "Crise contenue : {n} % de gestes justes.": "Crisis contained: {n}% correct gestures.",
    "SORTIE // IMMEUBLE DU SOUS-SOL {n}, {n}E ÉTAGE": "OUTING // BASEMENT {n} BUILDING, FLOOR {n}",
    "SORTIE // QUAIS DE LA LYS, {n} H DU MATIN": "OUTING // LYS DOCKS, {n} A.M.",
    "SORTIE // CIMETIÈRE DE L’EST": "OUTING // EAST CEMETERY",
    "SORTIE // CHU SAINT-AUBERT, SOUS-SOL B": "OUTING // SAINT-AUBERT HOSPITAL, BASEMENT B",
    "SORTIE // BERGES DE LA LYS": "OUTING // BANKS OF THE LYS",
    "SORTIE // VILLA AUX VOLETS CLOS, QUARTIER DE LA GARE": "OUTING // SHUTTERED VILLA, STATION DISTRICT",
    "Objectif :": "Objective:",
    "Objectif": "Objective",
    "Rejoignez le point marqué ✦.": "Reach the point marked ✦.",
    "Plan : vous êtes en colonne {n}, ligne {n}. Rejoignez le point marqué ✦.": "Map: you are at column {n}, row {n}. Reach the point marked ✦.",
    "Plan : vous êtes en colonne {n}, ligne {n}. Suivez le sujet (◎) sans le perdre de vue.": "Map: you are at column {n}, row {n}. Follow the subject (◎) without losing sight of him.",
    "Plan : vous êtes en colonne {n}, ligne {n}. Fouillez les étagères pour trouver le carton LAZARE.": "Map: you are at column {n}, row {n}. Search the shelves for the LAZARUS box.",
    "Plan : vous êtes en colonne {n}, ligne {n}. Rendez le salut des revenants, près du feu.": "Map: you are at column {n}, row {n}. Return the revenants’ greeting, by the fire.",
    "Plan : vous êtes en colonne {n}, ligne {n}. Trouvez la combinaison du coffre dans les pièces.": "Map: you are at column {n}, row {n}. Find the safe combination in the rooms.",
    "Plan : vous êtes en colonne {n}, ligne {n}. Regagnez la sortie (⇱) sans vous faire repérer.": "Map: you are at column {n}, row {n}. Get back to the exit (⇱) without being spotted.",
    "Plan : vous êtes en colonne {n}, ligne {n}. Explorez les lieux.": "Map: you are at column {n}, row {n}. Explore the place.",
    "mur": "wall",
    "porte de voisin": "neighbour’s door",
    "vous": "you",
    "sol": "floor",
    "objectif": "objective",
    "plancher qui grince": "creaky floor",
    "cachette": "hiding spot",
    "eau": "water",
    "tombe": "grave",
    "plantes mortes": "dead plants",
    "revenant": "revenant",
    "le sujet": "the subject",
    "porte entrouverte": "door ajar",
    "sortie": "exit",
    "le feu des revenants": "the revenants’ fire",
    "coffre mural": "wall safe",
    "Le concierge": "The caretaker",
    "L’armoire": "The wardrobe",
    "La table de nuit": "The bedside table",
    "Le bureau": "The desk",
    "Le skate": "The skateboard",
    "◉ vous · ◎ sujet · ▲▶▼◀ regard d’un garde (cases rouges : vu) · ▣ cachette · ≈ plancher qui grince · ? à fouiller · ✦ objectif · ⇱ sortie": "◉ you · ◎ subject · ▲▶▼◀ a watcher’s gaze (red tiles: seen) · ▣ hiding spot · ≈ creaky floor · ? to search · ✦ objective · ⇱ exit",
    "Bruit": "Noise",
    "Lampe": "Lamp",
    "Déplacements": "Movement",
    "Haut": "Up",
    "Gauche": "Left",
    "Attendre": "Wait",
    "Droite": "Right",
    "Bas": "Down",
    "Se faufiler": "Sneak",
    "Fouiller": "Search",
    "Marcher": "Walk",
    "Discrétion": "Stealth",
    "Tour {n}": "Turn {n}",
    "Perdu de vue": "Lost sight",
    "Clavier : flèches, ZQSD ou WASD · Espace : attendre · C : se faufiler · E : fouiller ou interagir": "Keyboard: arrows, ZQSD or WASD · Space: wait · C: sneak · E: search or interact",
    "Menaces visibles": "Visible threats",
    "Abandonner la sortie": "Abandon the outing",
    "{n} cases": "{n} tiles",
    "{n} cases au nord": "{n} tiles north",
    "{n} cases au sud": "{n} tiles south",
    "{n} cases à l’ouest": "{n} tiles west",
    "{n} cases à l’est": "{n} tiles east",
    "{n} cases au nord à l’ouest": "{n} tiles north-west",
    "{n} cases au nord à l’est": "{n} tiles north-east",
    "{n} cases au sud à l’ouest": "{n} tiles south-west",
    "{n} cases au sud à l’est": "{n} tiles south-east",
    "Toucher le corps": "Touch the body",
    "Zone": "Area",
    "Crise": "Crisis",
    "CONTENIR LA CRISE": "CONTAIN THE CRISIS",
    "Quand le stress ou l’agressivité débordent, une séquence de gestes rapides (touches {n} à {n}) permet de le contenir. Une erreur n’est jamais fatale.": "When stress or aggression boil over, a sequence of quick gestures (keys {n} to {n}) can contain it. A mistake is never fatal.",
    "Lui faire remonter sa capuche": "Have him pull up his hood",
    "Lui tenir la main": "Hold his hand",
    "Il rentre la tête dans les épaules. Dans la pénombre, on ne voit plus ses coutures.": "He hunches his shoulders. In the half-light, his seams disappear.",
    "Une porte s’entrouvre sur le palier. Quelqu’un écoute.": "A door opens a crack on the landing. Someone is listening.",
    "Le concierge se retourne vers le bruit.": "The caretaker turns towards the noise.",
    "Passage bloqué.": "The way is blocked.",
    "Rien à fouiller ici.": "Nothing to search here.",
    "Se faufiler ({n} tours par case, presque sans bruit)": "Sneaking ({n} turns per tile, almost silent)",
    "Discret": "Discreet",
    "Remarqué": "Noticed",
    "Bruyant": "Noisy",
    "Palette": "Pallet",
    "Glacière bleue": "Blue cool box",
    "Un revendeur": "A dealer",
    "Revendeur de stabilisants": "Stabiliser dealer",
    "Un guetteur": "A lookout",
    "Un docker": "A docker",
    "Glacière sans couvercle": "Lidless cool box",
    "Glacière scellée": "Sealed cool box",
    "Des conteneurs ouverts, des glacières sur des palettes, des hommes qui ne se regardent pas. Vasquez fume sous un lampadaire mort, au bout des quais.": "Open containers, cool boxes on pallets, men who don’t look at each other. Vasquez smokes under a dead streetlight at the end of the docks.",
    "Rabattre votre capuche": "Pull your hood down",
    "Montrer vos billets": "Show your cash",
    "Une silhouette de plus, sans visage. Les guetteurs glissent sur vous.": "One more faceless figure. The lookouts’ eyes slide over you.",
    "On vous voit.": "You are seen.",
    "La grille est basse. Le sujet la franchit avant vous, en silence, et part entre les tombes comme dans une rue connue.": "The gate is low. The subject climbs over before you, silently, and sets off among the graves like a familiar street.",
    "Allumer la lanterne": "Light the lantern",
    "Rester dans le noir": "Stay in the dark",
    "Suivez le sujet (◎) sans le perdre de vue.": "Follow the subject (◎) without losing sight of him.",
    "Le halo vous permet de le suivre de plus loin, mais il se voit aussi de plus loin.": "The halo lets you follow him from further away, but it can also be seen from further away.",
    "Tombe fleurie": "Grave with flowers",
    "Vous avez perdu le sujet de vue.": "You have lost sight of the subject.",
    "L’aube pâlit au-dessus du mur. On vous verra de plus loin.": "Dawn pales above the wall. You’ll be seen from further away.",
    "La lampe faiblit : vous n’y voyez plus qu’à un pas.": "The lamp is dying: you can only see one step ahead.",
    "Badger par l’entrée du personnel": "Badge in through the staff entrance",
    "Attendre que le vigile prenne son café": "Wait for the guard’s coffee break",
    "Fouillez les étagères pour trouver le carton LAZARE.": "Search the shelves for the LAZARUS box.",
    "Étagère {n}-{n}": "Shelf {n}-{n}",
    "Étagère {n}": "Shelf {n}",
    "Armoire grillagée": "Wire-mesh cabinet",
    "Étagère comptable": "Accounts shelf",
    "Le vigile": "The guard",
    "Étagère des décès": "Death records shelf",
    "Étagère vide": "Empty shelf",
    "Bac de destruction": "Shredding bin",
    "Étagère médicale": "Medical shelf",
    "L’agent de relève": "The relief guard",
    "Le lecteur bipe vert. On vous prendra pour quelqu’un d’ici, si l’on ne vous regarde pas de trop près.": "The reader beeps green. You’ll pass for staff, as long as nobody looks too closely.",
    "Relève de {n} h : un second agent descend au sous-sol.": "{n} a.m. shift change: a second guard comes down to the basement.",
    "Sac de couchage": "Sleeping bag",
    "Caddie renversé": "Overturned trolley",
    "La vedette fluviale": "The river patrol boat",
    "Rendez le salut des revenants, près du feu.": "Return the revenants’ greeting, by the fire.",
    "« Le docteur », dit l’un d’eux. Ils savent qui vous êtes. Ils attendent votre salut.": "“The doctor,” says one of them. They know who you are. They wait for your greeting.",
    "Forcer la porte de service": "Force the service door",
    "Les étagères de la serre": "The greenhouse shelves",
    "Le chien des voisins": "The neighbours’ dog",
    "La chambre": "The bedroom",
    "Mme Ferrand est chez sa sœur pour la nuit. Il faut monter trois étages de vieux parquet sans réveiller les voisins.": "Mrs Ferrand is at her sister’s for the night. You must climb three floors of old parquet without waking the neighbours.",
    "Infiltration silencieuse : les marches grincent, les voisins écoutent derrière leurs portes, le concierge fait sa ronde.": "Silent infiltration: the stairs creak, neighbours listen behind their doors, the caretaker makes his rounds.",
    "Une voisine allume le palier et vous dévisage. Vous redescendez en hâte.": "A neighbour switches on the landing light and stares at you. You hurry back down.",
    "Sous les roues, un autocollant de club et un prénom gravé : Lucas.": "Under the wheels, a club sticker and an engraved name: Lucas.",
    "Dans un tiroir, une lettre de sa mère, jamais postée.": "In a drawer, a letter from his mother, never posted.",
    "Une boîte de médicaments contre l’asthme, à moitié pleine.": "A box of asthma medication, half full.",
    "Des vêtements trop bien pliés. Rien d’autre.": "Clothes folded too neatly. Nothing else.",
    "Il serre votre main et pose ses pieds exactement où vous posez les vôtres.": "He squeezes your hand and puts his feet exactly where you put yours.",
    "Il regarde les photos sans rien y voir, puis détourne la tête.": "He looks at the photos without seeing anything, then turns away.",
    "S’asseoir à côté de lui": "Sit down beside him",
    "Le matelas s’enfonce sous vous deux. Il pose la tête sur votre épaule.": "The mattress sinks under you both. He rests his head on your shoulder.",
    "Marché noir : marchander avec un revendeur, fouiller les glacières sans vous faire voir par les guetteurs, puis rejoindre Vasquez.": "Black market: haggle with a dealer, search the cool boxes without being seen by the lookouts, then meet Vasquez.",
    "Un guetteur siffle. Trois hommes se tournent vers vous. Vous quittez les quais sans vous retourner.": "A lookout whistles. Three men turn towards you. You leave the docks without looking back.",
    "Une fiche d’inventaire froissée, au nom de Vasquez.": "A crumpled inventory sheet in Vasquez’s name.",
    "Deux ampoules de stabilisant oubliées dans la glace. Personne ne les comptera.": "Two stabiliser ampoules forgotten in the ice. Nobody will count them.",
    "Une étiquette : un prénom, une date d’hier. Vous refermez.": "A label: a first name, yesterday’s date. You close it.",
    "Sous le couvercle, une main de femme, l’alliance encore au doigt, posée sur la glace pilée.": "Under the lid, a woman’s hand, the wedding ring still on, resting on crushed ice.",
    "Des cartons vides. Rien.": "Empty boxes. Nothing.",
    "Les regards changent : on vous prend pour un client sérieux. Les prix aussi changent.": "Looks change: they take you for a serious customer. So do the prices.",
    "« La curiosité, docteur, c’est mauvais pour les affaires. » Il referme la glacière et siffle ses hommes.": "“Curiosity, doctor, is bad for business.” He closes the cool box and whistles for his men.",
    "Filature dans le noir : le sujet avance seul entre les tombes, il faut rester près de lui sans entrer dans la lampe du gardien.": "Tailing in the dark: the subject walks alone among the graves; stay close without stepping into the caretaker’s lamp.",
    "La lampe du gardien vous trouve. Il crie. Vous courez vers la grille avec le sujet.": "The caretaker’s lamp finds you. He shouts. You run for the gate with the subject.",
    "Le gardien": "The cemetery keeper",
    "Des chrysanthèmes frais et une carte : « À Hélène, qui chantait en dormant ».": "Fresh chrysanthemums and a card: “To Hélène, who sang in her sleep”.",
    "Caveau ouvert": "Open vault",
    "Une pelle, un registre de concessions mouillé.": "A shovel, a damp plot register.",
    "Banc": "Bench",
    "Une lampe tempête oubliée, encore chargée.": "A forgotten storm lamp, still charged.",
    "Vous n’y voyez qu’à trois pas. Il ne faut pas le perdre.": "You can see only three steps ahead. You mustn’t lose him.",
    "Il s’arrête devant une tombe récente, sans fleurs. Le nom sur la plaque correspond à l’un des codes de donneur du dossier. Le sujet trace les lettres du doigt.": "He stops in front of a recent grave, without flowers. The name on the plaque matches one of the donor codes in the file. The subject traces the letters with his finger.",
    "Il pose son front contre la pierre froide. Le temps passe.": "He rests his forehead on the cold stone. Time passes.",
    "Une lampe torche s’allume près de la loge. Le gardien a entendu quelque chose et vient par ici. Il faut regagner la grille.": "A torch comes on near the lodge. The keeper heard something and is coming this way. You must get back to the gate.",
    "Se faufiler jusqu’à la grille": "Sneak back to the gate",
    "Le sujet se colle à vous. Il faudra passer entre les tombes, hors de la lampe.": "The subject sticks close to you. You’ll have to slip between the graves, out of the lamp.",
    "Le sujet trébuche sur une bordure. Le gardien presse le pas.": "The subject trips on a kerb. The keeper speeds up.",
    "Un deuil, une insomnie : il comprend. Il ne regarde pas trop le sujet, resté dans l’ombre, et retourne à sa loge.": "A bereavement, insomnia: he understands. He doesn’t look too closely at the subject in the shadows, and goes back to his lodge.",
    "Un badge emprunté, une nuit de garde réduite : les dossiers de l’affaire des Chambres froides dorment au sous-sol.": "A borrowed badge, a skeleton night shift: the Cold Rooms case files sleep in the basement.",
    "Fouille sous pression : chaque étagère prend du temps, le vigile tourne, et la relève de 2 h ajoute un second agent.": "Searching under pressure: every shelf takes time, the guard patrols, and the 2 a.m. shift change adds a second guard.",
    "Le faisceau d’une lampe vous fige. « Vous, là ! » Vous remontez par l’escalier de secours.": "A torch beam freezes you. “You there!” You climb out by the fire stairs.",
    "Des dossiers de radiologie. Rien d’utile.": "Radiology files. Nothing useful.",
    "Le carton des Chambres froides : trois condamnations, un nom absent.": "The Cold Rooms box: three convictions, one name missing.",
    "Des certificats de décès de non réclamés. Vous en photographiez quelques-uns.": "Death certificates of the unclaimed. You photograph a few.",
    "De la poussière et des crottes de souris.": "Dust and mouse droppings.",
    "Un vieux carton, « LAZARE — NE PAS DÉTRUIRE ».": "An old box, “LAZARUS — DO NOT DESTROY”.",
    "Des factures d’électricité de {n}. Une ligne surlignée.": "Electricity bills from {n}. One line highlighted.",
    "Des feuillets à broyer : un badge de stagiaire encore valide.": "Sheets to be shredded: an intern’s badge, still valid.",
    "Rien qui vous concerne.": "Nothing that concerns you.",
    "Des étagères jusqu’au plafond, la poussière, un néon qui grésille. Quelque part, des pas réguliers.": "Shelves up to the ceiling, dust, a buzzing neon tube. Somewhere, steady footsteps.",
    "Vingt minutes dans un placard à balais. La relève viendra plus tard.": "Twenty minutes in a broom cupboard. The shift change will come later.",
    "Sous le grillage, un carton plus ancien : « LAZARE — NE PAS DÉTRUIRE ». Il est lourd.": "Behind the mesh, an older box: “LAZARUS — DO NOT DESTROY”. It is heavy.",
    "L’ouvrir sur place": "Open it here",
    "Des rapports jaunis, signés I. H. Vous photographiez ce que vous pouvez.": "Yellowed reports, signed I. H. You photograph what you can.",
    "Lourd, voyant, mais complet. Vous avancerez lentement.": "Heavy, conspicuous, but complete. You’ll move slowly.",
    "Des pas dans l’escalier. Le vigile revient vers les archives.": "Footsteps on the stairs. The guard is coming back to the archives.",
    "« Inventaire. » Il hoche la tête et repart à son poste.": "“Inventory.” He nods and goes back to his post.",
    "Il fronce les sourcils, note votre visage, et reprend sa ronde en vous surveillant.": "He frowns, notes your face, and resumes his rounds, watching you.",
    "Regagner la sortie dans le noir": "Make for the exit in the dark",
    "Il faudra passer derrière lui.": "You’ll have to slip past behind him.",
    "Rencontre : approcher le feu sans être pris dans le projecteur de la vedette fluviale, puis rendre le salut des revenants, geste pour geste.": "Encounter: reach the fire without being caught in the patrol boat’s searchlight, then return the revenants’ greeting, gesture for gesture.",
    "Le projecteur de la vedette s’arrête sur vous. Un haut-parleur grésille. Les revenants se dispersent.": "The boat’s searchlight stops on you. A loudspeaker crackles. The revenants scatter.",
    "Un dessin plié en quatre : une porte, deux silhouettes, et une mer.": "A drawing folded in four: a door, two figures, and a sea.",
    "Des compresses usagées, lavées et remises à sécher.": "Used dressings, washed and hung to dry.",
    "Des compresses brunes de vieux sang, lavées dans la rivière et remises à sécher.": "Dressings brown with old blood, washed in the river and hung to dry.",
    "Ils se touchent les coutures, comme un salut. Quelqu’un rit. Ils vous font signe d’approcher du feu.": "They touch each other’s seams, like a greeting. Someone laughs. They beckon you to the fire.",
    "Le sujet hésite, recule. Les autres le regardent avec méfiance : il faudra gagner leur salut.": "The subject hesitates, steps back. The others eye him warily: you’ll have to earn their greeting.",
    "Rester au feu avec eux": "Stay by the fire with them",
    "Le sujet s’endort contre l’épaule d’un inconnu recousu. Pour une heure, il n’est pas seul de son espèce.": "The subject falls asleep against a stitched stranger’s shoulder. For an hour, he is not the only one of his kind.",
    "Le silence s’installe. Vous repartez avant l’aube.": "Silence settles. You leave before dawn.",
    "L’adresse d’ORPHÉE a fini par vous parvenir. La maison semble vide, mais le chien des voisins ne dort jamais.": "ORPHEUS’s address finally reached you. The house seems empty, but the neighbours’ dog never sleeps.",
    "Enquête dans le noir : une lampe qui s’épuise, des indices à recouper dans les pièces, et un coffre à combinaison.": "Investigation in the dark: a dying lamp, clues to piece together in the rooms, and a combination safe.",
    "Le chien aboie à s’en étrangler. Des lumières s’allument chez les voisins. Vous sortez par la serre.": "The dog barks itself hoarse. Lights come on next door. You leave through the greenhouse.",
    "Le rapport n° {n} de {n}. Dans la marge, un {n} entouré au crayon.": "Report no. {n} from {n}. In the margin, a {n} circled in pencil.",
    "La bibliothèque": "The bookcase",
    "La note de financement de {n}. Le {n} de la date est entouré.": "The {n} funding memo. The {n} in the date is circled.",
    "L’ordre de fermeture de {n}, annoté à la main. Le {n} est entouré.": "The {n} closure order, annotated by hand. The {n} is circled.",
    "Le couloir": "The hallway",
    "Un post-it sur le miroir : « Dans l’ordre où tout est arrivé. »": "A sticky note on the mirror: “In the order it all happened.”",
    "Des piles neuves pour la lampe.": "Fresh batteries for the lamp.",
    "Une serre morte, des volets clos, une porte de service mal fermée. De l’autre côté de la haie, un chien grogne en dormant.": "A dead greenhouse, closed shutters, a service door left ajar. Beyond the hedge, a dog growls in its sleep.",
    "Des plantes sèches, une odeur de papier et de désinfectant. Votre lampe a une heure d’autonomie, peut-être moins.": "Dry plants, a smell of paper and disinfectant. Your lamp has an hour of charge, maybe less.",
    "Le pêne cède avec un claquement sec. De l’autre côté de la haie, le chien se réveille.": "The bolt gives with a sharp crack. Beyond the hedge, the dog wakes up.",
    "Un bureau couvert de dossiers. Une photo d’une jeune femme en blouse devant un caisson : Ilse, {n}. Au fond du couloir, un coffre mural à trois chiffres.": "A desk covered in files. A photo of a young woman in a lab coat in front of a casket: Ilse, {n}. At the end of the hallway, a three-digit wall safe.",
    "Examiner la photo": "Examine the photo",
    "Derrière le cadre, trois dates au crayon : {n}, {n}, {n}.": "Behind the frame, three dates in pencil: {n}, {n}, {n}.",
    "Une photo, rien de plus.": "A photo, nothing more.",
    "Le coffre s’ouvre. Dedans, un seul feuillet, et une enveloppe à votre nom.": "The safe opens. Inside, a single sheet, and an envelope with your name on it.",
    "Toucher une couture": "Touch a seam",
    "Montrer la paume": "Show your palm",
    "Incliner la tête": "Bow your head",
    "Tendre la main": "Hold out your hand",
    "Lampe à plat.": "Lamp dead.",
    "Sujet perdu de vue.": "Subject lost from sight.",
    "Une porte s’entrouvre. Quelqu’un écoute.": "A door opens a crack. Someone is listening.",
    "Une porte s’entrouvre.": "A door opens a crack.",
    "Vous êtes repéré. Il faut partir, tout de suite.": "You’ve been spotted. You must leave, now.",
    "Direction inconnue.": "Unknown direction.",
    "Une scène est en cours.": "A scene is under way.",
    "Déjà fouillé.": "Already searched.",
    "Personne avec qui marchander ici.": "No one to haggle with here.",
    "Le marchand ne veut plus vous parler.": "The dealer won’t talk to you any more.",
    "Aucun marchandage en cours.": "No haggling under way.",
    "« Vous me saignez, docteur. » Il baisse quand même.": "“You’re bleeding me dry, doctor.” He lowers it anyway.",
    "Il rit. « Pas à ce prix-là. »": "He laughs. “Not at that price.”",
    "Il hausse les épaules et baisse un peu.": "He shrugs and comes down a little.",
    "« C’est mon dernier prix. »": "“That’s my final price.”",
    "Stabilisants achetés {n} crédits.": "Stabilisers bought for {n} credits.",
    "Marché conclu à {n} crédits.": "Deal done at {n} credits.",
    "Vous partez sans rien acheter.": "You leave without buying anything.",
    "Le marchand vous congédie.": "The dealer sends you away.",
    "Puis il remballe : « Allez voir ailleurs. »": "Then he packs up: “Go and look elsewhere.”",
    "Il rit. « Pas à ce prix-là. » Puis il remballe : « Allez voir ailleurs. »": "He laughs. “Not at that price.” Then he packs up: “Go and look elsewhere.”",
    "« C’est mon dernier prix. » Puis il remballe : « Allez voir ailleurs. »": "“That’s my final price.” Then he packs up: “Go and look elsewhere.”",
    "« Vous me saignez, docteur. » Il baisse quand même. Puis il remballe : « Allez voir ailleurs. »": "“You’re bleeding me dry, doctor.” He lowers it anyway. Then he packs up: “Go and look elsewhere.”",
    "Il hausse les épaules et baisse un peu. Puis il remballe : « Allez voir ailleurs. »": "He shrugs and comes down a little. Then he packs up: “Go and look elsewhere.”",
    "Personne ici.": "No one here.",
    "Le salut a déjà été échangé.": "The greeting has already been exchanged.",
    "Observez d’abord le salut.": "Watch the greeting first.",
    "Salut rendu : {n}/{n}.": "Greeting returned: {n}/{n}.",
    "Aucun coffre ici.": "No safe here.",
    "Le coffre est déjà ouvert.": "The safe is already open.",
    "Chiffre invalide.": "Invalid digit.",
    "Coffre ouvert.": "Safe open.",
    "Mauvaise combinaison.": "Wrong combination.",
    "Trouvez la combinaison du coffre dans les pièces.": "Find the safe combination in the rooms.",
    "Regagnez la sortie (⇱) sans vous faire repérer.": "Get back to the exit (⇱) without being spotted.",
    "Explorez les lieux.": "Explore the place.",
    "Marchander": "Haggle",
    "Approcher du feu": "Approach the fire",
    "Repéré : la sortie s’arrête là.": "Spotted: the outing ends here.",
    "Sortie terminée — discrétion : {name}.": "Outing complete — stealth: {name}.",
    "Sortie terminée": "Outing complete",
    "discrétion": "stealth",
    "CHIRURGIE // GREFFE SECONDAIRE": "SURGERY // SECONDARY GRAFT",
    "Remplacer un module": "Replace a module",
    "Emplacement": "Slot",
    "Sorties scénarisées": "Scripted outings",
    "Sorties jouables": "Playable outings",
    "Des séquences jouables hors du laboratoire, une fois par partie chacune.": "Playable sequences outside the lab, once per run each.",
    "Prix demandé": "Asking price",
    "{n} crédits": "{n} credits",
    "Patience": "Patience",
    "Deux ampoules de stabilisant. Prix demandé : {n} crédits. Patience : ●●●●.": "Two stabiliser ampoules. Asking price: {n} credits. Patience: ●●●●.",
    "Deux ampoules de stabilisant.": "Two stabiliser ampoules.",
    "Votre expérience vous souffle sa vraie valeur : environ {n} crédits.": "Your experience tells you its real value: about {n} credits.",
    "Offre basse (−{n})": "Low offer (−{n})",
    "Offre raisonnable (−{n})": "Fair offer (−{n})",
    "Accepter": "Accept",
    "Le salut des revenants": "The revenants’ greeting",
    "L’un d’eux vous montre leur salut, lentement. Retenez l’ordre des gestes :": "One of them shows you their greeting, slowly. Remember the order of the gestures:",
    "J’ai retenu": "I’ve got it",
    "Rendre le salut": "Return the greeting",
    "Geste {n} sur {n}. Ils attendent.": "Gesture {n} of {n}. They wait.",
    "Coffre mural": "Wall safe",
    "Combinaison à trois chiffres": "Three-digit combination",
    "Aucun indice pour l’instant. Fouillez les pièces.": "No clues yet. Search the rooms.",
    "Effacer": "Clear",
    "{n} essai(s) manqué(s)": "{n} failed attempt(s)",
    "Appuyez sur la touche": "Press key",
    "Savoir, archives et succès": "Knowledge, archives and achievements",
    "Points de savoir": "Knowledge points",
    "(gagnés à chaque fin d’acte). Les nœuds acquis s’appliquent à toutes les nouvelles parties.": "(earned at the end of each act). Acquired nodes apply to every new run.",
    "Aucun donneur consigné pour l’instant.": "No donors recorded yet.",
    "bonus du terrain +{n}": "field bonus +{n}",
    "Test": "Check",
    "Le concierge a entendu.": "The caretaker heard you.",
    "Le vigile se retourne vers le bruit.": "The guard turns towards the noise.",
    "Le vigile a entendu.": "The guard heard you.",
    "L’agent de relève se retourne vers le bruit.": "The relief guard turns towards the noise.",
    "L’agent de relève a entendu.": "The relief guard heard you.",
    "Un guetteur se retourne vers le bruit.": "A lookout turns towards the noise.",
    "Un guetteur a entendu.": "A lookout heard you.",
    "Un revendeur se retourne vers le bruit.": "A dealer turns towards the noise.",
    "Un revendeur a entendu.": "A dealer heard you.",
    "Un docker se retourne vers le bruit.": "A docker turns towards the noise.",
    "Un docker a entendu.": "A docker heard you.",
    "Le gardien se retourne vers le bruit.": "The cemetery keeper turns towards the noise.",
    "Le gardien a entendu.": "The cemetery keeper heard you.",
    "La vedette fluviale se retourne vers le bruit.": "The river patrol boat turns towards the noise.",
    "La vedette fluviale a entendu.": "The river patrol boat heard you.",
    "Le chien des voisins aboie dans votre direction.": "The neighbours’ dog barks in your direction.",
    "Le chien des voisins a entendu.": "The neighbours’ dog heard you.",
    "Fantôme.": "Ghost.",
    "Discret.": "Discreet.",
    "Remarqué.": "Noticed.",
    "Bruyant.": "Noisy.",
    "Deux ampoules de stabilisant. Prix demandé :": "Two stabiliser ampoules. Asking price:",
    "Patience :": "Patience:",
    "Combinaison à trois chiffres :": "Three-digit combination:",
    "Points de savoir :": "Knowledge points:",
    "Étagère {n}{n}": "Shelf {n}{n}",
    "Des missions d’infiltration au tour par tour hors du laboratoire, une fois par partie chacune. Être repéré n’est jamais mortel : la sortie s’arrête et la suspicion monte.": "Turn-based infiltration missions outside the lab, once per run each. Being spotted is never fatal: the outing ends and suspicion rises."
  };

  // src/ui-plate-art.js
  var plates = {
    knowledge: [
      "steady_hands",
      "symmetry",
      "graft_master",
      "cold_chain",
      "nursing",
      "empath",
      "reader",
      "calm_hands",
      "quiet",
      "cover",
      "informants",
      "escape_routes"
    ],
    achievements: [
      "first_wake",
      "day14",
      "person",
      "companion",
      "weapon",
      "twins",
      "morgue",
      "farm_refuge",
      "campaign",
      "l7",
      "surgeon",
      "all_endings_act1",
      "symmetry",
      "nine_names",
      "pacifist",
      "saint",
      "monster",
      "ghost",
      "talker",
      "all_tapes",
      "excursion",
      "all_excursions",
      "graft",
      "crisis",
      "archives10",
      "archives20",
      "knowledge",
      "season4",
      "six",
      "autopsy"
    ],
    provenance: ["legal", "grey", "criminal"],
    gestures: ["examine", "soothe", "treat", "crisis"],
    rooms: [
      "dorm",
      "surgery",
      "greenhouse",
      "cistern",
      "infirmary",
      "classroom",
      "music",
      "library",
      "stasis",
      "radio",
      "workshop",
      "escape"
    ],
    disguises: ["blouse", "uniform"]
  };
  function platePath(group, id) {
    return `assets/art/v5/icons/${group}/${id}.png`;
  }
  var PLATE_FILE_PATHS = Object.freeze(
    Object.entries(plates).flatMap(([group, ids]) => ids.map((id) => platePath(group, id)))
  );
  var PLATE_ART = Object.freeze(Object.fromEntries(
    Object.entries(plates).map(([group, ids]) => [
      group,
      Object.freeze(Object.fromEntries(ids.map((id) => [
        id,
        new URL(`../${platePath(group, id)}`, __LAZARUS_LOCAL_BASE__).href
      ])))
    ])
  ));

  // src/excursions.js
  var EXCURSIONS = [
    {
      id: "lucas_room",
      title: "La chambre de Lucas",
      place: "Immeuble du Sous-sol 17, 3e étage",
      acts: [1],
      minDay: 5,
      time: 3,
      withSubject: true,
      summary: "Mme Ferrand est chez sa sœur pour la nuit. Il faut monter trois étages de vieux parquet sans réveiller les voisins.",
      gameplay: "Infiltration silencieuse : les marches grincent, les voisins écoutent derrière leurs portes, le concierge fait sa ronde.",
      map: {
        rows: [
          "####D#####D######D#",
          "#...~~...H...~~~..#",
          "##############~####",
          "#.~~...H...~~~~...#",
          "#~#H#D###H#D#######",
          "#~~~~...H.~~~.....#",
          "##########D#####~##",
          "#....~......~..~..#",
          "###################"
        ],
        start: [1, 1],
        doorText: "Une porte s’entrouvre sur le palier. Quelqu’un écoute.",
        spottedText: "Une voisine allume le palier et vous dévisage. Vous redescendez en hâte.",
        guards: [{ name: "Le concierge", kind: "guard", path: [[4, 3], [9, 3]], range: 2 }],
        searches: [
          { at: [17, 7], label: "Le skate", text: "Sous les roues, un autocollant de club et un prénom gravé : Lucas.", bonus: { empathy: 5 }, item: "skate" },
          { at: [10, 7], label: "Le bureau", text: "Dans un tiroir, une lettre de sa mère, jamais postée.", archive: "a14", item: "letter", effects: { research: 3 }, hint: 25 },
          { at: [6, 7], label: "La table de nuit", text: "Une boîte de médicaments contre l’asthme, à moitié pleine.", item: "inhaler", bonus: { perception: 5 } },
          { at: [3, 7], label: "L’armoire", text: "Des vêtements trop bien pliés. Rien d’autre." }
        ],
        scenes: { start: { at: [3, 1] }, room: { at: [14, 7] }, letter: { at: [8, 7] } }
      },
      nodes: {
        start: { art: ["events", "neighbor"], text: "L’escalier sent la cire et le chou. Le sujet monte derrière vous, une marche à la fois, la main sur la rampe comme quelqu’un qui connaît chaque marche.", choices: [
          { id: "hood", label: "Lui faire remonter sa capuche", text: "Il rentre la tête dans les épaules. Dans la pénombre, on ne voit plus ses coutures.", play: { subjectCover: 0.4 }, next: "room" },
          { id: "hand", label: "Lui tenir la main", text: "Il serre votre main et pose ses pieds exactement où vous posez les vôtres.", effects: { trust: 2 }, play: { subjectQuiet: true }, next: "room" }
        ] },
        room: { art: ["events", "memory_fragment"], text: "Posters, un skate contre le mur, un lit fait au carré par une mère qui attend. Le sujet s’assied sur le lit et ne bouge plus.", explicit: "Le sujet s’assied sur le lit. Sa jambe droite, celle de Lucas, se met à trembler toute seule contre le cadre.", choices: [
          { id: "photos", label: "Regarder les photos avec lui", check: { stat: "empathy", min: 30 }, text: "Il pose le doigt sur un garçon qui rit, puis sur son propre visage.", effects: { empathy: 4, stress: 6, trust: 3 }, next: "letter", fail: { text: "Il regarde les photos sans rien y voir, puis détourne la tête.", effects: { stress: 4 }, next: "letter" } },
          { id: "sit", label: "S’asseoir à côté de lui", text: "Le matelas s’enfonce sous vous deux. Il pose la tête sur votre épaule.", effects: { trust: 3, stress: -6 }, next: "letter" }
        ] },
        letter: { art: ["events", "old_song"], text: "Le sujet prend un vieux sweat sur la chaise et le serre contre lui. Il vous regarde : il veut l’emporter.", choices: [
          { id: "take", label: "Le laisser l’emporter", text: "Mme Ferrand remarquera peut-être. Lui, il ne le quittera plus.", effects: { trust: 6, attachment: 5, suspicion: 3, ethics: 1 }, end: true },
          { id: "leave", label: "Remettre le sweat en place", text: "Il le replie avec soin, comme quelqu’un qui l’a déjà fait cent fois.", effects: { trust: -2, stress: 4, obedience: 2 }, end: true }
        ] }
      }
    },
    {
      id: "night_market",
      title: "Le marché des quais",
      place: "Quais de la Lys, 3 h du matin",
      acts: [1, 2, 3],
      minDay: 3,
      time: 4,
      withSubject: false,
      summary: "Vasquez vous a donné rendez-vous en personne. Il y a toujours un prix, et rarement celui qu’on croit.",
      gameplay: "Marché noir : marchander avec un revendeur, fouiller les glacières sans vous faire voir par les guetteurs, puis rejoindre Vasquez.",
      map: {
        rows: [
          "###################",
          "#...........#wwwww#",
          "#.###.###.#.#wwwww#",
          "#.#H..#...#.......#",
          "#.###.#.###.###.H.#",
          "#.....#.....#.....#",
          "#.#####.#.#.#.###.#",
          "#...H.....#.......#",
          "###################"
        ],
        start: [1, 1],
        spottedText: "Un guetteur siffle. Trois hommes se tournent vers vous. Vous quittez les quais sans vous retourner.",
        spottedEffects: { suspicion: 6, stress: 8, credits: -20 },
        guards: [
          { name: "Un guetteur", kind: "guard", path: [[1, 5], [5, 5]], range: 3 },
          { name: "Un revendeur", kind: "guard", path: [[11, 3], [11, 7]], range: 3 },
          { name: "Un docker", kind: "guard", path: [[7, 5], [7, 7]], range: 2 }
        ],
        searches: [
          { at: [9, 3], label: "Glacière bleue", text: "Une fiche d’inventaire froissée, au nom de Vasquez.", archive: "a15", item: "sheet", effects: { research: 4 }, hint: 20 },
          { at: [2, 7], label: "Glacière sans couvercle", text: "Deux ampoules de stabilisant oubliées dans la glace. Personne ne les comptera.", effects: { stabilizer: 1, ethics: -1 }, item: "stabilizer" },
          { at: [15, 7], label: "Glacière scellée", text: "Une étiquette : un prénom, une date d’hier. Vous refermez.", explicit: "Sous le couvercle, une main de femme, l’alliance encore au doigt, posée sur la glace pilée.", item: "name", bonus: { research: 5 } },
          { at: [5, 1], label: "Palette", text: "Des cartons vides. Rien." }
        ],
        haggle: { at: [14, 3], price: 130, floor: 70, patience: 4, goods: { stabilizer: 2 }, label: "Revendeur de stabilisants" },
        scenes: { start: { at: [3, 1] }, offer: { at: [17, 5] } }
      },
      nodes: {
        start: { art: ["missions", "market"], text: "Des conteneurs ouverts, des glacières sur des palettes, des hommes qui ne se regardent pas. Vasquez fume sous un lampadaire mort, au bout des quais.", choices: [
          { id: "hood", label: "Rabattre votre capuche", text: "Une silhouette de plus, sans visage. Les guetteurs glissent sur vous.", play: { stealth: 0.7 }, next: "offer" },
          { id: "cash", label: "Montrer vos billets", text: "Les regards changent : on vous prend pour un client sérieux. Les prix aussi changent.", effects: { suspicion: 2 }, play: { haggleFloor: -20 }, next: "offer" }
        ] },
        offer: { art: ["missions", "coldstore"], text: "Vasquez ouvre une glacière à part. « Celle-là, je ne la vends pas à n’importe qui. Fraîche de cette nuit. »", explicit: "Vasquez ouvre une glacière à part : une main encore tiède, l’alliance encore au doigt, le sang pas encore figé.", choices: [
          { id: "buy", label: "Acheter sans poser de questions", costs: { credits: 90 }, text: "Vous repartez avec une glacière lourde et une question que vous ne poserez jamais.", effects: { stabilizer: 2, research: 8, ethics: -4, suspicion: 3 }, play: { carry: true }, end: true },
          { id: "ask", label: "Demander d’où elle vient", check: { stat: "research", min: 15 }, text: "Vous reconnaissez le protocole de conservation : il vient de l’hôpital. Vasquez a un complice au CHU.", effects: { research: 6, ethics: 1 }, end: true, fail: { text: "« La curiosité, docteur, c’est mauvais pour les affaires. » Il referme la glacière et siffle ses hommes.", effects: { suspicion: 2 }, play: { guardsOn: true, stealth: 1.3 }, end: true } },
          { id: "leave", label: "Partir", text: "Il hausse les épaules. « Vous reviendrez. Tout le monde revient. »", effects: { ethics: 1 }, end: true }
        ] }
      }
    },
    {
      id: "cemetery_vigil",
      title: "Veillée au cimetière",
      place: "Cimetière de l’Est",
      acts: [1, 2, 3, 4, 5],
      minDay: 6,
      time: 4,
      withSubject: true,
      summary: "Le sujet veut voir « où dorment les autres ». Il insiste depuis trois jours.",
      gameplay: "Filature dans le noir : le sujet avance seul entre les tombes, il faut rester près de lui sans entrer dans la lampe du gardien.",
      map: {
        rows: [
          "###################",
          "#.....T...T....T..#",
          "#.T.T...T...T.T...#",
          "#.....T...H...T.T.#",
          "#.T.T...T...T.....#",
          "#...H.T...T...T.T.#",
          "#.T.....T...H.....#",
          "#...T.T...T.T.T...#",
          "#.T.....T.......T.#",
          "###################"
        ],
        start: [1, 1],
        dark: true,
        wander: [[2, 1], [5, 1], [5, 2], [7, 2], [7, 3], [9, 3], [9, 6], [11, 6], [11, 8], [13, 8]],
        turnLimit: 60,
        onLimit: "dawn",
        limitText: "L’aube pâlit au-dessus du mur. On vous verra de plus loin.",
        spottedText: "La lampe du gardien vous trouve. Il crie. Vous courez vers la grille avec le sujet.",
        guards: [{ name: "Le gardien", kind: "guard", path: [[17, 1], [17, 8]], range: 4 }],
        searches: [
          { at: [3, 4], label: "Tombe fleurie", text: "Des chrysanthèmes frais et une carte : « À Hélène, qui chantait en dormant ».", bonus: { empathy: 4 }, item: "card" },
          { at: [13, 4], label: "Caveau ouvert", text: "Une pelle, un registre de concessions mouillé.", effects: { research: 4 }, item: "register", hint: 25 },
          { at: [16, 6], label: "Banc", text: "Une lampe tempête oubliée, encore chargée.", item: "battery", flag: "battery" }
        ],
        scenes: { start: { at: null }, grave: { at: [13, 7], subjectAt: [13, 8] }, guard: { at: null } }
      },
      nodes: {
        start: { art: ["events", "mirror"], text: "La grille est basse. Le sujet la franchit avant vous, en silence, et part entre les tombes comme dans une rue connue.", choices: [
          { id: "lantern", label: "Allumer la lanterne", text: "Le halo vous permet de le suivre de plus loin, mais il se voit aussi de plus loin.", play: { lantern: true, stealth: 1.3 }, next: "grave" },
          { id: "dark", label: "Rester dans le noir", text: "Vous n’y voyez qu’à trois pas. Il ne faut pas le perdre.", play: { stealth: 0.8 }, next: "grave" }
        ] },
        grave: { art: ["events", "memory_fragment"], text: "Il s’arrête devant une tombe récente, sans fleurs. Le nom sur la plaque correspond à l’un des codes de donneur du dossier. Le sujet trace les lettres du doigt.", explicit: "La terre est fraîchement retournée. Le sujet gratte, et la terre noircit sous ses ongles avant que vous l’arrêtiez.", choices: [
          { id: "pray", label: "Rester en silence avec lui", text: "Il pose son front contre la pierre froide. Le temps passe.", effects: { empathy: 4, stress: -6, ethics: 2 }, next: "guard" },
          { id: "note", label: "Noter le nom pour l’enquête", text: "Un nom de plus dans le carnet. Il vous regarde écrire.", effects: { research: 6 }, archive: "a19", next: "guard" }
        ] },
        guard: { art: ["events", "night_noise"], text: "Une lampe torche s’allume près de la loge. Le gardien a entendu quelque chose et vient par ici. Il faut regagner la grille.", choices: [
          { id: "hide", label: "Se faufiler jusqu’à la grille", check: { stat: "mobility", min: 28 }, text: "Le sujet se colle à vous. Il faudra passer entre les tombes, hors de la lampe.", play: { stealth: 0.9 }, end: true, fail: { text: "Le sujet trébuche sur une bordure. Le gardien presse le pas.", effects: { stress: 4 }, play: { stealth: 1.4 }, end: true } },
          { id: "talk", label: "Aller lui parler", text: "Un deuil, une insomnie : il comprend. Il ne regarde pas trop le sujet, resté dans l’ombre, et retourne à sa loge.", effects: { suspicion: 2 }, play: { guardsOff: true }, end: true }
        ] }
      }
    },
    {
      id: "hospital_records",
      title: "Les archives de l’hôpital",
      place: "CHU Saint-Aubert, sous-sol B",
      acts: [1, 2, 3, 4],
      minDay: 7,
      time: 5,
      withSubject: false,
      summary: "Un badge emprunté, une nuit de garde réduite : les dossiers de l’affaire des Chambres froides dorment au sous-sol.",
      gameplay: "Fouille sous pression : chaque étagère prend du temps, le vigile tourne, et la relève de 2 h ajoute un second agent.",
      map: {
        rows: [
          "###################",
          "#...#.....#.......#",
          "#...#.....#.......#",
          "#...#.....#.......#",
          "#.......H.....H...#",
          "#...#.....#.......#",
          "#...#.....#.......#",
          "#..H#.....#.......#",
          "###################"
        ],
        start: [1, 1],
        turnLimit: 45,
        onLimit: "spawn",
        limitText: "Relève de 2 h : un second agent descend au sous-sol.",
        spottedText: "Le faisceau d’une lampe vous fige. « Vous, là ! » Vous remontez par l’escalier de secours.",
        spottedEffects: { suspicion: 10, stress: 8 },
        guards: [
          { name: "Le vigile", kind: "guard", path: [[2, 4], [17, 4]], range: 4 },
          { name: "L’agent de relève", kind: "guard", path: [[12, 1], [17, 1], [17, 7], [12, 7]], range: 3, from: "limit" }
        ],
        searches: [
          { at: [6, 2], label: "Étagère 1987-1990", text: "Des dossiers de radiologie. Rien d’utile.", turns: 2 },
          { at: [8, 2], label: "Étagère 2004", text: "Le carton des Chambres froides : trois condamnations, un nom absent.", archive: "a10", item: "cold", effects: { research: 5 }, turns: 2, hint: 20 },
          { at: [6, 6], label: "Étagère des décès", text: "Des certificats de décès de non réclamés. Vous en photographiez quelques-uns.", effects: { research: 4 }, item: "certs", turns: 2 },
          { at: [8, 6], label: "Étagère vide", text: "De la poussière et des crottes de souris.", turns: 2 },
          { at: [13, 2], label: "Armoire grillagée", text: "Un vieux carton, « LAZARE — NE PAS DÉTRUIRE ».", item: "lazare", flag: "lazare", turns: 2, hint: 15 },
          { at: [16, 2], label: "Étagère comptable", text: "Des factures d’électricité de 1996. Une ligne surlignée.", effects: { research: 3 }, item: "bills", turns: 2 },
          { at: [13, 6], label: "Bac de destruction", text: "Des feuillets à broyer : un badge de stagiaire encore valide.", item: "badge", bonus: { cognition: 5 }, turns: 2 },
          { at: [16, 6], label: "Étagère médicale", text: "Rien qui vous concerne.", turns: 2 }
        ],
        scenes: { start: { at: null }, deep: { at: [13, 2], requires: "lazare" }, exit: { at: null } }
      },
      nodes: {
        start: { art: ["missions", "archives"], text: "Des étagères jusqu’au plafond, la poussière, un néon qui grésille. Quelque part, des pas réguliers.", choices: [
          { id: "badge", label: "Badger par l’entrée du personnel", text: "Le lecteur bipe vert. On vous prendra pour quelqu’un d’ici, si l’on ne vous regarde pas de trop près.", effects: { suspicion: 1 }, play: { stealth: 0.8 }, next: "deep" },
          { id: "wait", label: "Attendre que le vigile prenne son café", text: "Vingt minutes dans un placard à balais. La relève viendra plus tard.", effects: { stress: 3 }, play: { extraTurns: 15 }, next: "deep" }
        ] },
        deep: { art: ["missions", "basement"], text: "Sous le grillage, un carton plus ancien : « LAZARE — NE PAS DÉTRUIRE ». Il est lourd.", choices: [
          { id: "open", label: "L’ouvrir sur place", text: "Des rapports jaunis, signés I. H. Vous photographiez ce que vous pouvez.", archive: "a02", effects: { research: 10 }, next: "exit" },
          { id: "take", label: "Emporter tout le carton", text: "Lourd, voyant, mais complet. Vous avancerez lentement.", archive: "a06", effects: { research: 14, suspicion: 3 }, play: { carry: true }, next: "exit" }
        ] },
        exit: { art: ["events", "investigation"], text: "Des pas dans l’escalier. Le vigile revient vers les archives.", choices: [
          { id: "bluff", label: "Jouer le technicien pressé", check: { stat: "cognition", min: 20 }, text: "« Inventaire. » Il hoche la tête et repart à son poste.", play: { guardsOff: true }, end: true, fail: { text: "Il fronce les sourcils, note votre visage, et reprend sa ronde en vous surveillant.", effects: { suspicion: 3 }, end: true } },
          { id: "hide", label: "Regagner la sortie dans le noir", text: "Il faudra passer derrière lui.", end: true }
        ] }
      }
    },
    {
      id: "river_bridge",
      title: "Sous le pont de la Lys",
      place: "Berges de la Lys",
      acts: [3, 4, 5, 6],
      minDay: 4,
      time: 4,
      withSubject: true,
      requiresFlag: "revenantsExist",
      summary: "Une rumeur : des silhouettes recousues se réunissent sous le pont. Le sujet veut les voir.",
      gameplay: "Rencontre : approcher le feu sans être pris dans le projecteur de la vedette fluviale, puis rendre le salut des revenants, geste pour geste.",
      map: {
        rows: [
          "###################",
          "#.......#.........#",
          "#.......#....H....#",
          "#..H..........F...#",
          "#.......#....rrr..#",
          "#....H..#.........#",
          "#wwwwwwwwwwwwwwwww#",
          "###################"
        ],
        start: [1, 1],
        spottedText: "Le projecteur de la vedette s’arrête sur vous. Un haut-parleur grésille. Les revenants se dispersent.",
        spottedEffects: { suspicion: 7, stress: 8 },
        guards: [{ name: "La vedette fluviale", kind: "boat", path: [[1, 6], [17, 6]], range: 4, facing: [0, -1] }],
        searches: [
          { at: [10, 1], label: "Sac de couchage", text: "Un dessin plié en quatre : une porte, deux silhouettes, et une mer.", archive: "a17", item: "drawing", hint: 20 },
          { at: [3, 5], label: "Caddie renversé", text: "Des compresses usagées, lavées et remises à sécher.", explicit: "Des compresses brunes de vieux sang, lavées dans la rivière et remises à sécher.", bonus: { empathy: 3 }, item: "bandages" }
        ],
        gesture: { at: [14, 3], length: 4 },
        scenes: { start: { at: [6, 3] }, talk: { at: [14, 3], requires: "greeted" } }
      },
      nodes: {
        start: { art: ["missions", "stormdrain"], text: "Un feu dans un bidon, six ombres autour. L’une se lève : c’est un revenant que vous n’avez jamais vu.", explicit: "Un feu dans un bidon. Six ombres autour, recousues de toutes les teintes ; l’une porte encore une étiquette d’orteil.", choices: [
          { id: "greet", label: "Laisser le sujet s’approcher seul", check: { stat: "empathy", min: 25 }, text: "Ils se touchent les coutures, comme un salut. Quelqu’un rit. Ils vous font signe d’approcher du feu.", effects: { empathy: 4, trust: 4, stress: -6 }, next: "talk", fail: { text: "Le sujet hésite, recule. Les autres le regardent avec méfiance : il faudra gagner leur salut.", effects: { stress: 6 }, next: "talk" } },
          { id: "approach", label: "S’avancer en premier", text: "« Le docteur », dit l’un d’eux. Ils savent qui vous êtes. Ils attendent votre salut.", effects: { suspicion: 1 }, next: "talk" }
        ] },
        talk: { art: ["events", "gift"], text: "Ils parlent de l’hiver, des soins qui manquent, d’un dessin d’une porte et d’une mer qu’ils se passent de main en main.", choices: [
          { id: "help", label: "Leur laisser des soins", costs: { antiseptic: 1 }, text: "Ils vous remercient d’un geste : deux doigts sur une couture.", effects: { ethics: 3, trust: 3 }, archive: "a17", end: true },
          { id: "study", label: "Les examiner un par un", text: "Des données précieuses. Ils vous laissent faire, sans rien dire.", effects: { research: 12, trust: -3 }, end: true },
          { id: "stay", label: "Rester au feu avec eux", check: { stat: "empathy", min: 35 }, text: "Le sujet s’endort contre l’épaule d’un inconnu recousu. Pour une heure, il n’est pas seul de son espèce.", effects: { stress: -12, attachment: 3, empathy: 3 }, end: true, fail: { text: "Le silence s’installe. Vous repartez avant l’aube.", end: true } }
        ] }
      }
    },
    {
      id: "halden_house",
      title: "La maison d’Ilse Halden",
      place: "Villa aux volets clos, quartier de la gare",
      acts: [4, 5, 6],
      minDay: 5,
      time: 5,
      withSubject: false,
      summary: "L’adresse d’ORPHÉE a fini par vous parvenir. La maison semble vide, mais le chien des voisins ne dort jamais.",
      gameplay: "Enquête dans le noir : une lampe qui s’épuise, des indices à recouper dans les pièces, et un coffre à combinaison.",
      map: {
        rows: [
          "###################",
          "#.....#......#....#",
          "#.**..#......#....#",
          "#.**.........#....#",
          "#.....#......#....#",
          "###.###......##.###",
          "#.....#...........#",
          "#..H..#......#....#",
          "###################"
        ],
        start: [1, 1],
        dark: true,
        spottedText: "Le chien aboie à s’en étrangler. Des lumières s’allument chez les voisins. Vous sortez par la serre.",
        spottedEffects: { suspicion: 8, stress: 6 },
        guards: [{ name: "Le chien des voisins", kind: "dog", path: [[1, 6], [5, 6]], range: 2 }],
        searches: [
          { at: [10, 1], label: "Le bureau", text: "Le rapport n° 1 de 1987. Dans la marge, un 7 entouré au crayon.", item: "d7", archive: "a01" },
          { at: [16, 3], label: "La bibliothèque", text: "La note de financement de 1991. Le 1 de la date est entouré.", item: "d1", archive: "a03" },
          { at: [2, 7], label: "La chambre", text: "L’ordre de fermeture de 1996, annoté à la main. Le 6 est entouré.", item: "d6", archive: "a09" },
          { at: [12, 6], label: "Le couloir", text: "Un post-it sur le miroir : « Dans l’ordre où tout est arrivé. »", item: "note" },
          { at: [4, 1], label: "Les étagères de la serre", text: "Des piles neuves pour la lampe.", item: "battery", flag: "battery" }
        ],
        safe: { at: [17, 7], code: "716", flag: "safeOpen" },
        scenes: { start: { at: null }, study: { at: [9, 3] }, safe: { at: [17, 7], requires: "safeOpen" } }
      },
      nodes: {
        start: { art: ["missions", "relay"], text: "Une serre morte, des volets clos, une porte de service mal fermée. De l’autre côté de la haie, un chien grogne en dormant.", choices: [
          { id: "greenhouse", label: "Entrer par la serre", text: "Des plantes sèches, une odeur de papier et de désinfectant. Votre lampe a une heure d’autonomie, peut-être moins.", next: "study" },
          { id: "force", label: "Forcer la porte de service", text: "Le pêne cède avec un claquement sec. De l’autre côté de la haie, le chien se réveille.", play: { noise: 60 }, effects: { stress: 2 }, next: "study" }
        ] },
        study: { art: ["events", "memory_fragment"], text: "Un bureau couvert de dossiers. Une photo d’une jeune femme en blouse devant un caisson : Ilse, 1991. Au fond du couloir, un coffre mural à trois chiffres.", choices: [
          { id: "letters", label: "Lire les lettres", text: "Des lettres à une sœur, jamais envoyées.", archive: "a05", effects: { research: 6 }, next: "safe" },
          { id: "photos", label: "Examiner la photo", check: { stat: "research", min: 20 }, text: "Derrière le cadre, trois dates au crayon : 1987, 1991, 1996.", effects: { research: 3 }, play: { flag: "dates" }, next: "safe", fail: { text: "Une photo, rien de plus.", next: "safe" } }
        ] },
        safe: { art: ["events", "final_audit"], text: "Le coffre s’ouvre. Dedans, un seul feuillet, et une enveloppe à votre nom.", choices: [
          { id: "read", label: "Ouvrir l’enveloppe", text: "« Si je meurs avant la fin, continuez. Pas pour moi. Pour savoir. »", archive: "a16", effects: { research: 6, stress: 4 }, end: true },
          { id: "burn", label: "Brûler l’enveloppe sans la lire", text: "Vous ne saurez jamais. C’est peut-être mieux.", effects: { ethics: 2, stress: -4 }, end: true }
        ] }
      }
    }
  ];

  // src/tactical-art.js
  var tilesByMission = {
    lucas_room: ["floor_parquet", "wall_plaster"],
    night_market: ["floor_dock", "wall_steel"],
    cemetery_vigil: ["floor_grass", "wall_stone"],
    hospital_records: ["floor_lino", "wall_concrete"],
    river_bridge: ["floor_dock", "wall_bridge"],
    halden_house: ["floor_villa", "wall_villa"]
  };
  var terrainByCode = { "~": "floor_creak", H: "hide", w: "water", T: "tomb", "*": "plant" };
  var guardTokens = {
    lucas_room: ["guard_concierge"],
    night_market: ["guard_lookout", "guard_dealer", "guard_docker"],
    cemetery_vigil: ["guard_keeper"],
    hospital_records: ["guard_security", "guard_relief"],
    river_bridge: ["boat"],
    halden_house: ["dog"]
  };
  var tiles = [.../* @__PURE__ */ new Set([...Object.values(tilesByMission).flat(), ...Object.values(terrainByCode), "door_open", "door_closed", "shelf", "cooler", "bandages", "grave"])];
  var tokens = ["player", "subject", ...Object.values(guardTokens).flat()];
  function artTable(version, directory2, ids) {
    return Object.freeze(Object.fromEntries(ids.map((id) => [
      id,
      new URL(`../assets/art/${version}/${directory2}/${id}.png`, __LAZARUS_LOCAL_BASE__).href
    ])));
  }
  var TACTICAL_ART = Object.freeze({
    tiles: artTable("v5", "tiles", tiles),
    tokens: artTable("v5", "tokens", tokens),
    fx: artTable("v5", "fx", ["vision_cone"]),
    explicitTiles: artTable("x1", "tiles", ["cooler", "grave", "bandages"])
  });
  function terrainArt(ex, run, x, y, ch, search, explicit2) {
    const theme = tilesByMission[ex.id];
    if (!theme) return null;
    const key3 = x + "," + y;
    const tiles2 = TACTICAL_ART.tiles;
    if (ch === "#") return tiles2[theme[1]];
    if (ch === "D") return run.opened.includes(key3) ? tiles2.door_open : tiles2.door_closed;
    if (ex.id === "cemetery_vigil" && ch === "T" && x === ex.map.scenes.grave.at[0] + 1 && y === ex.map.scenes.grave.at[1]) {
      return explicit2 ? TACTICAL_ART.explicitTiles.grave : tiles2.grave;
    }
    if (ex.id === "night_market" && search?.item === "name") {
      return explicit2 && run.searched.includes(key3) ? TACTICAL_ART.explicitTiles.cooler : tiles2.cooler;
    }
    if (ex.id === "river_bridge" && search?.item === "bandages") {
      return explicit2 ? TACTICAL_ART.explicitTiles.bandages : tiles2.bandages;
    }
    if (ex.id === "hospital_records" && search?.turns === 2) return tiles2.shelf;
    return tiles2[terrainByCode[ch] || theme[0]];
  }
  function guardToken(ex, index) {
    return TACTICAL_ART.tokens[guardTokens[ex.id]?.[index]];
  }
  function visionArt(visible2, origin, range) {
    if (!visible2.length) return { arrow: "", rotation: 0, cells: [] };
    const [firstX, firstY] = visible2[0].split(",").map(Number);
    const dx = firstX - origin[0], dy = firstY - origin[1];
    const horizontal = Math.abs(dx) > Math.abs(dy);
    const fx = horizontal ? Math.sign(dx) : 0;
    const fy = horizontal ? 0 : Math.sign(dy);
    const rotation = fx === 1 ? 90 : fx === -1 ? 270 : fy === 1 ? 180 : 0;
    const arrow = ["▲", "▶", "▼", "◀"][rotation / 90];
    const half = Math.floor(range / 2);
    const width = 2 * half + 1;
    const cells = visible2.map((key3) => {
      const [x, y] = key3.split(",").map(Number);
      const offsetX = x - origin[0], offsetY = y - origin[1];
      const column = half - offsetX * fy + offsetY * fx;
      const row = range - offsetX * fx - offsetY * fy;
      const left = half ? column / (width - 1) * 100 : 50;
      const top = range > 1 ? row / (range - 1) * 100 : 50;
      const style = `background-size:${width * 100}% ${range * 100}%;background-position:${left}% ${top}%;transform:rotate(${rotation}deg)`;
      return [key3, style];
    });
    return { arrow, rotation, cells };
  }

  // src/excursion-play.js
  var PLAY_RULES = Object.freeze({
    alertSeen: 34,
    alertSeenSneak: 20,
    alertSubjectSeen: 15,
    alertDecay: 8,
    alertMax: 100,
    noiseStep: 6,
    noiseCreak: 35,
    noiseCreakSneak: 8,
    noiseCarry: 10,
    noiseDecay: 12,
    doorNoise: 40,
    doorRange: 4,
    doorAlert: 30,
    guardHear: 50,
    guardHearRange: 5,
    dogHear: 25,
    dogHearRange: 6,
    searchTurns: 1,
    shelfTurns: 2,
    lostDistance: 4,
    lanternDistance: 6,
    batteryStart: 70,
    darkRadius: 3,
    darkRadiusLow: 1,
    spottedEffects: { suspicion: 8, stress: 10 }
  });
  var DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  var GESTURES = {
    seam: { label: "Toucher une couture", glyph: "✚" },
    palm: { label: "Montrer la paume", glyph: "✋" },
    bow: { label: "Incliner la tête", glyph: "◡" },
    hand: { label: "Tendre la main", glyph: "➚" }
  };
  var BLOCK_MOVE = /* @__PURE__ */ new Set(["#", "w", "T", "D", "*", "r"]);
  var BLOCK_SIGHT = /* @__PURE__ */ new Set(["#", "D"]);
  var key = (x, y) => x + "," + y;
  var dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  function doorsOf(map) {
    const out = [];
    map.rows.forEach((row, y) => [...row].forEach((c, x) => {
      if (c === "D") out.push([x, y]);
    }));
    return out;
  }
  function tileAt(map, x, y) {
    return map.rows[y]?.[x] ?? "#";
  }
  function walkable(map, x, y) {
    return !BLOCK_MOVE.has(tileAt(map, x, y));
  }
  function expandPath(waypoints) {
    const out = [];
    for (let i = 0; i < waypoints.length; i += 1) {
      const [x, y] = waypoints[i];
      if (i === 0) {
        out.push([x, y]);
        continue;
      }
      let [cx, cy] = out[out.length - 1];
      while (cx !== x || cy !== y) {
        cx += Math.sign(x - cx);
        if (cx === x) cy += Math.sign(y - cy);
        out.push([cx, cy]);
      }
    }
    return out;
  }
  function guardPos(map, g, gs) {
    return expandPath(g.path)[gs.i];
  }
  function guardFacing(map, g, gs) {
    if (gs.look) return gs.look;
    if (g.facing) return g.facing;
    const path = expandPath(g.path);
    if (path.length < 2) return [0, 1];
    const a = path[gs.i];
    const b = path[gs.i + gs.d] || path[gs.i - gs.d];
    const dx = Math.sign(b[0] - a[0]) * (path[gs.i + gs.d] ? 1 : -1);
    const dy = Math.sign(b[1] - a[1]) * (path[gs.i + gs.d] ? 1 : -1);
    return [dx, dy];
  }
  function lineClear(map, a, b) {
    let [x0, y0] = a;
    const [x1, y1] = b;
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    while (x0 !== x1 || y0 !== y1) {
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
      if ((x0 !== x1 || y0 !== y1) && BLOCK_SIGHT.has(tileAt(map, x0, y0))) return false;
    }
    return true;
  }
  function visionTiles(map, g, gs) {
    if (!gs.active) return [];
    const pos = guardPos(map, g, gs);
    const [fx, fy] = guardFacing(map, g, gs);
    const px = -fy, py = fx;
    const seen = [];
    for (let d = 1; d <= g.range; d += 1) {
      const w = Math.floor(d / 2);
      for (let l = -w; l <= w; l += 1) {
        const x = pos[0] + fx * d + px * l, y = pos[1] + fy * d + py * l;
        if (x < 0 || y < 0 || y >= map.rows.length || x >= map.rows[0].length) continue;
        if (BLOCK_SIGHT.has(tileAt(map, x, y))) continue;
        if (lineClear(map, pos, [x, y])) seen.push(key(x, y));
      }
    }
    return seen;
  }
  function createRun(ex, env = {}) {
    const map = ex.map;
    const random = env.random || (() => 0.5);
    const start = [...map.start];
    const run = {
      id: ex.id,
      x: start[0],
      y: start[1],
      turn: 0,
      alert: 0,
      noise: 0,
      sneak: false,
      phase: "explore",
      target: "start",
      flags: [],
      found: [],
      searched: [],
      opened: [],
      bonus: {},
      mods: {},
      trail: [[start[0], start[1]]],
      sub: ex.withSubject ? [start[0], start[1]] : null,
      guards: (map.guards || []).map((g) => ({ i: 0, d: 1, look: null, active: g.from ? false : true })),
      seen: [],
      battery: map.dark ? PLAY_RULES.batteryStart : null,
      lost: 0,
      wander: 0,
      stats: { spottedTurns: 0, noisy: 0 },
      haggle: null,
      gesture: null,
      code: "",
      codeTries: 0,
      log: []
    };
    if (map.wander) run.sub = [...map.wander[0]];
    if (map.gesture) {
      const ids = Object.keys(GESTURES);
      run.gestureSeq = Array.from({ length: map.gesture.length || 4 }, (_, i) => ids[Math.floor(random("gesture:" + i) * ids.length)]);
    }
    reveal(run, map);
    return run;
  }
  function sanitizeRun(ex, input, env) {
    const base = createRun(ex, env);
    if (!input || typeof input !== "object") return base;
    const num = (v, d, lo, hi) => Number.isFinite(Number(v)) ? Math.min(hi, Math.max(lo, Number(v))) : d;
    const W = ex.map.rows[0].length, H = ex.map.rows.length;
    const x = num(input.x, base.x, 0, W - 1), y = num(input.y, base.y, 0, H - 1);
    if (walkable(ex.map, x, y)) {
      base.x = x;
      base.y = y;
    }
    base.turn = num(input.turn, 0, 0, 9999);
    base.alert = num(input.alert, 0, 0, 99);
    base.noise = num(input.noise, 0, 0, 100);
    base.sneak = Boolean(input.sneak);
    if (["explore", "exit"].includes(input.phase)) base.phase = input.phase;
    if (input.target === null || typeof input.target === "string" && ex.nodes[input.target]) base.target = input.target;
    const strs = (v) => Array.isArray(v) ? v.filter((s) => typeof s === "string").slice(0, 400) : [];
    for (const k of ["flags", "found", "searched", "opened", "seen"]) base[k] = strs(input[k]);
    for (const k of ["bonus", "mods"]) if (input[k] && typeof input[k] === "object") {
      for (const [kk, v] of Object.entries(input[k])) if (Number.isFinite(Number(v)) || typeof v === "boolean") base[k][kk] = typeof v === "boolean" ? v : Number(v);
    }
    if (Array.isArray(input.sub) && base.sub) base.sub = [num(input.sub[0], base.sub[0], 0, W - 1), num(input.sub[1], base.sub[1], 0, H - 1)];
    if (Array.isArray(input.trail)) base.trail = input.trail.filter((p) => Array.isArray(p) && p.length === 2).slice(-6).map((p) => [num(p[0], 0, 0, W - 1), num(p[1], 0, 0, H - 1)]);
    if (Array.isArray(input.guards)) base.guards = base.guards.map((g, i) => {
      const s = input.guards[i] || {};
      const len = expandPath(ex.map.guards[i].path).length;
      return { i: num(s.i, 0, 0, len - 1), d: s.d === -1 ? -1 : 1, look: null, active: s.active === void 0 ? g.active : Boolean(s.active) };
    });
    if (base.battery !== null) base.battery = num(input.battery, base.battery, 0, PLAY_RULES.batteryStart);
    base.lost = num(input.lost, 0, 0, 99);
    base.wander = num(input.wander, 0, 0, 999);
    base.code = typeof input.code === "string" ? input.code.replace(/\D/g, "").slice(0, 3) : "";
    base.codeTries = num(input.codeTries, 0, 0, 99);
    if (input.haggle && typeof input.haggle === "object") base.haggle = { price: num(input.haggle.price, 120, 0, 999), patience: num(input.haggle.patience, 3, 0, 9), done: Boolean(input.haggle.done), deal: Boolean(input.haggle.deal) };
    if (input.gesture && typeof input.gesture === "object") base.gesture = { stage: ["show", "input", "done"].includes(input.gesture.stage) ? input.gesture.stage : "show", input: strs(input.gesture.input).filter((g) => GESTURES[g]), hits: num(input.gesture.hits, 0, 0, 9) };
    base.log = strs(input.log).slice(-8);
    return base;
  }
  function radius(run, map) {
    if (!map.dark) return 99;
    const lantern = run.mods.lantern ? 2 : 0;
    return (run.battery > 0 ? PLAY_RULES.darkRadius : PLAY_RULES.darkRadiusLow) + lantern;
  }
  function reveal(run, map) {
    if (!map.dark) return;
    const r = radius(run, map);
    const set2 = new Set(run.seen);
    for (let y = run.y - r; y <= run.y + r; y += 1) for (let x = run.x - r; x <= run.x + r; x += 1) if (dist([x, y], [run.x, run.y]) <= r && y >= 0 && x >= 0 && y < map.rows.length && x < map.rows[0].length) set2.add(key(x, y));
    run.seen = [...set2];
  }
  function isVisibleTile(run, map, x, y) {
    if (!map.dark) return true;
    return dist([x, y], [run.x, run.y]) <= radius(run, map);
  }
  function isKnownTile(run, map, x, y) {
    return !map.dark || run.seen.includes(key(x, y));
  }
  function sceneAt(ex, run, x, y) {
    if (run.phase !== "explore" || !run.target) return null;
    const sc = ex.map.scenes?.[run.target];
    if (!sc || !sc.at || sc.at[0] !== x || sc.at[1] !== y) return null;
    if (sc.requires && !run.flags.includes(sc.requires)) return null;
    if (sc.subjectAt && !(run.sub && dist(run.sub, sc.subjectAt) <= 0)) return null;
    return run.target;
  }
  function immediateScene(ex, run) {
    if (run.phase !== "explore" || !run.target) return null;
    const sc = ex.map.scenes?.[run.target];
    if (sc && !sc.at && (!sc.requires || run.flags.includes(sc.requires))) return run.target;
    return null;
  }
  function searchAt(ex, run, x, y) {
    return (ex.map.searches || []).find((s) => s.at[0] === x && s.at[1] === y) || null;
  }
  function specialAt(ex, run, x, y) {
    const m = ex.map;
    for (const kind of ["haggle", "gesture", "safe"]) if (m[kind] && m[kind].at[0] === x && m[kind].at[1] === y) return kind;
    return null;
  }
  function pushLog(run, text) {
    run.log.push(text);
    run.log = run.log.slice(-8);
  }
  function worldTick(ex, run, env, events) {
    const map = ex.map;
    run.turn += 1;
    if (run.battery !== null && run.battery > 0) {
      run.battery -= 1;
      if (run.battery === 0) {
        events.push({ type: "battery", text: "La lampe faiblit : vous n’y voyez plus qu’à un pas." });
        pushLog(run, "Lampe à plat.");
      }
    }
    if (map.turnLimit && run.turn === map.turnLimit + (run.mods.extraTurns || 0)) {
      if (map.onLimit === "spawn") {
        run.guards.forEach((g, i) => {
          if (map.guards[i].from === "limit") g.active = true;
        });
        events.push({ type: "shift", text: map.limitText });
        pushLog(run, map.limitText);
      }
      if (map.onLimit === "dawn") {
        events.push({ type: "dawn", text: map.limitText, effects: { suspicion: 3, stress: 4 } });
        pushLog(run, map.limitText);
        run.mods.dawn = true;
      }
    }
    run.guards.forEach((gs, i) => {
      const g = map.guards[i];
      gs.look = null;
      if (!gs.active || g.static) return;
      const path = expandPath(g.path);
      if (path.length < 2) return;
      if (!path[gs.i + gs.d]) gs.d = -gs.d;
      gs.i += gs.d;
    });
    if (map.wander && run.sub) {
      const path = expandPath(map.wander);
      const far = dist(run.sub, [run.x, run.y]);
      if (run.wander < path.length - 1 && far <= (run.mods.lantern ? PLAY_RULES.lanternDistance : PLAY_RULES.lostDistance) + 2) {
        run.wander += 1;
        run.sub = [...path[run.wander]];
      }
      if (dist(run.sub, [run.x, run.y]) > (run.mods.lantern ? PLAY_RULES.lanternDistance : PLAY_RULES.lostDistance)) {
        run.lost += 1;
        if (run.lost === 3) {
          events.push({ type: "lost", text: "Vous avez perdu le sujet de vue.", effects: { stress: 6 } });
          pushLog(run, "Sujet perdu de vue.");
        }
      }
    }
    if (run.noise >= PLAY_RULES.doorNoise) {
      for (const [dx, dy] of doorsOf(map)) {
        const k = key(dx, dy);
        if (!run.opened.includes(k) && dist([dx, dy], [run.x, run.y]) <= PLAY_RULES.doorRange) {
          run.opened.push(k);
          run.alert += PLAY_RULES.doorAlert;
          events.push({ type: "door", text: map.doorText || "Une porte s’entrouvre. Quelqu’un écoute." });
          pushLog(run, map.doorText || "Une porte s’entrouvre.");
        }
      }
    }
    run.guards.forEach((gs, i) => {
      const g = map.guards[i];
      if (!gs.active) return;
      const pos = guardPos(map, g, gs);
      const hear = g.kind === "dog" ? [PLAY_RULES.dogHear, PLAY_RULES.dogHearRange] : [PLAY_RULES.guardHear, PLAY_RULES.guardHearRange];
      if (run.noise >= hear[0] && dist(pos, [run.x, run.y]) <= hear[1]) {
        const dx = run.x - pos[0], dy = run.y - pos[1];
        gs.look = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
        run.alert += 10;
        events.push({ type: "heard", text: g.name + (g.kind === "dog" ? " aboie dans votre direction." : " se retourne vers le bruit.") });
        pushLog(run, g.name + " a entendu.");
      }
    });
    const hidden = tileAt(map, run.x, run.y) === "H";
    const subHidden = !run.sub || tileAt(map, run.sub[0], run.sub[1]) === "H" || hidden && dist(run.sub, [run.x, run.y]) <= 1;
    let gain = 0;
    run.guards.forEach((gs, i) => {
      const g = map.guards[i];
      if (!gs.active) return;
      const pos = guardPos(map, g, gs);
      if (!hidden && pos[0] === run.x && pos[1] === run.y) gain = Math.max(gain, PLAY_RULES.alertSeen * 1.5);
      const vis = visionTiles(map, g, gs);
      if (!hidden && vis.includes(key(run.x, run.y))) gain = Math.max(gain, (run.sneak ? PLAY_RULES.alertSeenSneak : PLAY_RULES.alertSeen) * (run.mods.stealth || 1) * (run.mods.dawn ? 1.5 : 1));
      if (run.sub && !subHidden && !map.wander && vis.includes(key(run.sub[0], run.sub[1]))) gain = Math.max(gain, PLAY_RULES.alertSubjectSeen * (run.mods.subjectCover || 1));
    });
    if (gain > 0) {
      run.alert += gain;
      run.stats.spottedTurns += 1;
      events.push({ type: "seen", text: "On vous voit." });
    } else run.alert = Math.max(0, run.alert - PLAY_RULES.alertDecay);
    run.alert = Math.min(PLAY_RULES.alertMax, Math.round(run.alert));
    run.noise = Math.max(0, run.noise - PLAY_RULES.noiseDecay);
    if (run.alert >= PLAY_RULES.alertMax) events.push({ type: "spotted", text: map.spottedText || "Vous êtes repéré. Il faut partir, tout de suite.", effects: { ...PLAY_RULES.spottedEffects, ...map.spottedEffects || {} } });
  }
  function moveRun(ex, run, dir, env = {}) {
    const d = DIRS[dir];
    if (!d) return { ok: false, reason: "Direction inconnue." };
    if (run.phase === "scene") return { ok: false, reason: "Une scène est en cours." };
    const nx = run.x + d[0], ny = run.y + d[1];
    if (!walkable(ex.map, nx, ny)) return { ok: false, reason: "Passage bloqué." };
    run.haggleOpen = false;
    run.gestureOpen = false;
    const events = [];
    const tile = tileAt(ex.map, nx, ny);
    run.trail.push([run.x, run.y]);
    run.trail = run.trail.slice(-6);
    run.x = nx;
    run.y = ny;
    if (run.sub && !ex.map.wander) run.sub = [...run.trail[run.trail.length - 1]];
    let noise = run.sneak ? 0 : PLAY_RULES.noiseStep;
    if (tile === "~") noise += run.sneak ? PLAY_RULES.noiseCreakSneak : PLAY_RULES.noiseCreak;
    if (run.sub && !ex.map.wander && tileAt(ex.map, run.sub[0], run.sub[1]) === "~" && !run.mods.subjectQuiet && Number(env.stat?.("mobility") || 0) < 40) noise += PLAY_RULES.noiseCreakSneak;
    if (run.mods.carry) noise += PLAY_RULES.noiseCarry;
    if (noise >= PLAY_RULES.noiseCreak) run.stats.noisy += 1;
    run.noise = Math.min(100, run.noise + noise);
    const ticks = (run.sneak ? 2 : 1) + (run.mods.carry ? 1 : 0);
    for (let i = 0; i < ticks && !events.some((e) => e.type === "spotted"); i += 1) worldTick(ex, run, env, events);
    reveal(run, ex.map);
    return { ok: true, events, ...arrival(ex, run) };
  }
  function waitRun(ex, run, env = {}) {
    const events = [];
    worldTick(ex, run, env, events);
    reveal(run, ex.map);
    return { ok: true, events, ...arrival(ex, run) };
  }
  function arrival(ex, run) {
    const scene = sceneAt(ex, run, run.x, run.y) || immediateScene(ex, run);
    const exit = run.phase === "exit" && run.x === ex.map.start[0] && run.y === ex.map.start[1];
    return { scene, exit };
  }
  function searchRun(ex, run, env = {}) {
    const s = searchAt(ex, run, run.x, run.y);
    if (!s) return { ok: false, reason: "Rien à fouiller ici." };
    const k = key(run.x, run.y);
    if (run.searched.includes(k)) return { ok: false, reason: "Déjà fouillé." };
    run.searched.push(k);
    const events = [];
    const turns = s.turns || PLAY_RULES.searchTurns;
    run.noise = Math.min(100, run.noise + (s.noise || 4));
    for (let i = 0; i < turns; i += 1) worldTick(ex, run, env, events);
    if (s.item) run.found.push(s.item);
    if (s.flag) run.flags.push(s.flag);
    if (s.bonus) for (const [stat, v] of Object.entries(s.bonus)) run.bonus[stat] = (run.bonus[stat] || 0) + v;
    pushLog(run, s.label + " : " + (s.item ? "trouvé." : "rien."));
    return { ok: true, search: s, events, ...arrival(ex, run) };
  }
  function searchHint(ex, run, s, env = {}) {
    if (!s.item) return false;
    const p = Number(env.stat?.("perception") || 0);
    return p + (run.bonus.perception || 0) >= (s.hint ?? 30);
  }
  function haggleOpen(ex, run, env = {}) {
    const h = ex.map.haggle;
    if (!h || specialAt(ex, run, run.x, run.y) !== "haggle") return { ok: false, reason: "Personne avec qui marchander ici." };
    if (!run.haggle) run.haggle = { price: h.price, patience: h.patience, done: false, deal: false };
    if (run.haggle.done) return { ok: false, reason: "Le marchand ne veut plus vous parler." };
    run.haggleOpen = true;
    return { ok: true };
  }
  function haggleFloor(ex, run, env = {}) {
    const h = ex.map.haggle;
    return h.floor + (run.mods.haggleFloor || 0) - (Number(env.research || 0) >= 20 ? 10 : 0);
  }
  function haggleAct(ex, run, action, env = {}) {
    const h = run.haggle;
    if (!h || h.done) return { ok: false, reason: "Aucun marchandage en cours." };
    const floor = haggleFloor(ex, run, env);
    let text = "";
    if (action === "low") {
      if (h.price - 30 >= floor) {
        h.price -= 30;
        h.patience -= 2;
        text = "« Vous me saignez, docteur. » Il baisse quand même.";
      } else {
        h.patience -= 1;
        text = "Il rit. « Pas à ce prix-là. »";
      }
    } else if (action === "mid") {
      if (h.price - 15 >= floor) {
        h.price -= 15;
        h.patience -= 1;
        text = "Il hausse les épaules et baisse un peu.";
      } else {
        h.patience -= 1;
        text = "« C’est mon dernier prix. »";
      }
    } else if (action === "accept") {
      h.done = true;
      h.deal = true;
      run.haggleOpen = false;
      pushLog(run, "Stabilisants achetés " + h.price + " crédits.");
      return { ok: true, text: "Marché conclu à " + h.price + " crédits.", effects: { credits: -h.price, ...ex.map.haggle.goods } };
    } else if (action === "leave") {
      h.done = true;
      run.haggleOpen = false;
      return { ok: true, text: "Vous partez sans rien acheter." };
    } else return { ok: false, reason: "Geste inconnu." };
    if (h.patience <= 0) {
      h.done = true;
      run.haggleOpen = false;
      run.alert = Math.min(99, run.alert + 15);
      pushLog(run, "Le marchand vous congédie.");
      return { ok: true, text: text + " Puis il remballe : « Allez voir ailleurs. »" };
    }
    return { ok: true, text };
  }
  function gestureOpen(ex, run) {
    if (specialAt(ex, run, run.x, run.y) !== "gesture") return { ok: false, reason: "Personne ici." };
    if (run.gesture?.stage === "done") return { ok: false, reason: "Le salut a déjà été échangé." };
    if (!run.gesture) run.gesture = { stage: "show", input: [], hits: 0 };
    run.gestureOpen = true;
    return { ok: true };
  }
  function gestureReady(run) {
    if (run.gesture?.stage === "show") run.gesture.stage = "input";
    return { ok: true };
  }
  function gestureInput(ex, run, g) {
    if (!run.gesture || run.gesture.stage !== "input") return { ok: false, reason: "Observez d’abord le salut." };
    if (!GESTURES[g]) return { ok: false, reason: "Geste inconnu." };
    const i = run.gesture.input.length;
    run.gesture.input.push(g);
    const hit = run.gestureSeq[i] === g;
    if (hit) run.gesture.hits += 1;
    if (run.gesture.input.length >= run.gestureSeq.length) {
      run.gesture.stage = "done";
      run.gestureOpen = false;
      const ratio = run.gesture.hits / run.gestureSeq.length;
      run.flags.push("greeted");
      run.bonus.empathy = (run.bonus.empathy || 0) + Math.round(ratio * 15);
      pushLog(run, "Salut rendu : " + run.gesture.hits + "/" + run.gestureSeq.length + ".");
      return { ok: true, hit, done: true, ratio, effects: { trust: Math.round(ratio * 6), stress: Math.round((1 - ratio) * 8) - 3 } };
    }
    return { ok: true, hit, done: false };
  }
  function safeInput(ex, run, digit, env = {}) {
    const s = ex.map.safe;
    if (!s || specialAt(ex, run, run.x, run.y) !== "safe") return { ok: false, reason: "Aucun coffre ici." };
    if (run.flags.includes(s.flag)) return { ok: false, reason: "Le coffre est déjà ouvert." };
    if (digit === "clear") {
      run.code = "";
      return { ok: true };
    }
    if (!/^\d$/.test(String(digit))) return { ok: false, reason: "Chiffre invalide." };
    run.code += String(digit);
    if (run.code.length < s.code.length) return { ok: true };
    const good = run.code === s.code;
    run.code = "";
    if (good) {
      run.flags.push(s.flag);
      pushLog(run, "Coffre ouvert.");
      return { ok: true, opened: true, ...arrival(ex, run) };
    }
    run.codeTries += 1;
    run.noise = Math.min(100, run.noise + 30);
    const events = [];
    worldTick(ex, run, env, events);
    pushLog(run, "Mauvaise combinaison.");
    return { ok: true, opened: false, events, effects: { stress: 2 } };
  }
  function applyPlay(run, play = {}) {
    for (const [k, v] of Object.entries(play)) {
      if (k === "guardsOff") run.guards.forEach((g) => {
        g.active = false;
      });
      else if (k === "guardsOn") run.guards.forEach((g) => {
        g.active = true;
      });
      else if (k === "flag") run.flags.push(v);
      else if (k === "noise") run.noise = Math.min(100, run.noise + v);
      else run.mods[k] = v;
    }
  }
  function stealthRating(run) {
    const s = run.stats.spottedTurns * 2 + run.stats.noisy + run.opened.length * 2;
    return s === 0 ? "Fantôme" : s <= 4 ? "Discret" : s <= 10 ? "Remarqué" : "Bruyant";
  }

  // src/dialogue.js
  var DIALOGUE_RULES = Object.freeze({ time: 0.75, cooldownHours: 5 });
  var DIALOGUE_STAGES = Object.freeze([
    { id: "gestural", label: "Gestes", max: 25 },
    { id: "fragments", label: "Fragments", max: 45 },
    { id: "speech", label: "Parole", max: Infinity }
  ]);
  var DIALOGUE_TOPICS = [
    { id: "first_contact", title: "Premier contact", requires: {}, nodes: {
      start: { line: { gestural: "Il suit votre main des yeux. Quand vous parlez, il incline la tête, comme pour isoler votre voix du bourdonnement.", fragments: "« Toi… ici. Toujours ici ? »", speech: "« Vous êtes là chaque fois que j’ouvre les yeux. Pourquoi ? »" }, explicit: "Il tend la main vers votre visage ; un fil de suture pend de son poignet et laisse une trace humide sur votre joue.", replies: [
        { id: "stay", text: "Je reste. Tu n’es pas seul.", effects: { trust: 6, attachment: 3, stress: -4, ethics: 1 }, next: "stay" },
        { id: "work", text: "Je dois te surveiller. C’est mon travail.", effects: { obedience: 2, trust: 1 }, next: "work" },
        { id: "silence", text: "Ne rien dire et noter sa réaction.", effects: { research: 3, stress: 3, trust: -2 }, close: "Il attend une réponse qui ne vient pas, puis détourne les yeux." }
      ] },
      stay: { line: { gestural: "Il pose sa paume à plat sur la vôtre. Elle est froide et ne tremble pas.", fragments: "« Pas seul. » Il répète le mot deux fois, pour le garder.", speech: "« Alors je n’ai pas besoin d’avoir peur quand la lumière s’éteint. »" }, replies: [
        { id: "promise", text: "Promis.", effects: { trust: 4, attachment: 2 }, close: "Il ferme les yeux, et pour la première fois s’endort sans sursauter." },
        { id: "honest", text: "Je ne peux pas tout promettre.", effects: { cognition: 1, trust: 2, empathy: 1 }, close: "Il hoche la tête lentement. Il préfère la vérité à une promesse." }
      ] },
      work: { line: { gestural: "Il regarde vos instruments, puis vous. Il imite votre geste de prise de notes.", fragments: "« Travail. Moi… travail ? »", speech: "« Je suis votre travail. Est-ce que je suis aussi autre chose ? »" }, replies: [
        { id: "more", text: "Tu es beaucoup plus que ça.", effects: { trust: 4, empathy: 1, ethics: 1 }, close: "Il ne comprend pas tout, mais il retient le ton." },
        { id: "yes", text: "Pour l’instant, oui.", effects: { obedience: 3, trust: -3, stress: 3, ethics: -1 }, close: "Il se rallonge sans un geste de plus." }
      ] }
    } },
    { id: "name", title: "Son nom", requires: { cognition: 18 }, nodes: {
      start: { line: { gestural: "Quand vous prononcez son nom, il touche sa poitrine, puis la vôtre, interrogatif.", fragments: "« {name}… c’est moi ? Qui a dit ? »", speech: "« {name}. Vous l’avez choisi. Est-ce qu’il était à quelqu’un d’autre avant moi ? »" }, replies: [
        { id: "yours", text: "Il est à toi. Seulement à toi.", effects: { trust: 5, attachment: 3, cognition: 1 }, close: "Il le répète à voix basse, en entier, comme on essaie un vêtement neuf." },
        { id: "choose", text: "Tu pourras en choisir un autre un jour.", effects: { cognition: 2, empathy: 1, obedience: -1, ethics: 2 }, close: "Il réfléchit longtemps. Puis : « Pas maintenant. Celui-là d’abord. »" },
        { id: "label", text: "C’est une désignation de protocole.", effects: { obedience: 2, trust: -4, stress: 4, ethics: -1 }, close: "Il ne prononce plus son nom de la journée." }
      ] }
    } },
    { id: "pain", title: "La douleur", requires: { minDay: 2 }, nodes: {
      start: { line: { gestural: "Il appuie sur une jonction de l’épaule et grimace, puis vous montre l’endroit.", fragments: "« Ça… tire. Ici. Pourquoi ça tire ? »", speech: "« Les coutures me font mal quand il fait froid. Est-ce que ça s’arrêtera ? »" }, explicit: "Sous la pression de ses doigts, la jonction laisse perler un liquide clair et rosé ; il le goûte, perplexe.", replies: [
        { id: "explain", text: "Ce sont les endroits où ton corps se soude. Je vais t’aider.", effects: { trust: 4, cognition: 1, stress: -3 }, close: "Il vous laisse examiner l’épaule sans se raidir." },
        { id: "endure", text: "Tu dois apprendre à le supporter.", effects: { obedience: 3, stress: 4, fear: 2 }, close: "Il serre les dents. Il ne vous montrera plus ses douleurs." },
        { id: "sedate", text: "Je peux t’endormir quand ça arrive.", effects: { stress: -6, trust: 1, cognition: -0.5 }, close: "Il accepte. Il vous regarde préparer la seringue avec une confiance qui vous gêne." }
      ] }
    } },
    { id: "outside", title: "Le dehors", requires: { minDay: 3, perception: 22 }, nodes: {
      start: { line: { gestural: "Il fixe le soupirail. Un rai de lumière orange traverse la poussière ; il tend la main pour l’attraper.", fragments: "« Là-haut… bruit. Gens ? »", speech: "« J’entends des voix au-dessus. Des enfants. Est-ce que je peux les voir ? »" }, replies: [
        { id: "describe", text: "Lui décrire la rue, les gens, la ville.", effects: { cognition: 2, perception: 1, trust: 3, stress: -2 }, next: "dream" },
        { id: "danger", text: "Dehors, on te ferait du mal.", effects: { fear: 5, obedience: 2, stress: 4 }, close: "Il s’éloigne du soupirail et n’y retourne plus." },
        { id: "someday", text: "Un jour. Quand tu seras prêt.", effects: { trust: 4, attachment: 2 }, close: "Il garde la main levée vers la lumière jusqu’à ce qu’elle disparaisse." }
      ] },
      dream: { line: { gestural: "Il ferme les yeux et bouge les doigts, comme s’il marchait dans la rue avec eux.", fragments: "« Ville. Grande. Moi… dedans ? »", speech: "« Si je mettais un manteau, est-ce qu’ils verraient que je suis cousu ? »" }, replies: [
        { id: "truth", text: "Oui, sans doute. C’est pour ça qu’il faut attendre.", effects: { cognition: 1, trust: 3, stress: 2 }, close: "Il hoche la tête, grave. Il comprend le prix du dehors." },
        { id: "lie", text: "Non, personne ne verrait rien.", effects: { trust: 2, stress: -3, ethics: -1 }, close: "Il sourit. Vous savez que vous devrez un jour corriger ce mensonge." }
      ] }
    } },
    { id: "donors", title: "Les autres", requiresIdentity: 1, nodes: {
      start: { line: { gestural: "Il touche successivement son bras, sa jambe, son visage, puis compte sur ses doigts.", fragments: "« Pas seulement moi. D’autres… dedans. »", speech: "« Il y a des gens à l’intérieur de moi. Je les sens quand je dors. Est-ce qu’ils sont morts ? »" }, explicit: "Il gratte la couture de son avant-bras jusqu’à l’ouvrir d’un centimètre, comme pour regarder qui est dessous.", replies: [
        { id: "yes", text: "Oui. Ils sont morts, et une part d’eux vit en toi.", effects: { cognition: 2, empathy: 3, stress: 6, trust: 4, ethics: 2 }, next: "grief" },
        { id: "soft", text: "Ce sont des souvenirs, rien de plus.", effects: { stress: -2, cognition: 1 }, close: "Il n’insiste pas, mais il ne vous croit pas tout à fait." },
        { id: "deny", text: "Il n’y a que toi.", effects: { trust: -4, stress: 3, ethics: -2 }, close: "Il vous regarde longtemps, puis retourne compter ses doigts." }
      ] },
      grief: { line: { gestural: "Il se recroqueville et se balance doucement.", fragments: "« Triste… pour eux. »", speech: "« Alors je dois vivre pour eux aussi. C’est lourd. »" }, replies: [
        { id: "share", text: "On portera ça ensemble.", effects: { attachment: 4, trust: 4, stress: -4 }, close: "Il appuie son front contre votre épaule. Il est froid, et il pleure sans larmes." },
        { id: "free", text: "Tu ne leur dois rien.", effects: { cognition: 1, obedience: -1, stress: -2 }, close: "Il réfléchit. « Je leur dois au moins de m’en souvenir. »" }
      ] }
    } },
    { id: "fear_of_you", title: "La peur", requiresAny: [{ fear: 45 }, { aggression: 45 }], nodes: {
      start: { line: { gestural: "Il recule dès que vous approchez. Ses épaules se lèvent et ses mains se ferment.", fragments: "« Toi… fais mal ? »", speech: "« Quand vous prenez les sangles, est-ce que c’est pour me punir ? »" }, replies: [
        { id: "apologize", text: "Je te demande pardon.", effects: { trust: 7, fear: -5, aggression: -3, ethics: 2 }, close: "Il ne s’approche pas, mais il arrête de reculer." },
        { id: "rules", text: "Seulement si tu désobéis.", effects: { obedience: 4, fear: 4, aggression: 3, ethics: -2 }, close: "Il baisse les yeux. Vous avez gagné un sujet docile et perdu quelque chose." },
        { id: "kneel", text: "S’asseoir par terre, à sa hauteur, sans parler.", effects: { fear: -4, trust: 4, stress: -3 }, close: "Au bout d’une heure, il vient s’asseoir à deux mètres de vous." }
      ] }
    } },
    { id: "music", title: "La musique", requires: { minDay: 4, empathy: 20 }, nodes: {
      start: { line: { gestural: "Il tapote un rythme régulier sur le bord de la couchette, toujours le même.", fragments: "« Ça… dans la tête. Tam, tam-tam. »", speech: "« Il y a un air que je connais sans l’avoir jamais entendu. Vous pouvez le chanter ? »" }, replies: [
        { id: "hum", text: "Fredonner avec lui.", effects: { empathy: 2, trust: 4, stress: -6, attachment: 2 }, close: "Vous trouvez l’air ensemble. Il chante faux, avec une gorge qui n’est pas la sienne, et sourit." },
        { id: "record", text: "Enregistrer le rythme pour l’analyser.", effects: { research: 6, cognition: 1 }, close: "Il s’arrête dès qu’il voit le micro." }
      ] }
    } },
    { id: "death", title: "La mort", requires: { minDay: 6, cognition: 35 }, nodes: {
      start: { line: { gestural: "Il observe une mouche morte sur le rebord, la pousse du doigt, puis vous regarde.", fragments: "« Elle… finie. Moi aussi, un jour ? »", speech: "« Je suis fait de morts. Est-ce que je suis vivant, ou juste moins mort qu’eux ? »" }, replies: [
        { id: "alive", text: "Tu respires, tu choisis, tu ressens. Tu es vivant.", effects: { trust: 4, cognition: 2, stress: -3, ethics: 1 }, next: "end" },
        { id: "unknown", text: "Je ne sais pas. Personne ne sait.", effects: { cognition: 3, empathy: 1, stress: 3 }, next: "end" },
        { id: "tool", text: "Tu fonctionnes. C’est tout ce qui compte.", effects: { obedience: 3, trust: -5, ethics: -2 }, close: "Il range la mouche dans sa main fermée et ne la rouvre plus." }
      ] },
      end: { line: { gestural: "Il pose la main sur son cœur greffé et compte les battements.", fragments: "« Combien… de temps ? »", speech: "« Si je me dégrade, vous me laisserez partir, ou vous me recoudrez encore ? »" }, explicit: "« Si je pourris, vous me couperez en morceaux pour en faire un autre ? » Il désigne les bacs de chutes au fond de la pièce.", replies: [
        { id: "choice", text: "Ce sera ton choix.", effects: { trust: 6, cognition: 1, obedience: -2, ethics: 3 }, close: "Il hoche la tête. C’est la réponse qu’il attendait." },
        { id: "repair", text: "Je te réparerai toujours.", effects: { attachment: 4, trust: 2, stress: -2 }, close: "« Même si ce n’est plus moi ? » Vous n’avez pas de réponse." }
      ] }
    } },
    { id: "operator", title: "Votre passé", requires: { minDay: 7, trust: 45 }, nodes: {
      start: { line: { gestural: "Il vous tend vos propres lunettes, oubliées, et attend.", fragments: "« Toi… avant ? Avant moi ? »", speech: "« Vous connaissez tout de moi. Moi, je ne sais rien de vous. Qui étiez-vous avant ? »" }, replies: [
        { id: "confess", text: "J’étais chirurgien. J’ai tué un patient par erreur.", effects: { trust: 8, empathy: 3, attachment: 3, stress: 3, ethics: 2 }, close: "Il réfléchit, puis pose sa main recousue sur la vôtre. « Moi, vous ne m’avez pas tué. »" },
        { id: "deflect", text: "Ça n’a pas d’importance.", effects: { trust: -2 }, close: "Il range les lunettes dans votre poche, sans insister." }
      ] }
    } },
    { id: "future", title: "Après", requires: { minDay: 10, cognition: 40 }, nodes: {
      start: { line: { gestural: "Il dessine une porte sur le sol poussiéreux, puis un chemin derrière.", fragments: "« Après… quoi ? Après ici ? »", speech: "« Les inspecteurs vont venir, n’est-ce pas ? Qu’est-ce qu’on devient, vous et moi ? »" }, replies: [
        { id: "together", text: "On partira ensemble.", effects: { attachment: 5, trust: 5, stress: -3 }, close: "Il efface la porte et en dessine deux." },
        { id: "his", text: "Ce sera à toi de décider.", effects: { cognition: 2, obedience: -2, trust: 4, ethics: 2 }, close: "Il regarde son dessin longtemps, comme une carte." },
        { id: "orders", text: "Tu feras ce que je dirai.", effects: { obedience: 5, trust: -5, aggression: 2, ethics: -2 }, close: "Il efface la porte avec son pied." }
      ] }
    } }
  ];
  var NPCS = {
    sorel: { name: "Dr Nadia Sorel", role: "Médecin légiste, CHU Saint-Aubert" },
    gendre: { name: "Commandant Gendre", role: "Cellule Hermès" },
    lazarus: { name: "Lazarus", role: "Revenant libre" },
    elise: { name: "Élise Delorme", role: "Fille des fermiers" },
    delorme: { name: "Jean Delorme", role: "Propriétaire de la ferme" },
    ilse: { name: "Ilse Halden", role: "ORPHÉE" },
    anselme: { name: "Victor Anselme", role: "Fondation Asclépios" },
    agathe: { name: "Sœur Agathe", role: "Les Veilleurs" },
    ferrand: { name: "Mme Ferrand", role: "Voisine du rez-de-chaussée" },
    vasquez: { name: "Vasquez", role: "Receleur des quais" }
  };
  var say = (text) => ({ gestural: text, fragments: text, speech: text });
  var NPC_TOPICS = [
    { id: "ferrand_visit", npc: "ferrand", title: "On frappe à la porte", requires: { minDay: 3, suspicion: 25 }, nodes: {
      start: { line: say("« Bonsoir docteur. Excusez-moi… vous travaillez la nuit ? J’entends des machines. Et parfois… une voix. »"), replies: [
        { id: "freezer", text: "Un vieux congélateur et la radio, madame Ferrand.", effects: { suspicion: -4 }, relation: { ferrand: -2 }, close: "Elle hoche la tête, pas tout à fait convaincue, et redescend." },
        { id: "research", text: "Je fais des recherches. Rien de dangereux.", effects: { suspicion: 2 }, relation: { ferrand: 4 }, next: "lucas" },
        { id: "gaslight", text: "Vous entendez des choses, madame Ferrand.", effects: { suspicion: 6, ethics: -1 }, relation: { ferrand: -8 }, close: "Son visage se ferme. Le lendemain, elle parle au gardien." }
      ] },
      lucas: { line: say("« Mon fils Lucas a disparu il y a trois semaines. La police dit qu’il est majeur, qu’il reviendra. Si vous voyez quelque chose… n’importe quoi… »"), explicit: "« On a retrouvé son vélo près des quais. Ils ont dit qu’il n’y avait pas de sang. Comme si c’était une bonne nouvelle. »", replies: [
        { id: "promise", text: "Je vous préviendrai. Promis.", effects: { ethics: -1, stress: 2 }, relation: { ferrand: 6 }, close: "Elle vous serre la main. Derrière la porte, quelqu’un respire très doucement." },
        { id: "tea", text: "Entrez boire un thé… à l’étage, chez vous.", effects: { suspicion: -6 }, relation: { ferrand: 8 }, close: "Vous l’écoutez parler de Lucas pendant une heure. Vous retenez tout." },
        { id: "close", text: "Je suis désolé. Bonne nuit.", relation: { ferrand: -4 }, close: "Vous refermez. Vous restez longtemps le front contre la porte." }
      ] }
    } },
    { id: "vasquez_offer", npc: "vasquez", title: "Appel de Vasquez", requires: { minDay: 2 }, nodes: {
      start: { line: say("« Docteur ! Arrivage frais ce matin. Ne me demandez pas d’où, je ne vous demande pas pourquoi. Deux stabilisants, prix d’ami. »"), replies: [
        { id: "buy", text: "J’achète. 90 crédits.", costs: { credits: 90 }, effects: { stabilizer: 2, suspicion: 3 }, relation: { vasquez: 4 }, close: "Un coursier dépose une glacière une heure plus tard. Elle est encore froide." },
        { id: "where", text: "D’où viennent-ils, exactement ?", effects: { ethics: 1 }, relation: { vasquez: -3 }, next: "source" },
        { id: "refuse", text: "Pas aujourd’hui.", relation: { vasquez: -1 }, close: "« Comme vous voulez. Les prix montent, docteur. Toujours. »" }
      ] },
      source: { line: say("« Une clinique qui ferme, des familles qui ne réclament pas. Tout le monde y gagne. Sauf ceux qui sont déjà morts, et ils ne se plaignent pas. »"), explicit: "« Une clinique qui ferme. Un incendie de squat. Un type sur les quais qui ne s’est pas relevé. Je ne tue personne, docteur, je ramasse. »", replies: [
        { id: "buy", text: "J’achète quand même.", costs: { credits: 90 }, effects: { stabilizer: 2, suspicion: 3, ethics: -1 }, relation: { vasquez: 2 }, close: "Vous payez. Vous évitez de regarder l’étiquette sur la glacière." },
        { id: "leave", text: "Raccrocher.", effects: { ethics: 1 }, relation: { vasquez: -4 }, close: "Il rappelle deux fois. Vous ne décrochez pas." }
      ] }
    } }
  ];
  NPC_TOPICS.push(...MORGUE_TOPICS, ...FARM_TOPICS, ...CAISSON_TOPICS);
  var DIALOGUE_TOPIC_IDS = new Set([...DIALOGUE_TOPICS, ...NPC_TOPICS].map((topic) => topic.id));
  function dialogueStage(cognition = 0) {
    return DIALOGUE_STAGES.find((stage) => cognition < stage.max) || DIALOGUE_STAGES.at(-1);
  }
  function createDialogueState() {
    return { seen: [], lastHour: -100, relations: {} };
  }
  function sanitizeDialogue(input) {
    const base = createDialogueState();
    if (!input || typeof input !== "object" || Array.isArray(input)) return base;
    base.seen = [...new Set((Array.isArray(input.seen) ? input.seen : []).filter((id) => DIALOGUE_TOPIC_IDS.has(id)))];
    const lastHour = Number(input.lastHour);
    base.lastHour = Number.isFinite(lastHour) && lastHour >= -100 && lastHour <= 1e6 ? lastHour : -100;
    for (const id of Object.keys(NPCS)) {
      const value = Number(input.relations?.[id]);
      if (Number.isFinite(value)) base.relations[id] = Math.max(-100, Math.min(100, Math.round(value)));
    }
    return base;
  }

  // src/identity.js
  var IDENTITY_RULES = Object.freeze({
    time: 2,
    costs: Object.freeze({ research: 6, power: 2 }),
    minDay: 2,
    stanceThreshold: 4,
    effects: Object.freeze({ cognition: 1.2, empathy: 0.8, stress: 6, trust: 1 })
  });
  var DONOR_FRAGMENTS = Object.freeze({
    brain: { title: "La correctrice", life: "Une correctrice de nuit dans une imprimerie, morte d’un anévrisme à son poste.", memory: "Le sujet aligne les objets au millimètre et corrige les étiquettes mal orthographiées du laboratoire.", explicit: "On l’a retrouvée face contre les épreuves, le sang de l’oreille séché sur le papier. Le sujet passe le doigt sur son propre conduit auditif, encore et encore." },
    head: { title: "Le visage prêté", life: "Un jeune homme sans papiers, identifié seulement par une photo d’hôpital.", memory: "Le sujet sourit d’une manière qui ne lui appartient pas, puis se couvre la bouche, gêné.", explicit: "Le dossier mentionne une mâchoire fracturée par une portière. Les points sous le menton s’ouvrent quand le sujet tente ce sourire." },
    torso: { title: "Le docker", life: "Un docker des quais, quarante ans de charges lourdes, mort d’un arrêt cardiaque dans un conteneur.", memory: "Le sujet se cambre pour soulever des poids imaginaires et grimace aux mêmes endroits du dos.", explicit: "Trois jours dans un conteneur en plein été : le tronc portait déjà les marbrures vertes du ventre quand il a été prélevé." },
    heart: { title: "La coureuse", life: "Une coureuse de fond fauchée à l’aube par un chauffard.", memory: "Au lever du jour, le rythme cardiaque du sujet accélère sans effort, comme pour un départ.", explicit: "Le cœur est le seul organe intact ; le reste du corps avait été traîné sur quarante mètres." },
    lungs: { title: "Le chanteur", life: "Un chanteur de bar, fumeur, mort d’une overdose dans une loge.", memory: "Le sujet fredonne des intervalles justes sur une respiration rauque et sifflante.", explicit: "Les poumons gardent la suie de trente ans de tabac ; le sujet tousse parfois une glaire noire qu’il regarde avec curiosité." },
    leftArm: { title: "L’horlogère", life: "Une horlogère gauchère, retraitée, morte de vieillesse.", memory: "La main gauche du sujet démonte et remonte les petits mécanismes avec une précision qu’il ne comprend pas.", explicit: "La peau du bras, plus vieille de cinquante ans que le reste, se fripe et se déchire au moindre frottement des sangles." },
    rightArm: { title: "Le boxeur", life: "Un boxeur amateur mort après un combat clandestin.", memory: "Le poing droit se serre tout seul quand quelqu’un élève la voix.", explicit: "Les phalanges sont soudées par d’anciennes fractures ; l’ongle du majeur a été arraché pendant le dernier combat et n’a jamais repoussé." },
    leftLeg: { title: "La danseuse", life: "Une danseuse de ballet, suicidée après une blessure qui avait mis fin à sa carrière.", memory: "Le sujet se met sur la pointe du pied gauche quand il croit que personne ne regarde.", explicit: "La cicatrice chirurgicale du genou, celle qui l’a brisée, croise maintenant votre propre suture en une croix boursouflée." },
    rightLeg: { title: "Le fugitif", life: "Un homme recherché, mort de froid sous un pont en fuyant la police.", memory: "La jambe droite tressaille au bruit des sirènes, prête à courir.", explicit: "Les orteils étaient noirs de gelure : vous en avez amputé deux avant la greffe. Le sujet compte encore jusqu’à cinq en les touchant." }
  });
  var IDENTITY_STANCES = Object.freeze({
    synthesis: { id: "synthesis", title: "Une mosaïque reconnue", text: "Vous lui racontez chaque donneur et l’aidez à faire de ces fragments une histoire qui est la sienne.", explicit: "Vous posez sa main sur chaque couture en nommant la personne morte de l’autre côté du fil. Il apprend la carte de son corps comme on apprend un cimetière.", effects: { trust: 10, empathy: 4, cognition: 3, stress: 8, attachment: 4, ethics: 3 } },
    heritage: { id: "heritage", title: "Rendre un nom", text: "Vous désignez la donneuse de l’encéphale comme son identité « véritable » et l’orientez vers sa vie passée.", explicit: "Vous lui montrez la photo de la correctrice et répétez son nom. Il le répète, en caressant la cicatrice circulaire de son crâne, puis pleure avec les yeux d’un autre.", effects: { cognition: 5, research: 10, stress: 12, trust: 2, attachment: -3, ethics: -1 } },
    erasure: { id: "erasure", title: "Effacer les fantômes", text: "Vous détruisez les dossiers et conditionnez le sujet à ignorer les souvenirs intrusifs.", explicit: "Les dossiers brûlent. Chaque fois qu’un geste étranger revient, vous claquez des doigts jusqu’à ce qu’il se fige. Les gestes disparaissent ; quelque chose d’autre aussi.", effects: { obedience: 6, cognition: -2, empathy: -3, trust: -7, stress: -6, ethics: -3 } }
  });
  function createIdentityState() {
    return { revealed: [], stance: null, lastDay: -1 };
  }
  function sanitizeIdentity(input, slotIds) {
    const base = createIdentityState();
    if (!input || typeof input !== "object" || Array.isArray(input)) return base;
    const known = new Set(slotIds);
    base.revealed = [...new Set((Array.isArray(input.revealed) ? input.revealed : []).filter((id) => known.has(id)))];
    base.stance = Object.hasOwn(IDENTITY_STANCES, input.stance) ? input.stance : null;
    const lastDay = Number(input.lastDay);
    base.lastDay = Number.isInteger(lastDay) && lastDay >= -1 && lastDay <= 1e4 ? lastDay : -1;
    return base;
  }

  // src/logic.js
  var SUSPICION_DAILY_DECAY = 3;
  var SAVE_KEY = "lazarus-assembly-save-v1";
  var SAVE_BACKUP_KEY = "lazarus-assembly-save-backup-v1";
  var SETTINGS_KEY = "lazarus-assembly-settings-v1";
  var STATE_KEYS = /* @__PURE__ */ new Set(["credits", "research", "suspicion", "power", "ethics"]);
  var NEED_KEYS = /* @__PURE__ */ new Set(["nutrition", "hydration", "tissue", "infection", "stress", "fatigue"]);
  var ATTRIBUTE_KEYS = /* @__PURE__ */ new Set(["strength", "mobility", "cognition", "perception", "obedience", "empathy"]);
  var PERSONALITY_KEYS = /* @__PURE__ */ new Set(["aggression", "curiosity", "attachment", "fear", "trust"]);
  var INVENTORY_KEYS = new Set(Object.keys(INVENTORY_DEFS));
  var UPGRADE_IDS = new Set(UPGRADES.map((upgrade) => upgrade.id));
  var ACTION_IDS = new Set(Object.values(ACTIONS).flat().map((action) => action.id));
  var DAILY_ACTION_EFFECT_MULTIPLIERS = [1, 0.75, 0.5, 0.35, 0.25];
  var GAME_PHASES = /* @__PURE__ */ new Set(["assembly", "surgery", "raising", "ending"]);
  var TAB_IDS = /* @__PURE__ */ new Set(["habitat", "clinic", "training", "city", "workshop", "records"]);
  var RECORD_SECTIONS = /* @__PURE__ */ new Set(["overview", "anatomy", "identity", "journal", "saves", "conclusion"]);
  var MISSION_TIERS = /* @__PURE__ */ new Set(["exceptional", "success", "partial", "failure"]);
  var LOG_TYPES = /* @__PURE__ */ new Set(["info", "system", "major", "action", "event", "milestone", "danger", "day", "mission", "upgrade"]);
  var MILESTONE_IDS = /* @__PURE__ */ new Set(["walk", "word", "empathy", "stable", "bond"]);
  var APPROACH_IDS = new Set(APPROACHES.map((approach) => approach.id));
  var EVENT_IDS = new Set(RANDOM_EVENTS.map((event) => event.id));
  var DIFFICULTY_IDS = new Set(DIFFICULTIES.map((difficulty) => difficulty.id));
  var SIMULATION_SUBSTEP_HOURS = 0.25;
  var MAX_SERIALIZED_SAVE_LENGTH = 2e6;
  var MAX_LOG_ENTRIES = 160;
  var MAX_HISTORY_ENTRIES = 64;
  function clamp(value, min = 0, max = 100) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return min;
    return Math.min(max, Math.max(min, numeric));
  }
  function round(value, digits = 0) {
    const factor = 10 ** digits;
    return Math.round((Number(value) + Number.EPSILON) * factor) / factor;
  }
  function hashString(value = "") {
    let hash = 2166136261;
    const input = String(value);
    for (let index = 0; index < input.length; index += 1) {
      hash ^= input.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }
  function seededRandom(seed) {
    let value = Number.isFinite(Number(seed)) ? Number(seed) >>> 0 : hashString(seed);
    value += 1831565813;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  }
  function stateRandom(state2, salt = "") {
    const counter = Number(state2.rngCounter || 0);
    const number = seededRandom(hashString(`${state2.seed}:${counter}:${salt}`));
    state2.rngCounter = counter + 1;
    return number;
  }
  function clone(value) {
    if (typeof structuredClone === "function") return structuredClone(value);
    return JSON.parse(JSON.stringify(value));
  }
  function donorCode(slotId, index, seed) {
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    const a = letters[Math.floor(seededRandom(hashString(`${seed}:${slotId}:${index}:a`)) * letters.length)];
    const b = letters[Math.floor(seededRandom(hashString(`${seed}:${slotId}:${index}:b`)) * letters.length)];
    const digits = String(100 + Math.floor(seededRandom(hashString(`${seed}:${slotId}:${index}:n`)) * 900));
    return `${a}${b}-${digits}`;
  }
  function fitMarketToBudget(market, budget) {
    const numericBudget = Number(budget);
    if (!Number.isFinite(numericBudget)) return market;
    const maximumCost = Math.max(0, Math.floor(numericBudget));
    const cheapestParts = SLOT_DEFS.map((slot) => (market[slot.id] || []).reduce((cheapest, part) => !cheapest || part.price < cheapest.price ? part : cheapest, null));
    if (cheapestParts.some((part) => !part)) return market;
    const minimumCost = cheapestParts.reduce((total, part) => total + part.price, 0);
    if (minimumCost <= maximumCost) return market;
    const rebateRatio = maximumCost / minimumCost;
    for (const part of cheapestParts) {
      part.price = Math.max(0, Math.floor(part.price * rebateRatio / 5) * 5);
    }
    return market;
  }
  function generatePartMarket(seed = Date.now(), budget = Infinity) {
    const rootSeed = hashString(seed);
    const market = {};
    SLOT_DEFS.forEach((slot, slotIndex) => {
      const blueprints = PART_BLUEPRINTS[slot.id] || [];
      market[slot.id] = blueprints.map((blueprint, index) => {
        const local = hashString(`${rootSeed}:${slot.id}:${index}`);
        const qualityShift = Math.round((seededRandom(local + 11) - 0.5) * 12);
        const integrityShift = Math.round((seededRandom(local + 29) - 0.5) * 14);
        const freshness = clamp(58 + seededRandom(local + 47) * 39, 42, 98);
        const quality = clamp(blueprint.quality + qualityShift, 35, 98);
        const integrity = clamp(blueprint.integrity + integrityShift, 35, 99);
        const priceVariation = 0.86 + seededRandom(local + 71) * 0.3;
        const pick = (list, salt) => list[Math.floor(seededRandom(local + salt) * list.length)];
        const provenanceRoll = seededRandom(local + 97);
        const provenance = provenanceRoll < 0.3 ? "legal" : provenanceRoll < 0.78 ? "grey" : "criminal";
        const donor = { first: pick(DONOR_TABLES.first, 101), age: 18 + Math.floor(seededRandom(local + 103) * 62), job: pick(DONOR_TABLES.jobs, 107), cause: pick(DONOR_TABLES.causes, 109), trait: pick(DONOR_TABLES.traits, 113) };
        const price = Math.max(55, Math.round((blueprint.price * priceVariation + quality * 0.35 + freshness * 0.18) * PROVENANCES[provenance].priceFactor / 5) * 5);
        return {
          ...clone(blueprint),
          id: `${slot.id}-${rootSeed.toString(36)}-${index}`,
          slotId: slot.id,
          donorCode: donorCode(slot.id, index + slotIndex * 10, rootSeed),
          quality: round(quality),
          integrity: round(integrity),
          freshness: round(freshness),
          price,
          provenance,
          donor,
          batch: `NEX/${String(slotIndex + 1).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`
        };
      });
    });
    return fitMarketToBudget(market, budget);
  }
  function defaultSettings() {
    return {
      audio: true,
      ambient: true,
      volume: 0.75,
      reducedMotion: false,
      largeText: false,
      highContrast: false,
      tutorial: true,
      cinematics: true,
      explicit: false
    };
  }
  function normalizedSettings(input = {}) {
    const defaults = defaultSettings();
    const source = input && typeof input === "object" && !Array.isArray(input) ? input : {};
    for (const key3 of ["audio", "ambient", "reducedMotion", "largeText", "highContrast", "tutorial", "cinematics", "explicit"]) {
      if (typeof source[key3] === "boolean") defaults[key3] = source[key3];
    }
    const volume = Number(source.volume);
    if (Number.isFinite(volume)) defaults.volume = round(clamp(volume, 0, 1), 2);
    return defaults;
  }
  function difficultyProfile(stateOrId = "standard") {
    const id = typeof stateOrId === "string" ? stateOrId : stateOrId?.difficulty;
    return DIFFICULTIES.find((difficulty) => difficulty.id === id) || DIFFICULTIES.find((difficulty) => difficulty.id === "standard") || DIFFICULTIES[0];
  }
  function createGameState(options = {}) {
    const seed = String(options.seed || `${Date.now()}-${Math.floor(Math.random() * 1e6)}`);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const settings = normalizedSettings(options.settings);
    const difficulty = difficultyProfile(options.difficulty);
    const startingInventory = {
      nutrients: 4,
      hydrationPacks: 4,
      antiseptic: 3,
      stabilizer: 2,
      sedative: 2,
      scrap: 7,
      wiring: 4,
      memoryMedia: 0,
      ...difficulty.startingInventory || {}
    };
    const upgrades = Object.fromEntries(UPGRADES.map((upgrade) => [upgrade.id, 0]));
    const selectedParts = Object.fromEntries(SLOT_DEFS.map((slot) => [slot.id, null]));
    const state2 = {
      version: GAME_VERSION,
      seed,
      rngCounter: 0,
      createdAt: now,
      updatedAt: now,
      profile: {
        operatorName: String(options.operatorName || "Dr. Moreau").slice(0, 40),
        labName: String(options.labName || "Sous-sol 17").slice(0, 50)
      },
      difficulty: difficulty.id,
      phase: "assembly",
      day: 0,
      hour: 20,
      credits: difficulty.startingCredits,
      marketRefreshCount: 0,
      research: 0,
      suspicion: 6,
      power: 94,
      ethics: 0,
      inventory: Number(options.act) === 2 ? Object.fromEntries(Object.entries(startingInventory).map(([k, v]) => [k, v + (TWIN_RULES.startingBonus[k] || 0)])) : startingInventory,
      upgrades,
      market: generatePartMarket(seed, difficulty.startingCredits),
      selectedParts,
      assemblyCommitted: false,
      surgery: {
        stepIndex: 0,
        passIndex: 0,
        scores: [],
        quality: 0,
        assistanceUsed: false,
        complete: false
      },
      creature: null,
      cooldowns: {},
      missions: [],
      completedMissionIds: [],
      missionHistory: [],
      pendingEvent: null,
      eventsSeen: [],
      eventHistory: [],
      ending: null,
      campaignReady: false,
      dailySummary: null,
      milestones: [],
      identity: createIdentityState(),
      dialogue: createDialogueState(),
      legacy: sanitizeLegacy(options.legacy),
      knowledge: sanitizeKnowledge(options.knowledge),
      touch: { day: -1, done: [] },
      grafts: {},
      excursions: { done: [], active: null },
      archivesFound: [],
      act: [2, 3, 4, 5, 6].includes(Number(options.act)) ? Number(options.act) : 1,
      community: null,
      caisson: Number(options.act) === 5 ? createCaissonState() : null,
      farm: Number(options.act) === 4 ? createFarmState() : null,
      flags: sanitizeFlags(options.flags),
      surface: Number(options.act) === 3 ? createSurfaceState() : null,
      twin: null,
      settings,
      ui: {
        activeTab: "habitat",
        subjectOutfit: "anonyme",
        selectedSlot: "brain",
        selectedMission: null,
        tutorialIndex: 0,
        tutorialOpen: false,
        recordsSection: "overview"
      },
      dailyActionUsage: {
        day: 0,
        counts: {}
      },
      stats: {
        actions: 0,
        effectiveActions: 0,
        compassionateActions: 0,
        coerciveActions: 0,
        successfulMissions: 0,
        failedMissions: 0,
        daysStable: 0,
        maxSuspicion: 6
      },
      log: []
    };
    addLog(state2, "Protocole ouvert. Neuf modules biologiques doivent être sélectionnés.", "system");
    for (const [k, v] of Object.entries(knowledgeEffect(state2, "startInventory") || {})) state2.inventory[k] = (state2.inventory[k] || 0) + v;
    if (knowledgeEffect(state2, "startSuspicion")) state2.suspicion = clamp(state2.suspicion + knowledgeEffect(state2, "startSuspicion"));
    if (state2.legacy.research) state2.research = round(state2.research + state2.legacy.research, 1);
    if (state2.legacy.ethics) state2.ethics = round(state2.ethics + state2.legacy.ethics, 1);
    if (Object.keys(state2.legacy).length) addLog(state2, "Héritage du prologue appliqué : " + summarizeEffects(state2.legacy) + ".", "system");
    return state2;
  }
  function getSelectedPartObjects(state2) {
    return SLOT_DEFS.map((slot) => {
      const selectedId = state2.selectedParts?.[slot.id];
      return (state2.market?.[slot.id] || []).find((part) => part.id === selectedId) || null;
    }).filter(Boolean);
  }
  function selectedCost(state2) {
    return getSelectedPartObjects(state2).reduce((total, part) => total + Number(part.price || 0), 0);
  }
  function assemblyComplete(state2) {
    return SLOT_DEFS.every((slot) => Boolean(state2.selectedParts?.[slot.id]));
  }
  function autoSelectBalanced(state2) {
    const budget = Math.max(0, Number(state2.credits || 0));
    const selections = {};
    let total = 0;
    for (const slot of SLOT_DEFS) {
      const options = [...state2.market?.[slot.id] || []].sort((a, b) => a.price - b.price);
      const cheapest = options[0];
      if (!cheapest) continue;
      selections[slot.id] = cheapest.id;
      total += cheapest.price;
    }
    const candidates = [];
    for (const slot of SLOT_DEFS) {
      const options = state2.market?.[slot.id] || [];
      const current = options.find((part) => part.id === selections[slot.id]);
      for (const option of options) {
        if (!current || option.id === current.id || option.price <= current.price) continue;
        const currentScore = current.quality * 0.43 + current.integrity * 0.35 + current.freshness * 0.22;
        const optionScore = option.quality * 0.43 + option.integrity * 0.35 + option.freshness * 0.22;
        const gain = optionScore - currentScore;
        const extra = option.price - current.price;
        if (gain > 0 && extra > 0) candidates.push({ slotId: slot.id, option, gain, extra, ratio: gain / extra });
      }
    }
    candidates.sort((a, b) => b.ratio - a.ratio || b.gain - a.gain);
    for (const candidate of candidates) {
      const options = state2.market[candidate.slotId] || [];
      const current = options.find((part) => part.id === selections[candidate.slotId]);
      if (!current) continue;
      const actualExtra = candidate.option.price - current.price;
      if (actualExtra <= 0 || total + actualExtra > budget) continue;
      selections[candidate.slotId] = candidate.option.id;
      total += actualExtra;
    }
    state2.selectedParts = { ...state2.selectedParts, ...selections };
    state2.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    return { selections: clone(selections), cost: total, compatibility: calculateCompatibility(getSelectedPartObjects(state2)) };
  }
  function calculateCompatibility(parts = []) {
    const valid = parts.filter(Boolean);
    if (!valid.length) return 0;
    const avg2 = (key3) => valid.reduce((sum, part) => sum + Number(part[key3] || 0), 0) / valid.length;
    const qualityBase = avg2("quality") * 0.39 + avg2("integrity") * 0.35 + avg2("freshness") * 0.18;
    const profileCounts = valid.reduce((map, part) => {
      map[part.profile] = (map[part.profile] || 0) + 1;
      return map;
    }, {});
    const dominantProfile = Math.max(...Object.values(profileCounts));
    const coherence = dominantProfile / valid.length * 8;
    const bySlot = Object.fromEntries(valid.map((part) => [part.slotId, part]));
    const limbPairs = [["leftArm", "rightArm"], ["leftLeg", "rightLeg"]];
    let asymmetryPenalty = 0;
    for (const [left, right] of limbPairs) {
      if (!bySlot[left] || !bySlot[right]) continue;
      asymmetryPenalty += Math.abs(bySlot[left].quality - bySlot[right].quality) * 0.08;
      asymmetryPenalty += Math.abs(bySlot[left].integrity - bySlot[right].integrity) * 0.06;
      if (bySlot[left].profile !== bySlot[right].profile) asymmetryPenalty += 1.5;
    }
    const missingPenalty = Math.max(0, SLOT_DEFS.length - valid.length) * 7;
    return round(clamp(qualityBase + coherence - asymmetryPenalty - missingPenalty, 0, 100), 1);
  }
  function aggregatePartMods(parts = []) {
    const mods = {};
    for (const part of parts.filter(Boolean)) {
      for (const [key3, value] of Object.entries(part.mods || {})) {
        mods[key3] = (mods[key3] || 0) + Number(value || 0);
      }
    }
    return mods;
  }
  function canCommitAssembly(state2) {
    if (state2.phase !== "assembly") return { available: false, reason: "L’assemblage n’est plus modifiable." };
    if (!assemblyComplete(state2)) return { available: false, reason: "Les neuf modules doivent être sélectionnés." };
    const cost = selectedCost(state2);
    if (cost > state2.credits) return { available: false, reason: `Budget insuffisant : ${cost - state2.credits} crédits manquants.` };
    return { available: true, reason: "", cost, compatibility: calculateCompatibility(getSelectedPartObjects(state2)) };
  }
  function commitAssembly(state2) {
    const availability = canCommitAssembly(state2);
    if (!availability.available) return { ok: false, ...availability };
    state2.credits -= availability.cost;
    state2.assemblyCommitted = true;
    state2.phase = "surgery";
    state2.surgery = {
      stepIndex: 0,
      passIndex: 0,
      scores: [],
      quality: 0,
      assistanceUsed: false,
      complete: false
    };
    const provenanceFx = getSelectedPartObjects(state2).reduce((acc, part) => {
      const pv = PROVENANCES[part.provenance];
      if (pv) {
        acc.ethics += pv.ethics;
        acc.suspicion += pv.suspicion;
      }
      return acc;
    }, { ethics: 0, suspicion: 0 });
    if (provenanceFx.ethics || provenanceFx.suspicion) applyEffects(state2, { ethics: round(provenanceFx.ethics, 1), suspicion: round(provenanceFx.suspicion, 1) });
    addLog(state2, `Assemblage engagé : compatibilité projetée ${round(availability.compatibility)} %.`, "major");
    return { ok: true, cost: availability.cost, compatibility: availability.compatibility };
  }
  function surgeryTotalPasses() {
    return 12;
  }
  function recordSurgeryPass(state2, score, assisted = false) {
    if (state2.phase !== "surgery" || state2.surgery.complete) {
      return { ok: false, reason: "Le protocole chirurgical est déjà terminé." };
    }
    if (assisted && difficultyProfile(state2).noAssist) return { ok: false, reason: "Difficulté Autopsie : aucune assistance." };
    const finalScore = round(clamp(assisted ? Math.min(Number(score), 74) : score, 0, 100), 1);
    state2.surgery.scores.push(finalScore);
    state2.surgery.assistanceUsed ||= Boolean(assisted);
    state2.surgery.passIndex += 1;
    const passDistribution = [2, 2, 3, 2, 3];
    if (state2.surgery.passIndex >= passDistribution[state2.surgery.stepIndex]) {
      state2.surgery.stepIndex += 1;
      state2.surgery.passIndex = 0;
    }
    const mean = state2.surgery.scores.reduce((sum, value) => sum + value, 0) / state2.surgery.scores.length;
    const compatibility = calculateCompatibility(getSelectedPartObjects(state2));
    state2.surgery.quality = round(clamp(mean * 0.58 + compatibility * 0.42), 1);
    if (state2.surgery.scores.length >= surgeryTotalPasses()) {
      state2.surgery.complete = true;
      state2.surgery.stepIndex = 5;
      state2.surgery.passIndex = 0;
      addLog(state2, `Réanimation prête. Qualité opératoire ${round(state2.surgery.quality)} %.`, "major");
    }
    return {
      ok: true,
      score: finalScore,
      complete: state2.surgery.complete,
      quality: state2.surgery.quality,
      completedPasses: state2.surgery.scores.length,
      totalPasses: surgeryTotalPasses()
    };
  }
  function createCreature(parts, compatibility, surgeryQuality, name = "Lazarus") {
    const mods = aggregatePartMods(parts);
    const base = (key3, fallback) => Number(fallback) + Number(mods[key3] || 0);
    const qualityFactor = (Number(compatibility) + Number(surgeryQuality)) / 2;
    return {
      id: `subject-${hashString(`${name}:${compatibility}:${surgeryQuality}`).toString(36)}`,
      name: String(name || "Lazarus").trim().slice(0, 28) || "Lazarus",
      bornAt: (/* @__PURE__ */ new Date()).toISOString(),
      compatibility: round(compatibility, 1),
      surgeryQuality: round(surgeryQuality, 1),
      parts: clone(parts),
      needs: {
        nutrition: clamp(base("nutrition", 72)),
        hydration: clamp(base("hydration", 75)),
        tissue: clamp(base("tissue", 38 + qualityFactor * 0.48)),
        infection: clamp(base("infection", 31 - qualityFactor * 0.19)),
        stress: clamp(base("stress", 48 - surgeryQuality * 0.22)),
        fatigue: clamp(base("fatigue", 22))
      },
      attributes: {
        strength: clamp(base("strength", 18 + qualityFactor * 0.11)),
        mobility: clamp(base("mobility", 14 + surgeryQuality * 0.12)),
        cognition: clamp(base("cognition", 12 + compatibility * 0.1)),
        perception: clamp(base("perception", 16 + compatibility * 0.08)),
        obedience: clamp(base("obedience", 20)),
        empathy: clamp(base("empathy", 10 + compatibility * 0.05))
      },
      personality: {
        aggression: clamp(base("aggression", 24 + (100 - compatibility) * 0.08)),
        curiosity: clamp(base("curiosity", 31)),
        attachment: clamp(base("attachment", 16)),
        fear: clamp(base("fear", 42 - surgeryQuality * 0.08)),
        trust: clamp(base("trust", 18 + surgeryQuality * 0.08))
      },
      metabolism: {
        nutritionDrain: clamp(2.15 + Number(mods.nutritionDrain || 0), 0.8, 5),
        hydrationDrain: clamp(2.45 + Number(mods.hydrationDrain || 0), 0.9, 5.5)
      },
      status: "Éveil récent"
    };
  }
  function finalizeSurgery(state2, creatureName, twinName) {
    if (state2.phase !== "surgery") return { ok: false, reason: "Aucune réanimation en cours." };
    if (!state2.surgery.complete) return { ok: false, reason: "Toutes les calibrations doivent être terminées." };
    const parts = getSelectedPartObjects(state2);
    const compatibility = clamp(calculateCompatibility(parts) + (knowledgeEffect(state2, "compatibility") || 0));
    const quality = clamp((state2.surgery.quality || compatibility) + (knowledgeEffect(state2, "surgeryQuality") || 0));
    state2.creature = createCreature(parts, compatibility, quality, creatureName);
    const knowFx = {};
    for (const key3 of ["trust", "empathy"]) if (knowledgeEffect(state2, key3)) knowFx[key3] = knowledgeEffect(state2, key3);
    if (Object.keys(knowFx).length) applyEffects(state2, knowFx);
    if (state2.act === 6) {
      state2.creature.genBorn = state2.day;
      state2.creature.maxTissue = 100;
      state2.community = createCommunity(state2);
      state2.credits = round(state2.credits + GEN_RULES.startingCredits, 1);
      addLog(state2, "Générations : la saison 1 commence. Le registre de la communauté est ouvert.", "major");
    }
    if (state2.act === 5) {
      state2.credits = round(state2.credits + CAISSON_RULES.awakeningGrant, 1);
      addLog(state2, "Le moniteur du Caisson affiche une nouvelle ligne : SUJET RÉPARÉ — JOUR 1.", "system");
    }
    if (state2.act === 4) {
      state2.credits = round(state2.credits + FARM_RULES.awakeningGrant, 1);
      addLog(state2, "Delorme encaisse le loyer de l’hiver. Il vous reste " + Math.round(state2.credits) + " crédits.", "system");
    }
    if (state2.act === 3) {
      state2.credits = round(state2.credits + MORGUE_RULES.awakeningGrant, 1);
      addLog(state2, "Le Dr Sorel ne vous a pas encore remarqué. ORPHÉE verse " + MORGUE_RULES.awakeningGrant + " crédits pour « frais de service ».", "system");
    }
    if (state2.act === 2) {
      state2.twin = createTwin(state2, quality, twinName);
      state2.credits = round(state2.credits + TWIN_RULES.awakeningGrant, 1);
      addLog(state2, "ORPHÉE verse une avance de " + TWIN_RULES.awakeningGrant + " crédits pour l’entretien du second sujet.", "system");
    }
    state2.phase = "raising";
    state2.day = 1;
    state2.hour = 6;
    state2.dailyActionUsage = { day: state2.day, counts: {} };
    state2.missions = generateDailyMissions(state2);
    state2.dailySummary = buildDailySummary(state2, "Premier réveil");
    state2.ui.tutorialOpen = Boolean(state2.settings.tutorial);
    state2.ui.tutorialIndex = 0;
    const bornEffects = {};
    for (const key3 of ["trust", "empathy"]) if (state2.legacy?.[key3]) bornEffects[key3] = state2.legacy[key3];
    if (Object.keys(bornEffects).length) applyEffects(state2, bornEffects);
    addLog(state2, `${state2.creature.name} ouvre les yeux. Le jour 1 commence.`, "major");
    checkMilestones(state2);
    return { ok: true, creature: state2.creature };
  }
  function getStatValue(state2, key3) {
    if (typeof key3 === "string" && key3.startsWith("other:")) return withOther(state2, () => getStatValue(state2, key3.slice(6)), 0);
    if (TWIN_KEYS.has(key3)) return Number(state2.twin?.[key3] || 0);
    if (STATE_KEYS.has(key3)) return Number(state2[key3] || 0);
    if (INVENTORY_KEYS.has(key3)) return Number(state2.inventory?.[key3] || 0);
    if (NEED_KEYS.has(key3)) return Number(state2.creature?.needs?.[key3] || 0);
    if (ATTRIBUTE_KEYS.has(key3)) return Number(state2.creature?.attributes?.[key3] || 0);
    if (PERSONALITY_KEYS.has(key3)) return Number(state2.creature?.personality?.[key3] || 0);
    return 0;
  }
  function setStatValue(state2, key3, value) {
    if (typeof key3 === "string" && key3.startsWith("other:")) {
      withOther(state2, () => setStatValue(state2, key3.slice(6), value));
      return;
    }
    if (TWIN_KEYS.has(key3)) {
      if (state2.twin) state2.twin[key3] = round(clamp(value), 1);
      return;
    }
    if (STATE_KEYS.has(key3)) {
      if (key3 === "suspicion" || key3 === "power") state2[key3] = clamp(value);
      else state2[key3] = round(Math.max(key3 === "ethics" ? -100 : 0, value), 1);
      return;
    }
    if (INVENTORY_KEYS.has(key3)) {
      const max = INVENTORY_DEFS[key3]?.max ?? 999;
      state2.inventory[key3] = round(clamp(value, 0, max), 1);
      return;
    }
    if (!state2.creature) return;
    if (NEED_KEYS.has(key3)) state2.creature.needs[key3] = round(clamp(value), 1);
    else if (ATTRIBUTE_KEYS.has(key3)) state2.creature.attributes[key3] = round(clamp(value), 1);
    else if (PERSONALITY_KEYS.has(key3)) state2.creature.personality[key3] = round(clamp(value), 1);
  }
  function applyEffects(state2, effects = {}, multiplier = 1) {
    const applied = {};
    for (const [key3, raw] of Object.entries(effects || {})) {
      const delta = Number(raw || 0) * Number(multiplier || 1);
      const before = getStatValue(state2, key3);
      setStatValue(state2, key3, before + delta);
      const after = getStatValue(state2, key3);
      applied[key3] = round(after - before, 1);
    }
    state2.stats.maxSuspicion = Math.max(state2.stats.maxSuspicion || 0, state2.suspicion || 0);
    return applied;
  }
  function canAfford(state2, costs = {}) {
    return Object.entries(costs || {}).every(([key3, amount]) => getStatValue(state2, key3) >= Number(amount || 0));
  }
  function costReason(state2, costs = {}) {
    const missing = Object.entries(costs || {}).filter(([key3, amount]) => getStatValue(state2, key3) < Number(amount || 0)).map(([key3, amount]) => `${humanizeStat(key3)} : ${round(amount - getStatValue(state2, key3), 1)} manquant`);
    return missing.join(" · ");
  }
  function payCosts(state2, costs = {}) {
    if (!canAfford(state2, costs)) return false;
    for (const [key3, amount] of Object.entries(costs || {})) {
      setStatValue(state2, key3, getStatValue(state2, key3) - Number(amount || 0));
    }
    return true;
  }
  function getActionById(actionId) {
    for (const actions2 of Object.values(ACTIONS)) {
      const found = actions2.find((action) => action.id === actionId);
      if (found) return found;
    }
    return null;
  }
  function ensureDailyActionUsage(state2) {
    const day = Math.max(0, Math.floor(Number(state2.day || 0)));
    const usage = state2.dailyActionUsage;
    if (!usage || Number(usage.day) !== day || !usage.counts || typeof usage.counts !== "object" || Array.isArray(usage.counts)) {
      state2.dailyActionUsage = { day, counts: {} };
    }
    return state2.dailyActionUsage;
  }
  function dailyActionEffectMultiplier(dailyUses) {
    const index = Math.min(
      DAILY_ACTION_EFFECT_MULTIPLIERS.length - 1,
      Math.max(0, Math.floor(Number(dailyUses || 0)))
    );
    return DAILY_ACTION_EFFECT_MULTIPLIERS[index];
  }
  function actionRepetitionInfo(state2, actionOrId) {
    const action = typeof actionOrId === "string" ? getActionById(actionOrId) : actionOrId;
    const usage = ensureDailyActionUsage(state2);
    const dailyUses = action ? Math.max(0, Math.floor(Number(usage.counts[action.id] || 0))) : 0;
    const multiplier = dailyActionEffectMultiplier(dailyUses);
    return {
      actionId: action?.id || null,
      day: usage.day,
      dailyUses,
      useNumber: dailyUses + 1,
      multiplier,
      reduced: multiplier < 1,
      nextMultiplier: dailyActionEffectMultiplier(dailyUses + 1)
    };
  }
  function actionAvailability(state2, actionOrId) {
    const action = typeof actionOrId === "string" ? getActionById(actionOrId) : actionOrId;
    if (!action) return { available: false, reason: "Action inconnue." };
    if (state2.phase !== "raising" || !state2.creature) return { available: false, reason: "Le sujet n’est pas encore éveillé." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (state2.campaignReady) return { available: false, reason: "Le protocole attend votre décision finale." };
    if (!canAfford(state2, action.costs)) return { available: false, reason: costReason(state2, action.costs) };
    if (action.requiresUpgrade && !state2.upgrades?.[action.requiresUpgrade]) {
      const upgrade = UPGRADES.find((item) => item.id === action.requiresUpgrade);
      return { available: false, reason: `Requiert : ${upgrade?.title || action.requiresUpgrade}.` };
    }
    for (const [key3, value] of Object.entries(action.min || {})) {
      if (getStatValue(state2, key3) < Number(value)) return { available: false, reason: `${humanizeStat(key3)} doit atteindre ${value}.` };
    }
    const readyAt = Number(state2.cooldowns?.[action.id] || 0);
    if (readyAt > absoluteHour(state2)) {
      return { available: false, reason: `Disponible dans ${formatDuration(readyAt - absoluteHour(state2))}.` };
    }
    return { available: true, reason: "", repetition: actionRepetitionInfo(state2, action) };
  }
  function actionEffectUpgradeMultiplier(state2, action, key3, value) {
    let multiplier = 1;
    const tutorLevel = state2.upgrades?.neuralTutor || 0;
    if (tutorLevel && Number(value) > 0 && ["light", "symbols", "gesture", "emotion"].includes(action.id) && ["cognition", "perception", "empathy"].includes(key3)) multiplier += tutorLevel * 0.13;
    const filterLevel = state2.upgrades?.filterPump || 0;
    if (filterLevel && ["clean", "stabilize"].includes(action.id) && (key3 === "tissue" && Number(value) > 0 || key3 === "infection" && Number(value) < 0)) multiplier += filterLevel * 0.12;
    return multiplier;
  }
  function applyActionEffects(state2, action, repetitionMultiplier) {
    const applied = {};
    let strongestMultiplier = repetitionMultiplier;
    for (const [key3, amount] of Object.entries(action.effects || {})) {
      const effectMultiplier = repetitionMultiplier * actionEffectUpgradeMultiplier(state2, action, key3, amount);
      strongestMultiplier = Math.max(strongestMultiplier, effectMultiplier);
      const before = getStatValue(state2, key3);
      setStatValue(state2, key3, before + Number(amount || 0) * effectMultiplier);
      applied[key3] = round(getStatValue(state2, key3) - before, 1);
    }
    state2.stats.maxSuspicion = Math.max(state2.stats.maxSuspicion, state2.suspicion);
    return { applied, strongestMultiplier: round(strongestMultiplier, 3) };
  }
  function performAction(state2, actionId) {
    const action = getActionById(actionId);
    const availability = actionAvailability(state2, action);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const repetition = availability.repetition || actionRepetitionInfo(state2, action);
    payCosts(state2, action.costs);
    const actionEffects = applyActionEffects(state2, action, repetition.multiplier);
    const effects = actionEffects.applied;
    const effectMultiplier = actionEffects.strongestMultiplier;
    const usage = ensureDailyActionUsage(state2);
    usage.counts[action.id] = repetition.dailyUses + 1;
    if (action.cooldown) state2.cooldowns[action.id] = absoluteHour(state2) + Number(action.cooldown);
    state2.stats.actions += 1;
    state2.stats.effectiveActions = round(Number(state2.stats.effectiveActions || 0) + repetition.multiplier, 2);
    if ((action.tags || []).includes("relation") || (action.effects?.ethics || 0) > 0) state2.stats.compassionateActions += 1;
    if ((action.tags || []).includes("contrôle") || (action.effects?.ethics || 0) < 0) state2.stats.coerciveActions += 1;
    addLog(state2, `${action.title} — ${summarizeEffects(effects) || "aucun changement notable"}.`, "action");
    if (twinAlive(state2)) applyTwinImitation(state2, effects);
    const timeResult = advanceTime(state2, Number(action.time || 0));
    checkMilestones(state2);
    return { ok: true, action, effects, effectMultiplier, repetition, ...timeResult };
  }
  function decayCreature(state2, hours, options = {}) {
    if (!state2.creature || hours <= 0) return;
    const creature = state2.creature;
    const decayScale = difficultyProfile(state2).decayMultiplier * (knowledgeEffect(state2, "decay") || 1);
    const scaledHours = hours * decayScale;
    const coldReduction = 1 - (state2.upgrades?.coldUnit || 0) * 0.12;
    const filterReduction = 1 - (state2.upgrades?.filterPump || 0) * 0.14;
    const lowNutrition = Math.max(0, 35 - creature.needs.nutrition) / 35;
    const lowHydration = Math.max(0, 35 - creature.needs.hydration) / 35;
    creature.needs.nutrition = clamp(creature.needs.nutrition - creature.metabolism.nutritionDrain * scaledHours);
    creature.needs.hydration = clamp(creature.needs.hydration - creature.metabolism.hydrationDrain * scaledHours);
    creature.needs.fatigue = clamp(creature.needs.fatigue + scaledHours * 2.1);
    creature.needs.infection = clamp(creature.needs.infection + scaledHours * (0.17 + lowNutrition * 0.52 + lowHydration * 0.68) * filterReduction);
    creature.needs.tissue = clamp(creature.needs.tissue - scaledHours * (0.12 + lowNutrition * 0.75 + lowHydration * 0.85 + creature.needs.infection / 450) * coldReduction);
    const ambientStress = (creature.needs.nutrition < 20 ? 0.9 : 0) + (creature.needs.hydration < 20 ? 1.1 : 0) + (creature.needs.tissue < 35 ? 0.65 : 0) + (creature.needs.fatigue > 80 ? 0.4 : 0);
    const audioCalm = state2.upgrades?.audioRig ? 0.08 : 0;
    creature.needs.stress = clamp(creature.needs.stress + scaledHours * (ambientStress - audioCalm));
    if (!options.skipLab) state2.power = clamp(state2.power - scaledHours * (0.34 + (state2.upgrades?.coldUnit || 0) * 0.07));
  }
  function advanceTime(state2, hours = 0) {
    let remaining = Math.max(0, Number(hours || 0));
    const daysProcessed = [];
    while (remaining > 0 && state2.phase === "raising") {
      const untilMidnight = Math.max(1e-3, 24 - state2.hour);
      const chunk = Math.min(remaining, untilMidnight, SIMULATION_SUBSTEP_HOURS);
      decayCreature(state2, chunk);
      if (state2.community) for (const member of state2.community.members) withCreature(state2, member, () => decayCreature(state2, chunk, { skipLab: true }));
      if (twinAlive(state2)) withOther(state2, () => decayCreature(state2, chunk, { skipLab: true }));
      state2.hour = round(state2.hour + chunk, 2);
      remaining = round(remaining - chunk, 3);
      if (state2.hour >= 23.999) {
        state2.hour = 0;
        state2.day += 1;
        processNewDay(state2);
        daysProcessed.push(state2.day);
      }
      const failure = evaluateFailure(state2);
      if (failure) break;
    }
    state2.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    return { daysProcessed, ending: state2.ending };
  }
  function processNewDay(state2) {
    if (!state2.creature || state2.phase !== "raising") return state2;
    const generatorLevel = state2.upgrades?.generator || 0;
    const maskingLevel = state2.upgrades?.cameraBlind || 0;
    const isolationLevel = state2.upgrades?.soundproofing || 0;
    state2.dailyActionUsage = { day: state2.day, counts: {} };
    state2.power = clamp(state2.power + 9 + generatorLevel * 12);
    state2.suspicion = clamp(state2.suspicion - SUSPICION_DAILY_DECAY - maskingLevel * 2.2 - isolationLevel * 0.6);
    state2.creature.needs.fatigue = clamp(state2.creature.needs.fatigue - 13);
    if (knowledgeEffect(state2, "dailySuspicion")) state2.suspicion = clamp(state2.suspicion + knowledgeEffect(state2, "dailySuspicion"));
    state2.creature.needs.stress = clamp(state2.creature.needs.stress - (state2.upgrades?.audioRig ? 3 : 1));
    state2.missions = generateDailyMissions(state2);
    if (twinAlive(state2)) processTwinDay(state2);
    if (state2.caisson) {
      state2.caisson.negotiated = false;
      applyEffects(state2, { suspicion: CAISSON_RULES.hermesDailyPressure * difficultyProfile(state2).suspicionMultiplier });
    }
    if (state2.farm) {
      state2.farm.visited = {};
      state2.farm.wood = false;
      applyEffects(state2, { power: -FARM_RULES.winterPowerDrain, suspicion: FARM_RULES.dailySuspicion * difficultyProfile(state2).suspicionMultiplier });
      if (state2.power <= 0) {
        applyEffects(state2, { tissue: -10, stress: 8, infection: 4 });
        addLog(state2, "Plus d’énergie : le froid gagne la grange et les tissus souffrent.", "danger");
      }
    }
    if (state2.surface) {
      state2.surface.alert = clamp(state2.surface.alert - MORGUE_RULES.alertDailyDecay);
      state2.surface.visited = {};
      applyEffects(state2, { suspicion: MORGUE_RULES.dailySuspicion * difficultyProfile(state2).suspicionMultiplier });
    }
    state2.dailySummary = buildDailySummary(state2, `Début du jour ${state2.day}`);
    const stable = state2.creature.needs.tissue >= 45 && state2.creature.needs.infection <= 45 && state2.creature.needs.stress <= 70;
    if (stable) state2.stats.daysStable += 1;
    if (state2.community) processCommunityDay(state2);
    if (state2.day >= CAMPAIGN_DAYS && state2.act !== 6) {
      state2.campaignReady = true;
      state2.pendingEvent = null;
      addLog(state2, "Le quatorzième jour est atteint. Le protocole exige une conclusion.", "major");
    } else {
      const event = chooseDailyEvent(state2);
      if (event) state2.pendingEvent = event;
      addLog(state2, `Jour ${state2.day}. De nouvelles possibilités apparaissent à l’extérieur.`, "day");
    }
    checkMilestones(state2);
    return state2;
  }
  function generateDailyMissions(state2) {
    const previousIds = new Set((state2.missions || []).map((mission) => mission.id));
    const unseenSinceYesterday = MISSION_TEMPLATES.filter((mission) => !previousIds.has(mission.id));
    const pool = [...unseenSinceYesterday.length >= 3 ? unseenSinceYesterday : MISSION_TEMPLATES];
    const missions = [];
    const count = Math.min(3, pool.length);
    for (let index = 0; index < count; index += 1) {
      const pick = Math.floor(stateRandom(state2, `mission:${state2.day}:${index}`) * pool.length);
      const template = pool.splice(pick, 1)[0];
      const dayPressure = Math.max(0, state2.day - 1) * 0.9;
      const riskShift = Math.round((stateRandom(state2, `mission-risk:${index}`) - 0.5) * 8 + dayPressure);
      missions.push({
        ...clone(template),
        uid: `${state2.day}-${template.id}-${index}`,
        risk: clamp(template.risk + riskShift, 8, 78),
        completed: false,
        result: null
      });
    }
    return missions;
  }
  function missionAvailability(state2, missionOrId, approachOrId = "careful") {
    const mission = typeof missionOrId === "string" ? state2.missions.find((item) => item.uid === missionOrId || item.id === missionOrId) : missionOrId;
    const approach = typeof approachOrId === "string" ? APPROACHES.find((item) => item.id === approachOrId) : approachOrId;
    if (!mission) return { available: false, reason: "Mission introuvable." };
    if (state2.act === 3) return { available: false, reason: "À l’acte III, l’hôpital est votre seul terrain : utilisez le plan de nuit." };
    if (state2.act === 4) return { available: false, reason: "À l’acte IV, il n’y a plus de ville : utilisez les sources autour de la ferme." };
    if (!approach) return { available: false, reason: "Approche inconnue." };
    if (state2.phase !== "raising") return { available: false, reason: "Aucune sortie n’est possible maintenant." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (state2.campaignReady) return { available: false, reason: "Le protocole attend sa conclusion." };
    if (mission.completed) return { available: false, reason: "Cette sortie a déjà été effectuée." };
    if (!approach.operatorOnly && !state2.creature) return { available: false, reason: "Le sujet n’est pas disponible." };
    if (!approach.operatorOnly && state2.creature.needs.tissue < 18) return { available: false, reason: "Intégrité tissulaire trop faible." };
    if (!approach.operatorOnly && state2.creature.needs.fatigue > 90) return { available: false, reason: "Le sujet est trop épuisé." };
    return { available: true, reason: "" };
  }
  function missionSkillScore(state2, mission, approach) {
    if (approach.operatorOnly) return 38 + state2.research * 0.08;
    const creature = state2.creature;
    const skills = mission.skills || [];
    const disciplined = creature.attributes.obedience >= creature.personality.trust + 15;
    const values = skills.map((key3) => disciplined ? Math.max(getStatValue(state2, key3), creature.attributes.obedience * 0.75) : getStatValue(state2, key3));
    const average = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 30;
    const biasBonus = (approach.skillBias || []).reduce((sum, key3) => {
      if (!skills.includes(key3)) return sum;
      return sum + getStatValue(state2, key3) * 0.08;
    }, 0);
    const condition = creature.needs.tissue * 0.08 + creature.needs.nutrition * 0.035 + creature.needs.hydration * 0.035;
    const conditioned = creature.attributes.obedience >= creature.personality.trust + 15;
    const emotional = conditioned ? creature.attributes.obedience * 0.075 - creature.needs.stress * 0.035 : creature.personality.trust * 0.04 + creature.attributes.obedience * 0.03 - creature.needs.stress * 0.055;
    return average + biasBonus + condition + emotional;
  }
  function missionAdjustedRisk(state2, mission, approach) {
    return Number(mission.risk || 0) + Number(approach.riskMod || 0) + Number(difficultyProfile(state2).missionRisk || 0);
  }
  function missionForecast(state2, missionOrId, approachOrId = "careful") {
    const mission = typeof missionOrId === "string" ? state2.missions.find((item) => item.uid === missionOrId || item.id === missionOrId) : missionOrId;
    const approach = typeof approachOrId === "string" ? APPROACHES.find((item) => item.id === approachOrId) : approachOrId;
    if (!mission || !approach || !state2.creature) return null;
    const risk = missionAdjustedRisk(state2, mission, approach);
    const expectedScore = missionSkillScore(state2, mission, approach) - risk * 0.58 + 27;
    const successChance = round(clamp((expectedScore + 19 - 57) / 38 * 100), 0);
    const viableChance = round(clamp((expectedScore + 19 - 39) / 38 * 100), 0);
    const outlook = viableChance >= 70 ? { id: "favorable", label: "Favorable" } : viableChance >= 40 ? { id: "uncertain", label: "Incertain" } : { id: "difficult", label: "Difficile" };
    return {
      ...outlook,
      viableChance,
      successChance,
      expectedScore: round(expectedScore, 1),
      risk: round(risk, 1),
      scoreRange: [round(expectedScore - 19, 1), round(expectedScore + 19, 1)]
    };
  }
  function rollReward(state2, range, salt) {
    if (!Array.isArray(range)) return Number(range || 0);
    const [min, max] = range;
    return Math.round(Number(min) + stateRandom(state2, salt) * (Number(max) - Number(min)));
  }
  function resolveMission(state2, missionId, approachId = "careful") {
    const mission = state2.missions.find((item) => item.uid === missionId || item.id === missionId);
    const approach = APPROACHES.find((item) => item.id === approachId);
    const availability = missionAvailability(state2, mission, approach);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const skill = missionSkillScore(state2, mission, approach);
    const risk = missionAdjustedRisk(state2, mission, approach);
    const randomSwing = (stateRandom(state2, `mission-roll:${mission.uid}:${approach.id}`) - 0.5) * 38;
    const score = skill - risk * 0.58 + randomSwing + 27;
    let tier = "failure";
    if (score >= 78) tier = "exceptional";
    else if (score >= 57) tier = "success";
    else if (score >= 39) tier = "partial";
    const tierMultiplier = { exceptional: 1.28, success: 1, partial: 0.55, failure: 0.12 }[tier];
    const scoutBonus = state2.community && !approach.operatorOnly && state2.community.roles[state2.creature.id] === "scout" ? 1.2 : 1;
    const rewardMultiplier = scoutBonus * tierMultiplier * Number(approach.rewardMod || 1) * (twinAlive(state2) && !approach.operatorOnly ? TWIN_RULES.rewardMultiplier : 1);
    const rewards = {};
    for (const [key3, range] of Object.entries(mission.rewards || {})) {
      const rolled = rollReward(state2, range, `reward:${mission.uid}:${key3}`);
      const amount = Math.max(0, Math.round(rolled * rewardMultiplier));
      if (amount) rewards[key3] = amount;
    }
    applyEffects(state2, rewards);
    const isolation = 1 - (state2.upgrades?.soundproofing || 0) * 0.15;
    const masking = 1 - (state2.upgrades?.cameraBlind || 0) * 0.16;
    const tierSuspicion = tier === "failure" ? state2.upgrades?.gpsCollar ? 1.2 : 1.55 : tier === "partial" ? 1.15 : tier === "exceptional" ? 0.72 : 1;
    const suspicionGain = (knowledgeEffect(state2, "missionSuspicion") || 1) * Number(mission.suspicion || 0) * Number(approach.suspicionMod || 1) * tierSuspicion * isolation * masking * difficultyProfile(state2).suspicionMultiplier;
    applyEffects(state2, { suspicion: suspicionGain });
    if (tier !== "failure" && stateRandom(state2, "archive-drop:" + state2.day) < 0.1) findArchive(state2);
    if (!approach.operatorOnly) {
      const harm = tier === "failure" ? { tissue: -12, infection: 5 } : tier === "partial" ? { tissue: -4, infection: 2 } : tier === "exceptional" ? { trust: 4, stress: -2 } : { trust: 2 };
      applyEffects(state2, { stress: approach.stress || 0, fatigue: Number(mission.time || 0) * 4, aggression: approach.aggression || 0, ...harm });
    }
    mission.completed = true;
    mission.result = { tier, score: round(score, 1), rewards: clone(rewards), approachId };
    state2.completedMissionIds.push(mission.uid);
    state2.missionHistory.unshift({
      day: state2.day,
      hour: state2.hour,
      missionId: mission.id,
      uid: mission.uid,
      title: mission.title,
      approachId,
      tier,
      rewards: clone(rewards),
      score: round(score, 1)
    });
    if (tier === "failure") state2.stats.failedMissions += 1;
    else state2.stats.successfulMissions += 1;
    addLog(state2, `${mission.title} : ${humanizeStat(tier)}. ${summarizeRewards(rewards) || "Récupération minimale"}.`, tier === "failure" ? "danger" : "mission");
    const timeResult = advanceTime(state2, Number(mission.time || 0));
    checkMilestones(state2);
    return { ok: true, mission, approach, tier, score: round(score, 1), rewards, suspicionGain: round(suspicionGain, 1), ...timeResult };
  }
  function upgradeAvailability(state2, upgradeOrId) {
    const upgrade = typeof upgradeOrId === "string" ? UPGRADES.find((item) => item.id === upgradeOrId) : upgradeOrId;
    if (!upgrade) return { available: false, reason: "Amélioration inconnue." };
    const level = Number(state2.upgrades?.[upgrade.id] || 0);
    if (level >= upgrade.levelMax) return { available: false, reason: "Niveau maximal atteint.", level, cost: null };
    const cost = upgrade.costs[level];
    if (!canAfford(state2, cost)) return { available: false, reason: costReason(state2, cost), level, cost };
    return { available: true, reason: "", level, cost };
  }
  function buyUpgrade(state2, upgradeId) {
    const upgrade = UPGRADES.find((item) => item.id === upgradeId);
    const availability = upgradeAvailability(state2, upgrade);
    if (!availability.available) return { ok: false, reason: availability.reason };
    payCosts(state2, availability.cost);
    state2.upgrades[upgrade.id] = availability.level + 1;
    if (upgrade.onInstall && state2.creature) applyEffects(state2, upgrade.onInstall);
    else if (upgrade.onInstall?.ethics) state2.ethics = round(state2.ethics + upgrade.onInstall.ethics, 1);
    if (upgrade.coercive) state2.stats.coerciveActions += 1;
    addLog(state2, `${upgrade.title} installé — niveau ${state2.upgrades[upgrade.id]}.`, "upgrade");
    return { ok: true, upgrade, level: state2.upgrades[upgrade.id], cost: availability.cost };
  }
  function eventIsEligible(state2, event) {
    if (!event || state2.eventsSeen.includes(event.id)) return false;
    if (event.act && (state2.act || 1) !== event.act) return false;
    if ((state2.act === 5 || state2.act === 6) && event.id === "final_audit") return false;
    if (event.requiresMemorial && !state2.community?.memorial?.length) return false;
    if (event.requiresMembers && (state2.community?.members?.length || 0) < event.requiresMembers) return false;
    if (event.act === 2 && !twinAlive(state2)) return false;
    if (state2.day < Number(event.minDay || 1)) return false;
    if (event.minSuspicion != null && state2.suspicion < Number(event.minSuspicion)) return false;
    if (event.minInfection != null && getStatValue(state2, "infection") < Number(event.minInfection)) return false;
    if (event.requiresInventory) {
      for (const [key3, amount] of Object.entries(event.requiresInventory)) {
        if (getStatValue(state2, key3) < Number(amount)) return false;
      }
    }
    if (event.requires) {
      for (const [key3, amount] of Object.entries(event.requires)) {
        if (getStatValue(state2, key3) < Number(amount)) return false;
      }
    }
    if (event.requiresAny) {
      const any = event.requiresAny.some((condition) => {
        const [key3, amount] = Object.entries(condition).find(([entry]) => entry !== "comparison") || [];
        const value = getStatValue(state2, key3);
        return condition.comparison === "below" ? value < Number(amount) : value >= Number(amount);
      });
      if (!any) return false;
    }
    return true;
  }
  function chooseDailyEvent(state2) {
    if (state2.phase !== "raising" || state2.pendingEvent || state2.day >= CAMPAIGN_DAYS && state2.act !== 6) return null;
    const eligible = RANDOM_EVENTS.filter((event) => eventIsEligible(state2, event));
    if (!eligible.length) return null;
    const forcedNight = eligible.find((event) => event.id === "caisson_night");
    if (forcedNight) return clone(forcedNight);
    const forcedIlse = eligible.find((event) => event.id === "ilse_transfer");
    if (forcedIlse) return clone(forcedIlse);
    const forcedDilemma = eligible.find((event) => event.id === "one_stabilizer");
    if (forcedDilemma && state2.day >= TWIN_RULES.forcedDilemmaDay) return clone(forcedDilemma);
    const finalAudit = eligible.find((event) => event.id === "final_audit");
    if (state2.day === CAMPAIGN_DAYS - 1 && finalAudit) return clone(finalAudit);
    const baseChance = state2.day <= 2 ? 0.5 : 0.72;
    if (stateRandom(state2, `event-chance:${state2.day}`) > baseChance) return null;
    const index = Math.floor(stateRandom(state2, `event-pick:${state2.day}`) * eligible.length);
    return clone(eligible[index]);
  }
  function eventChoiceAvailability(state2, eventOrId, choiceOrId) {
    const event = typeof eventOrId === "string" ? state2.pendingEvent?.id === eventOrId ? state2.pendingEvent : RANDOM_EVENTS.find((item) => item.id === eventOrId) : eventOrId;
    const choice = typeof choiceOrId === "string" ? event?.choices?.find((item) => item.id === choiceOrId) : choiceOrId;
    if (!event || !choice) return { available: false, reason: "Choix introuvable." };
    if (state2.pendingEvent?.id !== event.id) return { available: false, reason: "Cet événement n’est plus actif." };
    if (!canAfford(state2, choice.costs)) return { available: false, reason: costReason(state2, choice.costs) };
    if (choice.requiresRelation && !relationMet(state2, choice.requiresRelation)) return { available: false, reason: "Relation insuffisante." };
    if (choice.requiresFlag && !flagActive(state2, choice.requiresFlag)) return { available: false, reason: "Condition non remplie." };
    return { available: true, reason: "" };
  }
  function resolveEventChoice(state2, choiceId) {
    const event = state2.pendingEvent;
    const choice = event?.choices?.find((item) => item.id === choiceId);
    const availability = eventChoiceAvailability(state2, event, choice);
    if (!availability.available) return { ok: false, reason: availability.reason };
    payCosts(state2, choice.costs);
    const effects = applyEffects(state2, choice.effects);
    applyRelations(state2, choice.relation);
    if (state2.community && choice.culture) addCulture(state2, choice.culture);
    if (state2.community && choice.killOldest) killOldest(state2);
    if (choice.flag) {
      state2.flags ||= {};
      state2.flags[choice.flag] = true;
    }
    state2.eventsSeen.push(event.id);
    state2.eventHistory.unshift({ day: state2.day, hour: state2.hour, eventId: event.id, title: event.title, choiceId, choiceLabel: choice.label, effects: clone(effects) });
    state2.pendingEvent = null;
    addLog(state2, `${event.title} — ${choice.label}.`, "event");
    checkMilestones(state2);
    evaluateFailure(state2);
    return { ok: true, event, choice, effects };
  }
  function checkMilestones(state2) {
    if (!state2.creature) return [];
    state2.milestones ||= [];
    const candidates = [
      { id: "walk", condition: state2.creature.attributes.mobility >= 35, text: "Marche autonome observée.", reward: 5 },
      { id: "word", condition: state2.creature.attributes.cognition >= 38 && state2.creature.personality.trust >= 30, text: "Communication intentionnelle observée.", reward: 7 },
      { id: "empathy", condition: state2.creature.attributes.empathy >= 42, text: "Réponse empathique stable observée.", reward: 8 },
      { id: "stable", condition: state2.creature.needs.tissue >= 70 && state2.creature.needs.infection <= 20, text: "Homéostasie avancée atteinte.", reward: 9 },
      { id: "bond", condition: state2.creature.personality.trust >= 65 && state2.creature.personality.attachment >= 45, text: "Lien d’attachement réciproque établi.", reward: 8 }
    ];
    const unlocked = [];
    for (const milestone of candidates) {
      if (!milestone.condition || state2.milestones.includes(milestone.id)) continue;
      state2.milestones.push(milestone.id);
      state2.research += milestone.reward;
      addLog(state2, `${milestone.text} +${milestone.reward} recherche.`, "milestone");
      unlocked.push(milestone);
    }
    return unlocked;
  }
  function evaluateFailure(state2) {
    if (state2.phase !== "raising" || !state2.creature || state2.ending) return state2.ending;
    let endingId = null;
    if (state2.twin) resolveTwinDeaths(state2);
    if (state2.community) resolveCommunityDeaths(state2);
    const reinforcedDoorLevel = Math.floor(clamp(state2.upgrades?.reinforcedDoor || 0, 0, 2));
    const cageLevel = Math.floor(clamp(state2.upgrades?.restraintCage || 0, 0, 2));
    const escapeThreshold = 82 + reinforcedDoorLevel * 7 + cageLevel * 6 + (knowledgeEffect(state2, "escapeThreshold") || 0);
    if (state2.creature.needs.tissue <= 0 || state2.creature.needs.infection >= 100) endingId = "collapse";
    else if (state2.suspicion >= 100) endingId = state2.community?.rooms?.escape ? "generations_flight" : "raid";
    else if (state2.day >= 4 && state2.creature.personality.aggression >= escapeThreshold && state2.creature.needs.stress >= escapeThreshold && state2.creature.personality.trust <= 18) endingId = "escape";
    if (endingId) {
      state2.ending = { id: endingId, ...clone(ENDINGS[endingId]), day: state2.day, hour: state2.hour };
      state2.phase = "ending";
      state2.pendingEvent = null;
      addLog(state2, state2.ending.title, "danger");
    }
    return state2.ending;
  }
  function campaignOptions(state2) {
    if (!state2.creature || state2.day < CAMPAIGN_DAYS) return [];
    if (state2.act === 2) return twinCampaignOptions(state2);
    if (state2.act === 3) return morgueCampaignOptions(state2);
    if (state2.act === 4) return farmCampaignOptions(state2);
    if (state2.act === 5) return caissonCampaignOptions(state2);
    const c = state2.creature;
    const effectiveActions = Number(state2.stats.effectiveActions ?? state2.stats.actions ?? 0);
    const personScore = c.attributes.cognition * 0.27 + c.attributes.empathy * 0.25 + c.personality.trust * 0.22 + c.attributes.mobility * 0.12 + state2.ethics * 0.14;
    const companionScore = c.personality.trust * 0.35 + c.personality.attachment * 0.28 + (100 - c.needs.stress) * 0.16 + c.needs.tissue * 0.12 + state2.ethics * 0.09;
    const releaseScore = c.attributes.mobility * 0.25 + c.attributes.cognition * 0.22 + c.attributes.perception * 0.17 + c.attributes.empathy * 0.12 + c.personality.trust * 0.12 + (100 - state2.suspicion) * 0.12;
    const weaponScore = c.attributes.strength * 0.27 + c.attributes.obedience * 0.31 + c.personality.fear * 0.14 + (100 - c.attributes.empathy) * 0.12 + Math.max(0, -state2.ethics) * 0.16;
    const researchScore = state2.research * 0.34 + c.surgeryQuality * 0.2 + c.compatibility * 0.16 + effectiveActions * 0.15 + Math.max(0, -state2.ethics) * 0.15;
    const definitions = [
      { id: "person", score: personScore, threshold: 48, reason: "Cognition, empathie, confiance et choix bienveillants." },
      { id: "companion", score: companionScore, threshold: 45, reason: "Lien affectif, stabilité et volonté de rester." },
      { id: "release", score: releaseScore, threshold: 46, reason: "Autonomie physique et mentale suffisante pour le dehors." },
      { id: "weapon", score: weaponScore, threshold: 43, reason: "Force et obéissance obtenues par le conditionnement." },
      { id: "research", score: researchScore, threshold: 38, reason: "Données, reproductibilité et valeur scientifique clandestine." }
    ];
    const hasQualifiedOption = definitions.some((item) => item.score >= item.threshold);
    const fallbackId = hasQualifiedOption ? null : definitions.reduce((best, item) => {
      const ratio = Number.isFinite(item.score) ? item.score / item.threshold : -Infinity;
      const bestRatio = Number.isFinite(best.score) ? best.score / best.threshold : -Infinity;
      return ratio > bestRatio ? item : best;
    }, definitions[0]).id;
    return definitions.map((item) => ({
      ...clone(ENDINGS[item.id]),
      id: item.id,
      score: round(item.score, 1),
      available: item.score >= item.threshold || item.id === fallbackId,
      fallback: item.id === fallbackId,
      reason: item.score >= item.threshold ? item.reason : item.id === fallbackId ? `${item.reason} Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie du dossier.` : `${item.reason} Score requis ${item.threshold}, actuel ${round(item.score)}.`
    }));
  }
  function chooseCampaignEnding(state2, endingId) {
    const option = campaignOptions(state2).find((item) => item.id === endingId);
    if (!option) return { ok: false, reason: "Conclusion indisponible." };
    if (!option.available) return { ok: false, reason: option.reason };
    state2.ending = { id: option.id, title: option.title, icon: option.icon, tone: option.tone, text: option.text, day: state2.day, hour: state2.hour, score: option.score };
    state2.phase = "ending";
    state2.campaignReady = false;
    state2.pendingEvent = null;
    addLog(state2, option.title, "major");
    return { ok: true, ending: state2.ending };
  }
  function behaviorProfile(stateOrCreature) {
    const creature = stateOrCreature?.creature || stateOrCreature;
    if (!creature) return { id: "none", title: "Aucun sujet", icon: "∅", description: "Le protocole n’a pas encore produit de sujet." };
    const { aggression, trust, fear, attachment } = creature.personality;
    const { cognition, empathy, obedience } = creature.attributes;
    const stress = creature.needs.stress;
    if (stress >= 78 && aggression >= 62) return { id: "volatile", title: "Volatile", icon: "!", description: "La peur et la douleur sont proches de déclencher une réaction violente." };
    if (trust >= 62 && empathy >= 42) return { id: "social", title: "Social émergent", icon: "◡", description: "Il recherche le contact, comprend les émotions et initie des échanges." };
    if (cognition >= 48 && trust < 35) return { id: "watchful", title: "Lucide et méfiant", icon: "◉", description: "Il comprend davantage qu’il ne vous fait confiance. Il observe les issues." };
    if (obedience >= 60 && fear >= 50) return { id: "conditioned", title: "Conditionné", icon: "⌁", description: "Les ordres sont suivis rapidement, surtout pour éviter une conséquence." };
    if (attachment >= 52 && trust >= 45) return { id: "attached", title: "Attaché", icon: "∞", description: "Votre présence constitue son principal repère de sécurité." };
    if (fear >= 62) return { id: "fearful", title: "Craintif", icon: "◇", description: "Il évite les stimuli nouveaux et surveille constamment vos gestes." };
    if (aggression >= 58) return { id: "defensive", title: "Défensif", icon: "▰", description: "La force est devenue sa première réponse à l’incertitude." };
    if (cognition >= 35) return { id: "learning", title: "Apprenant", icon: "⌘", description: "Il teste, mémorise et commence à prévoir les conséquences." };
    return { id: "awakening", title: "Éveil incomplet", icon: "◌", description: "Ses réactions sont encore fragmentaires, dominées par les besoins immédiats." };
  }
  function tissueAssessment(stateOrCreature) {
    const creature = stateOrCreature?.creature || stateOrCreature;
    if (!creature) return { level: "none", title: "Aucune donnée", description: "Sujet absent.", urgency: 0 };
    const tissue = creature.needs.tissue;
    const infection = creature.needs.infection;
    if (tissue < 20 || infection > 82) return { level: "critical", title: "Pronostic critique", description: "Dégradation rapide. Une intervention immédiate est indispensable.", urgency: 4 };
    if (tissue < 38 || infection > 62) return { level: "danger", title: "Instabilité majeure", description: "Plusieurs jonctions perdent leur cohésion et les complications progressent.", urgency: 3 };
    if (tissue < 55 || infection > 40) return { level: "watch", title: "Surveillance renforcée", description: "L’état reste récupérable, mais les réserves sont limitées.", urgency: 2 };
    if (tissue < 75 || infection > 22) return { level: "stable", title: "Stabilité fragile", description: "Les tissus répondent au protocole avec une marge de sécurité modérée.", urgency: 1 };
    return { level: "good", title: "Homéostasie favorable", description: "Les jonctions sont propres et la perfusion synthétique reste régulière.", urgency: 0 };
  }
  function projectedSurvival(stateOrCreature) {
    const creature = stateOrCreature?.creature || stateOrCreature;
    if (!creature) return { score: 0, label: "Indéterminé", hours: 0 };
    const n = creature.needs;
    const score = clamp(n.tissue * 0.42 + (100 - n.infection) * 0.26 + n.nutrition * 0.1 + n.hydration * 0.12 + (100 - n.stress) * 0.1);
    const label = score >= 78 ? "Favorable" : score >= 58 ? "Stable sous soins" : score >= 38 ? "Précaire" : score >= 20 ? "Critique" : "Effondrement proche";
    const hours = Math.round(Math.max(2, score * 1.6 + n.tissue * 0.7 - n.infection * 0.45));
    return { score: round(score, 1), label, hours };
  }
  function getDominantTraits(stateOrCreature, limit = 4) {
    const creature = stateOrCreature?.creature || stateOrCreature;
    if (!creature) return [];
    const entries = [
      ...Object.entries(creature.attributes).map(([key3, value]) => ({ key: key3, value, group: "aptitude" })),
      ...Object.entries(creature.personality).map(([key3, value]) => ({ key: key3, value, group: "personnalité" }))
    ];
    return entries.sort((a, b) => b.value - a.value).slice(0, limit).map((entry) => ({ ...entry, label: humanizeStat(entry.key) }));
  }
  function buildDailySummary(state2, title = "") {
    if (!state2.creature) return null;
    return {
      day: state2.day,
      hour: state2.hour,
      title,
      behavior: behaviorProfile(state2),
      tissue: tissueAssessment(state2),
      survival: projectedSurvival(state2),
      dominantTraits: getDominantTraits(state2),
      suspicion: round(state2.suspicion, 1),
      resources: Object.fromEntries(Object.keys(INVENTORY_DEFS).map((key3) => [key3, state2.inventory[key3] || 0]))
    };
  }
  function sleepUntilMorning(state2) {
    if (state2.phase !== "raising") return { ok: false, reason: "Le temps ne peut pas être avancé maintenant." };
    if (state2.pendingEvent) return { ok: false, reason: "Résolvez d’abord la situation en cours." };
    if (state2.campaignReady) return { ok: false, reason: "Le protocole attend votre conclusion." };
    const hours = state2.hour < 6 ? 6 - state2.hour : 24 - state2.hour + 6;
    const result = advanceTime(state2, hours);
    return { ok: true, hours, ...result };
  }
  function refreshMarket(state2) {
    const cost = 45;
    if (state2.phase !== "assembly") return { ok: false, reason: "Le catalogue est fermé." };
    if (state2.credits < cost) return { ok: false, reason: `${cost - state2.credits} crédits manquants.` };
    const refreshCount = finiteInteger(state2.marketRefreshCount, 0, 0, 1e9) + 1;
    const remainingCredits = state2.credits - cost;
    state2.credits = remainingCredits;
    state2.marketRefreshCount = refreshCount;
    state2.market = generatePartMarket(`${state2.seed}:refresh:${refreshCount}`, remainingCredits);
    state2.rngCounter = finiteInteger(state2.rngCounter, 0, 0, 1e9) + 1;
    state2.selectedParts = Object.fromEntries(SLOT_DEFS.map((slot) => [slot.id, null]));
    addLog(state2, "Nouveau catalogue biologique reçu. Sélection réinitialisée.", "system");
    return { ok: true, cost };
  }
  function absoluteHour(state2) {
    return Number(state2.day || 0) * 24 + Number(state2.hour || 0);
  }
  function formatGameTime(stateOrHour) {
    const hour = typeof stateOrHour === "number" ? stateOrHour : Number(stateOrHour?.hour || 0);
    const whole = Math.floor(hour) % 24;
    const minutes = Math.round((hour - Math.floor(hour)) * 60) % 60;
    return `${String(whole).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  }
  function formatDuration(hours) {
    const value = Math.max(0, Number(hours || 0));
    const whole = Math.floor(value);
    const minutes = Math.round((value - whole) * 60);
    if (!whole) return `${minutes} min`;
    if (!minutes) return `${whole} h`;
    return `${whole} h ${minutes} min`;
  }
  function humanizeStat(key3) {
    const labels = {
      credits: "Crédits",
      research: "Recherche",
      suspicion: "Suspicion",
      power: "Énergie",
      ethics: "Éthique",
      nutrients: "Mélanges nutritifs",
      hydrationPacks: "Hydratation",
      antiseptic: "Antiseptiques",
      stabilizer: "Stabilisants",
      sedative: "Sédatifs",
      scrap: "Pièces",
      wiring: "Câblage",
      memoryMedia: "Archives",
      nutrition: "Nutrition",
      hydration: "Hydratation",
      tissue: "Intégrité",
      infection: "Complications",
      stress: "Stress",
      fatigue: "Fatigue",
      strength: "Force",
      mobility: "Mobilité",
      cognition: "Cognition",
      perception: "Perception",
      obedience: "Obéissance",
      empathy: "Empathie",
      aggression: "Agressivité",
      curiosity: "Curiosité",
      attachment: "Attachement",
      fear: "Peur",
      trust: "Confiance",
      bond: "Lien des jumeaux",
      rivalry: "Rivalité",
      imitation: "Imitation",
      exceptional: "réussite exceptionnelle",
      success: "réussite",
      partial: "résultat partiel",
      failure: "échec"
    };
    if (String(key3).startsWith("other:")) return (labels[key3.slice(6)] || key3.slice(6)) + " (jumeau)";
    return labels[key3] || String(key3).replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
  }
  function summarizeEffects(effects = {}) {
    return Object.entries(effects).filter(([, value]) => Math.abs(Number(value || 0)) >= 0.05).map(([key3, value]) => `${value > 0 ? "+" : ""}${round(value, 1)} ${humanizeStat(key3)}`).join(" · ");
  }
  function summarizeRewards(rewards = {}) {
    return Object.entries(rewards).filter(([, value]) => Number(value) > 0).map(([key3, value]) => `+${round(value, 1)} ${humanizeStat(key3)}`).join(" · ");
  }
  function addLog(state2, text, type = "info") {
    state2.log ||= [];
    state2.log.unshift({
      id: `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e5).toString(36)}`,
      day: state2.day,
      hour: state2.hour,
      type,
      text: String(text),
      at: (/* @__PURE__ */ new Date()).toISOString()
    });
    if (state2.log.length > 160) state2.log.length = 160;
    state2.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    return state2.log[0];
  }
  function serializeState(state2) {
    return JSON.stringify({ ...state2, version: GAME_VERSION, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, null, 2);
  }
  function isRecord(value) {
    return Boolean(value && typeof value === "object" && !Array.isArray(value));
  }
  function finiteNumber(value, fallback = 0, min = -Infinity, max = Infinity) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return fallback;
    return Math.min(max, Math.max(min, numeric));
  }
  function finiteInteger(value, fallback = 0, min = 0, max = Number.MAX_SAFE_INTEGER) {
    return Math.floor(finiteNumber(value, fallback, min, max));
  }
  function safeText(value, fallback = "", maxLength = 160) {
    if (!["string", "number"].includes(typeof value)) return fallback;
    const text = String(value).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength);
    return text || fallback;
  }
  function safeIdentifier(value, fallback = "", maxLength = 120) {
    const identifier = safeText(value, "", maxLength);
    return /^[a-zA-Z0-9_-]+$/.test(identifier) ? identifier : fallback;
  }
  function safeIsoDate(value, fallback) {
    const date = new Date(value);
    return Number.isFinite(date.getTime()) ? date.toISOString() : fallback;
  }
  function sanitizeMarket(input, seed) {
    const source = isRecord(input) ? input : {};
    const generated = generatePartMarket(seed);
    const market = {};
    for (const slot of SLOT_DEFS) {
      const sourceParts = Array.isArray(source[slot.id]) ? source[slot.id] : [];
      const blueprints = PART_BLUEPRINTS[slot.id] || [];
      const usedIds = /* @__PURE__ */ new Set();
      market[slot.id] = blueprints.map((blueprint, index) => {
        const fallback = generated[slot.id][index];
        const candidate = isRecord(sourceParts[index]) ? sourceParts[index] : {};
        let id = safeIdentifier(candidate.id, fallback.id);
        if (usedIds.has(id)) id = fallback.id;
        usedIds.add(id);
        return {
          ...clone(blueprint),
          id,
          slotId: slot.id,
          donorCode: /^[A-Z]{2}-\d{3}$/.test(String(candidate.donorCode || "")) ? candidate.donorCode : fallback.donorCode,
          quality: round(finiteNumber(candidate.quality, fallback.quality, 0, 100), 1),
          integrity: round(finiteNumber(candidate.integrity, fallback.integrity, 0, 100), 1),
          freshness: round(finiteNumber(candidate.freshness, fallback.freshness, 0, 100), 1),
          price: finiteInteger(candidate.price, fallback.price, 0, 1e5),
          batch: fallback.batch
        };
      });
    }
    return market;
  }
  function sanitizeSelectedParts(input, market) {
    const source = isRecord(input) ? input : {};
    return Object.fromEntries(SLOT_DEFS.map((slot) => {
      const selectedId = safeIdentifier(source[slot.id]);
      const exists = market[slot.id].some((part) => part.id === selectedId);
      return [slot.id, exists ? selectedId : null];
    }));
  }
  function sanitizeSurgery(input) {
    const source = isRecord(input) ? input : {};
    const scores = (Array.isArray(source.scores) ? source.scores : []).slice(0, 12).map((score) => round(clamp(score), 1));
    const complete = Boolean(source.complete) && scores.length === 12;
    return {
      stepIndex: complete ? 5 : finiteInteger(source.stepIndex, 0, 0, 4),
      passIndex: complete ? 0 : finiteInteger(source.passIndex, 0, 0, 2),
      scores,
      quality: round(clamp(source.quality), 1),
      assistanceUsed: Boolean(source.assistanceUsed),
      complete
    };
  }
  function sanitizeStatBlock(input, defaults) {
    const source = isRecord(input) ? input : {};
    return Object.fromEntries(Object.entries(defaults).map(([key3, fallback]) => [
      key3,
      round(finiteNumber(source[key3], fallback, 0, 100), 1)
    ]));
  }
  function sanitizeCreature(input, selectedParts, market) {
    if (!isRecord(input)) return null;
    const parts = SLOT_DEFS.map((slot) => market[slot.id].find((part) => part.id === selectedParts[slot.id])).filter(Boolean);
    if (parts.length !== SLOT_DEFS.length) return null;
    const compatibility = round(finiteNumber(input.compatibility, calculateCompatibility(parts), 0, 100), 1);
    const surgeryQuality = round(finiteNumber(input.surgeryQuality, compatibility, 0, 100), 1);
    const name = safeText(input.name, "Lazarus", 28);
    const creature = createCreature(parts, compatibility, surgeryQuality, name);
    creature.bornAt = safeIsoDate(input.bornAt, creature.bornAt);
    creature.needs = sanitizeStatBlock(input.needs, creature.needs);
    creature.attributes = sanitizeStatBlock(input.attributes, creature.attributes);
    creature.personality = sanitizeStatBlock(input.personality, creature.personality);
    creature.metabolism = {
      nutritionDrain: round(finiteNumber(input.metabolism?.nutritionDrain, creature.metabolism.nutritionDrain, 0.1, 10), 3),
      hydrationDrain: round(finiteNumber(input.metabolism?.hydrationDrain, creature.metabolism.hydrationDrain, 0.1, 10), 3)
    };
    creature.status = safeText(input.status, creature.status, 80);
    return creature;
  }
  function sanitizeRewards(input, allowedKeys) {
    const source = isRecord(input) ? input : {};
    const rewards = {};
    for (const key3 of allowedKeys) {
      const amount = finiteInteger(source[key3], 0, 0, 1e6);
      if (amount) rewards[key3] = amount;
    }
    return rewards;
  }
  function sanitizeMissionResult(input, template) {
    if (!isRecord(input) || !MISSION_TIERS.has(input.tier) || !APPROACH_IDS.has(input.approachId)) return null;
    return {
      tier: input.tier,
      score: round(finiteNumber(input.score, 0, -100, 200), 1),
      rewards: sanitizeRewards(input.rewards, Object.keys(template.rewards || {})),
      approachId: input.approachId
    };
  }
  function sanitizeMissions(input, day) {
    const source = Array.isArray(input) ? input.slice(0, 3) : [];
    const seen = /* @__PURE__ */ new Set();
    const missions = [];
    for (const candidate of source) {
      if (!isRecord(candidate) || seen.has(candidate.id)) continue;
      const template = MISSION_TEMPLATES.find((mission) => mission.id === candidate.id);
      if (!template) continue;
      seen.add(template.id);
      const result = sanitizeMissionResult(candidate.result, template);
      missions.push({
        ...clone(template),
        uid: `${Math.floor(day)}-${template.id}-${missions.length}`,
        risk: round(finiteNumber(candidate.risk, template.risk, 0, 100), 1),
        completed: Boolean(candidate.completed) && Boolean(result),
        result
      });
    }
    return missions;
  }
  function sanitizeMissionHistory(input) {
    const source = Array.isArray(input) ? input.slice(0, MAX_HISTORY_ENTRIES) : [];
    const history = [];
    for (const candidate of source) {
      if (!isRecord(candidate)) continue;
      const template = MISSION_TEMPLATES.find((mission) => mission.id === candidate.missionId);
      if (!template || !MISSION_TIERS.has(candidate.tier) || !APPROACH_IDS.has(candidate.approachId)) continue;
      const day = finiteInteger(candidate.day, 0, 0, 1e4);
      history.push({
        day,
        hour: round(finiteNumber(candidate.hour, 0, 0, 24), 2),
        missionId: template.id,
        uid: safeIdentifier(candidate.uid, `${day}-${template.id}-${history.length}`),
        title: template.title,
        approachId: candidate.approachId,
        tier: candidate.tier,
        rewards: sanitizeRewards(candidate.rewards, Object.keys(template.rewards || {})),
        score: round(finiteNumber(candidate.score, 0, -100, 200), 1)
      });
    }
    return history;
  }
  function sanitizePendingEvent(input) {
    if (!isRecord(input)) return null;
    const event = RANDOM_EVENTS.find((candidate) => candidate.id === input.id);
    return event ? clone(event) : null;
  }
  function sanitizeEffectRecord(input) {
    const source = isRecord(input) ? input : {};
    const effects = {};
    for (const [key3, value] of Object.entries(source)) {
      if (![STATE_KEYS, NEED_KEYS, ATTRIBUTE_KEYS, PERSONALITY_KEYS, INVENTORY_KEYS].some((keys2) => keys2.has(key3))) continue;
      effects[key3] = round(finiteNumber(value, 0, -1e3, 1e3), 1);
    }
    return effects;
  }
  function sanitizeEventHistory(input) {
    const source = Array.isArray(input) ? input.slice(0, MAX_HISTORY_ENTRIES) : [];
    const history = [];
    for (const candidate of source) {
      if (!isRecord(candidate)) continue;
      const event = RANDOM_EVENTS.find((item) => item.id === candidate.eventId);
      const choice = event?.choices?.find((item) => item.id === candidate.choiceId);
      if (!event || !choice) continue;
      history.push({
        day: finiteInteger(candidate.day, 0, 0, 1e4),
        hour: round(finiteNumber(candidate.hour, 0, 0, 24), 2),
        eventId: event.id,
        title: event.title,
        choiceId: choice.id,
        choiceLabel: choice.label,
        effects: sanitizeEffectRecord(candidate.effects)
      });
    }
    return history;
  }
  function sanitizeEnding(input) {
    if (!isRecord(input) || !Object.hasOwn(ENDINGS, input.id)) return null;
    const ending = {
      id: input.id,
      ...clone(ENDINGS[input.id]),
      day: finiteInteger(input.day, 0, 0, 1e4),
      hour: round(finiteNumber(input.hour, 0, 0, 24), 2)
    };
    if (Number.isFinite(Number(input.score))) ending.score = round(finiteNumber(input.score, 0, -1e3, 1e3), 1);
    return ending;
  }
  function sanitizeLog(input, fallback) {
    const source = Array.isArray(input) ? input.slice(0, MAX_LOG_ENTRIES) : fallback;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    return source.filter(isRecord).map((entry, index) => ({
      id: safeIdentifier(entry.id, `import-${index}`),
      day: finiteInteger(entry.day, 0, 0, 1e4),
      hour: round(finiteNumber(entry.hour, 0, 0, 24), 2),
      type: LOG_TYPES.has(entry.type) ? entry.type : "info",
      text: safeText(entry.text, "", 600),
      at: safeIsoDate(entry.at, now)
    }));
  }
  function resolveStorage(storage) {
    if (storage !== void 0) return storage;
    try {
      return globalThis.localStorage;
    } catch {
      return null;
    }
  }
  function deserializeState(serialized) {
    if (typeof serialized === "string" && serialized.length > MAX_SERIALIZED_SAVE_LENGTH) {
      throw new RangeError("Sauvegarde trop volumineuse.");
    }
    const parsed = typeof serialized === "string" ? JSON.parse(serialized) : serialized;
    return sanitizeState(parsed);
  }
  function sanitizeState(input) {
    if (!isRecord(input)) throw new TypeError("Sauvegarde invalide.");
    const seed = safeText(input.seed, String(Date.now()), 120);
    const settings = normalizedSettings(input.settings);
    const difficulty = DIFFICULTY_IDS.has(input.difficulty) ? input.difficulty : "standard";
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const base = createGameState({
      seed,
      operatorName: safeText(input.profile?.operatorName, "Dr. Moreau", 40),
      labName: safeText(input.profile?.labName, "Sous-sol 17", 50),
      difficulty,
      settings
    });
    const state2 = base;
    state2.createdAt = safeIsoDate(input.createdAt, now);
    state2.updatedAt = now;
    state2.rngCounter = finiteInteger(input.rngCounter, 0, 0, 1e9);
    state2.marketRefreshCount = finiteInteger(
      input.marketRefreshCount,
      input.phase === "assembly" ? state2.rngCounter : 0,
      0,
      1e9
    );
    state2.settings = settings;
    state2.difficulty = difficulty;
    state2.day = finiteInteger(input.day, 0, 0, 1e4);
    state2.hour = round(finiteNumber(input.hour, 0, 0, 24), 2);
    state2.credits = round(finiteNumber(input.credits, base.credits, 0, 1e9), 1);
    state2.research = round(finiteNumber(input.research, 0, 0, 1e6), 1);
    state2.suspicion = round(clamp(input.suspicion), 1);
    state2.power = round(clamp(input.power), 1);
    state2.ethics = round(finiteNumber(input.ethics, 0, -1e3, 1e3), 1);
    const inventorySource = isRecord(input.inventory) ? input.inventory : {};
    state2.inventory = Object.fromEntries(Object.entries(INVENTORY_DEFS).map(([key3, definition]) => [
      key3,
      round(finiteNumber(inventorySource[key3], base.inventory[key3], 0, definition.max ?? 999), 1)
    ]));
    const upgradeSource = isRecord(input.upgrades) ? input.upgrades : {};
    state2.upgrades = Object.fromEntries(UPGRADES.map((upgrade) => [
      upgrade.id,
      finiteInteger(upgradeSource[upgrade.id], 0, 0, upgrade.levelMax)
    ]));
    state2.market = sanitizeMarket(input.market, seed);
    state2.selectedParts = sanitizeSelectedParts(input.selectedParts, state2.market);
    state2.surgery = sanitizeSurgery(input.surgery);
    state2.creature = sanitizeCreature(input.creature, state2.selectedParts, state2.market);
    let phase = GAME_PHASES.has(input.phase) ? input.phase : "assembly";
    if (phase === "surgery" && !assemblyComplete(state2)) phase = "assembly";
    if (["raising", "ending"].includes(phase) && !state2.creature) phase = "assembly";
    state2.ending = sanitizeEnding(input.ending);
    if (phase === "ending" && !state2.ending) phase = state2.creature ? "raising" : "assembly";
    if (phase !== "ending") state2.ending = null;
    if (!["raising", "ending"].includes(phase)) state2.creature = null;
    state2.phase = phase;
    if (state2.creature && ["raising", "ending"].includes(phase) && !state2.surgery.complete) {
      state2.surgery = {
        ...state2.surgery,
        stepIndex: 5,
        passIndex: 0,
        scores: Array(12).fill(round(state2.creature.surgeryQuality, 1)),
        quality: round(state2.creature.surgeryQuality, 1),
        complete: true
      };
    }
    state2.assemblyCommitted = phase !== "assembly" && assemblyComplete(state2);
    const cooldownSource = isRecord(input.cooldowns) ? input.cooldowns : {};
    state2.cooldowns = Object.fromEntries(Object.entries(cooldownSource).filter(([actionId]) => ACTION_IDS.has(actionId)).map(([actionId, readyAt]) => [actionId, round(finiteNumber(readyAt, 0, 0, 1e6), 2)]));
    const statsSource = isRecord(input.stats) ? input.stats : {};
    state2.stats = {
      actions: finiteInteger(statsSource.actions, 0, 0, 1e6),
      effectiveActions: round(finiteNumber(statsSource.effectiveActions, finiteNumber(statsSource.actions, 0, 0, 1e6), 0, 1e6), 2),
      compassionateActions: finiteInteger(statsSource.compassionateActions, 0, 0, 1e6),
      coerciveActions: finiteInteger(statsSource.coerciveActions, 0, 0, 1e6),
      successfulMissions: finiteInteger(statsSource.successfulMissions, 0, 0, 1e6),
      failedMissions: finiteInteger(statsSource.failedMissions, 0, 0, 1e6),
      daysStable: finiteInteger(statsSource.daysStable, 0, 0, CAMPAIGN_DAYS),
      maxSuspicion: round(finiteNumber(statsSource.maxSuspicion, state2.suspicion, 0, 100), 1)
    };
    const usageDay = finiteInteger(input.dailyActionUsage?.day, state2.day, 0, 1e4);
    const usageCounts = isRecord(input.dailyActionUsage?.counts) ? Object.fromEntries(Object.entries(input.dailyActionUsage.counts).filter(([actionId]) => ACTION_IDS.has(actionId)).map(([actionId, count]) => [actionId, finiteInteger(count, 0, 0, 1e4)])) : {};
    state2.dailyActionUsage = usageDay === Math.floor(state2.day) ? { day: usageDay, counts: usageCounts } : { day: Math.floor(state2.day), counts: {} };
    state2.missions = state2.creature ? sanitizeMissions(input.missions, state2.day) : [];
    state2.missionHistory = sanitizeMissionHistory(input.missionHistory);
    const knownMissionUids = /* @__PURE__ */ new Set([
      ...state2.missions.map((mission) => mission.uid),
      ...state2.missionHistory.map((mission) => mission.uid)
    ]);
    state2.completedMissionIds = [...new Set((Array.isArray(input.completedMissionIds) ? input.completedMissionIds : []).map((id) => safeIdentifier(id)).filter((id) => knownMissionUids.has(id)))].slice(0, MAX_HISTORY_ENTRIES);
    state2.eventsSeen = [...new Set((Array.isArray(input.eventsSeen) ? input.eventsSeen : []).filter((id) => EVENT_IDS.has(id)))].slice(0, EVENT_IDS.size);
    state2.eventHistory = sanitizeEventHistory(input.eventHistory);
    state2.milestones = [...new Set((Array.isArray(input.milestones) ? input.milestones : []).filter((id) => MILESTONE_IDS.has(id)))].slice(0, MILESTONE_IDS.size);
    const uiSource = isRecord(input.ui) ? input.ui : {};
    const selectedMission2 = safeIdentifier(uiSource.selectedMission);
    state2.ui = {
      subjectOutfit: Object.hasOwn(SURFACE_OUTFITS, uiSource.subjectOutfit) ? uiSource.subjectOutfit : base.ui.subjectOutfit,
      activeTab: TAB_IDS.has(uiSource.activeTab) ? uiSource.activeTab : base.ui.activeTab,
      selectedSlot: SLOT_DEFS.some((slot) => slot.id === uiSource.selectedSlot) ? uiSource.selectedSlot : base.ui.selectedSlot,
      selectedMission: state2.missions.some((mission) => mission.uid === selectedMission2) ? selectedMission2 : null,
      tutorialIndex: finiteInteger(uiSource.tutorialIndex, 0, 0, 3),
      tutorialOpen: Boolean(uiSource.tutorialOpen),
      recordsSection: RECORD_SECTIONS.has(uiSource.recordsSection) ? uiSource.recordsSection : base.ui.recordsSection
    };
    state2.dialogue = sanitizeDialogue(input.dialogue);
    state2.legacy = sanitizeLegacy(input.legacy);
    state2.knowledge = sanitizeKnowledge(input.knowledge);
    state2.touch = { day: finiteInteger(input.touch?.day, -1, -1, 1e5), done: (Array.isArray(input.touch?.done) ? input.touch.done : []).filter((id) => SLOT_DEFS.some((s) => s.id === id)) };
    state2.excursions = { done: (Array.isArray(input.excursions?.done) ? input.excursions.done : []).filter((id) => EXCURSIONS.some((e) => e.id === id)), active: null };
    if (isRecord(input.excursions?.active) && EXCURSIONS.some((e) => e.id === input.excursions.active.id)) {
      const ex = EXCURSIONS.find((e) => e.id === input.excursions.active.id);
      const run = sanitizeRun(ex, input.excursions.active.run, excursionEnv(state2, ex));
      const node = ex.nodes[input.excursions.active.node] ? input.excursions.active.node : null;
      if (node) run.phase = "scene";
      else if (run.phase === "scene") run.phase = "explore";
      state2.excursions.active = { id: ex.id, node, run };
    }
    state2.archivesFound = (Array.isArray(input.archivesFound) ? input.archivesFound : []).filter((id) => ARCHIVES.some((a) => a.id === id));
    state2.grafts = sanitizeGrafts(input.grafts);
    if (state2.creature && Object.keys(state2.grafts).length) state2.creature.parts = state2.creature.parts.map((part) => state2.grafts[part.slotId] ? { ...part, ...state2.grafts[part.slotId] } : part);
    state2.act = [2, 3, 4, 5, 6].includes(Number(input.act)) ? Number(input.act) : 1;
    state2.caisson = state2.act === 5 ? sanitizeCaisson(input.caisson) : null;
    if (state2.act === 6 && state2.creature) {
      copyGenFields(state2.creature, input.creature);
      state2.community = sanitizeCommunity(input.community, state2);
    }
    state2.farm = state2.act === 4 ? sanitizeFarm(input.farm) : null;
    state2.flags = sanitizeFlags(input.flags);
    state2.surface = state2.act === 3 ? sanitizeSurface(input.surface) : null;
    state2.twin = state2.act === 2 && state2.creature ? sanitizeTwin(input.twin, state2) : null;
    state2.identity = sanitizeIdentity(input.identity, SLOT_DEFS.map((slot) => slot.id));
    state2.campaignReady = state2.phase === "raising" && state2.day >= CAMPAIGN_DAYS && state2.act !== 6;
    const importedPendingEvent = state2.phase === "raising" && !state2.campaignReady ? sanitizePendingEvent(input.pendingEvent) : null;
    const finalAudit = RANDOM_EVENTS.find((event) => event.id === "final_audit");
    if (importedPendingEvent && eventIsEligible(state2, importedPendingEvent)) {
      state2.pendingEvent = importedPendingEvent;
    } else if (state2.phase === "raising" && state2.day === CAMPAIGN_DAYS - 1 && eventIsEligible(state2, finalAudit)) {
      state2.pendingEvent = clone(finalAudit);
    } else {
      state2.pendingEvent = null;
    }
    state2.log = sanitizeLog(input.log, base.log);
    state2.dailySummary = state2.creature && input.dailySummary ? buildDailySummary(state2, safeText(input.dailySummary?.title, "", 100)) : null;
    state2.version = GAME_VERSION;
    state2.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    return state2;
  }
  function saveState(state2, storage) {
    try {
      const target = resolveStorage(storage);
      if (!target?.setItem) return false;
      const serialized = serializeState(state2);
      if (target.getItem) {
        try {
          const previous = target.getItem(SAVE_KEY);
          if (previous) target.setItem(SAVE_BACKUP_KEY, previous);
        } catch {
        }
      }
      target.setItem(SAVE_KEY, serialized);
      return true;
    } catch {
      return false;
    }
  }
  function loadState(storage) {
    const target = resolveStorage(storage);
    if (!target?.getItem) return null;
    for (const key3 of [SAVE_KEY, SAVE_BACKUP_KEY]) {
      try {
        const raw = target.getItem(key3);
        if (raw) return deserializeState(raw);
      } catch {
      }
    }
    return null;
  }
  function hasSave(storage) {
    try {
      const target = resolveStorage(storage);
      return Boolean(target?.getItem?.(SAVE_KEY) || target?.getItem?.(SAVE_BACKUP_KEY));
    } catch {
      return false;
    }
  }
  function deleteSave(storage) {
    const target = resolveStorage(storage);
    if (!target?.removeItem) return false;
    let removed = true;
    for (const key3 of [SAVE_KEY, SAVE_BACKUP_KEY]) {
      try {
        target.removeItem(key3);
      } catch {
        removed = false;
      }
    }
    return removed;
  }
  function saveSettings(settings, storage) {
    try {
      const target = resolveStorage(storage);
      if (!target?.setItem) return false;
      target.setItem(SETTINGS_KEY, JSON.stringify(normalizedSettings(settings)));
      return true;
    } catch {
      return false;
    }
  }
  function loadSettings(storage) {
    try {
      const target = resolveStorage(storage);
      if (!target?.getItem) return defaultSettings();
      return normalizedSettings(JSON.parse(target.getItem(SETTINGS_KEY) || "{}"));
    } catch {
      return defaultSettings();
    }
  }
  function identityOrder(state2) {
    return SLOT_DEFS.map((slot) => slot.id).map((id) => ({ id, weight: seededRandom(hashString(state2.seed + ":identity:" + id)) })).sort((a, b) => a.weight - b.weight).map((entry) => entry.id);
  }
  function identityFragments(state2) {
    const identity = state2.identity || createIdentityState();
    const parts = Object.fromEntries(getSelectedPartObjects(state2).map((part) => [part.slot || part.slotId, part]));
    return identity.revealed.map((slotId) => ({
      slotId,
      slot: SLOT_DEFS.find((slot) => slot.id === slotId),
      donorCode: parts[slotId]?.donorCode || "—",
      ...DONOR_FRAGMENTS[slotId]
    }));
  }
  function investigationAvailability(state2) {
    state2.identity ||= createIdentityState();
    if (state2.phase !== "raising" || !state2.creature) return { available: false, reason: "Aucun sujet éveillé." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (state2.day < IDENTITY_RULES.minDay) return { available: false, reason: "Les archives des donneurs ne sont accessibles qu’à partir du jour " + IDENTITY_RULES.minDay + "." };
    if (state2.identity.revealed.length >= SLOT_DEFS.length) return { available: false, reason: "Tous les donneurs ont été identifiés." };
    if (state2.identity.lastDay === state2.day) return { available: false, reason: "Une seule enquête par jour : les recoupements demandent du temps." };
    if (!canAfford(state2, IDENTITY_RULES.costs)) return { available: false, reason: costReason(state2, IDENTITY_RULES.costs) };
    return { available: true, reason: "" };
  }
  function investigateDonor(state2) {
    const availability = investigationAvailability(state2);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const slotId = identityOrder(state2).find((id) => !state2.identity.revealed.includes(id));
    payCosts(state2, IDENTITY_RULES.costs);
    const conflict = 1 + state2.identity.revealed.length * 0.15;
    const effects = Object.fromEntries(Object.entries(IDENTITY_RULES.effects).map(([key3, value]) => [key3, key3 === "stress" ? value * conflict : value]));
    applyEffects(state2, effects);
    state2.identity.revealed.push(slotId);
    state2.identity.lastDay = state2.day;
    state2.stats.actions += 1;
    const fragment = DONOR_FRAGMENTS[slotId];
    addLog(state2, "Identité résiduelle — " + fragment.title + " : " + fragment.memory, "event");
    const timeResult = advanceTime(state2, IDENTITY_RULES.time);
    checkMilestones(state2);
    return { ok: true, slotId, fragment, effects, ...timeResult };
  }
  function identityStanceAvailability(state2) {
    const identity = state2.identity || createIdentityState();
    if (identity.stance) return { available: false, reason: "La question de son identité a déjà été tranchée." };
    if (state2.phase !== "raising" || !state2.creature) return { available: false, reason: "Aucun sujet éveillé." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (identity.revealed.length < IDENTITY_RULES.stanceThreshold) return { available: false, reason: "Il faut identifier au moins " + IDENTITY_RULES.stanceThreshold + " donneurs (" + identity.revealed.length + "/" + IDENTITY_RULES.stanceThreshold + ")." };
    return { available: true, reason: "" };
  }
  function chooseIdentityStance(state2, stanceId) {
    const stance = IDENTITY_STANCES[stanceId];
    if (!stance) return { ok: false, reason: "Orientation inconnue." };
    const availability = identityStanceAvailability(state2);
    if (!availability.available) return { ok: false, reason: availability.reason };
    applyEffects(state2, stance.effects);
    state2.identity.stance = stance.id;
    if ((stance.effects.ethics || 0) > 0) state2.stats.compassionateActions += 1;
    if ((stance.effects.ethics || 0) < 0) state2.stats.coerciveActions += 1;
    addLog(state2, "Identité — " + stance.title + ". " + stance.text, "event");
    checkMilestones(state2);
    return { ok: true, stance };
  }
  function topicEligible(state2, topic) {
    if ((state2.dialogue?.seen || []).includes(topic.id)) return false;
    if (topic.requires?.minDay && state2.day < topic.requires.minDay) return false;
    for (const [key3, min] of Object.entries(topic.requires || {})) {
      if (key3 === "minDay") continue;
      if (getStatValue(state2, key3) < min) return false;
    }
    if (topic.requiresAny && !topic.requiresAny.some((req) => Object.entries(req).every(([key3, min]) => getStatValue(state2, key3) >= min))) return false;
    if (topic.requiresIdentity && (state2.identity?.revealed?.length || 0) < topic.requiresIdentity) return false;
    if (topic.act && (state2.act || 1) !== topic.act) return false;
    if (topic.requiresFlag && !flagActive(state2, topic.requiresFlag)) return false;
    if (topic.requiresRelation && !relationMet(state2, topic.requiresRelation)) return false;
    return true;
  }
  function availableDialogueTopics(state2) {
    if (!state2.creature) return [];
    return DIALOGUE_TOPICS.filter((topic) => topicEligible(state2, topic));
  }
  function availableNpcVisits(state2) {
    if (!state2.creature || state2.phase !== "raising") return [];
    return NPC_TOPICS.filter((topic) => topicEligible(state2, topic));
  }
  function findTopic(id) {
    return DIALOGUE_TOPICS.find((item) => item.id === id) || NPC_TOPICS.find((item) => item.id === id);
  }
  function replyAvailability(state2, reply) {
    if (reply?.costs && !canAfford(state2, reply.costs)) return { available: false, reason: costReason(state2, reply.costs) };
    return { available: true, reason: "" };
  }
  function dialogueAvailability(state2) {
    state2.dialogue ||= createDialogueState();
    if (state2.phase !== "raising" || !state2.creature) return { available: false, reason: "Aucun sujet éveillé." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    const wait = DIALOGUE_RULES.cooldownHours - (absoluteHour(state2) - state2.dialogue.lastHour);
    if (wait > 0) return { available: false, reason: "Il a besoin de silence. Nouvelle conversation dans " + formatDuration(wait) + "." };
    if (!availableDialogueTopics(state2).length && !availableNpcVisits(state2).length) return { available: false, reason: "Aucun nouveau sujet de conversation pour l’instant : faites-le progresser." };
    return { available: true, reason: "" };
  }
  function dialogueLine(state2, node) {
    const stage = dialogueStage(getStatValue(state2, "cognition"));
    const name = state2.creature?.name || "Lazarus";
    const pick = (text) => String(text || "").replaceAll("{name}", name);
    return { stage, text: pick(node.line[stage.id] || node.line.speech), explicit: node.explicit ? pick(node.explicit) : "" };
  }
  function beginDialogue(state2, topicId) {
    const availability = dialogueAvailability(state2);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const topic = [...availableDialogueTopics(state2), ...availableNpcVisits(state2)].find((item) => item.id === topicId);
    if (!topic) return { ok: false, reason: "Ce sujet de conversation n’est pas disponible." };
    state2.dialogue.seen.push(topic.id);
    state2.dialogue.lastHour = absoluteHour(state2);
    return { ok: true, topic, nodeId: "start" };
  }
  function dialogueReply(state2, topicId, nodeId, replyId) {
    const topic = findTopic(topicId);
    const node = topic?.nodes?.[nodeId];
    const reply = node?.replies?.find((item) => item.id === replyId);
    if (!reply) return { ok: false, reason: "Réplique inconnue." };
    if (!state2.dialogue?.seen?.includes(topicId)) return { ok: false, reason: "Conversation non ouverte." };
    const replyCheck = replyAvailability(state2, reply);
    if (!replyCheck.available) return { ok: false, reason: replyCheck.reason };
    if (reply.costs) payCosts(state2, reply.costs);
    applyEffects(state2, reply.effects || {});
    applyRelations(state2, reply.relation);
    if ((reply.effects?.ethics || 0) > 0) state2.stats.compassionateActions += 1;
    if ((reply.effects?.ethics || 0) < 0) state2.stats.coerciveActions += 1;
    if (reply.next && topic.nodes[reply.next]) return { ok: true, nextNode: reply.next, reply };
    state2.stats.actions += 1;
    addLog(state2, "Conversation — " + topic.title + " : « " + reply.text + " »", "action");
    const timeResult = advanceTime(state2, DIALOGUE_RULES.time);
    checkMilestones(state2);
    return { ok: true, closed: true, close: reply.close || "", reply, ...timeResult };
  }
  var LEGACY_KEYS = { research: [0, 30], ethics: [-10, 10], trust: [0, 10], empathy: [0, 10] };
  function sanitizeLegacy(input) {
    const out = {};
    if (!input || typeof input !== "object" || Array.isArray(input)) return out;
    for (const [key3, [min, max]] of Object.entries(LEGACY_KEYS)) {
      const value = Number(input[key3]);
      if (Number.isFinite(value) && value !== 0) out[key3] = clamp(value, min, max);
    }
    return out;
  }
  function twinAlive(state2) {
    return Boolean(state2?.twin?.other && !state2.twin.dead);
  }
  function withOther(state2, fn, fallback) {
    if (!state2?.twin?.other) return fallback;
    const active = state2.creature;
    state2.creature = state2.twin.other;
    try {
      return fn();
    } finally {
      state2.creature = active;
    }
  }
  function twinPartSelection(state2) {
    return Object.fromEntries(SLOT_DEFS.map((slot) => {
      const list = state2.market?.[slot.id] || [];
      const chosen = list.findIndex((part) => part.id === state2.selectedParts?.[slot.id]);
      const pick = list[(chosen + 1 + list.length) % list.length] || list[0];
      return [slot.id, pick?.id || null];
    }));
  }
  function createTwin(state2, quality, name) {
    const partIds = twinPartSelection(state2);
    const parts = SLOT_DEFS.map((slot) => (state2.market[slot.id] || []).find((part) => part.id === partIds[slot.id])).filter(Boolean);
    const compatibility = calculateCompatibility(parts);
    const other = createCreature(parts, compatibility, quality, String(name || "").trim() || TWIN_RULES.defaultNames[1]);
    other.id = other.id + "-b";
    addLog(state2, other.name + " s’éveille sur la seconde table. Les deux sujets se regardent avant de vous regarder.", "major");
    return { other, partIds, bond: 30, rivalry: 10, imitation: 0, attention: {}, dead: null, deadName: "" };
  }
  function switchTwin(state2) {
    if (!twinAlive(state2)) return { ok: false, reason: "Aucun second sujet disponible." };
    if (state2.pendingEvent) return { ok: false, reason: "Une situation urgente doit d’abord être résolue." };
    const active = state2.creature;
    state2.creature = state2.twin.other;
    state2.twin.other = active;
    return { ok: true, creature: state2.creature };
  }
  function noteAttention(state2, amount = 1) {
    if (!twinAlive(state2)) return;
    const id = state2.creature.id;
    state2.twin.attention[id] = (state2.twin.attention[id] || 0) + amount;
  }
  var IMITABLE = ["strength", "mobility", "cognition", "perception", "obedience", "empathy", "aggression"];
  function applyTwinImitation(state2, effects) {
    noteAttention(state2, 1);
    const share = TWIN_RULES.imitationShare * (1 + (state2.twin.imitation || 0) / 200);
    const copied = {};
    for (const key3 of IMITABLE) if ((effects?.[key3] || 0) > 0) copied["other:" + key3] = effects[key3] * share;
    if (Object.keys(copied).length) {
      applyEffects(state2, copied);
      state2.twin.imitation = clamp((state2.twin.imitation || 0) + 1);
    }
  }
  function processTwinDay(state2) {
    const a = state2.twin.attention[state2.creature.id] || 0;
    const b = state2.twin.attention[state2.twin.other.id] || 0;
    const total = a + b;
    if (total >= 3) {
      const gap = Math.abs(a - b) / total;
      if (gap > TWIN_RULES.jealousyGap) {
        const neglectedIsOther = a > b;
        const prefix = neglectedIsOther ? "other:" : "";
        applyEffects(state2, { [prefix + "stress"]: 8, [prefix + "aggression"]: 3, [prefix + "trust"]: -3, rivalry: 6 });
        const name = neglectedIsOther ? state2.twin.other.name : state2.creature.name;
        addLog(state2, name + " a été délaissé hier. La jalousie monte entre les jumeaux.", "danger");
      } else {
        applyEffects(state2, { bond: 3, rivalry: -2 });
      }
    }
    state2.twin.attention = {};
  }
  function creatureDead(creature) {
    return creature.needs.tissue <= 0 || creature.needs.infection >= 100;
  }
  function resolveTwinDeaths(state2) {
    if (!twinAlive(state2)) return;
    const otherDead = creatureDead(state2.twin.other);
    const activeDead = creatureDead(state2.creature);
    if (otherDead && activeDead) return;
    if (activeDead) switchTwin(state2);
    if (activeDead || otherDead) {
      state2.twin.dead = state2.twin.other.id;
      state2.twin.deadName = state2.twin.other.name;
      addLog(state2, state2.twin.other.name + " est mort. " + state2.creature.name + " reste seul, et ne quitte plus la table vide.", "danger");
      applyEffects(state2, { stress: 25, trust: -8, attachment: 6 });
    }
  }
  function twinActionAvailability(state2, actionOrId) {
    const action = typeof actionOrId === "string" ? TWIN_ACTIONS.find((item) => item.id === actionOrId) : actionOrId;
    if (!action) return { available: false, reason: "Action inconnue." };
    if (!state2.twin || !action.solo && !twinAlive(state2)) return { available: false, reason: "Il faut deux sujets vivants." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (action.minDay && state2.day < action.minDay) return { available: false, reason: "Disponible à partir du jour " + action.minDay + "." };
    const usage = ensureDailyActionUsage(state2);
    if ((usage.counts[action.id] || 0) >= 1) return { available: false, reason: "Une fois par jour." };
    if (!canAfford(state2, action.costs)) return { available: false, reason: costReason(state2, action.costs) };
    return { available: true, reason: "" };
  }
  function performTwinAction(state2, actionId) {
    const action = TWIN_ACTIONS.find((item) => item.id === actionId);
    const availability = twinActionAvailability(state2, action);
    if (!availability.available) return { ok: false, reason: availability.reason };
    payCosts(state2, action.costs);
    const both = {};
    for (const [key3, value] of Object.entries(action.effects)) {
      both[key3] = value;
      if (!action.solo && twinAlive(state2)) both["other:" + key3] = value;
    }
    const applied = applyEffects(state2, { ...both, ...action.twin || {}, ...action.ethics ? { ethics: action.ethics } : {} });
    ensureDailyActionUsage(state2).counts[action.id] = 1;
    state2.stats.actions += 1;
    if ((action.ethics || 0) < 0) state2.stats.coerciveActions += 1;
    else state2.stats.compassionateActions += 1;
    addLog(state2, action.solo ? action.title + "." : action.title + " — " + state2.creature.name + " et " + state2.twin.other.name + ".", "action");
    const timeResult = advanceTime(state2, action.time);
    checkMilestones(state2);
    return { ok: true, action, applied, ...timeResult };
  }
  function avg(state2, group, key3) {
    const a = Number(state2.creature?.[group]?.[key3] || 0);
    if (!twinAlive(state2)) return a;
    return (a + Number(state2.twin.other[group][key3] || 0)) / 2;
  }
  function twinCampaignOptions(state2) {
    const alive = twinAlive(state2);
    const t = state2.twin || {};
    const ethicsPos = Math.max(0, state2.ethics);
    const ethicsNeg = Math.max(0, -state2.ethics);
    const defs = [
      { id: "twins_inseparable", score: (t.bond || 0) * 0.4 + avg(state2, "personality", "trust") * 0.3 + avg(state2, "needs", "tissue") * 0.15 + ethicsPos * 0.15, threshold: 46, needsBoth: true, reason: "Lien fort entre les jumeaux, confiance et santé." },
      { id: "twins_choir", score: avg(state2, "attributes", "empathy") * 0.3 + (t.bond || 0) * 0.3 + avg(state2, "attributes", "cognition") * 0.25 + (100 - avg(state2, "needs", "stress")) * 0.15, threshold: 44, needsBoth: true, reason: "Empathie, cognition et lien : ils chantent ensemble." },
      { id: "twins_flight", score: avg(state2, "attributes", "mobility") * 0.3 + avg(state2, "attributes", "cognition") * 0.2 + (t.bond || 0) * 0.2 + (100 - state2.suspicion) * 0.3, threshold: 46, needsBoth: true, reason: "Autonomie à deux et faible exposition." },
      { id: "twins_conditioned", score: avg(state2, "attributes", "obedience") * 0.4 + avg(state2, "attributes", "strength") * 0.25 + ethicsNeg * 0.2 + (t.rivalry || 0) * 0.15, threshold: 42, reason: "Obéissance et force obtenues par le conditionnement." },
      { id: "twins_report", score: state2.research * 0.4 + (state2.creature?.surgeryQuality || 0) * 0.2 + Number(state2.stats.effectiveActions || 0) * 0.15 + ethicsNeg * 0.25, threshold: 38, reason: "Étude comparative complète, valeur pour Asclépios." },
      { id: "twins_survivor", score: state2.creature.personality.trust * 0.4 + state2.creature.personality.attachment * 0.3 + state2.creature.needs.tissue * 0.3, threshold: 0, needsDeath: true, reason: "L’un des jumeaux est mort ; l’autre reste." }
    ];
    const usable = defs.filter((d) => (!d.needsBoth || alive) && (!d.needsDeath || !alive));
    const qualified = usable.some((d) => d.score >= d.threshold);
    const fallbackId = qualified ? null : usable.reduce((best, d) => d.score / (d.threshold || 1) > best.score / (best.threshold || 1) ? d : best, usable[0]).id;
    return defs.map((d) => {
      const allowed = usable.includes(d);
      const available = allowed && (d.score >= d.threshold || d.id === fallbackId);
      return {
        ...clone(ENDINGS[d.id]),
        id: d.id,
        score: round(d.score, 1),
        available,
        fallback: d.id === fallbackId,
        reason: !allowed ? d.needsBoth ? "Exige deux sujets vivants." : "Exige la mort de l’un des jumeaux." : d.score >= d.threshold ? d.reason : d.id === fallbackId ? d.reason + " Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie." : d.reason + " Score requis " + d.threshold + ", actuel " + round(d.score) + "."
      };
    });
  }
  function sanitizeTwin(input, state2) {
    if (!isRecord(input)) return null;
    const partIds = isRecord(input.partIds) ? Object.fromEntries(SLOT_DEFS.map((slot) => [slot.id, safeIdentifier(input.partIds[slot.id])])) : twinPartSelection(state2);
    const other = sanitizeCreature(input.other, partIds, state2.market);
    if (!other) return null;
    other.id = safeIdentifier(input.other?.id) || other.id + "-b";
    const attention = {};
    for (const [id, value] of Object.entries(isRecord(input.attention) ? input.attention : {})) {
      if ([state2.creature.id, other.id].includes(id)) attention[id] = finiteInteger(value, 0, 0, 1e3);
    }
    return {
      other,
      partIds,
      bond: round(finiteNumber(input.bond, 30, 0, 100), 1),
      rivalry: round(finiteNumber(input.rivalry, 10, 0, 100), 1),
      imitation: round(finiteNumber(input.imitation, 0, 0, 100), 1),
      attention,
      dead: input.dead ? other.id : null,
      deadName: safeText(input.deadName, "", 28)
    };
  }
  function relationOf(state2, npc) {
    return Number(state2.dialogue?.relations?.[npc] || 0);
  }
  function relationMet(state2, requirements = {}) {
    return Object.entries(requirements).every(([npc, min]) => min >= 0 ? relationOf(state2, npc) >= min : relationOf(state2, npc) <= min);
  }
  function applyRelations(state2, deltas) {
    if (!deltas) return;
    state2.dialogue ||= createDialogueState();
    state2.dialogue.relations ||= {};
    for (const [npc, delta] of Object.entries(deltas)) state2.dialogue.relations[npc] = clamp((state2.dialogue.relations[npc] || 0) + delta, -100, 100);
  }
  var FLAG_KEYS = ["lazarusAlly", "ilseAccepted", "revenantsExist", "haldenReborn", "surgeon"];
  function sanitizeFlags(input) {
    const out = {};
    if (isRecord(input)) {
      for (const key3 of FLAG_KEYS) if (input[key3] === true) out[key3] = true;
    }
    return out;
  }
  function createSurfaceState() {
    return { alert: 0, disguises: {}, visited: {}, incidents: 0 };
  }
  function sanitizeSurface(input) {
    const base = createSurfaceState();
    if (!isRecord(input)) return base;
    base.alert = round(finiteNumber(input.alert, 0, 0, 100), 1);
    base.incidents = finiteInteger(input.incidents, 0, 0, 1e3);
    for (const id of Object.keys(DISGUISES)) {
      const wear = Number(input.disguises?.[id]);
      if (Number.isFinite(wear) && wear > 0) base.disguises[id] = clamp(wear);
    }
    for (const room of ROOMS) if (input.visited?.[room.id] === true) base.visited[room.id] = true;
    return base;
  }
  function guardPositions(hour) {
    const h = (Number(hour) % 24 + 24) % 24;
    return GUARDS.map((guard) => {
      let room = guard.route[guard.route.length - 1][1];
      for (const [start, id] of guard.route) if (h >= start) room = id;
      return { id: guard.id, name: guard.name, room };
    });
  }
  function roomDistance(from, to) {
    if (from === to) return 0;
    const seen = /* @__PURE__ */ new Set([from]);
    let frontier = [from];
    let depth = 0;
    while (frontier.length) {
      depth += 1;
      const next = [];
      for (const id of frontier) for (const link of ROOMS.find((r) => r.id === id)?.links || []) {
        if (link === to) return depth;
        if (!seen.has(link)) {
          seen.add(link);
          next.push(link);
        }
      }
      frontier = next;
    }
    return Infinity;
  }
  function surfaceForecast(state2, roomId, options = {}) {
    const room = ROOMS.find((r) => r.id === roomId);
    if (!room || room.base) return null;
    const travel = 0.5 + roomDistance("morgue", roomId) * 0.25;
    const arrival2 = (state2.hour + travel) % 24;
    const guards = guardPositions(arrival2);
    let detection = Number(room.risk || 0);
    for (const g of guards) {
      if (g.room === roomId) detection += g.id === "sorel" ? 22 : 35;
      else if ((ROOMS.find((r) => r.id === roomId)?.links || []).includes(g.room)) detection += 10;
    }
    if (options.withSubject) detection += MORGUE_RULES.subjectDetection;
    const disguise = options.disguise && (state2.surface?.disguises?.[options.disguise] || 0) > 0 ? DISGUISES[options.disguise] : null;
    if (disguise) detection *= disguise.factor;
    detection *= 1 + (state2.surface?.alert || 0) / 200;
    return { room, travel: round(travel * 2, 2), arrival: round(arrival2, 2), guards: guards.filter((g) => g.room === roomId), detection: round(clamp(detection), 0), disguise };
  }
  function surfaceAvailability(state2, roomId, options = {}) {
    if (state2.act !== 3 || !state2.surface) return { available: false, reason: "Le plan de nuit n’existe qu’à l’acte III." };
    if (state2.phase !== "raising" || !state2.creature) return { available: false, reason: "Aucun sujet éveillé." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    const room = ROOMS.find((r) => r.id === roomId);
    if (!room || room.base) return { available: false, reason: "Destination inconnue." };
    if (state2.surface.visited[roomId]) return { available: false, reason: "Déjà fouillée cette nuit." };
    if (options.withSubject && state2.creature.needs.fatigue >= 85) return { available: false, reason: "Le sujet est trop épuisé." };
    if (options.disguise && !(state2.surface.disguises[options.disguise] > 0)) return { available: false, reason: "Déguisement indisponible : passez par la buanderie." };
    return { available: true, reason: "" };
  }
  function surfaceVisit(state2, roomId, options = {}) {
    const availability = surfaceAvailability(state2, roomId, options);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const forecast = surfaceForecast(state2, roomId, options);
    const room = forecast.room;
    const detected = stateRandom(state2, "surface:" + state2.day + ":" + roomId) * 100 < forecast.detection;
    const rewards = {};
    for (const [key3, range] of Object.entries(room.loot || {})) {
      const [min, max] = range;
      let amount = min + Math.floor(stateRandom(state2, "loot:" + roomId + ":" + key3) * (max - min + 1));
      if (options.withSubject) amount = Math.round(amount * MORGUE_RULES.subjectLootBonus);
      if (detected) amount = Math.floor(amount / 2);
      if (amount > 0) rewards[key3] = amount;
    }
    applyEffects(state2, rewards);
    for (const id of room.disguises || []) if (!detected) state2.surface.disguises[id] = 100;
    if (options.disguise && state2.surface.disguises[options.disguise]) {
      state2.surface.disguises[options.disguise] = clamp(state2.surface.disguises[options.disguise] - MORGUE_RULES.disguiseWear);
      if (state2.surface.disguises[options.disguise] <= 0) delete state2.surface.disguises[options.disguise];
    }
    let incident = false;
    if (detected) {
      state2.surface.alert = clamp(state2.surface.alert + MORGUE_RULES.alertPerDetection);
      applyEffects(state2, { suspicion: MORGUE_RULES.detectionSuspicion * difficultyProfile(state2).suspicionMultiplier });
      if (state2.surface.alert >= MORGUE_RULES.incidentThreshold) {
        incident = true;
        state2.surface.alert = 40;
        state2.surface.incidents += 1;
        applyEffects(state2, { suspicion: MORGUE_RULES.incidentSuspicion });
        addLog(state2, "Incident de sécurité au CHU : la direction ouvre une enquête interne.", "danger");
      }
    }
    if (options.withSubject) {
      applyEffects(state2, { stress: detected ? 10 : 4, perception: 0.8, mobility: 0.6, trust: detected ? -2 : 1 });
      noteAttention(state2, 1);
    }
    state2.surface.visited[roomId] = true;
    state2.stats.actions += 1;
    if (!detected) state2.stats.successfulMissions += 1;
    else state2.stats.failedMissions += 1;
    addLog(state2, room.label + (detected ? " : repéré. " : " : passage discret. ") + (summarizeRewards(rewards) || "Rien de récupérable") + ".", detected ? "danger" : "mission");
    const timeResult = advanceTime(state2, forecast.travel);
    checkMilestones(state2);
    return { ok: true, room, detected, incident, rewards, forecast, ...timeResult };
  }
  function morgueCampaignOptions(state2) {
    const c = state2.creature;
    const sorel = relationOf(state2, "sorel");
    const alert = state2.surface?.alert || 0;
    const revealed = state2.identity?.revealed?.length || 0;
    const ethicsPos = Math.max(0, state2.ethics);
    const ethicsNeg = Math.max(0, -state2.ethics);
    const defs = [
      { id: "morgue_named", score: revealed * 5 + ethicsPos * 0.6 + c.personality.trust * 0.25 + c.attributes.empathy * 0.15, threshold: 45, reason: "Donneurs identifiés, éthique et confiance." },
      { id: "morgue_accomplice", score: Math.max(0, sorel) * 0.6 + c.personality.trust * 0.2 + (100 - state2.suspicion) * 0.2, threshold: 40, needs: sorel >= 20, lock: "Exige une relation d’au moins 20 avec le Dr Sorel.", reason: "Le Dr Sorel vous fait confiance." },
      { id: "morgue_drawer", score: state2.research * 0.3 + c.attributes.obedience * 0.35 + ethicsNeg * 0.35, threshold: 38, reason: "Obéissance, recherche et méthodes froides." },
      { id: "morgue_roof", score: c.attributes.mobility * 0.3 + c.attributes.cognition * 0.2 + c.attributes.perception * 0.2 + (100 - alert) * 0.3, threshold: 46, reason: "Autonomie et faible alerte dans l’hôpital." },
      { id: "morgue_revenants", score: c.personality.trust * 0.3 + c.attributes.empathy * 0.3 + Math.max(0, relationOf(state2, "lazarus")) * 0.8 + c.attributes.cognition * 0.1, threshold: 40, needs: Boolean(state2.flags?.lazarusAlly) && relationOf(state2, "lazarus") > 0, lock: "Exige le retour de Lazarus (fin bienveillante de l’acte I) et son alliance.", reason: "Lazarus et les Revenants libres." },
      { id: "morgue_denounced", score: Math.max(0, -sorel) * 0.8 + state2.suspicion * 0.3, threshold: 40, reason: "Le Dr Sorel s’est retournée contre vous." }
    ];
    const usable = defs.filter((d) => d.needs !== false);
    const qualified = usable.some((d) => d.score >= d.threshold && d.id !== "morgue_denounced");
    const pool = usable.filter((d) => d.id !== "morgue_denounced");
    const fallbackId = qualified ? null : pool.reduce((best, d) => d.score / d.threshold > best.score / best.threshold ? d : best, pool[0]).id;
    return defs.map((d) => {
      const allowed = d.needs !== false;
      const available = allowed && (d.score >= d.threshold || d.id === fallbackId);
      return {
        ...clone(ENDINGS[d.id]),
        id: d.id,
        score: round(d.score, 1),
        available,
        fallback: d.id === fallbackId,
        reason: !allowed ? d.lock : d.score >= d.threshold ? d.reason : d.id === fallbackId ? d.reason + " Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie." : d.reason + " Score requis " + d.threshold + ", actuel " + round(d.score) + "."
      };
    });
  }
  function createFarmState() {
    return { visited: {}, murders: 0, animal: 0, wood: false };
  }
  function sanitizeFarm(input) {
    const base = createFarmState();
    if (!isRecord(input)) return base;
    base.murders = finiteInteger(input.murders, 0, 0, 100);
    base.animal = finiteInteger(input.animal, 0, 0, 100);
    base.wood = input.wood === true;
    for (const src of SOURCES) if (input.visited?.[src.id] === true) base.visited[src.id] = true;
    return base;
  }
  function sourceForecast(state2, sourceId, options = {}) {
    const src = SOURCES.find((s) => s.id === sourceId);
    if (!src || !state2.creature) return null;
    let success = 100 - src.risk * difficultyProfile(state2).suspicionMultiplier;
    if (options.withSubject) success += (getStatValue(state2, src.subjectSkill || "strength") - 30) * 0.3 - 6;
    return { source: src, success: round(clamp(success, 5, 98), 0), time: src.time };
  }
  function sourceAvailability(state2, sourceId, options = {}) {
    if (state2.act !== 4 || !state2.farm) return { available: false, reason: "Les sources n’existent qu’à l’acte IV." };
    if (state2.phase !== "raising" || !state2.creature) return { available: false, reason: "Aucun sujet éveillé." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    const src = SOURCES.find((s) => s.id === sourceId);
    if (!src) return { available: false, reason: "Source inconnue." };
    if (src.minDay && state2.day < src.minDay) return { available: false, reason: "Disponible à partir du jour " + src.minDay + "." };
    if (state2.farm.visited[src.id]) return { available: false, reason: "Déjà fait aujourd’hui." };
    if (options.withSubject && state2.creature.needs.fatigue >= 85) return { available: false, reason: "Le sujet est trop épuisé." };
    if (!canAfford(state2, src.costs)) return { available: false, reason: costReason(state2, src.costs) };
    return { available: true, reason: "" };
  }
  function visitSource(state2, sourceId, options = {}) {
    const availability = sourceAvailability(state2, sourceId, options);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const forecast = sourceForecast(state2, sourceId, options);
    const src = forecast.source;
    payCosts(state2, src.costs);
    const success = stateRandom(state2, "source:" + state2.day + ":" + src.id) * 100 < forecast.success;
    const rewards = {};
    for (const [key3, [min, max]] of Object.entries(src.rewards)) {
      let amount = min + Math.floor(stateRandom(state2, "src-loot:" + src.id + ":" + key3) * (max - min + 1));
      if (options.withSubject) amount = Math.round(amount * 1.3);
      if (!success) amount = Math.floor(amount / 2);
      if (amount > 0) rewards[key3] = amount;
    }
    applyEffects(state2, rewards);
    const fallout = { suspicion: (src.suspicion || 0) * (success ? 1 : 1.75) * difficultyProfile(state2).suspicionMultiplier };
    if (src.ethics) fallout.ethics = src.ethics;
    applyEffects(state2, fallout);
    if (src.murder) {
      state2.farm.murders += 1;
      state2.stats.coerciveActions += 2;
    }
    if ((src.tags || []).includes("animal")) {
      state2.farm.animal += 1;
      applyEffects(state2, { aggression: 1.5 });
    }
    if (options.withSubject) applyEffects(state2, { stress: success ? 4 : 10, strength: 0.6, perception: 0.6, trust: success ? 1 : -2, ...src.murder ? { aggression: 6, empathy: -3, fear: 4 } : {} });
    state2.farm.visited[src.id] = true;
    state2.stats.actions += 1;
    if (success) state2.stats.successfulMissions += 1;
    else state2.stats.failedMissions += 1;
    addLog(state2, src.title + (success ? " : retour sans encombre. " : " : ça a mal tourné. ") + (summarizeRewards(rewards) || "Rien de récupérable") + ".", success ? "mission" : "danger");
    const timeResult = advanceTime(state2, src.time);
    checkMilestones(state2);
    return { ok: true, source: src, success, rewards, ...timeResult };
  }
  function woodAvailability(state2) {
    if (state2.act !== 4 || !state2.farm) return { available: false, reason: "Uniquement à l’acte IV." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (state2.farm.wood) return { available: false, reason: "Le bois est déjà coupé pour aujourd’hui." };
    return { available: true, reason: "" };
  }
  function chopWood(state2, withSubject = false) {
    const availability = woodAvailability(state2);
    if (!availability.available) return { ok: false, reason: availability.reason };
    applyEffects(state2, { power: FARM_RULES.woodPower + (withSubject ? 8 : 0) });
    if (withSubject) applyEffects(state2, { strength: 1, fatigue: 18, stress: -3, trust: 1 });
    state2.farm.wood = true;
    addLog(state2, withSubject ? "Bois coupé avec le sujet. Il manie la hache avec une précision inquiétante." : "Bois coupé pour la nuit.", "action");
    const timeResult = advanceTime(state2, FARM_RULES.woodTime);
    return { ok: true, ...timeResult };
  }
  function farmCampaignOptions(state2) {
    const c = state2.creature;
    const elise = relationOf(state2, "elise");
    const farm = state2.farm || createFarmState();
    const ethicsPos = Math.max(0, state2.ethics);
    const ethicsNeg = Math.max(0, -state2.ethics);
    const defs = [
      { id: "farm_refuge", score: c.personality.trust * 0.3 + c.personality.attachment * 0.2 + (100 - state2.suspicion) * 0.25 + ethicsPos * 0.25, threshold: 44, reason: "Confiance, discrétion et méthodes bienveillantes." },
      { id: "farm_elise", score: Math.max(0, elise) * 0.6 + c.attributes.empathy * 0.2 + c.attributes.mobility * 0.2, threshold: 40, needs: elise >= 25, lock: "Exige une relation d’au moins 25 avec Élise.", reason: "Élise et le sujet se sont choisis." },
      { id: "farm_transfer", score: 60, threshold: 0, needs: Boolean(state2.flags?.ilseAccepted), lock: "Exige d’avoir accepté la demande d’Ilse Halden.", reason: "Le transfert a eu lieu." },
      { id: "farm_beast", score: farm.animal * 6 + c.personality.aggression * 0.5 + c.attributes.strength * 0.15, threshold: 58, needs: farm.animal >= 5 && c.personality.aggression >= 45, lock: "Exige au moins cinq apports de tissus animaux et une agressivité de 45.", reason: "Tissus animaux et agressivité." },
      { id: "farm_cemetery", score: state2.research * 0.3 + ethicsNeg * 0.4 + farm.murders * 15, threshold: 38, reason: "Recherche, profanations et méthodes extrêmes." },
      { id: "farm_gendarmes", score: Math.max(0, -elise) * 0.7 + state2.suspicion * 0.4, threshold: 45, reason: "Élise s’est retournée contre vous, ou le canton sait." }
    ];
    const pool = defs.filter((d) => d.needs !== false && d.id !== "farm_gendarmes");
    const qualified = pool.some((d) => d.score >= d.threshold);
    const fallbackId = qualified ? null : pool.reduce((best, d) => d.score / (d.threshold || 1) > best.score / (best.threshold || 1) ? d : best, pool[0]).id;
    return defs.map((d) => {
      const allowed = d.needs !== false;
      const available = allowed && (d.score >= d.threshold || d.id === fallbackId);
      return {
        ...clone(ENDINGS[d.id]),
        id: d.id,
        score: round(d.score, 1),
        available,
        fallback: d.id === fallbackId,
        reason: !allowed ? d.lock : d.score >= d.threshold ? d.reason : d.id === fallbackId ? d.reason + " Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie." : d.reason + " Score requis " + d.threshold + ", actuel " + round(d.score) + "."
      };
    });
  }
  function flagActive(state2, flag) {
    return Boolean(state2.flags?.[flag] || state2.caisson?.tapes?.includes(flag));
  }
  function createCaissonState() {
    return { tapes: [], tapeDay: -1, negotiated: false };
  }
  function sanitizeCaisson(input) {
    const base = createCaissonState();
    if (!isRecord(input)) return base;
    const ids = TAPES.map((t) => t.id);
    base.tapes = ids.filter((id) => Array.isArray(input.tapes) && input.tapes.includes(id)).slice(0, ids.length);
    base.tapeDay = finiteInteger(input.tapeDay, -1, -1, 1e4);
    base.negotiated = input.negotiated === true;
    return base;
  }
  function tapeAvailability(state2) {
    if (state2.act !== 5 || !state2.caisson) return { available: false, reason: "Uniquement à l’acte V." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (state2.caisson.tapes.length >= TAPES.length) return { available: false, reason: "Toutes les bandes ont été écoutées." };
    if (state2.caisson.tapeDay === state2.day) return { available: false, reason: "Une bande par jour : L-7 a besoin de temps pour encaisser." };
    return { available: true, reason: "" };
  }
  function listenTape(state2) {
    const availability = tapeAvailability(state2);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const tape = TAPES[state2.caisson.tapes.length];
    applyEffects(state2, tape.effects);
    state2.caisson.tapes.push(tape.id);
    if (tape.id === "tape2") findArchive(state2, "a07");
    if (tape.id === "tape4") findArchive(state2, "a08");
    state2.caisson.tapeDay = state2.day;
    state2.stats.actions += 1;
    addLog(state2, tape.title + " — " + tape.text, "event");
    const timeResult = advanceTime(state2, CAISSON_RULES.tapeTime);
    checkMilestones(state2);
    return { ok: true, tape, ...timeResult };
  }
  function negotiationAvailability(state2, factionId) {
    if (state2.act !== 5 || !state2.caisson) return { available: false, reason: "Uniquement à l’acte V." };
    const faction = FACTIONS[factionId];
    if (!faction) return { available: false, reason: "Faction inconnue." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (state2.caisson.negotiated) return { available: false, reason: "Une seule négociation par jour." };
    if (faction.requiresFlag && !flagActive(state2, faction.requiresFlag)) return { available: false, reason: "Ces interlocuteurs n’existent pas dans votre campagne." };
    if (faction.requiresEthics != null && state2.ethics < faction.requiresEthics) return { available: false, reason: "Ils refusent de traiter avec vous : votre éthique est trop basse." };
    const costs = Object.fromEntries(Object.entries(faction.effects).filter(([k, v]) => v < 0 && INVENTORY_KEYS.has(k)).map(([k, v]) => [k, -v]));
    if (!canAfford(state2, costs)) return { available: false, reason: costReason(state2, costs) };
    return { available: true, reason: "" };
  }
  function negotiate(state2, factionId) {
    const availability = negotiationAvailability(state2, factionId);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const faction = FACTIONS[factionId];
    applyEffects(state2, faction.effects);
    applyRelations(state2, { [factionId]: faction.standing });
    state2.caisson.negotiated = true;
    state2.stats.actions += 1;
    if ((faction.effects.ethics || 0) < 0) state2.stats.coerciveActions += 1;
    if ((faction.effects.ethics || 0) > 0) state2.stats.compassionateActions += 1;
    addLog(state2, faction.name + " — " + faction.offer + ".", "action");
    const timeResult = advanceTime(state2, CAISSON_RULES.negotiationTime);
    return { ok: true, faction, ...timeResult };
  }
  function caissonCampaignOptions(state2) {
    const c = state2.creature;
    const rel = (k) => relationOf(state2, k);
    const ethicsPos = Math.max(0, state2.ethics);
    const ethicsNeg = Math.max(0, -state2.ethics);
    const tapes = state2.caisson?.tapes?.length || 0;
    const revealed = state2.identity?.revealed?.length || 0;
    const defs = [
      { id: "campaign_registry", score: Math.max(0, rel("watchers")) * 0.5 + ethicsPos * 0.5 + revealed * 3 + tapes * 2, threshold: 45, reason: "Les Veilleurs, l’éthique et les noms rendus." },
      { id: "campaign_city", score: Math.max(0, rel("revenants")) * 0.6 + c.personality.trust * 0.3 + c.attributes.empathy * 0.1, threshold: 40, needs: flagActive(state2, "revenantsExist"), lock: "Exige que des revenants libres existent dans votre campagne.", reason: "Les Revenants libres vous suivent." },
      { id: "campaign_asclepios", score: Math.max(0, rel("asclepios")) * 0.6 + state2.credits / 25 + ethicsNeg * 0.3, threshold: 45, reason: "Asclépios, l’argent et les compromis." },
      { id: "campaign_halden", score: 55, threshold: 0, needs: flagActive(state2, "haldenReborn"), lock: "Exige qu’Ilse Halden ait été transférée à l’acte IV.", reason: "Ilse Halden vit, dans un autre corps." },
      { id: "campaign_l7", score: c.personality.trust * 0.35 + c.attributes.empathy * 0.25 + tapes * 6 + ethicsPos * 0.2, threshold: 50, reason: "Confiance, empathie et mémoire retrouvée de L-7." },
      { id: "campaign_surgeon", score: 70, threshold: 0, needs: flagActive(state2, "surgeon"), lock: "Exige au moins " + CAISSON_RULES.surgeonMurders + " meurtres au cours de la campagne.", reason: "Vous avez tué pour obtenir des corps." },
      { id: "campaign_valmy", score: state2.suspicion * 0.6 + Math.max(0, -rel("hermes")) * 0.4, threshold: 55, reason: "Hermès a perdu patience." }
    ];
    const pool = defs.filter((d) => d.needs !== false && d.id !== "campaign_valmy");
    const qualified = pool.some((d) => d.score >= d.threshold);
    const fallbackId = qualified ? null : pool.reduce((best, d) => d.score / (d.threshold || 1) > best.score / (best.threshold || 1) ? d : best, pool[0]).id;
    return defs.map((d) => {
      const allowed = d.needs !== false;
      const available = allowed && (d.score >= d.threshold || d.id === fallbackId);
      return {
        ...clone(ENDINGS[d.id]),
        id: d.id,
        score: round(d.score, 1),
        available,
        fallback: d.id === fallbackId,
        reason: !allowed ? d.lock : d.score >= d.threshold ? d.reason : d.id === fallbackId ? d.reason + " Aucun arc n’a franchi son seuil ; cette orientation reste la plus aboutie." : d.reason + " Score requis " + d.threshold + ", actuel " + round(d.score) + "."
      };
    });
  }
  function withCreature(state2, creature, fn) {
    const active = state2.creature;
    state2.creature = creature;
    try {
      return fn();
    } finally {
      state2.creature = active;
    }
  }
  function seasonIndex(state2) {
    return Math.floor((Math.max(1, state2.day) - 1) / GEN_RULES.seasonLength) + 1;
  }
  function pickObjectives(state2) {
    const pool = SEASON_OBJECTIVES.map((o) => o.id);
    const picked = [];
    while (picked.length < 3 && pool.length) picked.push(pool.splice(Math.floor(stateRandom(state2, "objective:" + picked.length) * pool.length), 1)[0]);
    return picked;
  }
  function createCommunity(state2) {
    const community = { members: [], roles: {}, rooms: { ...GEN_RULES.startingRooms }, culture: {}, memorial: [], born: 1, repairDay: -1, season: { index: 1, objectives: [], progress: { membersAdded: 0, roomsBuilt: 0, deaths: 0 } } };
    state2.community = community;
    community.season.objectives = pickObjectives(state2);
    return community;
  }
  function copyGenFields(target, input) {
    if (!target || !isRecord(input)) return;
    const id = safeIdentifier(input.id);
    if (id) target.id = id;
    target.genBorn = finiteInteger(input.genBorn, 1, 0, 1e5);
    target.maxTissue = round(finiteNumber(input.maxTissue, 100, 10, 100), 1);
  }
  function sanitizeFreeCreature(input) {
    if (!isRecord(input)) return null;
    const creature = createCreature([], finiteNumber(input.compatibility, 60, 0, 100), finiteNumber(input.surgeryQuality, 60, 0, 100), safeText(input.name, "Sujet", 28));
    creature.needs = sanitizeStatBlock(input.needs, creature.needs);
    creature.attributes = sanitizeStatBlock(input.attributes, creature.attributes);
    creature.personality = sanitizeStatBlock(input.personality, creature.personality);
    creature.metabolism = { nutritionDrain: round(finiteNumber(input.metabolism?.nutritionDrain, 2.15, 0.1, 10), 3), hydrationDrain: round(finiteNumber(input.metabolism?.hydrationDrain, 2.45, 0.1, 10), 3) };
    creature.parts = [];
    copyGenFields(creature, input);
    return creature;
  }
  function sanitizeCommunity(input, state2) {
    const base = { members: [], roles: {}, rooms: {}, culture: {}, memorial: [], born: 1, repairDay: -1, season: { index: seasonIndex(state2), objectives: [], progress: { membersAdded: 0, roomsBuilt: 0, deaths: 0 } } };
    if (!isRecord(input)) {
      base.season.objectives = pickObjectives(state2);
      return base;
    }
    base.members = (Array.isArray(input.members) ? input.members : []).slice(0, GEN_RULES.maxMembers - 1).map(sanitizeFreeCreature).filter(Boolean);
    const ids = /* @__PURE__ */ new Set([state2.creature.id, ...base.members.map((m) => m.id)]);
    for (const [id, role] of Object.entries(isRecord(input.roles) ? input.roles : {})) if (ids.has(id) && Object.hasOwn(ROLES, role)) base.roles[id] = role;
    for (const room of ROOMS_GEN) {
      const lv = finiteInteger(input.rooms?.[room.id], 0, 0, room.max);
      if (lv) base.rooms[room.id] = lv;
    }
    for (const key3 of ["strength", "mobility", "cognition", "perception", "obedience", "empathy"]) {
      const v = finiteNumber(input.culture?.[key3], 0, 0, GEN_RULES.cultureCap);
      if (v) base.culture[key3] = round(v, 1);
    }
    base.memorial = (Array.isArray(input.memorial) ? input.memorial : []).slice(-50).filter(isRecord).map((m) => ({ name: safeText(m.name, "Sujet", 28), day: finiteInteger(m.day, 0, 0, 1e5), age: finiteInteger(m.age, 0, 0, 1e5), cause: safeText(m.cause, "", 60) }));
    base.born = finiteInteger(input.born, 1, 1, 1e4);
    base.repairDay = finiteInteger(input.repairDay, -1, -1, 1e5);
    const season = isRecord(input.season) ? input.season : {};
    base.season.index = finiteInteger(season.index, seasonIndex(state2), 1, 1e4);
    base.season.objectives = (Array.isArray(season.objectives) ? season.objectives : []).filter((id) => SEASON_OBJECTIVES.some((o) => o.id === id)).slice(0, 3);
    if (!base.season.objectives.length) base.season.objectives = pickObjectives(state2);
    for (const k of ["membersAdded", "roomsBuilt", "deaths"]) base.season.progress[k] = finiteInteger(season.progress?.[k], 0, 0, 1e3);
    return base;
  }
  function communityMembers(state2) {
    if (!state2.community || !state2.creature) return [];
    return [state2.creature, ...state2.community.members];
  }
  function communityCapacity(state2) {
    return Math.min(GEN_RULES.maxMembers, GEN_RULES.baseCapacity + 2 * (state2.community?.rooms?.dorm || 0));
  }
  function addCulture(state2, delta) {
    const c = state2.community;
    if (!c) return;
    const mult = c.rooms.classroom ? 2 : 1;
    for (const [k, v] of Object.entries(delta)) c.culture[k] = round(clamp((c.culture[k] || 0) + v * mult, 0, GEN_RULES.cultureCap), 1);
  }
  function setActiveMember(state2, memberId) {
    const c = state2.community;
    if (!c) return { ok: false, reason: "Uniquement en mode Générations." };
    if (state2.pendingEvent) return { ok: false, reason: "Une situation urgente doit d’abord être résolue." };
    const index = c.members.findIndex((m) => m.id === memberId);
    if (index < 0) return { ok: false, reason: "Membre introuvable." };
    const next = c.members[index];
    c.members[index] = state2.creature;
    state2.creature = next;
    return { ok: true, creature: next };
  }
  function setRole(state2, memberId, role) {
    const c = state2.community;
    if (!c || !Object.hasOwn(ROLES, role)) return { ok: false, reason: "Rôle inconnu." };
    if (!communityMembers(state2).some((m) => m.id === memberId)) return { ok: false, reason: "Membre introuvable." };
    if (role === "none") delete c.roles[memberId];
    else c.roles[memberId] = role;
    return { ok: true };
  }
  function roomAvailability(state2, roomId) {
    const c = state2.community;
    const room = ROOMS_GEN.find((x) => x.id === roomId);
    if (!c || !room) return { available: false, reason: "Salle inconnue." };
    const level = c.rooms[room.id] || 0;
    if (level >= room.max) return { available: false, reason: "Niveau maximal atteint.", level };
    const cost = room.costs[level];
    if (!canAfford(state2, cost)) return { available: false, reason: costReason(state2, cost), level, cost };
    return { available: true, reason: "", level, cost };
  }
  function buildRoom(state2, roomId) {
    const availability = roomAvailability(state2, roomId);
    if (!availability.available) return { ok: false, reason: availability.reason };
    payCosts(state2, availability.cost);
    const room = ROOMS_GEN.find((x) => x.id === roomId);
    state2.community.rooms[room.id] = availability.level + 1;
    state2.community.season.progress.roomsBuilt += 1;
    addLog(state2, room.title + " construite — niveau " + state2.community.rooms[room.id] + ".", "upgrade");
    return { ok: true, room, level: state2.community.rooms[room.id] };
  }
  function newMemberAvailability(state2) {
    const c = state2.community;
    if (!c) return { available: false, reason: "Uniquement en mode Générations." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (!c.rooms.surgery) return { available: false, reason: "Construisez d’abord un bloc opératoire." };
    if (communityMembers(state2).length >= communityCapacity(state2)) return { available: false, reason: "Plus de place : agrandissez le dortoir." };
    if (!canAfford(state2, GEN_RULES.newSubjectCost)) return { available: false, reason: costReason(state2, GEN_RULES.newSubjectCost) };
    return { available: true, reason: "" };
  }
  function addMember(state2, name) {
    const availability = newMemberAvailability(state2);
    if (!availability.available) return { ok: false, reason: availability.reason };
    payCosts(state2, GEN_RULES.newSubjectCost);
    const c = state2.community;
    c.born += 1;
    const market = generatePartMarket(state2.seed + ":gen:" + c.born, Infinity);
    const parts = SLOT_DEFS.map((slot) => {
      const list = market[slot.id] || [];
      return list[Math.floor(stateRandom(state2, "gen-part:" + c.born + slot.id) * list.length)];
    }).filter(Boolean);
    const compatibility = calculateCompatibility(parts);
    const quality = clamp(55 + 8 * (c.rooms.surgery || 0) + stateRandom(state2, "gen-q:" + c.born) * 15);
    const creature = createCreature(parts, compatibility, quality, String(name || "").trim() || "Sujet " + c.born);
    creature.id = creature.id + "-g" + c.born;
    creature.genBorn = state2.day;
    creature.maxTissue = 100;
    for (const [k, v] of Object.entries(c.culture)) creature.attributes[k] = clamp((creature.attributes[k] || 0) + v);
    c.members.push(creature);
    c.season.progress.membersAdded += 1;
    state2.stats.actions += 1;
    addLog(state2, creature.name + " rejoint la communauté. La culture du laboratoire lui est transmise dès l’éveil.", "major");
    const timeResult = advanceTime(state2, GEN_RULES.newSubjectTime);
    return { ok: true, creature, ...timeResult };
  }
  function repairAvailability(state2, memberId) {
    const c = state2.community;
    if (!c?.rooms?.workshop) return { available: false, reason: "Construisez l’atelier de prothèses." };
    if (c.repairDay === state2.day) return { available: false, reason: "Une réparation par jour." };
    const m = communityMembers(state2).find((x) => x.id === memberId);
    if (!m) return { available: false, reason: "Membre introuvable." };
    if ((m.maxTissue ?? 100) >= 100) return { available: false, reason: "Aucune usure à réparer." };
    if (!canAfford(state2, { scrap: 3, research: 5 })) return { available: false, reason: costReason(state2, { scrap: 3, research: 5 }) };
    return { available: true, reason: "" };
  }
  function repairMember(state2, memberId) {
    const availability = repairAvailability(state2, memberId);
    if (!availability.available) return { ok: false, reason: availability.reason };
    payCosts(state2, { scrap: 3, research: 5 });
    const m = communityMembers(state2).find((x) => x.id === memberId);
    m.maxTissue = clamp((m.maxTissue ?? 100) + 10, 10, 100);
    state2.community.repairDay = state2.day;
    addLog(state2, m.name + " : prothèse posée. Intégrité maximale " + Math.round(m.maxTissue) + " %.", "action");
    return { ok: true, member: m };
  }
  function memberAge(state2, m) {
    return Math.max(0, state2.day - (m.genBorn ?? 1));
  }
  function processCommunityDay(state2) {
    const c = state2.community;
    const all = communityMembers(state2);
    const rooms2 = c.rooms;
    const daily = {};
    if (rooms2.greenhouse) daily.nutrients = rooms2.greenhouse;
    if (rooms2.cistern) daily.hydrationPacks = rooms2.cistern;
    if (rooms2.radio) daily.suspicion = -1;
    if (rooms2.infirmary) daily.antiseptic = 1;
    if (Object.keys(daily).length) applyEffects(state2, daily);
    for (const m of all) {
      withCreature(state2, m, () => {
        const fx = {};
        if (rooms2.infirmary) fx.infection = -3;
        if (rooms2.music) fx.stress = -3;
        if (rooms2.library) fx.cognition = 0.4;
        if (Object.keys(fx).length) applyEffects(state2, fx);
        const age = memberAge(state2, m);
        if (age >= GEN_RULES.agingStartDay && state2.day % 7 === 0) m.maxTissue = clamp((m.maxTissue ?? 100) - GEN_RULES.agingPerWeek * (rooms2.stasis ? 0.5 : 1), 10, 100);
        if (m.needs.tissue > (m.maxTissue ?? 100)) m.needs.tissue = m.maxTissue;
      });
      const role = c.roles[m.id];
      if (role === "carer") {
        for (const other of all) if (other !== m) withCreature(state2, other, () => applyEffects(state2, { tissue: 2, infection: -2 }));
      }
      if (role === "guard") applyEffects(state2, { suspicion: -1 });
      if (role === "scout") withCreature(state2, m, () => applyEffects(state2, { fatigue: 5 }));
      if (role === "teacher") {
        const best = ["strength", "mobility", "cognition", "perception", "empathy"].reduce((a, k) => m.attributes[k] > m.attributes[a] ? k : a, "cognition");
        addCulture(state2, { [best]: 0.5 });
      }
    }
    const index = seasonIndex(state2);
    if (index > c.season.index) closeSeason(state2, index);
  }
  function objectiveMet(state2, objective) {
    const c = state2.community;
    const all = communityMembers(state2);
    const avg2 = (group, key3) => all.reduce((s, m) => s + m[group][key3], 0) / Math.max(1, all.length);
    switch (objective.test) {
      case "membersAdded":
        return c.season.progress.membersAdded >= objective.target;
      case "suspicionBelow":
        return state2.suspicion < objective.target;
      case "roomsBuilt":
        return c.season.progress.roomsBuilt >= objective.target;
      case "avgCognition":
        return avg2("attributes", "cognition") >= objective.target;
      case "avgTrust":
        return avg2("personality", "trust") >= objective.target;
      case "noDeaths":
        return c.season.progress.deaths === 0;
      case "cultureTotal":
        return Object.values(c.culture).reduce((a, b) => a + b, 0) >= objective.target;
      case "credits":
        return state2.credits >= objective.target;
      default:
        return false;
    }
  }
  function seasonStatus(state2) {
    const c = state2.community;
    if (!c) return [];
    return c.season.objectives.map((id) => {
      const o = SEASON_OBJECTIVES.find((x) => x.id === id);
      return { ...o, met: objectiveMet(state2, o) };
    });
  }
  function closeSeason(state2, nextIndex) {
    const c = state2.community;
    const results = seasonStatus(state2);
    let met = 0;
    for (const o of results) if (o.met) {
      met += 1;
      applyEffects(state2, o.reward);
    }
    addLog(state2, "Fin de la saison " + c.season.index + " : " + met + "/" + results.length + " objectifs atteints.", met ? "milestone" : "day");
    applyEffects(state2, { suspicion: -GEN_RULES.seasonSuspicionRelief });
    c.season = { index: nextIndex, objectives: [], progress: { membersAdded: 0, roomsBuilt: 0, deaths: 0 } };
    c.season.objectives = pickObjectives(state2);
    state2.eventsSeen = state2.eventsSeen.filter((id) => id === "gen_burial");
  }
  function buryMember(state2, m, cause) {
    const c = state2.community;
    c.memorial.push({ name: m.name, day: state2.day, age: memberAge(state2, m), cause });
    c.season.progress.deaths += 1;
    delete c.roles[m.id];
    addLog(state2, m.name + " est mort (" + cause + "). Son nom entre dans l’ossuaire.", "danger");
  }
  function resolveCommunityDeaths(state2) {
    const c = state2.community;
    const dead = (m) => m.needs.tissue <= 0 || m.needs.infection >= 100;
    for (const m of [...c.members]) if (dead(m)) {
      c.members = c.members.filter((x) => x !== m);
      buryMember(state2, m, "effondrement");
    }
    if (dead(state2.creature) && c.members.length) {
      const old = state2.creature;
      state2.creature = c.members.shift();
      buryMember(state2, old, "effondrement");
    }
  }
  function killOldest(state2) {
    const c = state2.community;
    const all = communityMembers(state2);
    if (all.length < 2) return;
    const oldest = all.reduce((a, m) => memberAge(state2, m) > memberAge(state2, a) ? m : a, all[0]);
    if (oldest === state2.creature) {
      state2.creature = c.members.shift();
    } else c.members = c.members.filter((x) => x !== oldest);
    buryMember(state2, oldest, "à sa demande");
  }
  function endLineage(state2) {
    if (!state2.community) return { ok: false, reason: "Uniquement en mode Générations." };
    if (state2.day < GEN_RULES.seasonLength) return { ok: false, reason: "Terminez au moins une saison avant de clore la lignée." };
    state2.ending = { id: "generations_legacy", ...clone(ENDINGS.generations_legacy), day: state2.day, hour: state2.hour };
    state2.phase = "ending";
    state2.pendingEvent = null;
    addLog(state2, ENDINGS.generations_legacy.title, "major");
    return { ok: true, ending: state2.ending };
  }
  var KNOWLEDGE_IDS = new Set(KNOWLEDGE_NODES.map((n) => n.id));
  function sanitizeKnowledge(input) {
    return [...new Set((Array.isArray(input) ? input : []).filter((id) => KNOWLEDGE_IDS.has(id)))];
  }
  function knowledgeEffect(state2, key3) {
    let value = null;
    for (const id of state2.knowledge || []) {
      const fx = KNOWLEDGE_NODES.find((n) => n.id === id)?.effect || {};
      if (!(key3 in fx)) continue;
      const v = fx[key3];
      if (typeof v === "object") value = { ...value || {}, ...v };
      else if (["decay", "missionSuspicion", "graftRejection"].includes(key3)) value = (value ?? 1) * v;
      else value = (value ?? 0) + v;
    }
    return value;
  }
  function findArchive(state2, id) {
    state2.archivesFound ||= [];
    const candidates = ARCHIVES.map((a) => a.id).filter((a) => !state2.archivesFound.includes(a));
    const target = id && !state2.archivesFound.includes(id) ? id : !id && candidates.length ? candidates[Math.floor(stateRandom(state2, "archive:" + candidates.length) * candidates.length)] : null;
    if (!target) return null;
    state2.archivesFound.push(target);
    const archive = ARCHIVES.find((a) => a.id === target);
    addLog(state2, "Archive LAZARE trouvée : " + archive.title + ".", "milestone");
    return archive;
  }
  function touchAvailability(state2, slotId, mode) {
    if (state2.phase !== "raising" || !state2.creature) return { available: false, reason: "Aucun sujet éveillé." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (!SLOT_DEFS.some((s) => s.id === slotId)) return { available: false, reason: "Zone inconnue." };
    const def = TOUCH_MODES[mode];
    if (!def) return { available: false, reason: "Geste inconnu." };
    if (state2.touch?.day === state2.day && state2.touch.done.includes(slotId)) return { available: false, reason: "Déjà touché aujourd’hui." };
    if (def.costs && !canAfford(state2, def.costs)) return { available: false, reason: costReason(state2, def.costs) };
    return { available: true, reason: "" };
  }
  function touchBody(state2, slotId, mode) {
    const availability = touchAvailability(state2, slotId, mode);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const def = TOUCH_MODES[mode];
    if (def.costs) payCosts(state2, def.costs);
    const effects = applyEffects(state2, def.effects);
    if (state2.touch?.day !== state2.day) state2.touch = { day: state2.day, done: [] };
    state2.touch.done.push(slotId);
    const memory = state2.identity?.revealed?.includes(slotId) ? DONOR_FRAGMENTS[slotId]?.memory : "";
    if ((def.effects.trust || 0) > 0) state2.stats.compassionateActions += 1;
    const timeResult = advanceTime(state2, 0.25);
    return { ok: true, mode: def, reaction: TOUCH_SLOT_REACTIONS[slotId], memory, effects, ...timeResult };
  }
  function crisisAvailability(state2) {
    if (state2.phase !== "raising" || !state2.creature) return { available: false, reason: "Aucun sujet éveillé." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    const c = state2.creature;
    if (c.needs.stress < CRISIS_RULES.minStress && c.personality.aggression < CRISIS_RULES.minAggression) return { available: false, reason: "Aucune crise en cours (stress " + CRISIS_RULES.minStress + " ou agressivité " + CRISIS_RULES.minAggression + " requis)." };
    return { available: true, reason: "" };
  }
  function crisisSequence(state2) {
    const steps = Math.max(3, CRISIS_RULES.steps + (knowledgeEffect(state2, "crisisSteps") || 0));
    return Array.from({ length: steps }, (_, i) => ({ key: CRISIS_RULES.keys[Math.floor(stateRandom(state2, "crisis-key:" + i) * CRISIS_RULES.keys.length)], prompt: CRISIS_PROMPTS[Math.floor(stateRandom(state2, "crisis-prompt:" + i) * CRISIS_PROMPTS.length)] }));
  }
  function resolveCrisis(state2, hits, total) {
    const availability = crisisAvailability(state2);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const ratio = clamp(Number(hits) / Math.max(1, Number(total)), 0, 1);
    const effects = applyEffects(state2, { stress: -(10 + ratio * 25), aggression: -ratio * 8, trust: round(ratio * 5 - (1 - ratio) * 3, 1), fear: round((1 - ratio) * 4, 1) });
    if (ratio === 1) state2.stats.perfectCrisis = true;
    state2.stats.actions += 1;
    addLog(state2, "Crise contenue (" + Math.round(ratio * 100) + " % de gestes justes).", ratio >= 0.6 ? "action" : "danger");
    const timeResult = advanceTime(state2, CRISIS_RULES.time);
    return { ok: true, ratio, effects, ...timeResult };
  }
  function sanitizeGrafts(input) {
    const out = {};
    if (!isRecord(input)) return out;
    for (const slot of SLOT_DEFS) {
      const g = input[slot.id];
      if (!isRecord(g)) continue;
      out[slot.id] = { label: safeText(g.label, "Module greffé", 60), trait: safeText(g.trait, "", 60), quality: round(finiteNumber(g.quality, 60, 0, 100)), provenance: Object.hasOwn(PROVENANCES, g.provenance) ? g.provenance : "grey", grafted: true };
    }
    return out;
  }
  function graftOffers(state2, slotId) {
    const market = generatePartMarket(state2.seed + ":graft:" + state2.day, Infinity);
    return (market[slotId] || []).slice(0, 3);
  }
  function graftAvailability(state2, slotId, partId) {
    if (state2.phase !== "raising" || !state2.creature) return { available: false, reason: "Aucun sujet éveillé." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (state2.grafts?.[slotId]) return { available: false, reason: "Cet emplacement a déjà été regreffé dans ce protocole." };
    const part = graftOffers(state2, slotId).find((p) => p.id === partId);
    if (!part) return { available: false, reason: "Module indisponible aujourd’hui." };
    if (state2.creature.needs.tissue < 40) return { available: false, reason: "Intégrité trop faible pour opérer." };
    if (state2.credits < part.price) return { available: false, reason: "Budget insuffisant : " + Math.ceil(part.price - state2.credits) + " crédits manquants." };
    return { available: true, reason: "", part };
  }
  function graftModule(state2, slotId, partId) {
    const availability = graftAvailability(state2, slotId, partId);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const part = availability.part;
    state2.credits = round(state2.credits - part.price, 1);
    const old = state2.creature.parts.find((p) => p.slotId === slotId);
    const delta = {};
    const keys2 = ["strength", "mobility", "cognition", "perception", "obedience", "empathy", "aggression", "curiosity", "attachment", "fear", "trust"];
    for (const key3 of keys2) {
      const d = Number(part.mods?.[key3] || 0) - Number(old?.mods?.[key3] || 0);
      if (d) delta[key3] = d;
    }
    applyEffects(state2, delta);
    const rejection = (GRAFT_RULES.baseRejection + (100 - part.quality) * 0.2) * (knowledgeEffect(state2, "graftRejection") || 1);
    const rejected = stateRandom(state2, "graft:" + slotId + state2.day) * 100 < rejection;
    applyEffects(state2, { trust: -GRAFT_RULES.trustCost, stress: GRAFT_RULES.stressCost, ...rejected ? { infection: 20, tissue: -10 } : { tissue: 4 } });
    const graft = { label: part.label, trait: part.trait, quality: part.quality, provenance: part.provenance, grafted: true };
    state2.grafts[slotId] = graft;
    state2.creature.parts = state2.creature.parts.map((p) => p.slotId === slotId ? { ...p, ...part, grafted: true } : p);
    if (state2.identity?.revealed?.includes(slotId)) {
      state2.identity.revealed = state2.identity.revealed.filter((id) => id !== slotId);
      addLog(state2, "Le souvenir lié à l’ancien module s’efface avec lui.", "event");
    }
    state2.stats.grafts = (state2.stats.grafts || 0) + 1;
    addLog(state2, "Greffe secondaire : " + part.label + (rejected ? " — rejet partiel." : " — prise réussie."), rejected ? "danger" : "action");
    const timeResult = advanceTime(state2, GRAFT_RULES.time);
    return { ok: true, part, rejected, rejection: round(rejection), ...timeResult };
  }
  function excursionAvailability(state2, id) {
    const ex = EXCURSIONS.find((e) => e.id === id);
    if (!ex) return { available: false, reason: "Sortie inconnue." };
    if (state2.phase !== "raising" || !state2.creature) return { available: false, reason: "Aucun sujet éveillé." };
    if (!ex.acts.includes(state2.act || 1)) return { available: false, reason: "Pas dans cet acte." };
    if (state2.excursions?.done?.includes(id)) return { available: false, reason: "Déjà faite dans cette partie." };
    if (state2.excursions?.active) return { available: false, reason: "Une sortie est déjà en cours." };
    if (state2.pendingEvent) return { available: false, reason: "Une situation urgente doit d’abord être résolue." };
    if (state2.day < ex.minDay) return { available: false, reason: "Disponible à partir du jour " + ex.minDay + "." };
    if (ex.requiresFlag && !flagActive(state2, ex.requiresFlag)) return { available: false, reason: "Cette piste n’existe pas dans votre campagne." };
    if (ex.withSubject && state2.creature.needs.fatigue >= 85) return { available: false, reason: "Le sujet est trop épuisé." };
    return { available: true, reason: "" };
  }
  function availableExcursions(state2) {
    return EXCURSIONS.filter((ex) => ex.acts.includes(state2.act || 1));
  }
  function excursionEnv(state2, ex) {
    return { random: (salt) => stateRandom(state2, "exc:" + ex.id + ":" + salt), stat: (key3) => state2.creature ? getStatValue(state2, key3) : 0, research: state2.research };
  }
  function enterScene(state2, ex, scene) {
    const active = state2.excursions.active;
    active.node = scene;
    active.run.phase = "scene";
  }
  function startExcursion(state2, id) {
    const availability = excursionAvailability(state2, id);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const ex = EXCURSIONS.find((e) => e.id === id);
    state2.excursions.active = { id, node: null, run: createRun(ex, excursionEnv(state2, ex)) };
    const scene = immediateScene(ex, state2.excursions.active.run);
    if (scene) enterScene(state2, ex, scene);
    return { ok: true, excursion: ex };
  }
  function completeExcursion(state2, ex) {
    const run = state2.excursions.active.run;
    state2.excursions.done.push(ex.id);
    state2.excursions.active = null;
    state2.stats.actions += 1;
    if (ex.withSubject && state2.creature) applyEffects(state2, { fatigue: 12, perception: 1, mobility: 0.5 });
    const rating = stealthRating(run);
    if (rating === "Fantôme") applyEffects(state2, { suspicion: -2 });
    state2.stats.excursionGhost = (state2.stats.excursionGhost || 0) + (rating === "Fantôme" ? 1 : 0);
    addLog(state2, "Sortie : " + ex.title + " — terminée (" + rating + ").", "mission");
    const timeResult = advanceTime(state2, ex.time + (run.turn > 80 ? 1 : 0));
    checkMilestones(state2);
    return { rating, ...timeResult };
  }
  function failExcursion(state2, ex, effects) {
    state2.excursions.done.push(ex.id);
    state2.excursions.active = null;
    applyEffects(state2, effects);
    addLog(state2, "Sortie : " + ex.title + " — repéré, retraite précipitée.", "danger");
    return advanceTime(state2, ex.time);
  }
  var PLAY_EFFECT_KEYS = /* @__PURE__ */ new Set(["credits", "research", "suspicion", "ethics", "stabilizer", "antiseptic", "stress", "trust", "empathy", "attachment", "fear", "obedience"]);
  function excursionAction(state2, action, arg) {
    const active = state2.excursions?.active;
    if (!active) return { ok: false, reason: "Aucune sortie en cours." };
    const ex = EXCURSIONS.find((e) => e.id === active.id);
    const run = active.run;
    if (active.node) return { ok: false, reason: "Une scène est en cours." };
    const env = excursionEnv(state2, ex);
    let result;
    switch (action) {
      case "move":
        result = moveRun(ex, run, arg, env);
        break;
      case "wait":
        result = waitRun(ex, run, env);
        break;
      case "sneak":
        run.sneak = !run.sneak;
        return { ok: true, sneak: run.sneak };
      case "search":
        result = searchRun(ex, run, env);
        break;
      case "haggle-open":
        return haggleOpen(ex, run, env);
      case "haggle":
        result = haggleAct(ex, run, arg, env);
        break;
      case "gesture-open":
        return gestureOpen(ex, run);
      case "gesture-ready":
        return gestureReady(run);
      case "gesture":
        result = gestureInput(ex, run, arg);
        break;
      case "safe":
        result = safeInput(ex, run, arg, env);
        break;
      default:
        return { ok: false, reason: "Action inconnue." };
    }
    if (!result.ok) return result;
    if (result.effects && action === "haggle" && result.effects.credits && state2.credits < -result.effects.credits) {
      run.haggle.done = false;
      run.haggle.deal = false;
      return { ok: false, reason: "Budget insuffisant." };
    }
    const texts = [];
    if (result.text) texts.push(result.text);
    if (result.search) {
      const s = result.search;
      texts.push(s.text);
      if (s.explicit && state2.settings?.explicit) texts.push(s.explicit);
      if (s.effects) applyEffects(state2, s.effects);
      if (s.archive) {
        const a = findArchive(state2, s.archive);
        if (a) texts.push("Archive : " + a.title + ".");
      }
      if (s.flag === "battery" && run.battery !== null) run.battery = Math.min(70, run.battery + 40);
    }
    if (result.effects) {
      const fx = {};
      for (const [k, v] of Object.entries(result.effects)) if (PLAY_EFFECT_KEYS.has(k)) fx[k] = v;
      applyEffects(state2, fx);
    }
    for (const e of result.events || []) {
      if (e.text) texts.push(e.text);
      if (e.effects && e.type !== "spotted") applyEffects(state2, e.effects);
    }
    const spotted = (result.events || []).find((e) => e.type === "spotted");
    if (spotted) {
      const t = failExcursion(state2, ex, spotted.effects);
      return { ok: true, spotted: true, texts, ended: true, ...t };
    }
    if (result.exit) {
      const t = completeExcursion(state2, ex);
      return { ok: true, texts, ended: true, completed: true, ...t };
    }
    if (result.scene) enterScene(state2, ex, result.scene);
    return { ok: true, texts, scene: result.scene || null, ...result, events: void 0 };
  }
  function excursionChoiceAvailability(state2, choice) {
    if (choice.costs && !canAfford(state2, choice.costs)) return { available: false, reason: costReason(state2, choice.costs) };
    return { available: true, reason: "" };
  }
  function chooseExcursion(state2, choiceId) {
    const active = state2.excursions?.active;
    const ex = EXCURSIONS.find((e) => e.id === active?.id);
    const node = ex?.nodes[active.node];
    const choice = node?.choices.find((c) => c.id === choiceId);
    if (!choice) return { ok: false, reason: "Choix inconnu." };
    const check = excursionChoiceAvailability(state2, choice);
    if (!check.available) return { ok: false, reason: check.reason };
    if (choice.costs) payCosts(state2, choice.costs);
    const run = active.run;
    let outcome = choice;
    let passed = true;
    if (choice.check) {
      const value = (choice.check.stat === "research" ? state2.research : getStatValue(state2, choice.check.stat)) + (run.bonus[choice.check.stat] || 0);
      passed = value + stateRandom(state2, "excursion:" + ex.id + choiceId) * 12 >= choice.check.min;
      if (!passed && choice.fail) outcome = choice.fail;
    }
    if (outcome.effects) applyEffects(state2, outcome.effects);
    if (outcome.play) applyPlay(run, outcome.play);
    if (passed && choice.archive) findArchive(state2, choice.archive);
    if (ex.withSubject && outcome === choice && (choice.effects?.trust || 0) > 0) state2.stats.compassionateActions += 1;
    run.log.push(choice.label);
    run.log = run.log.slice(-8);
    active.node = null;
    if (outcome.end || choice.end && !outcome.next) {
      run.phase = "exit";
      run.target = null;
    } else {
      run.phase = "explore";
      run.target = outcome.next || choice.next;
      const scene = immediateScene(ex, run);
      if (scene) enterScene(state2, ex, scene);
    }
    return { ok: true, text: outcome.text || "", passed, ended: false, exitPhase: run.phase === "exit" };
  }
  function abandonExcursion(state2) {
    if (!state2.excursions?.active) return { ok: false, reason: "Aucune sortie en cours." };
    const ex = EXCURSIONS.find((e) => e.id === state2.excursions.active.id);
    state2.excursions.done.push(ex.id);
    state2.excursions.active = null;
    addLog(state2, "Sortie abandonnée : " + ex.title + ".", "danger");
    return { ok: true, ...advanceTime(state2, Math.ceil(ex.time / 2)) };
  }

  // src/campaign.js
  var CAMPAIGN_KEY = "lazarus-assembly-campaign-v1";
  var ACTS = [
    { id: 1, title: "Acte I — Lazarus", place: "Sous-sol 17", pitch: "Assembler, éveiller et protéger un premier revenant pendant quatorze jours.", playable: true },
    { id: 2, title: "Acte II — Les Jumeaux", place: "Sous-sol 17 réaménagé", pitch: "Deux sujets issus du même accident, qui partagent les mêmes souvenirs. Débloqué après une fin de l’acte I.", playable: true, requiresAct: 1 },
    { id: 3, title: "Acte III — La Morgue", place: "CHU Saint-Aubert", pitch: "Un sujet fait de corps que personne n’a réclamés, au cœur d’un hôpital en activité. Débloqué après une fin de l’acte II.", playable: true, requiresAct: 2 },
    { id: 4, title: "Acte IV — La Ferme", place: "Ferme Delorme", pitch: "Plus de marché. Trouver soi-même ses morts, en plein hiver. Débloqué après une fin de l’acte III.", playable: true, requiresAct: 3 },
    { id: 5, title: "Acte V — Le Caisson", place: "Laboratoire LAZARE", pitch: "Réparer le premier revenant, conservé depuis 1996. Toutes les factions convergent. Débloqué après une fin de l’acte IV.", playable: true, requiresAct: 4 },
    { id: 6, title: "Générations", place: "Le laboratoire, après", pitch: "Bac à sable sans fin : saisons, vieillissement, salles, communauté de six sujets et culture transmise. Débloqué après une fin de campagne.", playable: true, requiresAct: 5 }
  ];
  var PROLOGUE = {
    cinematic: { id: "prologue", title: "Prologue — La Main", shots: [
      { art: ["core", "setup"], kicker: "SOUS-SOL 17 // 02:13", lines: ["Avant le corps entier, ORPHÉE exige une preuve.", "Une seule pièce. Un seul réveil."], sfx: "ambient" },
      { art: ["core", "surgery"], kicker: "GLACIÈRE N° 1", lines: ["Une main droite. Les ongles propres.", "Une alliance que personne n’a pensé à retirer."], explicit: ["Une main droite, tranchée net au poignet, l’os blanc au centre d’un anneau de chair sombre.", "Une alliance que personne n’a pensé à retirer."], sfx: "click" },
      { art: ["effects", "awakening"], kicker: "IMPULSION", lines: ["Les doigts se replient un par un, comme sur un clavier."], explicit: ["Les tendons se contractent sous la peau grise ; les doigts se replient un par un, comme sur un clavier."], sfx: "heartbeat" },
      { art: ["events", "old_song"], kicker: "", lines: ["Elle joue. Trois notes. Toujours les mêmes."], sfx: "success" }
    ] },
    steps: [
      { id: "night1", kicker: "NUIT 1", text: "La main tapote le plateau d’acier : trois notes, une pause, trois notes. Le rythme ne change pas quand vous approchez.", explicit: "La main tapote le plateau d’acier ; à chaque note, un peu de liquide rosé perle à la coupe du poignet.", choices: [
        { id: "touch", label: "Poser un doigt sur sa paume", text: "Les doigts se referment sur le vôtre, sans serrer.", effects: { bond: 2 } },
        { id: "measure", label: "Brancher les capteurs", text: "Le rythme correspond à une mélodie : un réflexe moteur appris pendant des années.", effects: { research: 2 } },
        { id: "strap", label: "La sangler au plateau", text: "La main se débat une minute, puis s’immobilise. Le rythme reprend, plus faible.", effects: { control: 2 } }
      ] },
      { id: "night2", kicker: "NUIT 2", text: "Vous mettez un vieux disque de piano. La main s’arrête, puis suit la musique avec un temps de retard, comme si elle reconnaissait l’air.", choices: [
        { id: "let", label: "Laisser jouer jusqu’au bout", text: "Au dernier accord, la main reste ouverte, paume vers le haut.", effects: { bond: 2 } },
        { id: "test", label: "Changer de morceau toutes les trente secondes", text: "Elle ne réagit qu’à une seule pièce. Vous notez le titre.", effects: { research: 2 } },
        { id: "cut", label: "Couper la musique net", text: "Les doigts se crispent et grattent l’acier.", effects: { control: 1 } }
      ] },
      { id: "night3", kicker: "NUIT 3", text: "L’alliance est gravée : « Pour R., toujours ». La main se dégrade déjà : sans corps, le NEX ne tiendra pas une semaine.", explicit: "L’alliance est gravée : « Pour R., toujours ». La peau du dos de la main se marbre de vert et l’odeur commence à monter.", choices: [
        { id: "search", label: "Chercher qui était « R. »", text: "Un avis de décès : un pianiste de bar, mort d’un AVC à cinquante-huit ans. Personne n’a réclamé le corps.", effects: { bond: 1, research: 1 } },
        { id: "sample", label: "Prélever le NEX restant", text: "Vous récupérez quelques millilitres de gel encore actif.", effects: { research: 2 } },
        { id: "ignore", label: "Ne rien chercher", text: "Ce n’est qu’un échantillon. Il ne doit pas avoir de nom.", effects: { control: 1 } }
      ] }
    ],
    outcomes: [
      { id: "bury", label: "L’enterrer avec son alliance", text: "Vous l’enterrez sous un arbre du square, à quatre heures du matin. Vous savez au moins ce que vous ne voulez pas devenir.", modifiers: { ethics: 6, trust: 4 } },
      { id: "keep", label: "La garder en stase", text: "Elle restera dans le caisson, battant sa mesure. Le premier sujet l’entendra peut-être.", modifiers: { research: 8, empathy: 3 } },
      { id: "study", label: "La disséquer pour comprendre", text: "Vous apprenez tout ce qu’une main peut enseigner sur le NEX. Le rythme s’arrête sous la lame.", explicit: "Vous l’ouvrez de la paume au poignet et suivez le NEX jusque dans les gaines des tendons. Le rythme s’arrête sous la lame, à la deuxième note.", modifiers: { research: 18, ethics: -5 } }
    ]
  };
  var ENDING_CONSEQUENCES = {
    collapse: "L’échec reste dans les archives : ORPHÉE réduira votre budget au prochain acte.",
    raid: "La Cellule Hermès ouvre un dossier à votre nom. La pression administrative de départ augmentera.",
    escape: "Un revenant erre dans Varenne. Il pourrait rejoindre les Revenants libres à l’acte III.",
    person: "Lazarus reviendra comme allié à l’acte III. Mme Ferrand apprend peut-être la vérité.",
    companion: "Lazarus restera à vos côtés et pourra aider aux soins de l’acte II.",
    weapon: "ORPHÉE est satisfait. La Fondation Asclépios s’intéresse désormais à vous.",
    release: "Un revenant vit libre sous une fausse identité. Les Veilleurs s’en souviendront.",
    research: "Le protocole circule. Asclépios a une avance et vous doit une faveur.",
    ...TWIN_CONSEQUENCES,
    ...MORGUE_CONSEQUENCES,
    ...FARM_CONSEQUENCES,
    ...Object.fromEntries(Object.entries(CAMPAIGN_EPILOGUES).map(([id, lines]) => [id, lines.join(" ")])),
    ...Object.fromEntries(Object.entries(GEN_EPILOGUES).map(([id, lines]) => [id, lines.join(" ")]))
  };
  function createCampaign() {
    return { version: 1, prologue: { done: false, choices: [], outcome: null }, results: [], meta: createMeta() };
  }
  function sanitizeCampaign(input) {
    const base = createCampaign();
    if (!input || typeof input !== "object") return base;
    const stepIds = PROLOGUE.steps.map((step) => step.id);
    const p = input.prologue || {};
    base.prologue.choices = (Array.isArray(p.choices) ? p.choices : []).filter((entry, index) => entry && entry.step === stepIds[index] && PROLOGUE.steps[index].choices.some((c) => c.id === entry.choice)).map((e) => ({ step: e.step, choice: e.choice }));
    base.prologue.outcome = PROLOGUE.outcomes.some((o) => o.id === p.outcome) ? p.outcome : null;
    base.prologue.done = Boolean(base.prologue.outcome);
    base.results = (Array.isArray(input.results) ? input.results : []).filter((r) => r && typeof r.id === "string" && typeof r.ending === "string" && Object.hasOwn(ENDING_CONSEQUENCES, r.ending)).slice(-50).map((r) => ({
      id: r.id.slice(0, 80),
      act: [2, 3, 4, 5, 6].includes(Number(r.act)) ? Number(r.act) : 1,
      murders: Math.max(0, Math.min(99, Number(r.murders) || 0)),
      ending: r.ending,
      name: String(r.name || "").slice(0, 28),
      day: Math.max(0, Math.min(99, Number(r.day) || 0)),
      ethics: Math.max(-100, Math.min(100, Number(r.ethics) || 0))
    }));
    base.meta = sanitizeMeta(input.meta);
    return base;
  }
  function loadCampaign(storage = globalThis.localStorage) {
    try {
      return sanitizeCampaign(JSON.parse(storage?.getItem(CAMPAIGN_KEY) || "null"));
    } catch {
      return createCampaign();
    }
  }
  function saveCampaign(campaign, storage = globalThis.localStorage) {
    try {
      storage?.setItem(CAMPAIGN_KEY, JSON.stringify(sanitizeCampaign(campaign)));
      return true;
    } catch {
      return false;
    }
  }
  function prologueModifiers(campaign) {
    const outcome = PROLOGUE.outcomes.find((o) => o.id === campaign?.prologue?.outcome);
    return outcome ? { ...outcome.modifiers } : {};
  }
  function prologueTally(choices = []) {
    const tally = { bond: 0, research: 0, control: 0 };
    choices.forEach((entry, index) => {
      const choice = PROLOGUE.steps[index]?.choices.find((c) => c.id === entry.choice);
      for (const [k, v] of Object.entries(choice?.effects || {})) tally[k] += v;
    });
    return tally;
  }
  function recordActResult(campaign, state2) {
    if (!state2?.ending?.id || !Object.hasOwn(ENDING_CONSEQUENCES, state2.ending.id)) return { recorded: false, campaign };
    const id = String(state2.createdAt || "") + ":" + String(state2.seed || "");
    if (campaign.results.some((r) => r.id === id)) return { recorded: false, campaign };
    absorbMeta(campaign, state2);
    campaign.results.push({ id, act: [2, 3, 4, 5, 6].includes(state2.act) ? state2.act : 1, murders: Number(state2.farm?.murders || 0), ending: state2.ending.id, name: state2.creature?.name || "", day: state2.day, ethics: Math.round(state2.ethics || 0) });
    return { recorded: true, campaign };
  }
  function actUnlocked(campaign, act) {
    if (!act.playable) return false;
    if (!act.requiresAct) return true;
    return campaign.results.some((r) => r.act === act.requiresAct);
  }
  var BENEVOLENT_ACT1 = /* @__PURE__ */ new Set(["person", "companion", "escape", "release"]);
  var FREE_REVENANT_ENDINGS = /* @__PURE__ */ new Set(["escape", "release", "twins_flight", "morgue_roof", "morgue_revenants", "farm_elise", "farm_beast"]);
  function campaignFlags(campaign) {
    const flags = {};
    const last = (act) => campaign.results.filter((r) => r.act === act).at(-1);
    const act1 = last(1);
    if (act1 && BENEVOLENT_ACT1.has(act1.ending)) flags.lazarusAlly = true;
    if ([1, 2, 3, 4].some((act) => FREE_REVENANT_ENDINGS.has(last(act)?.ending))) flags.revenantsExist = true;
    if (last(4)?.ending === "farm_transfer") flags.haldenReborn = true;
    const murders = [1, 2, 3, 4].reduce((sum, act) => sum + (last(act)?.murders || 0), 0);
    if (murders >= CAISSON_RULES.surgeonMurders) flags.surgeon = true;
    return flags;
  }
  function campaignComplete(campaign) {
    return campaign.results.filter((r) => r.act === 5).at(-1) || null;
  }
  function createMeta() {
    return { prp: 0, nodes: [], archives: [], achievements: [], codex: [], excursions: [] };
  }
  function sanitizeMeta(input) {
    const base = createMeta();
    if (!input || typeof input !== "object") return base;
    base.prp = Math.max(0, Math.min(9999, Math.floor(Number(input.prp) || 0)));
    const keep = (list, valid) => [...new Set((Array.isArray(list) ? list : []).filter((id) => valid.has(id)))];
    base.nodes = keep(input.nodes, new Set(KNOWLEDGE_NODES.map((n) => n.id)));
    base.archives = keep(input.archives, new Set(ARCHIVES.map((a) => a.id)));
    base.achievements = keep(input.achievements, new Set(ACHIEVEMENTS.map((a) => a.id)));
    base.excursions = keep(input.excursions, new Set(EXCURSIONS.map((e) => e.id)));
    base.codex = (Array.isArray(input.codex) ? input.codex : []).filter((d) => d && typeof d.name === "string").slice(-200).map((d) => ({ name: String(d.name).slice(0, 40), job: String(d.job || "").slice(0, 40), cause: String(d.cause || "").slice(0, 40), provenance: ["legal", "grey", "criminal"].includes(d.provenance) ? d.provenance : "grey", slot: String(d.slot || "").slice(0, 20) }));
    return base;
  }
  function absorbMeta(campaign, state2) {
    campaign.meta ||= createMeta();
    const m = campaign.meta;
    m.prp += 5 + Math.floor(Number(state2.research || 0) * 0.1);
    m.archives = [.../* @__PURE__ */ new Set([...m.archives, ...state2.archivesFound || []])];
    m.excursions = [.../* @__PURE__ */ new Set([...m.excursions, ...state2.excursions?.done || []])];
    for (const part of state2.creature?.parts || []) {
      if (!part.donor) continue;
      const name = part.donor.first + ", " + part.donor.age + " ans";
      if (!m.codex.some((d) => d.name === name && d.slot === part.slotId)) m.codex.push({ name, job: part.donor.job, cause: part.donor.cause, provenance: part.provenance || "grey", slot: part.slotId });
    }
    m.codex = m.codex.slice(-200);
    for (const id of evaluateAchievements(campaign, state2)) if (!m.achievements.includes(id)) m.achievements.push(id);
  }
  function evaluateAchievements(campaign, state2) {
    const got = [];
    const end = state2.ending?.id;
    const results = campaign.results || [];
    const add = (id, cond) => {
      if (cond) got.push(id);
    };
    add("first_wake", Boolean(state2.creature));
    add("day14", state2.day >= 14);
    add("person", end === "person");
    add("companion", end === "companion");
    add("weapon", end === "weapon");
    add("twins", ["twins_inseparable", "twins_choir", "twins_flight", "twins_conditioned", "twins_report"].includes(end));
    add("morgue", end === "morgue_named");
    add("farm_refuge", end === "farm_refuge");
    add("campaign", state2.act === 5 && String(end || "").startsWith("campaign_"));
    add("l7", end === "campaign_l7");
    add("surgeon", end === "campaign_surgeon");
    add("all_endings_act1", new Set([...results.filter((r) => r.act === 1).map((r) => r.ending), state2.act === 1 ? end : null].filter(Boolean)).size >= 5);
    add("symmetry", (state2.creature?.compatibility || 0) >= 85);
    add("nine_names", (state2.identity?.revealed?.length || 0) >= 9);
    add("pacifist", Boolean(end) && Number(state2.stats?.coerciveActions || 0) === 0);
    add("saint", Boolean(end) && state2.ethics >= 40);
    add("monster", Boolean(end) && state2.ethics <= -40);
    add("ghost", Boolean(end) && Number(state2.stats?.maxSuspicion || 100) <= 20);
    add("talker", (state2.dialogue?.seen?.length || 0) >= 8);
    add("all_tapes", (state2.caisson?.tapes?.length || 0) >= 5);
    add("excursion", (state2.excursions?.done?.length || 0) >= 1);
    add("all_excursions", (/* @__PURE__ */ new Set([...campaign.meta?.excursions || [], ...state2.excursions?.done || []])).size >= EXCURSIONS.length);
    add("graft", Number(state2.stats?.grafts || 0) >= 1);
    add("crisis", Boolean(state2.stats?.perfectCrisis));
    const archives = (/* @__PURE__ */ new Set([...campaign.meta?.archives || [], ...state2.archivesFound || []])).size;
    add("archives10", archives >= 10);
    add("archives20", archives >= ARCHIVES.length);
    add("knowledge", (campaign.meta?.nodes?.length || 0) >= 6);
    add("season4", (state2.community?.season?.index || 0) >= 4);
    add("six", (state2.community ? 1 + state2.community.members.length : 0) >= 6);
    add("autopsy", Boolean(end) && state2.difficulty === "autopsy");
    return got;
  }
  function knowledgeAvailability(campaign, nodeId) {
    const node = KNOWLEDGE_NODES.find((n) => n.id === nodeId);
    const m = campaign.meta || createMeta();
    if (!node) return { available: false, reason: "Savoir inconnu." };
    if (m.nodes.includes(node.id)) return { available: false, reason: "Déjà acquis." };
    if (node.requires && !m.nodes.includes(node.requires)) return { available: false, reason: "Exige « " + KNOWLEDGE_NODES.find((n) => n.id === node.requires).title + " »." };
    if (m.prp < node.cost) return { available: false, reason: "Points de savoir insuffisants (" + m.prp + "/" + node.cost + ")." };
    return { available: true, reason: "" };
  }
  function buyKnowledge(campaign, nodeId) {
    const availability = knowledgeAvailability(campaign, nodeId);
    if (!availability.available) return { ok: false, reason: availability.reason };
    const node = KNOWLEDGE_NODES.find((n) => n.id === nodeId);
    campaign.meta.prp -= node.cost;
    campaign.meta.nodes.push(node.id);
    return { ok: true, node };
  }

  // src/gamepad.js
  var FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';
  var REPEAT_MS = 180;
  function visible(el) {
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && getComputedStyle(el).visibility !== "hidden";
  }
  function focusables() {
    const dialog = document.querySelector('#modal-root [role="dialog"]');
    const scope = dialog || document.querySelector("#app");
    return [...scope?.querySelectorAll(FOCUSABLE) || []].filter(visible);
  }
  function moveFocus(direction) {
    const items = focusables();
    if (!items.length) return;
    const index = items.indexOf(document.activeElement);
    const next = index < 0 ? 0 : (index + direction + items.length) % items.length;
    items[next].focus();
    items[next].scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function key2(name) {
    document.activeElement?.dispatchEvent(new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true }));
  }
  function initGamepad({ onTab, onSettings, onFullscreen } = {}) {
    if (typeof navigator === "undefined" || !navigator.getGamepads) return () => {
    };
    let frame = 0;
    const last = {};
    const pressed = {};
    const press = (id, now, isDown, action, repeat = false) => {
      if (!isDown) {
        pressed[id] = false;
        return;
      }
      if (!pressed[id] || repeat && now - (last[id] || 0) > REPEAT_MS) {
        pressed[id] = true;
        last[id] = now;
        action();
      }
    };
    const loop = (now) => {
      const pad = [...navigator.getGamepads()].find(Boolean);
      if (pad) {
        const b = (i) => Boolean(pad.buttons[i]?.pressed);
        const ax = pad.axes[0] || 0;
        const ay = pad.axes[1] || 0;
        press("down", now, b(13) || ay > 0.6 || b(15) || ax > 0.6, () => moveFocus(1), true);
        press("up", now, b(12) || ay < -0.6 || b(14) || ax < -0.6, () => moveFocus(-1), true);
        press("a", now, b(0), () => {
          const el = document.activeElement;
          if (el && el !== document.body && typeof el.click === "function") el.click();
          else key2(" ");
        });
        press("b", now, b(1), () => key2("Escape"));
        press("lb", now, b(4), () => onTab?.(-1));
        press("rb", now, b(5), () => onTab?.(1));
        press("start", now, b(9), () => onSettings?.());
        press("select", now, b(8), () => onFullscreen?.());
      }
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };
    window.addEventListener("gamepadconnected", start);
    if ([...navigator.getGamepads()].some(Boolean)) start();
    return () => {
      cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("gamepadconnected", start);
    };
  }
  function toggleFullscreen() {
    try {
      if (document.fullscreenElement) return document.exitFullscreen?.();
      return document.documentElement.requestFullscreen?.();
    } catch {
      return void 0;
    }
  }

  // src/cinematics.js
  var CINEMATICS = {
    intro: { id: "intro", title: "Introduction", shots: [
      { art: ["intro", "city"], kicker: "VARENNE-SUR-LYS // 2031 // 02:47", lines: ["La ville dort mal.", "Sous un immeuble des années soixante, un sous-sol que plus personne ne visite."], sfx: "ambient" },
      { art: ["intro", "parcel"], kicker: "COLIS SANS EXPÉDITEUR", lines: ["Une clé. Une carte prépayée. Une clé USB marquée d’un seul mot : ORPHÉE.", "Et une adresse : Sous-sol 17."], sfx: "click" },
      { art: ["intro", "tape"], kicker: "ENREGISTREMENT // 14 MARS 1996 // PROJET LAZARE", lines: ["Une voix rauque, enregistrée il y a trente-cinq ans :", "« Est-ce que je suis quelqu’un ? »"], explicit: ["Sur l’image, des points noirs ferment une bouche qui n’était pas faite pour ce visage.", "« Est-ce que je suis quelqu’un ? »"], sfx: "warning" },
      { art: ["intro", "message"], kicker: "MESSAGE ORPHÉE // CHIFFRÉ", lines: ["« Vous avez été radié pour une erreur qui n’était pas la vôtre. »", "« Je vous offre la seule opération qui ne peut pas échouer deux fois. »"], sfx: "click" },
      { art: ["intro", "protocol"], kicker: "PROTOCOLE NEX", lines: ["Neuf modules. Neuf morts.", "Un seul corps à réveiller."], explicit: ["Neuf morts, découpés, étiquetés, conservés au froid.", "Un seul corps à coudre et à réveiller."], sfx: "heartbeat" },
      { art: ["intro", "promise"], kicker: "", lines: ["Ce que vous allez créer apprendra de vous.", "Tout ce que vous ferez, il s’en souviendra."], sfx: "pulse" }
    ] },
    assembly: { id: "assembly", title: "Ouverture du protocole", shots: [
      { art: ["core", "setup"], kicker: "{lab} // JOUR 0", lines: ["Le compresseur démarre. L’air sent le formol et la poussière chaude.", "{operator} ouvre le catalogue de Vasquez. Chaque fiche est une personne qui n’a pas choisi d’être là."], explicit: ["Le compresseur démarre. L’air sent le formol, le sang vieux et la chair froide.", "{operator} ouvre le catalogue de Vasquez : photos de membres sur papier glacé, prix au kilo."], sfx: "ambient" },
      { art: ["core", "assembly"], kicker: "TABLE NEX", lines: ["Choisissez avec soin : la compatibilité ne pardonne rien.", "Un mauvais assemblage ne meurt pas tout de suite. Il souffre d’abord."], sfx: "click" }
    ] },
    awakening: { id: "awakening", title: "L’éveil", shots: [
      { art: ["core", "surgery"], kicker: "IMPULSION // T+00:00", lines: ["Le NEX remplit les veines greffées. Rien.", "Trois secondes. Cinq. Dix."], explicit: ["Le NEX chasse les caillots hors des jonctions, en filets sombres sur l’acier.", "Trois secondes. Cinq. Dix. Rien."], sfx: "pulse" },
      { art: ["effects", "awakening"], kicker: "T+00:12", lines: ["Un spasme. Le cœur d’un inconnu frappe une fois, deux fois, puis trouve son rythme.", "Les doigts se referment sur le drap."], explicit: ["Un spasme arque tout le corps ; une couture du flanc cède et se referme sous la pression.", "Le cœur d’un inconnu frappe une fois, deux fois, puis trouve son rythme."], sfx: "heartbeat" },
      { art: ["subject", "portrait"], kicker: "T+00:40", lines: ["Les paupières s’ouvrent sur des yeux qui n’ont pas la même couleur.", "Ils vous trouvent. Ils ne vous quittent plus."], sfx: "heartbeat" },
      { art: ["core", "habitatResting"], kicker: "{name} // JOUR 1", lines: ["Vous lui avez donné un nom. Il ne sait pas encore ce que c’est.", "Quatorze jours avant que le monde ne frappe à la porte."], sfx: "success" }
    ] },
    final_night: { id: "final_night", title: "La dernière nuit", shots: [
      { art: ["events", "final_audit"], kicker: "JOUR 13 // 22:10", lines: ["Une enveloppe sous la porte : inspection du bâtiment à l’aube.", "Il a vu l’enveloppe. Il a compris avant vous."], sfx: "warning" },
      { art: ["core", "habitatStanding"], kicker: "JOUR 13 // 23:58", lines: ["{name} se tient debout au milieu du laboratoire.", "Il attend votre décision. Cette fois, il pourrait ne pas obéir."], explicit: ["{name} se tient debout au milieu du laboratoire, les bandages tachés de brun.", "Il attend votre décision. Cette fois, il pourrait ne pas obéir."], sfx: "heartbeat" }
    ] }
  };
  var ENDING_EPILOGUES = {
    collapse: ["Vous restez assis à côté de la table jusqu’au matin.", "Personne ne viendra réclamer ce corps. Pas même vous."],
    raid: ["Les gyrophares éclairent le soupirail en bleu.", "Dans le fourgon, il cherche votre visage parmi les uniformes."],
    escape: ["La ville avale sa silhouette en trois rues.", "Pendant des semaines, vous lirez les faits divers en tremblant."],
    person: ["Il apprend à lacer ses chaussures. Il apprend à rire.", "Un jour, il vous demande de lui raconter le jour de sa naissance."],
    companion: ["Le sous-sol devient une maison : des livres, une plante, deux tasses.", "Le monde ne saura jamais. C’est le prix, et c’est le cadeau."],
    weapon: ["Il attend dans le noir, debout, immobile, depuis des heures.", "Vous n’osez plus éteindre la lumière."],
    release: ["Il se retourne une seule fois au coin de la rue.", "Puis il marche, comme quelqu’un qui sait où il va."],
    research: ["Le virement arrive à 9 h 02.", "Dans le caisson de transport, il frappe encore contre la paroi."]
  };
  Object.assign(ENDING_EPILOGUES, {
    twins_inseparable: ["Ils dorment dos à dos, chacun réglant sa respiration sur l’autre.", "Vous n’avez jamais su lequel des deux avait parlé en premier."],
    twins_choir: ["Le chant traverse le plafond. La voisine du dessus ne se plaint plus : elle écoute.", "Un soir, elle laisse un bouquet devant la porte."],
    twins_flight: ["Le soupirail est ouvert, le grillage plié vers l’extérieur.", "Sur la table, un dessin : deux silhouettes et une porte."],
    twins_conditioned: ["Ils attendent, debout, parfaitement symétriques.", "Vous n’arrivez plus à savoir lequel vous regarde."],
    twins_report: ["Deux caissons, deux bordereaux, deux destinations.", "Les deux frappent contre la paroi au même rythme."],
    twins_survivor: ["Il garde la seconde couchette intacte.", "Chaque nuit, il chante, en laissant un silence à la place de l’autre voix."]
  });
  Object.assign(ENDING_EPILOGUES, MORGUE_EPILOGUES, FARM_EPILOGUES, CAMPAIGN_EPILOGUES, GEN_EPILOGUES);
  var ENDING_EPILOGUES_EXPLICIT = {
    collapse: ["Au matin, la peau a glissé des os par plaques et l’odeur a traversé le plafond.", "Vous découpez ce qui reste pour l’incinérateur, sans pouvoir arrêter vos mains de trembler."],
    raid: ["Les agents vomissent dans la cage d’escalier en découvrant les bacs.", "Dans le fourgon, il saigne des poignets là où les menottes ont ouvert les sutures."],
    research: ["Le virement arrive à 9 h 02.", "La vidéo de la dissection, jointe au rapport, dure quarante minutes. Il est conscient pendant trente."],
    weapon: ["Il revient à l’aube, du sang d’un autre jusqu’aux coudes, et attend l’ordre suivant.", "Vous n’osez plus éteindre la lumière."]
  };
  function endingCinematic(endingId, title, text) {
    return { id: "ending:" + endingId, title, shots: [
      { art: ["endings", endingId], kicker: "CONCLUSION", lines: [title.replace(/^Fin — /, ""), text], sfx: "warning" },
      { art: ["endings", endingId], kicker: "ÉPILOGUE", lines: ENDING_EPILOGUES[endingId] || [], explicit: ENDING_EPILOGUES_EXPLICIT[endingId] || null, sfx: "ambient" }
    ] };
  }

  // src/barks.js
  var BARKS = {
    hunger: { gestural: ["Il porte la main à sa bouche, puis à son ventre.", "Il fixe le placard des mélanges nutritifs."], fragments: ["« Faim. Encore. »", "« Ventre… vide. »"], speech: ["« J’ai le ventre vide d’un autre. »", "« Est-ce que la faim, c’est la mienne ou la sienne ? »"] },
    thirst: { gestural: ["Il passe sa langue sur des lèvres craquelées."], fragments: ["« Gorge… colle. »"], speech: ["« J’ai la gorge en papier de verre. »"] },
    pain: { gestural: ["Il presse une couture et ferme les yeux."], fragments: ["« Ça brûle. Là. »"], speech: ["« Les coutures brûlent quand je bouge. »"] },
    stress: { gestural: ["Il se balance d’avant en arrière, les mains sur les oreilles."], fragments: ["« Trop. Trop de bruit. »"], speech: ["« Trop de lumière. Trop de bruit. Faites que ça s’arrête. »"] },
    fear: { gestural: ["Il recule contre le mur quand vous passez près des sangles."], fragments: ["« Pas les sangles. »"], speech: ["« Ne prenez pas les sangles. S’il vous plaît. »"] },
    tired: { gestural: ["Ses paupières tombent ; il lutte pour les garder ouvertes."], fragments: ["« Dormir… peur de dormir. »"], speech: ["« Qui dort à ma place quand je dors ? »"] },
    trust: { gestural: ["Il vous suit des yeux, détendu, et tapote la place à côté de lui."], fragments: ["« Reste. Encore un peu. »"], speech: ["« Restez encore un peu. Je préfère quand vous êtes là. »", "« Vous avez l’air fatigué. Vous devriez dormir, vous aussi. »"] },
    idle: { gestural: ["Il observe ses mains, l’une après l’autre, comme deux inconnues.", "Il suit une mouche du regard, fasciné."], fragments: ["« Mains… pas pareilles. »", "« Bruit dehors. Pluie ? »"], speech: ["« Ma main gauche est plus vieille que moi. »", "« Il pleut. J’aime le bruit, je ne sais pas pourquoi. »", "« Je rêve d’un endroit où je ne suis jamais allé. »"] }
  };
  var BARKS_EXPLICIT = {
    pain: ["« Quelque chose coule de mon épaule. Ça sent mauvais. »", "Il arrache un fil de suture desséché et le regarde, perplexe."],
    hunger: ["Il ronge le bord de ses propres doigts jusqu’à ce que vous l’arrêtiez."]
  };
  function barkContext(creature) {
    const n = creature.needs;
    const p = creature.personality;
    if (n.nutrition < 30) return "hunger";
    if (n.hydration < 30) return "thirst";
    if (n.tissue < 45 || n.infection > 45) return "pain";
    if (n.stress > 70) return "stress";
    if (p.fear > 55) return "fear";
    if (n.fatigue > 75) return "tired";
    if (p.trust > 60) return "trust";
    return "idle";
  }
  function pickBark(creature, stageId, hourIndex = 0, explicit2 = false) {
    if (!creature) return "";
    const context = barkContext(creature);
    const pool = [...BARKS[context]?.[stageId] || BARKS.idle.speech, ...explicit2 ? BARKS_EXPLICIT[context] || [] : []];
    return pool[Math.abs(Math.floor(hourIndex)) % pool.length].replaceAll("{name}", creature.name || "");
  }

  // src/explicit.js
  var EXPLICIT_WARNING = "Contenu réservé aux adultes : images alternatives avec ecchymoses et taches séchées, descriptions crues de chair cousue, de décomposition, de sang et de violence corporelle. Les règles et l’équilibrage restent identiques.";
  var EXPLICIT_EVENTS = {
    night_noise: { body: "Des pas s’arrêtent devant la porte. Le sujet se fige ; une suture du cou se tend et suinte un filet rosâtre le long de la clavicule pendant qu’il vous fixe sans cligner.", choices: {
      calm: "Vous posez la main sur l’épaule froide, là où deux peaux de donneurs se rejoignent. Il se laisse faire.",
      hide: "Dans le noir, vous n’entendez plus que le goutte-à-goutte de la perfusion et le frottement de ses ongles sur l’acier.",
      restrain: "Les sangles mordent les jonctions fraîches. Une couture du poignet lâche en partie ; il ne crie pas, il retient."
    } },
    memory_fragment: { body: "Il trace la même forme sur la vitre embuée avec un doigt dont l’ongle s’est décollé à moitié. La marque laisse une traînée brunâtre qu’il ne remarque pas.", choices: {
      listen: "Vous le laissez dessiner. La forme devient une fenêtre, une maison : un souvenir qui n’était pas à lui il y a huit jours.",
      record: "Les électrodes collées au cuir chevelu recousu grésillent. Il gratte la peau jusqu’au sang pour les arracher.",
      erase: "Vous coupez le stimulus. Il essuie la vitre de sa paume et regarde la traînée sombre comme une faute."
    } },
    power_drop: { body: "Le réseau vacille. Sans régulation, l’odeur douceâtre des tissus en souffrance remplit le sous-sol en moins d’une heure.", choices: {
      battery: "Les réserves tiennent. L’odeur reflue, la peau garde sa teinte gris-olive.",
      manual: "À la lampe portative, vous épongez les jonctions qui suintent et resserrez les points qui cèdent, un par un, pendant des heures.",
      shutdown: "Le froid gagne. Au matin, les doigts de sa main gauche ont viré au violet et la peau du dos se marbre."
    } },
    mirror: { body: "Il découvre son reflet dans l’acier poli : la mâchoire d’un autre, la paupière gauche d’une troisième personne, les points noirs qui courent du front au menton. Il tire sur un fil pour voir si cela s’enlève.", choices: {
      truth: "Vous nommez chaque pièce, chaque donneur. Il écoute en palpant les coutures, comme on compte des cicatrices.",
      cover: "Vous jetez une bâche sur l’acier. Il continue de toucher son visage, plus fort, jusqu’à rouvrir une commissure.",
      object: "Vous notez tout. Il s’arrache un fil de la tempe et le dépose sur la table, devant vous, sans un mot."
    } },
    door_test: { body: "Sa main se pose sur la poignée. Les tendons greffés saillent sous une peau trop fine ; vous entendez le métal grincer sous la pression. Il n’a pas encore tiré.", choices: {
      open: "Vous ouvrez. Il reste sur le seuil, la lumière de l’escalier révélant chaque reprise de chair de son corps.",
      command: "Il recule. La poignée garde l’empreinte humide de sa paume.",
      lock: "Les verrous claquent. Il frappe la porte une fois, si fort que deux phalanges se déboîtent sous la peau."
    } },
    old_song: { body: "La chanson démarre. Le visage cousu se crispe, et des larmes troubles, teintées de NEX, coulent d’un œil qui appartenait à quelqu’un qui aimait cet air.", choices: {
      play: "Il fredonne avec une gorge qui n’est pas la sienne. Le son est rauque, mouillé, mais juste.",
      sample: "Vous coupez après le refrain. Il reste bouche ouverte, un filet de salive rosée au menton.",
      store: "L’archive retourne au tiroir. Il fixe le tiroir pendant une heure."
    } },
    neighbor: { body: "La voisine parle de livraisons nocturnes, d’une voix rauque, et d’une odeur de viande dans la cage d’escalier. Elle regarde vos ongles, encore cernés de brun.", choices: {
      explain: "Vous parlez d’un congélateur en panne et de gibier. Elle grimace, mais repart.",
      kind: "Vous réparez sa chaudière. Elle oublie l’odeur en vous offrant un café.",
      threat: "Vous lui claquez la porte au nez. Derrière vous, le sujet a entendu le ton et grogne doucement."
    } },
    fever: { body: "Les jonctions chauffent et gonflent. Un liquide jaunâtre perle le long de la couture de l’épaule, et la chair autour vire au rouge sombre. Il tremble et vous repousse.", choices: {
      treat: "Le stabilisant agit en quelques minutes : l’œdème se résorbe, le suintement se tarit.",
      clean: "Vous videz la poche purulente et nettoyez la plaie à vif. Il serre la table à en tordre le métal.",
      wait: "Vous attendez. Au matin, l’odeur est celle d’un fruit pourri et la couture s’est ouverte sur deux centimètres."
    } },
    first_word: { body: "Entre deux respirations sifflantes, à travers des lèvres cousues de deux teintes différentes, il prononce un son clair : le nom que vous lui avez donné.", choices: {
      answer: "Vous répétez son nom. Il sourit ; la suture de la joue tire, saigne un peu, et il continue de sourire.",
      question: "Qui étais-tu ? Il porte la main à son crâne, à la cicatrice circulaire, et gémit.",
      record: "Vous lui faites répéter. Dix fois. Vingt. Le mot finit par ressembler à une plaie."
    } },
    investigation: { body: "Un agent veut voir le sous-sol. Derrière la porte, une odeur de formol et de chair tiède filtre malgré les ventilateurs.", choices: {
      pay: "Quelques billets et un formulaire signé. L’agent ne descendra pas.",
      data: "Vous réécrivez les relevés. Le compteur dira ce que vous voulez.",
      deny: "Il note quelque chose et regarde longuement la poubelle, où dépasse un sac taché."
    } },
    gift: { body: "Il dépose une rondelle métallique polie… et, à côté, un ongle soigneusement détaché de sa propre main, nettoyé, comme une offrande.", choices: {
      accept: "Vous acceptez les deux. Il hoche la tête : il vous a donné quelque chose qui était à lui.",
      study: "Il désigne votre main, puis la sienne, mutilée. Pour lui, c’est un échange.",
      return: "Il reprend les objets et presse l’ongle contre le bout de son doigt à vif, comme pour le remettre."
    } },
    final_audit: { body: "À l’aube, l’inspection. Cette nuit, il faudra brûler les bacs, les sacs, les chutes de chair des modules refusés. Il regarde les sacs et comprend ce qu’ils contiennent.", choices: {
      confess: "Vous lui montrez les sacs, les fiches, les noms. Il ouvre un sac et reconnaît une main qui ressemble à la sienne.",
      erase: "L’incinérateur tourne jusqu’au matin. L’odeur de graisse brûlée imprègne vos vêtements et ses narines greffées.",
      prepare: "Vous lui apprenez à bander lui-même ses coutures et à masquer les jonctions du cou sous un col roulé."
    } }
  };
  Object.assign(EXPLICIT_EVENTS, {
    twin_song: { body: "À trois heures du matin, ils chantent ensemble. Leurs voix sifflent à travers des trachées recousues, et un filet rosé coule de la commissure de l’un à chaque note haute.", choices: {
      join: "Le chant les apaise. Pendant une minute, ce sont deux lycéens dans un car, avant le verre et la tôle.",
      record: "La synchronie est parfaite. L’un tousse une glaire sombre sur le micro, puis se tait.",
      stop: "Ils se taisent. L’un gratte sa couture du cou jusqu’au sang, dos à l’autre."
    } },
    twin_bed: { body: "La seconde couchette s’est effondrée sous le poids d’un corps lourd de NEX. Il n’en reste qu’une, tachée de leurs deux suintements.", choices: {
      share: "Ils dorment serrés, front contre front ; au matin, leurs sutures ont collé à la peau de l’autre et se déchirent quand ils se séparent.",
      turns: "Une règle froide. Celui qui dort par terre se réveille avec la hanche marbrée de violet.",
      reward: "Celui qui dort par terre arrache ses agrafes une à une, toute la nuit, en vous fixant."
    } },
    twin_mirror: { body: "Côte à côte devant l’acier, ils comparent leurs coutures : les mêmes éclats de verre sous la peau, aux mêmes endroits, venus du même pare-brise.", choices: {
      explain: "Ils comprennent qu’ils se sont connus. L’un retire un éclat de verre de sa joue et le pose dans la main de l’autre.",
      separate: "Chacun dans son coin, chacun à palper ses cicatrices dans le noir.",
      study: "Vous mesurez chaque éclat. Ils se sentent disséqués, et ils n’ont pas tort."
    } },
    twin_violence: { body: "L’un frappe la porte jusqu’à fendre la peau des phalanges. L’autre regarde le sang, puis frappe à son tour, au même endroit, de la même façon.", choices: {
      calm_both: "Vous bandez les deux mains ensanglantées, l’une après l’autre. Les poings se desserrent.",
      punish: "Le premier saigne encore quand vous le sanglez. Le second apprend la leçon.",
      sedate_both: "Deux aiguilles, deux corps qui s’affaissent dans leurs propres fluides."
    } },
    twin_quarrel: { body: "Une rondelle polie, un seul objet, et deux mains qui serrent jusqu’à ce qu’un ongle se retourne.", choices: {
      second: "Une seconde rondelle. L’ongle arraché reste sur le sol jusqu’au soir.",
      judge: "L’objet change de main. L’autre se mord l’intérieur de la joue jusqu’au sang.",
      confiscate: "Ils se liguent contre vous. L’un crache une salive rose à vos pieds."
    } },
    one_stabilizer: { body: "Les jonctions des deux sujets suintent ; la chair du flanc de l’un a commencé à noircir et l’odeur emplit le sous-sol. Il reste une dose.", choices: {
      active: "Il se rétablit. L’autre gratte la nécrose de son flanc en vous regardant injecter.",
      split: "Une demi-dose chacun. La pourriture ralentit, sans s’arrêter.",
      harvest: "Vous prélevez sur l’autre, encore conscient, assez de tissu pour réparer le premier. Il ne crie pas. Il fixe son jumeau."
    } }
  });
  Object.assign(EXPLICIT_EVENTS, {
    night_round: { body: "Une lampe torche balaie la porte vitrée. Le sujet est debout entre deux tiroirs ouverts, un sac mortuaire déchiré à ses pieds, les mains poisseuses de fluide de conservation.", choices: {
      drawer: "Il entre dans le froid, nu, à côté d’un corps qui n’a pas été réclamé. Vous refermez. Il frappe une fois, doucement, puis plus rien.",
      sheet: "Un corps de plus sur un brancard, sous un drap qui colle à ses sutures humides. Il ne respire plus pendant quatre minutes.",
      talk: "Vous parlez d’une levée de corps tardive, les manches encore tachées. Le gardien regarde vos poignets, puis note l’heure."
    } },
    grieving_family: { body: "Une femme demande à voir son frère, mort mardi. Le tiroir 22 contient ce qui reste de lui, sans le bras gauche, que porte votre sujet.", choices: {
      lie: "Elle signe le formulaire de transfert. Le bras de son frère, à trois mètres d’elle, se crispe derrière la porte.",
      show: "Vous bourrez la manche vide de compresses et drapez le moignon. Elle embrasse le front froid sans rien remarquer.",
      subject: "À travers la vitre, la main gauche du sujet se lève, la main de son frère, avec la cicatrice qu’elle connaît par cœur. Elle hurle."
    } },
    sorel_drawer: { body: "Le Dr Sorel tire le tiroir 31. Vide, à part un fil de suture et une flaque rosée sur l’inox. « Il y avait un homme dedans hier. »", choices: {
      truth: "Elle regarde la flaque, puis vous. « Montrez-moi. » Ses mains tremblent quand elle enfile ses gants.",
      cover: "Elle essuie la flaque avec une compresse, la sent, et la garde dans un sachet.",
      threat: "Elle vomit dans l’évier de la salle d’autopsie, puis signe. Elle ne vous regarde plus jamais en face."
    } },
    residual_waking: { body: "Dans le tiroir 9, un corps non réclamé ouvre la mâchoire et la referme, encore et encore. Les traces de NEX dans le circuit de froid ont suffi à réveiller des nerfs morts.", choices: {
      end: "Vous sectionnez la moelle au scalpel. La mâchoire s’arrête au milieu d’un mouvement. Le sujet a tout regardé.",
      study: "Vingt minutes de mesures pendant que les dents claquent contre l’inox. Le sujet frappe la vitre jusqu’à s’ouvrir les phalanges.",
      subject_calm: "Le sujet prend la main froide, gluante, jusqu’à ce qu’elle cesse de se refermer sur la sienne."
    } },
    curious_intern: { body: "Un interne vous a vu sortir de la pharmacie avec un sac qui gouttait. Il pose des questions faussement anodines à la cafétéria.", choices: {
      friend: "Une histoire de conservation des tissus, avec des détails assez écœurants pour qu’il cesse de demander.",
      report: "Il est suspendu pour vol. Vous retrouvez sa blouse, avec son nom, dans votre casier : utile.",
      ignore: "Il continue de poser ses questions, et de regarder vos ongles."
    } },
    badge_revoked: { body: "Votre badge clignote rouge au portique. Sur l’écran du vigile, une capture de vous poussant un chariot d’où dépasse un pied.", choices: {
      sorel_badge: "Son badge, encore tiède de sa poche. Si elle tombe, elle tombe avec vous.",
      roof_route: "Plus long, plus froid : le sujet laisse des lambeaux de peau gelée sur la rambarde.",
      forge: "Une photo, du câblage, et la puce d’un badge pris sur un corps de la chambre froide."
    } }
  });
  Object.assign(EXPLICIT_EVENTS, {
    farm_storm: { body: "La tempête coupe tout. Dans la chambre froide qui se réchauffe, les tissus de réserve commencent à suinter dans leurs sacs, et la grange sent la viande.", choices: {
      wood: "Vous ne dormez pas. Le sujet vous tend les bûches, les paumes écorchées, et ne lâche pas la hache.",
      fuel: "Le groupe repart. Les sacs de la chambre froide ont déjà laissé une flaque brune sur le sol.",
      cold: "Au matin, deux doigts du sujet sont noirs de gelure ; il les regarde, puis vous regarde."
    } },
    village_cemetery: { body: "Au village, on parle d’une tombe retrouvée ouverte, le cercueil fracturé, le corps « incomplet ». Le maire réunit le conseil.", choices: {
      attend: "Vous écoutez décrire la tombe que vous avez ouverte, en hochant la tête aux bons moments.",
      blame: "Deux jeunes du village sont soupçonnés. L’un d’eux se fait tabasser par le frère du défunt.",
      stay: "Vous lavez la pioche pendant le conseil. La terre gelée ne part pas."
    } },
    farm_dog: { body: "Le vieux chien renifle les coutures du sujet, puis lèche une jonction qui suinte. Le sujet le laisse faire, fasciné.", choices: {
      pet: "Le chien se couche contre lui et lèche ses mains recousues jusqu’à les nettoyer.",
      chase: "Le chien part en grognant ; il a du sang rosé sur le museau.",
      test: "Ses mains se ferment sur le cou du chien une seconde de trop. Le chien boite, après."
    } },
    elise_secret: { body: "Élise a vu le sujet par la fenêtre de la grange, torse nu, pendant que vous refaisiez ses coutures. Elle vous attend près du tracteur, les yeux rouges.", choices: {
      trust: "Elle écoute tout, même la chambre froide. Elle ne vomit pas. « Je peux le voir ? »",
      lie: "Elle fait semblant de vous croire, en fixant le sang sous vos ongles.",
      threaten: "Elle pâlit, se tait, et pleure dans le foin quand vous êtes parti."
    } },
    gendarmes: { body: "Une voiture de gendarmerie remonte le chemin. Ils enquêtent sur des disparitions, et sur des carcasses retrouvées éventrées dans le canton.", choices: {
      coffee: "Vous leur servez un café dans la cuisine, à deux mètres de la porte de la chambre froide.",
      elise_cover: "Élise ment pour vous, la voix tremblante, les mains derrière le dos pour cacher le sang.",
      hide: "Par la fenêtre, le sujet les regarde noter la plaque, la bouche entrouverte."
    } },
    coldroom_failure: { body: "Le compresseur s’est arrêté. Dans les sacs, les tissus de réserve virent au vert, et des mouches d’hiver, engourdies, s’y posent déjà.", choices: {
      repair: "Trois heures allongé dans le jus de décongélation, sous la machine.",
      salvage: "Vous greffez à la hâte des lambeaux qui sentent déjà. Le sujet serre les dents.",
      burn: "L’odeur de chair brûlée se répand jusqu’au village."
    } },
    ilse_transfer: { body: "Ilse Halden arrive en ambulance privée, sous oxygène. Elle pose un scalpel sur la table : « Retirez le sien. Mettez le mien. »", choices: {
      accept: "Vous rasez le crâne du sujet pendant qu’il vous regarde. Il ne se débat pas. C’est pire.",
      refuse: "Elle rit, tousse du sang dans son masque, et l’ambulance repart.",
      subject_choice: "Il regarde la vieille femme, son masque, ses mains tavelées. Il secoue la tête."
    } }
  });
  Object.assign(EXPLICIT_EVENTS, {
    l7_speaks: { body: "Sa mâchoire, tenue par du fil de fer rouillé, claque à chaque syllabe ; un liquide ambré coule du coin de sa bouche. « Combien de temps j’ai dormi ? »", choices: {
      truth: "Il compte sur des doigts dont deux n’ont plus d’ongles. « Anna a quarante ans, alors. »",
      soft: "Il hoche la tête ; le fil de fer de sa mâchoire grince. Il ne vous croit qu’à moitié.",
      silence: "Il attend, la bouche entrouverte sur des dents brunies, comme en 1996."
    } },
    gendre_alone: { body: "Le Commandant Gendre descend l’escalier de service, les mains visibles, une photo de Marc Ferral dans sa poche de poitrine. « Je veux voir celui qui l’a tué. »", choices: {
      show: "Gendre reste devant le caisson, devant le corps à moitié décomposé qui flotte. « Il a l’air plus vieux que moi. »",
      tapes: "Sur la bande, la nuque de Ferral craque contre le caisson. Gendre écoute jusqu’au bout, les mâchoires serrées.",
      refuse: "« Alors je reviendrai avec d’autres, et des lance-flammes. »"
    } },
    asclepios_offer: { body: "Victor Anselme pose une mallette sur la paillasse, à côté d’un bocal où flotte une main de 1996. « Le protocole, L-7 et vos archives. »", choices: {
      accept: "Il compte les billets à côté du bocal, sans le regarder.",
      stall: "« Prenez votre temps. Lui, en revanche, pourrit. »",
      refuse: "Il referme la mallette et tapote le bocal. « Vous le regretterez, et lui aussi. »"
    } },
    watchers_gate: { body: "Une vingtaine de personnes, des bougies, des photos de disparus. Certaines sont des photos d’autopsie, imprimées depuis une fuite d’archives. Sœur Agathe frappe au grillage.", choices: {
      open: "Vous reconnaissez trois visages, et sur l’un d’eux, l’oreille que porte votre sujet. Vous le dites.",
      names: "Une liste glissée dans le grillage. Une femme reconnaît le nom de son mari et s’effondre sur le gravier.",
      ignore: "Les bougies fondent sur les photos jusqu’au matin."
    } },
    wendt_family: { body: "Les archives donnent une adresse et une photo d’autopsie de 1996 : le visage de Karl Wendt, avant qu’on le découpe. L-7 vous regarde lire.", choices: {
      letter: "Il dicte trois lignes ; une couture de sa main lâche sur le papier. Il signe « Papa » dans une tache brune.",
      visit: "Anna vient, de nuit. Elle ne regarde ni les coutures ni l’odeur. Elle regarde la façon dont il tient sa tasse.",
      hide: "Il trouve l’adresse dans la corbeille, froissée, et la garde contre sa poitrine ouverte."
    } },
    caisson_night: { body: "Les projecteurs d’Hermès traversent les soupiraux. Dans le caisson, le liquide ambré a viré au brun. L-7 arrache sa perfusion, et le sang de 1996 coule sur le carrelage : « À qui tu me donnes ? »", choices: {
      open_gates: "Les caméras filment tout : les bacs, les sacs, les bocaux, et le premier revenant debout au milieu.",
      revenants_signal: "Six silhouettes cousues traversent la cour sous les projecteurs, et personne n’ose tirer.",
      asclepios_truck: "On le sangle sur un brancard réfrigéré. Il ne se débat pas. Il vous regarde jusqu’à ce que les portes se ferment."
    } }
  });
  Object.assign(EXPLICIT_EVENTS, {
    gen_burial: { body: "Le corps se défait déjà sur la table, les coutures ouvertes une à une. Les autres regardent les morceaux qu’ils connaissent, et certains reconnaissent leurs propres donneurs.", choices: {
      bury: "Ils creusent à mains nues dans la terre froide ; les ongles de l’un d’eux restent dans la fosse.",
      reuse: "Vous démontez leur ami pièce par pièce, et rangez les modules utilisables dans la chambre froide. Ils regardent tout.",
      burn: "L’odeur de graisse brûlée imprègne le laboratoire pendant une semaine."
    } },
    gen_culture: { body: "Les sujets ont inventé un geste de salut : deux doigts posés sur une couture ouverte, jusqu’à ce qu’elle saigne un peu.", choices: {
      adopt: "Vous posez deux doigts sur votre propre cicatrice d’opération. Ils hochent la tête, émus.",
      observe: "Vous mesurez la fréquence des saignements rituels. Ils s’en aperçoivent.",
      forbid: "Ils continuent en cachette, sous les bandages."
    } },
    gen_runaway: { body: "Au matin, un lit est vide, le drap taché. La fenêtre de la réserve est forcée, avec des lambeaux de peau accrochés au cadre.", choices: {
      search: "Vous le retrouvez sous un pont, les doigts gelés et noirs, qui attendait que quelqu’un vienne.",
      wait: "Il revient trois jours plus tard, avec un chat mort serré contre lui.",
      lock: "Les barreaux neufs portent bientôt des traces d’ongles."
    } },
    gen_elder: { body: "Le plus ancien recoud la plaie d’un plus jeune, à vif, en lui expliquant chaque point. Le jeune ne crie pas : il apprend.", choices: {
      let: "Les points sont irréguliers, mais ils tiennent. Le jeune s’entraîne ensuite sur son propre bras.",
      help: "Vous guidez la main tremblante de l’aîné. L’aiguille traverse la chair plus proprement.",
      stop: "Vous refermez la plaie vous-même. L’aîné range son aiguille sans un mot."
    } },
    gen_aging: { body: "Les coutures des plus anciens ne tiennent plus ; la peau se détache par lambeaux au moindre frottement, et le NEX suinte noir.", choices: {
      graft: "Vous greffez des lambeaux frais sur de la chair qui ne veut plus prendre.",
      accept: "Vous changez leurs pansements matin et soir, et les laissez pourrir doucement, en paix.",
      stasis: "Le froid de la stase marbre leur peau de violet, mais la pourriture ralentit."
    } },
    gen_journalist: { body: "Une journaliste a remonté la piste du Caisson. Elle a des photos : un bras recousu, une étiquette d’orteil, un sac qui goutte.", choices: {
      interview: "Vous racontez tout, sans adresse. Elle vomit après l’enregistrement, puis publie.",
      bribe: "Elle prend l’argent et garde les photos dans un coffre.",
      refuse: "L’article sort avec les photos, floutées au mauvais endroit."
    } },
    gen_festival: { body: "Les décorations sont faites de chutes : des guirlandes de fils de suture, des étiquettes d’orteil, un crâne de 1996 en centre de table.", choices: {
      join: "Vous dansez au milieu des guirlandes de chair séchée. Ils rient aux éclats.",
      gift: "Un tourne-disque, posé à côté du crâne. Ils l’écoutent jusqu’au matin.",
      work: "Vous décrochez les guirlandes vous-même ; elles se brisent comme du parchemin."
    } },
    gen_request_end: { body: "Le plus vieux des sujets vous montre ses mains, qui se décollent aux jointures. « J’ai assez vécu deux fois. Laissez-moi partir. »", choices: {
      grant: "Une dose, une main dans la sienne. Quand son cœur s’arrête, ses coutures se relâchent toutes à la fois.",
      refuse: "Il continue de se défaire, lentement, en silence, sous vos yeux.",
      delay: "Il passe sa dernière saison à apprendre aux plus jeunes à recoudre ce qui tombe."
    } }
  });
  var EXPLICIT_ENDINGS = {
    collapse: "Les coutures cèdent l’une après l’autre. La peau se détache par plaques, le NEX noircit dans les veines greffées, et ce qui reste sur la table n’est plus qu’un assemblage de morts qui se défait.",
    raid: "Les autorités enfoncent la porte. Ils trouvent les bacs, les sacs, les membres refusés étiquetés. Le sujet est sanglé, les mains encore rouges, et devient la pièce à conviction principale.",
    escape: "La porte cède sous un coup qui disloque l’épaule qui le porte. Une traînée sombre mène à la rue. Les journaux du lendemain parlent d’un agresseur « défiguré ».",
    person: "Il porte ses cicatrices comme on porte un nom. Le corps est un patchwork de morts, mais ce qui l’habite est quelqu’un de nouveau, et il vous regarde avec des yeux qui ont choisi de rester.",
    companion: "Il ne marchera jamais au soleil sans col roulé ni gants. Il refait lui-même ses points, chaque soir, à côté de vous. Le sous-sol sent toujours le désinfectant et la chair, mais c’est chez lui.",
    weapon: "Il brise une nuque sur un geste de votre main et attend l’ordre suivant, du sang jusqu’aux coudes, sans rien dans le regard. Vous avez fabriqué exactement ce que vous vouliez.",
    release: "Vous brûlez les dossiers, maquillez les coutures du visage et lui donnez des papiers. Sous le fond de teint, la chair est grise ; mais son premier pas dehors n’appartient qu’à lui.",
    twins_inseparable: "Ils se recousent mutuellement chaque soir, chacun avec le fil de l’autre. Leurs cicatrices finissent par se ressembler.",
    twins_choir: "Ils chantent avec des gorges qui suintent, et vous changez leurs pansements entre deux couplets.",
    twins_flight: "Ils partent par le soupirail. Une traînée de deux mains sanglantes sur le rebord : l’une a forcé le grillage pour l’autre.",
    twins_conditioned: "Ils brisent les doigts d’un intrus en miroir, chacun une main, à la même seconde, puis attendent l’ordre suivant.",
    twins_report: "La séparation se fait à la scie, sur la table où ils sont nés. Le rapport précise : « réaction de détresse bilatérale ».",
    twins_survivor: "Il garde près de sa couchette une main de son jumeau, que vous n’avez pas eu le courage de lui retirer.",
    research: "Le protocole est vendu avec les échantillons. Le dernier prélèvement se fait à vif. Il comprend, au moment où la scie entame le crâne, qu’il n’était qu’une étape."
  };
  var EXPLICIT_MISSIONS = {
    pharmacy: "Les réserves d’une annexe fermée : antiseptiques, sutures, et un frigo de poches qui n’ont pas toutes été détruites.",
    coldstore: "Un entrepôt frigorifique où l’on stocke plus que de la viande animale. Le froid y conserve tout, même ce qu’on veut oublier.",
    scrapyard: "Des pièces mécaniques pour les attelles et les broches, au milieu des carcasses rouillées et des chiens errants.",
    archives: "Des dossiers de décès non réclamés. Chaque nom pourrait correspondre à une pièce de votre sujet.",
    basement: "Une clinique abandonnée : bacs de formol renversés, matériel chirurgical oxydé, et des taches sur le carrelage que personne n’a nettoyées.",
    market: "Un intermédiaire des quais vend « à la découpe ». Il ne pose pas de questions et n’accepte pas qu’on en pose.",
    substation: "Du câblage récupérable dans un poste désaffecté. Un squatteur électrocuté y pourrit depuis des semaines.",
    waterworks: "Une station de pompage aux eaux stagnantes. Ce qui flotte dans les bassins n’est pas toujours des déchets.",
    greenhouse: "Des nutriments en sacs, entre les plants automatisés. L’engrais organique a une odeur reconnaissable.",
    relay: "Un relais de données universitaire, et les archives d’un laboratoire qui a tenté avant vous, puis tout effacé.",
    stormdrain: "Une galerie de crue où les corps des noyés de l’hiver s’accumulent contre la grille.",
    sorting: "Des colis non réclamés, dont certains, réfrigérés, portent la mention « matériel biologique »."
  };
  var EXPLICIT_TISSUE = {
    critical: "Les jonctions se décollent, la chair noircit autour des points et l’odeur de putréfaction ne quitte plus la pièce. Des fragments de peau restent sur les draps.",
    danger: "Plusieurs coutures suintent un liquide trouble. La peau des membres greffés se marbre et des zones commencent à se nécroser.",
    watch: "Les cicatrices sont rouges et gonflées. Un léger suintement rosé tache les bandages chaque matin.",
    stable: "Les points tiennent. La peau reste grise et froide, mais les bords des greffes se soudent lentement.",
    good: "Les coutures sont sèches et propres ; seules les différences de teinte entre donneurs trahissent l’assemblage."
  };
  var EXPLICIT_SURGERY = {
    framework: "Les os des membres sont alignés et broches sur le tronc ; le craquement des articulations remplit le sous-sol.",
    vascular: "Le NEX pousse le sang coagulé hors des vaisseaux greffés ; il déborde des jonctions en caillots sombres.",
    neural: "Le crâne ouvert laisse voir l’encéphale du donneur, gris et humide, que les filaments raccordent à la moelle.",
    seal: "L’aiguille courbe traverse deux peaux d’âges différents ; chaque point resserre une frontière entre deux morts.",
    pulse: "Le cœur greffé se contracte, s’arrête, puis repart dans un spasme qui arque tout le corps sur la table."
  };
  Object.assign(EXPLICIT_ENDINGS, MORGUE_ENDING_EXPLICIT, FARM_ENDING_EXPLICIT, CAMPAIGN_ENDING_EXPLICIT, GEN_ENDING_EXPLICIT);
  function explicitEnabled(stateOrSettings) {
    const settings = stateOrSettings?.settings || stateOrSettings;
    return Boolean(settings && settings.explicit === true);
  }
  function explicitEvent(settings, event) {
    if (!event || !explicitEnabled(settings)) return event;
    const variant = EXPLICIT_EVENTS[event.id];
    if (!variant) return event;
    return { ...event, body: variant.body, choices: event.choices.map((choice) => ({ ...choice, text: variant.choices?.[choice.id] || choice.text })) };
  }
  function explicitText(settings, group, id, fallback = "") {
    if (!explicitEnabled(settings)) return fallback;
    const table = { endings: EXPLICIT_ENDINGS, missions: EXPLICIT_MISSIONS, tissue: EXPLICIT_TISSUE, surgery: EXPLICIT_SURGERY }[group];
    return table?.[id] || fallback;
  }

  // src/audio.js
  var AudioEngine = class {
    constructor() {
      this.context = null;
      this.master = null;
      this.ambientGain = null;
      this.ambientNodes = [];
      this.enabled = true;
      this.ambientEnabled = true;
      this.volume = 0.75;
    }
    async init() {
      if (this.context) {
        if (this.context.state === "suspended") await this.context.resume();
        return this.context;
      }
      const AudioContextClass = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!AudioContextClass) return null;
      this.context = new AudioContextClass();
      this.master = this.context.createGain();
      this.master.gain.value = this.enabled ? 0.24 * this.volume : 0;
      this.master.connect(this.context.destination);
      this.ambientGain = this.context.createGain();
      this.ambientGain.gain.value = this.ambientEnabled ? 0.055 : 0;
      this.ambientGain.connect(this.master);
      if (this.ambientEnabled) this.startAmbient();
      return this.context;
    }
    setEnabled(value) {
      this.enabled = Boolean(value);
      if (this.master && this.context) {
        this.master.gain.cancelScheduledValues(this.context.currentTime);
        this.master.gain.setTargetAtTime(this.enabled ? 0.24 * this.volume : 0, this.context.currentTime, 0.025);
      }
    }
    setVolume(value) {
      const numeric = Number(value);
      this.volume = Number.isFinite(numeric) ? Math.min(1, Math.max(0, numeric)) : 0.75;
      if (this.master && this.context) {
        this.master.gain.cancelScheduledValues(this.context.currentTime);
        this.master.gain.setTargetAtTime(this.enabled ? 0.24 * this.volume : 0, this.context.currentTime, 0.025);
      }
    }
    async suspend() {
      if (this.context?.state === "running") await this.context.suspend();
    }
    async resume() {
      if (this.enabled && this.context?.state === "suspended") await this.context.resume();
    }
    setAmbientEnabled(value) {
      this.ambientEnabled = Boolean(value);
      if (this.ambientGain && this.context) {
        this.ambientGain.gain.setTargetAtTime(this.ambientEnabled ? 0.055 : 0, this.context.currentTime, 0.12);
      }
      if (this.ambientEnabled) this.startAmbient();
      else this.stopAmbient();
    }
    startAmbient() {
      if (!this.context || !this.ambientGain || this.ambientNodes.length || !this.ambientEnabled) return;
      const now = this.context.currentTime;
      const hum = this.context.createOscillator();
      const humGain = this.context.createGain();
      hum.type = "sine";
      hum.frequency.value = 48;
      humGain.gain.value = 0.4;
      hum.connect(humGain).connect(this.ambientGain);
      hum.start(now);
      const overtone = this.context.createOscillator();
      const overtoneGain = this.context.createGain();
      overtone.type = "triangle";
      overtone.frequency.value = 96.4;
      overtoneGain.gain.value = 0.12;
      overtone.connect(overtoneGain).connect(this.ambientGain);
      overtone.start(now);
      const lfo = this.context.createOscillator();
      const lfoGain = this.context.createGain();
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 0.03;
      lfo.connect(lfoGain).connect(overtoneGain.gain);
      lfo.start(now);
      this.ambientNodes = [hum, overtone, lfo];
    }
    stopAmbient() {
      for (const node of this.ambientNodes) {
        try {
          node.stop();
        } catch {
        }
        try {
          node.disconnect();
        } catch {
        }
      }
      this.ambientNodes = [];
    }
    tone(frequency = 440, duration = 0.08, options = {}) {
      if (!this.enabled || !this.context || !this.master) return;
      const now = this.context.currentTime;
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      oscillator.type = options.type || "sine";
      oscillator.frequency.setValueAtTime(frequency, now);
      if (options.endFrequency) oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, options.endFrequency), now + duration);
      gain.gain.setValueAtTime(1e-4, now);
      gain.gain.exponentialRampToValueAtTime(options.volume || 0.12, now + 8e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, now + duration);
      oscillator.connect(gain).connect(this.master);
      oscillator.start(now);
      oscillator.stop(now + duration + 0.02);
    }
    click() {
      this.tone(240, 0.045, { type: "square", volume: 0.045, endFrequency: 180 });
    }
    success() {
      this.tone(330, 0.09, { type: "sine", volume: 0.09, endFrequency: 520 });
      setTimeout(() => this.tone(660, 0.12, { type: "triangle", volume: 0.07 }), 75);
    }
    error() {
      this.tone(180, 0.16, { type: "sawtooth", volume: 0.07, endFrequency: 92 });
    }
    heartbeat() {
      this.tone(68, 0.12, { type: "sine", volume: 0.16, endFrequency: 54 });
      setTimeout(() => this.tone(58, 0.16, { type: "sine", volume: 0.13, endFrequency: 46 }), 160);
    }
    warning() {
      this.tone(420, 0.08, { type: "square", volume: 0.055 });
      setTimeout(() => this.tone(420, 0.08, { type: "square", volume: 0.055 }), 150);
    }
  };

  // src/visuals.js
  function escapeHtml(value = "") {
    return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  }
  var BODY_HITBOXES = Object.freeze([
    ["leftArm", "Bras gauche", 38.5, 21, 7, 34],
    ["rightArm", "Bras droit", 54.5, 21, 7, 34],
    ["leftLeg", "Jambe gauche", 43.2, 52, 6.8, 40],
    ["rightLeg", "Jambe droite", 50, 52, 6.8, 40],
    ["torso", "Tronc", 44, 20, 12, 34],
    ["head", "Bloc cranio-facial", 45.5, 4, 9, 15],
    ["lungs", "Bloc respiratoire", 45.2, 24, 9.6, 13],
    ["heart", "Pompe cardiaque", 48, 31, 4, 7],
    ["brain", "Encéphale", 47.5, 4.5, 5, 6.5]
  ]);
  function assemblyHotspots(selectedSlot = "") {
    return `<div class="assembly-hotspots" aria-label="Zones du sujet assemblé">${BODY_HITBOXES.map(([slot, label, left, top, width, height]) => `<button type="button" class="body-hotspot ${selectedSlot === slot ? "is-selected" : ""}" data-slot="${slot}" aria-label="Sélectionner ${escapeHtml(label)}" aria-pressed="${selectedSlot === slot}" style="--left:${left}%;--top:${top}%;--width:${width}%;--height:${height}%"><span>${escapeHtml(label)}</span></button>`).join("")}</div>`;
  }
  function radarChart(attributes = {}, size = 260) {
    const entries = [
      ["strength", "FOR"],
      ["mobility", "MOB"],
      ["cognition", "COG"],
      ["perception", "PER"],
      ["obedience", "OBÉ"],
      ["empathy", "EMP"]
    ];
    const center = size / 2;
    const radius2 = size * 0.33;
    const point = (index, value = 100) => {
      const angle = -Math.PI / 2 + index * (Math.PI * 2 / entries.length);
      const r = radius2 * clamp(value) / 100;
      return [center + Math.cos(angle) * r, center + Math.sin(angle) * r];
    };
    const rings = [25, 50, 75, 100].map((value) => `<polygon points="${entries.map((_, index) => point(index, value).join(",")).join(" ")}"/>`).join("");
    const axes = entries.map((_, index) => {
      const [x, y] = point(index, 100);
      return `<line x1="${center}" y1="${center}" x2="${x}" y2="${y}"/>`;
    }).join("");
    const valuePolygon = entries.map(([key3], index) => point(index, attributes[key3] || 0).join(",")).join(" ");
    const labels = entries.map(([, label], index) => {
      const [x, y] = point(index, 119);
      return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${label}</text>`;
    }).join("");
    return `<svg class="radar-chart" viewBox="0 0 ${size} ${size}" role="img" aria-label="Profil d’aptitudes"><g class="radar-rings">${rings}${axes}</g><polygon class="radar-values" points="${valuePolygon}"/>${labels}</svg>`;
  }
  function compatibilityRing(score, label = "Compatibilité") {
    const value = clamp(score);
    const radius2 = 43;
    const circumference = 2 * Math.PI * radius2;
    const dash = circumference * value / 100;
    return `<svg class="compatibility-ring" viewBox="0 0 120 120" role="img" aria-label="${escapeHtml(label)} ${Math.round(value)} pour cent"><circle class="ring-bg" cx="60" cy="60" r="${radius2}"/><circle class="ring-value" cx="60" cy="60" r="${radius2}" stroke-dasharray="${dash} ${circumference - dash}" transform="rotate(-90 60 60)"/><text class="ring-score" x="60" y="57" text-anchor="middle">${Math.round(value)}%</text><text class="ring-label" x="60" y="75" text-anchor="middle">${escapeHtml(label)}</text></svg>`;
  }

  // src/story-art.js
  var standard = {
    events: ["asclepios_offer", "badge_revoked", "caisson_night", "coldroom_failure", "curious_intern", "elise_secret", "farm_dog", "farm_storm", "gen_aging", "gen_burial", "gen_culture", "gen_elder", "gen_festival", "gen_journalist", "gen_request_end", "gen_runaway", "gendarmes", "gendre_alone", "grieving_family", "ilse_transfer", "l7_speaks", "night_round", "one_stabilizer", "residual_waking", "sorel_drawer", "twin_bed", "twin_mirror", "twin_quarrel", "twin_song", "twin_violence", "village_cemetery", "watchers_gate", "wendt_family"],
    endings: ["campaign_asclepios", "campaign_city", "campaign_halden", "campaign_l7", "campaign_registry", "campaign_surgeon", "campaign_valmy", "farm_beast", "farm_cemetery", "farm_elise", "farm_gendarmes", "farm_refuge", "farm_transfer", "generations_flight", "generations_legacy", "morgue_accomplice", "morgue_denounced", "morgue_drawer", "morgue_named", "morgue_revenants", "morgue_roof", "twins_choir", "twins_conditioned", "twins_flight", "twins_inseparable", "twins_report", "twins_survivor"],
    excursions: ["cemetery_vigil-grave", "cemetery_vigil-guard", "cemetery_vigil-start", "halden_house-safe", "halden_house-start", "halden_house-study", "hospital_records-deep", "hospital_records-exit", "hospital_records-start", "lucas_room-letter", "lucas_room-room", "lucas_room-start", "night_market-offer", "night_market-start", "river_bridge-start", "river_bridge-talk"]
  };
  var explicit = {
    events: [],
    endings: ["campaign_asclepios", "campaign_city", "campaign_halden", "campaign_l7", "campaign_registry", "campaign_surgeon", "campaign_valmy", "collapse", "companion", "escape", "farm_beast", "farm_cemetery", "farm_elise", "farm_gendarmes", "farm_refuge", "farm_transfer", "generations_flight", "generations_legacy", "morgue_accomplice", "morgue_denounced", "morgue_drawer", "morgue_named", "morgue_revenants", "morgue_roof", "person", "raid", "release", "research", "twins_choir", "twins_conditioned", "twins_flight", "twins_inseparable", "twins_report", "twins_survivor", "weapon"],
    excursions: ["cemetery_vigil-grave", "lucas_room-room", "night_market-offer", "river_bridge-start"]
  };
  function catalog(version, groups) {
    return Object.freeze(Object.fromEntries(Object.entries(groups).map(([group, ids]) => [
      group,
      Object.freeze(Object.fromEntries(ids.map((id) => [
        id,
        new URL(`../assets/art/${version}/${group}/${id}.jpg`, __LAZARUS_LOCAL_BASE__).href
      ])))
    ])));
  }
  var STORY_ART = catalog("v5", standard);
  var EXPLICIT_STORY_ART = catalog("x1", explicit);
  var STORY_FILE_PATHS = Object.freeze(
    [[standard, "v5"], [explicit, "x1"]].flatMap(([groups, version]) => Object.entries(groups).flatMap(([group, ids]) => ids.map((id) => `assets/art/${version}/${group}/${id}.jpg`)))
  );

  // src/act-art.js
  var SCENES = Object.freeze({
    hand: "core/prologue-hand",
    "basement-proof": "prologue/basement-proof",
    "first-impulse": "prologue/first-impulse",
    "three-notes": "prologue/three-notes",
    "community-register": "acts/6/community-register",
    "choir-bulletin": "acts/2/choir-bulletin",
    "vasquez-coolers": "acts/2/vasquez-coolers",
    "double-tables": "acts/2/double-tables",
    "paired-awakening": "acts/2/paired-awakening",
    "recognition": "acts/2/recognition",
    "basement-fire": "acts/3/basement-fire",
    "hospital-badge": "acts/3/hospital-badge",
    "sorel-register": "acts/3/sorel-register",
    "elise-gate": "acts/4/elise-gate",
    "orphee-message": "acts/4/orphee-message",
    "valmy-perimeter": "acts/5/valmy-perimeter",
    "service-stairs": "acts/5/service-stairs",
    "crt-bank": "acts/5/crt-bank",
    "speaker": "acts/5/speaker",
    "l7-monitor": "acts/5/l7-monitor",
    twins: "acts/2/twin-habitat",
    morgue: "acts/3/morgue",
    corridor: "acts/3/hospital-corridor",
    farm: "acts/4/farm-exterior",
    coldroom: "acts/4/coldroom",
    caisson: "acts/5/caisson",
    stasis: "acts/5/l7-stasis"
  });
  var NPCS2 = Object.freeze({
    ferrand: "ferrand",
    vasquez: "vasquez",
    sorel: "sorel",
    gendre: "gendre",
    agathe: "agathe",
    elise: "elise",
    anselme: "anselme",
    ilse: "halden",
    delorme: "delorme",
    lazarus: "lazarus"
  });
  var subjects = ["castor", "pollux", "anonyme", "l7"];
  var explicitKeys = /* @__PURE__ */ new Set([
    SCENES.morgue,
    SCENES.coldroom,
    SCENES.stasis,
    ...subjects.map((id) => "subjects/" + id)
  ]);
  var keys = [
    ...Object.values(SCENES),
    ...Object.values(NPCS2).map((id) => "npc/" + id),
    ...subjects.map((id) => "subjects/" + id)
  ];
  var pathFor = (key3, explicit2) => "assets/art/" + (explicit2 && explicitKeys.has(key3) ? "x1" : "v6") + "/" + key3 + ".jpg";
  var urlFor = (key3, explicit2) => key3 ? new URL("../" + pathFor(key3, explicit2), __LAZARUS_LOCAL_BASE__).href : "";
  var ACT_ART_FILES = Object.freeze(keys.map((key3) => pathFor(key3, false)));
  var ACT_EXPLICIT_ART_FILES = Object.freeze([...explicitKeys].map((key3) => pathFor(key3, true)));
  function actScene(scene, explicit2 = false) {
    return urlFor(SCENES[scene], explicit2);
  }
  function npcPortrait(npc) {
    return Object.hasOwn(NPCS2, npc) ? urlFor("npc/" + NPCS2[npc], false) : "";
  }
  function campaignSubjectPortrait(act, creature, explicit2 = false) {
    if (!creature) return "";
    const subject = act === 2 ? creature.id.endsWith("-b") ? "pollux" : "castor" : act === 3 ? "anonyme" : act === 5 ? "l7" : "";
    return subject ? urlFor("subjects/" + subject, explicit2) : "";
  }
  var cinematicScenes = {
    prologue: ["basement-proof", "hand", "first-impulse", "three-notes"],
    generations: { 0: "community-register" },
    "prologue-end": { 0: "hand" },
    act2: ["choir-bulletin", "vasquez-coolers", "double-tables", "paired-awakening", "recognition"],
    act3: ["basement-fire", "hospital-badge", "corridor", "morgue", "sorel-register"],
    act4: ["farm", "elise-gate", "coldroom", "orphee-message"],
    act5: ["valmy-perimeter", "service-stairs", "crt-bank", "stasis", "speaker", "l7-monitor"]
  };
  function campaignCinematicArt(cinematic, index, explicit2 = false) {
    return actScene(cinematicScenes[cinematic]?.[index], explicit2);
  }

  // src/surface-art.js
  var rooms = ["chapel", "laundry", "pharmacy", "palliative", "dock", "roof"];
  var scenes = new Map(rooms.map((room) => [room, "assets/art/v6/acts/3/" + room + ".jpg"]));
  var SURFACE_ART_FILES = Object.freeze([...scenes.values()]);
  function surfaceRoomArt(room, explicit2 = false) {
    if (room === "morgue" || room === "corridor") return actScene(room, explicit2);
    if (room === "archives") return STORY_ART.excursions["hospital_records-start"];
    const path = scenes.get(room);
    return path ? new URL("../" + path, __LAZARUS_LOCAL_BASE__).href : "";
  }

  // src/sprite-art.js
  var SPRITE_CATALOG = new URL("../assets/art/v5/sprites/catalog.json", __LAZARUS_LOCAL_BASE__).href;
  var SPRITE_FILE_INDEX = new URL("../assets/art/v5/sprite-files.json", __LAZARUS_LOCAL_BASE__).href;
  var actors = /* @__PURE__ */ new Set([
    "subject_hoodie",
    "subject_uniform",
    "subject_coat",
    "castor",
    "pollux",
    "anonyme",
    "l7",
    "operator",
    "ferrand",
    "vasquez",
    "sorel",
    "nurse_night",
    "guard",
    "police_municipal",
    "hermes_agent",
    "family",
    "family_woman",
    "revenant_a",
    "revenant_b",
    "revenant_c",
    "revenant_d",
    "revenant_e",
    "revenant_f",
    "stray_cat",
    "farm_dog"
  ]);
  var explicitActors = /* @__PURE__ */ new Set([
    "subject_hoodie",
    "subject_uniform",
    "subject_coat",
    "castor",
    "pollux",
    "anonyme",
    "l7",
    "vasquez",
    "revenant_a",
    "revenant_b",
    "revenant_c",
    "revenant_d",
    "revenant_e",
    "revenant_f"
  ]);
  var explicitProps = /* @__PURE__ */ new Set(["body_bag", "cooler_open", "stretcher"]);
  function idleSprite(actor, explicit2 = false) {
    if (!actors.has(actor)) return "";
    const edition = explicit2 && explicitActors.has(actor) ? "x1" : "v5";
    return new URL(`../assets/art/${edition}/sprites/${actor}/idle.png`, __LAZARUS_LOCAL_BASE__).href;
  }
  var actions = Object.freeze({
    idle: [4, 6],
    marche: [8, 10],
    course: [8, 14],
    accroupi: [4, 6],
    interaction: [6, 8],
    panique: [6, 12],
    marche_duo: [8, 10],
    regard: [4, 6]
  });
  var watchActors = /* @__PURE__ */ new Set(["guard", "nurse_night", "family", "family_woman", "police_municipal", "hermes_agent"]);
  function actorMotion(actor, action = "idle", explicit2 = false) {
    const idle = idleSprite(actor, explicit2);
    if (!idle) return null;
    const animal = actor === "farm_dog" || actor === "stray_cat";
    if (!Object.hasOwn(actions, action) || animal && action !== "marche" || action === "marche_duo" && actor !== "castor" && actor !== "pollux" || action === "regard" && !watchActors.has(actor)) action = "idle";
    const [frames, fps] = animal && action === "marche" ? [6, 10] : actions[action];
    const group = animal ? actor : "humanoid";
    const layers = [
      new URL(action + ".png", idle).href,
      new URL(`../assets/art/v5/sprites/_shadows/${group}/${action}.png`, __LAZARUS_LOCAL_BASE__).href
    ];
    if (actor === "subject_uniform") layers.unshift(new URL(`../assets/art/v5/sprites/_cart/${action}.png`, __LAZARUS_LOCAL_BASE__).href);
    return { layers, frames, fps, directions: animal ? 4 : 8 };
  }
  function propSprite(prop, explicit2 = false) {
    const edition = explicit2 && explicitProps.has(prop) ? "x1" : "v5";
    return new URL(`../assets/art/${edition}/props/${prop}.png`, __LAZARUS_LOCAL_BASE__).href;
  }

  // src/art.js
  var artUrl = (relativePath) => new URL(`../assets/art/v1/${relativePath}.jpg`, __LAZARUS_LOCAL_BASE__).href;
  var artV3Url = (relativePath) => new URL(`../assets/art/v3/${relativePath}.jpg`, __LAZARUS_LOCAL_BASE__).href;
  var artV4Url = (relativePath) => new URL(`../assets/art/v4/${relativePath}.jpg`, __LAZARUS_LOCAL_BASE__).href;
  var mapArt = (category, ids) => Object.freeze(Object.fromEntries(
    ids.map((id) => [id, artUrl(`${category}/${id}`)])
  ));
  var introIds = ["city", "parcel", "tape", "message", "protocol", "promise"];
  var introFiles = ["v6", "x1"].flatMap((edition) => introIds.map((id) => `assets/art/${edition}/intro/${id}.jpg`));
  var introArt = (edition) => Object.freeze(Object.fromEntries(introIds.map((id) => [id, new URL(`../assets/art/${edition}/intro/${id}.jpg`, __LAZARUS_LOCAL_BASE__).href])));
  var explicitIntro = introArt("x1");
  var ART_IDS = Object.freeze({
    core: Object.freeze(["title-subject", "setup-capsule", "assembly-stage", "surgery-stage", "lab-habitat"]),
    missions: Object.freeze(["pharmacy", "coldstore", "scrapyard", "archives", "basement", "market", "substation", "waterworks", "greenhouse", "relay", "stormdrain", "sorting"]),
    events: Object.freeze(["night_noise", "memory_fragment", "power_drop", "mirror", "door_test", "old_song", "neighbor", "fever", "first_word", "investigation", "gift", "final_audit"]),
    endings: Object.freeze(["collapse", "raid", "escape", "person", "companion", "weapon", "release", "research"])
  });
  var ART = Object.freeze({
    intro: introArt("v6"),
    core: Object.freeze({
      title: artUrl("core/title-subject"),
      setup: artUrl("core/setup-capsule"),
      assembly: artV3Url("core/assembly-stage"),
      surgery: artV3Url("core/surgery-stage"),
      habitatStanding: artV3Url("core/habitat-standing"),
      habitatResting: artV3Url("core/habitat-resting")
    }),
    branding: Object.freeze({ mark: artV3Url("branding/nex-mark") }),
    subject: Object.freeze({ portrait: artV3Url("subject/portrait") }),
    tutorial: Object.freeze({
      hud: artV3Url("tutorial/time"),
      relationship: artV3Url("tutorial/relationship"),
      outside: artV3Url("tutorial/outside"),
      goal: artV3Url("tutorial/day14")
    }),
    icons: Object.freeze({
      tabs: Object.freeze({
        habitat: artV3Url("icons/tabs/habitat"),
        clinic: artV3Url("icons/tabs/clinic"),
        training: artV3Url("icons/tabs/training"),
        city: artV3Url("icons/tabs/city"),
        workshop: artV3Url("icons/tabs/workshop"),
        records: artV3Url("icons/tabs/records")
      }),
      difficulty: Object.freeze({
        story: artV3Url("icons/difficulty/story"),
        standard: artV3Url("icons/difficulty/standard"),
        survival: artV3Url("icons/difficulty/survival")
      })
    }),
    textures: Object.freeze({ grain: artV3Url("textures/nex-grain") }),
    surfaces: Object.freeze({
      screenAtmosphere: artV4Url("surfaces/screen-atmosphere"),
      panel: artV4Url("surfaces/panel-surface"),
      panelActive: artV4Url("surfaces/panel-active")
    }),
    overlays: Object.freeze({
      vignette: artV4Url("overlays/vignette"),
      sideShade: artV4Url("overlays/side-shade"),
      bottomShade: artV4Url("overlays/bottom-shade")
    }),
    effects: Object.freeze({ awakening: artV4Url("effects/awakening-flare") }),
    ui: Object.freeze({
      calibration: artV4Url("ui/calibration-scan"),
      biosignal: artV4Url("ui/biosignal")
    }),
    missions: mapArt("missions", ART_IDS.missions),
    events: Object.freeze({ ...mapArt("events", ART_IDS.events), ...STORY_ART.events }),
    excursions: STORY_ART.excursions,
    endings: Object.freeze({ ...mapArt("endings", ART_IDS.endings), ...STORY_ART.endings })
  });
  var BASE_ART_FILE_PATHS = Object.freeze([
    ...ART_IDS.core.map((id) => `assets/art/v1/core/${id}.jpg`),
    ...ART_IDS.missions.map((id) => `assets/art/v1/missions/${id}.jpg`),
    ...ART_IDS.events.map((id) => `assets/art/v1/events/${id}.jpg`),
    ...ART_IDS.endings.map((id) => `assets/art/v1/endings/${id}.jpg`),
    "assets/art/v3/core/assembly-stage.jpg",
    "assets/art/v3/core/surgery-stage.jpg",
    "assets/art/v3/core/habitat-standing.jpg",
    "assets/art/v3/core/habitat-resting.jpg",
    "assets/art/v3/subject/portrait.jpg",
    "assets/art/v3/branding/nex-mark.jpg",
    "assets/art/v3/tutorial/time.jpg",
    "assets/art/v3/tutorial/relationship.jpg",
    "assets/art/v3/tutorial/outside.jpg",
    "assets/art/v3/tutorial/day14.jpg",
    "assets/art/v3/textures/nex-grain.jpg",
    "assets/art/v3/icons/tabs/habitat.jpg",
    "assets/art/v3/icons/tabs/clinic.jpg",
    "assets/art/v3/icons/tabs/training.jpg",
    "assets/art/v3/icons/tabs/city.jpg",
    "assets/art/v3/icons/tabs/workshop.jpg",
    "assets/art/v3/icons/tabs/records.jpg",
    "assets/art/v3/icons/difficulty/story.jpg",
    "assets/art/v3/icons/difficulty/standard.jpg",
    "assets/art/v3/icons/difficulty/survival.jpg",
    "assets/art/v4/surfaces/screen-atmosphere.jpg",
    "assets/art/v4/surfaces/panel-surface.jpg",
    "assets/art/v4/surfaces/panel-active.jpg",
    "assets/art/v4/overlays/vignette.jpg",
    "assets/art/v4/overlays/side-shade.jpg",
    "assets/art/v4/overlays/bottom-shade.jpg",
    "assets/art/v4/effects/awakening-flare.jpg",
    "assets/art/v4/ui/calibration-scan.jpg",
    "assets/art/v4/ui/biosignal.jpg",
    "assets/art/v1/social/og-cover.jpg",
    "assets/art/v1/icons/icon-192.png",
    "assets/art/v1/icons/icon-512.png",
    "assets/art/v1/icons/icon-maskable-512.png",
    "assets/art/v1/icons/apple-touch-icon.png",
    "assets/art/v1/screenshots/desktop-title.png",
    "assets/art/v1/screenshots/mobile-title.png"
  ]);
  var ART_ALIASES = Object.freeze({ events: Object.freeze({}), endings: Object.freeze({}) });
  var ART_FILE_PATHS = Object.freeze([
    ...BASE_ART_FILE_PATHS,
    ...SURFACE_ART_FILES,
    ...introFiles,
    ...MODULE_ART_PATHS,
    ...PLATE_FILE_PATHS,
    ...ACT_ART_FILES,
    ...ACT_EXPLICIT_ART_FILES,
    ...STORY_FILE_PATHS,
    ...Object.values(TACTICAL_ART).flatMap((group) => Object.values(group).map((url) => "assets/art/" + url.split("/assets/art/").pop()))
  ]);
  function artFor(group, id, fallback = "", explicit2 = false) {
    if (explicit2 && group === "intro" && Object.hasOwn(explicitIntro, id)) return explicitIntro[id];
    if (explicit2 && EXPLICIT_STORY_ART[group]?.[id]) return EXPLICIT_STORY_ART[group][id];
    return ART[group]?.[id] || fallback;
  }

  // src/scene-dressing.js
  var EVENT_DRESSING = {
    neighbor: { actors: ["ferrand"] },
    night_round: { actors: ["guard"], light: true },
    grieving_family: { actors: ["family_woman"], props: ["morgue_drawer_closed"] },
    sorel_drawer: { actors: ["sorel"], props: ["morgue_drawer_open"] },
    residual_waking: { props: ["body_bag", "stretcher"] },
    village_cemetery: { actors: ["police_municipal"], props: ["fresh_gravestone"] },
    coldroom_failure: { props: ["nex_table", "cooler_closed"] },
    caisson_night: { actors: ["hermes_agent"], props: ["stasis_chamber"] }
  };
  var EXCURSION_DRESSING = {
    lucas_room: { letter: { props: ["folded_hoodie"] } },
    night_market: {
      start: { actors: ["stray_cat"], props: ["cooler_pallet"] },
      offer: { actors: ["vasquez"], props: ["cooler_open"] }
    },
    cemetery_vigil: { grave: { props: ["fresh_gravestone"] } },
    hospital_records: { deep: { props: ["archive_box"] } },
    halden_house: { safe: { props: ["open_safe", "envelope"] } }
  };
  var FARM_SOURCE_PROPS = {
    coop: "rototiller",
    abattoir: "utility_van",
    cemetery: "fresh_gravestone",
    roadside: "dead_streetlamp"
  };
  var BRIDGE_RESIDENTS = Object.freeze([
    "revenant_a",
    "revenant_b",
    "revenant_c",
    "revenant_d",
    "revenant_e",
    "revenant_f"
  ]);

  // src/app.js
  var app = document.querySelector("#app");
  var modalRoot = document.querySelector("#modal-root");
  var INTRO_SEEN_KEY = "lazarus-assembly-intro-seen-v1";
  var activeCinematic = null;
  var pendingAct = 1;
  var surfaceOptions = { disguise: "", withSubject: false, room: "" };
  var farmWithSubject = false;
  var touchSlot = "heart";
  var lastTouch = "";
  var graftSlot = "leftArm";
  var activeCrisis = null;
  var excursionText = "";
  var excursionLines = [];
  var activePrologue = null;
  var campaignCache = loadCampaign();
  var activeDialogue = null;
  var finalNightShown = false;
  function cinematicsEnabled() {
    return (state?.settings || settingsCache).cinematics !== false;
  }
  function playCinematic(data, { force = false } = {}) {
    if (!data || !force && !cinematicsEnabled()) return false;
    activeCinematic = { data, index: 0 };
    playShotSound();
    return true;
  }
  function playShotSound() {
    const shot = activeCinematic?.data.shots[activeCinematic.index];
    const map = { heartbeat: "heartbeat", pulse: "heartbeat", warning: "warning", success: "success", click: "click" };
    const method = map[shot?.sfx];
    if (method && typeof audio?.[method] === "function") {
      try {
        audio[method]();
      } catch {
      }
    }
  }
  function cinematicText(text) {
    return String(text || "").replaceAll("{name}", state?.creature?.name || "Lazarus").replaceAll("{operator}", state?.profile?.operatorName || "Dr. Moreau").replaceAll("{lab}", (state?.profile?.labName || "Sous-sol 17").toUpperCase());
  }
  function advanceCinematic(skip = false) {
    if (!activeCinematic) return;
    if (!skip && activeCinematic.index < activeCinematic.data.shots.length - 1) {
      activeCinematic.index += 1;
      playShotSound();
    } else {
      if (activeCinematic.data.id === "intro") {
        try {
          localStorage.setItem(INTRO_SEEN_KEY, "1");
        } catch {
        }
      }
      activeCinematic = null;
    }
    render();
  }
  var toastRoot = document.querySelector("#toast-root");
  var routeStatus = document.querySelector("#route-status");
  var saveFileInput = document.querySelector("#save-file-input");
  var audio = new AudioEngine();
  var state = null;
  var route = "title";
  var activeModal = null;
  var calibrationFrame = 0;
  var calibrationPosition = 0;
  var transientMissionResult = null;
  var settingsCache = loadSettings();
  var renderedModalKey = "";
  var modalReturnFocus = null;
  var announcedView = "";
  var pendingEndingId = null;
  function hasStoredSettings() {
    try {
      return Boolean(globalThis.localStorage?.getItem?.(SETTINGS_KEY));
    } catch {
      return false;
    }
  }
  if (!hasStoredSettings() && globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    settingsCache.reducedMotion = true;
    saveSettings(settingsCache);
  }
  function gameArt(src, className, options = {}) {
    if (!src) return "";
    const width = Number(options.width || 1536);
    const height = Number(options.height || 1024);
    const loading = options.eager ? "eager" : "lazy";
    const priority = options.eager ? ' fetchpriority="high"' : "";
    return `<img class="game-art ${escapeHtml(className)}" src="${escapeHtml(src)}" alt="" aria-hidden="true" draggable="false" width="${width}" height="${height}" loading="${loading}" decoding="async"${priority} />`;
  }
  function uiArt(src, className = "") {
    if (!src) return "";
    return `<img class="ui-art ${escapeHtml(className)}" src="${escapeHtml(src)}" alt="" aria-hidden="true" draggable="false" width="256" height="256" loading="lazy" decoding="async" />`;
  }
  function plateArt(group, id) {
    return uiArt(PLATE_ART[group]?.[id], "engraved-plate");
  }
  function provenanceBadge(id) {
    if (!Object.hasOwn(PROVENANCES, id)) return "";
    return `<span class="prov prov-${id}">${plateArt("provenance", id)}${escapeHtml(PROVENANCES[id].label)}</span>`;
  }
  function brandMark(className = "") {
    return uiArt(ART.branding.mark, `brand-mark ${className}`.trim());
  }
  function subjectPortrait(className = "") {
    const src = campaignSubjectPortrait(state?.act, state?.creature, explicitEnabled(state)) || ART.subject.portrait;
    return uiArt(src, `subject-portrait ${className}`.trim());
  }
  function actorFigure(id, action = "idle", direction = 0) {
    const motion = actorMotion(id, action, explicitEnabled(state));
    if (!motion) return "";
    const images = motion.layers.map((url) => `url('${escapeHtml(url)}')`).join(",");
    const row = direction % motion.directions;
    return `<span aria-hidden="true" class="actor-figure" style="--actor-image:${images};--actor-rows:${motion.directions};--actor-columns:${motion.frames};--actor-duration:${motion.frames / motion.fps}s;--actor-end:${100 * motion.frames / (motion.frames - 1)}%;--actor-y:${100 * row / (motion.directions - 1)}%"></span>`;
  }
  function sceneProp(id, css = "") {
    if (!id) return "";
    return gameArt(propSprite(id, explicitEnabled(state)), "scene-prop " + css, { width: 256, height: 256 });
  }
  function flashlightFigure(lit) {
    return `<span class="hand-light" aria-hidden="true">${lit ? sceneProp("flashlight_cone", "lamp-beam") : ""}${sceneProp("flashlight", "lamp-body")}</span>`;
  }
  function sceneDressing(detail) {
    if (!detail) return "";
    const people = (detail.actors || []).map((id) => actorFigure(id, "regard")).join("");
    const props = (detail.props || []).map((id) => sceneProp(id)).join("");
    return `<div class="scene-details" aria-hidden="true">${people}${props}${detail.light ? flashlightFigure(true) : ""}</div>`;
  }
  function bridgeCamp() {
    const fire = `<span class="camp-fire">${sceneProp("brazier")}<i class="brazier-frames camp-flame" style="background-image:url('${escapeHtml(propSprite("brazier_flame"))}')"></i></span>`;
    const people = BRIDGE_RESIDENTS.map((id, i) => actorFigure(id, "idle", i < 3 ? 7 : 1));
    return `<div class="bridge-camp" aria-hidden="true">${people.slice(0, 3).join("")}${fire}${people.slice(3).join("")}</div>`;
  }
  var excursionPose = null;
  function expeditionFigure(ex, run, special) {
    const recent = excursionPose?.run === run ? excursionPose : null;
    const action = run.alert >= 80 ? "panique" : run.sneak ? "accroupi" : recent?.action || "idle";
    const actor = actorFigure("operator", action, recent?.direction || 0);
    const clothing = ex.id === "cemetery_vigil" || state.act === 4 ? "subject_coat" : "subject_hoodie";
    const companion = ex.withSubject ? actorFigure(clothing, action, recent?.direction || 0) : "";
    const brazier = special === "gesture" ? `<span class="brazier-frames" style="background-image:url('${escapeHtml(propSprite("brazier_animated"))}')"></span>` : "";
    return `<div class="expedition-crew" aria-hidden="true">${actor}${companion}${run.battery !== null ? flashlightFigure(run.battery > 0) : ""}${brazier}</div>`;
  }
  function guardFigure(guard, room, index) {
    const spriteId = { night_guard: "guard", nurse: "nurse_night", sorel: "sorel" }[guard.id];
    const x = room.x - 40 + index * 18;
    const y = room.y - 26;
    return `<g class="surface-guard ${guard.id}" pointer-events="none"><title>${escapeHtml(guard.name)}</title>
    <circle cx="${x}" cy="${y}" r="5"/>
    <svg x="${x - 18}" y="${y - 33}" width="36" height="36" viewBox="0 0 128 128" overflow="hidden" aria-hidden="true">
      <image href="${escapeHtml(idleSprite(spriteId))}" width="512" height="1024"/>
    </svg></g>`;
  }
  function roomProp(roomId) {
    const prop = {
      corridor: "morgue_trolley",
      chapel: "envelope",
      laundry: "folded_hoodie",
      pharmacy: "cooler_closed",
      archives: "archive_box",
      palliative: "stretcher",
      dock: "cooler_pallet",
      roof: "flashlight"
    }[roomId];
    return prop ? gameArt(propSprite(prop, explicitEnabled(state)), "room-prop", { width: 256, height: 256 }) : "";
  }
  function tabArt(tabId, className = "") {
    return uiArt(ART.icons.tabs[tabId] || ART.branding.mark, `tab-art ${className}`.trim());
  }
  var RESOURCE_CODES = Object.freeze({
    credits: "CR",
    research: "RX",
    power: "PW",
    suspicion: "SP",
    ethics: "ÉT",
    nutrients: "NU",
    hydrationPacks: "HY",
    tissue: "TI",
    infection: "CP",
    stress: "ST",
    fatigue: "FT",
    antiseptic: "AN",
    stabilizer: "SB",
    sedative: "SD",
    scrap: "ME",
    wiring: "CB",
    memoryMedia: "AR"
  });
  document.addEventListener("error", (event) => {
    if (event.target instanceof HTMLImageElement && event.target.matches(".game-art, .ui-art")) event.target.hidden = true;
  }, true);
  function applySettings() {
    const settings = state?.settings || settingsCache;
    document.documentElement.classList.toggle("large-text", Boolean(settings.largeText));
    document.documentElement.classList.toggle("high-contrast", Boolean(settings.highContrast));
    document.documentElement.classList.toggle("reduced-motion", Boolean(settings.reducedMotion));
    document.documentElement.classList.toggle("explicit-mode", explicitEnabled(settings));
    audio.setEnabled(settings.audio !== false);
    audio.setAmbientEnabled(settings.ambient !== false);
    audio.setVolume(settings.volume ?? 0.75);
  }
  function persist() {
    if (!state) return false;
    state.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    const saved = saveState(state);
    if (!saved && !persist.storageWarningShown) {
      persist.storageWarningShown = true;
      toast("La sauvegarde locale est indisponible. Exportez le dossier avant de quitter.", "danger");
    }
    return saved;
  }
  persist.storageWarningShown = false;
  function toast(message, tone = "info") {
    for (const existing of toastRoot.querySelectorAll(".toast")) {
      if (existing.dataset.message === message && existing.dataset.tone === tone) existing.remove();
    }
    while (toastRoot.childElementCount >= 4) toastRoot.firstElementChild?.remove();
    const node = document.createElement("div");
    node.className = `toast toast-${tone}`;
    node.dataset.message = message;
    node.dataset.tone = tone;
    node.setAttribute("role", tone === "danger" ? "alert" : "status");
    node.innerHTML = `${uiArt(ART.branding.mark, "toast-art")}<span>${escapeHtml(message)}</span>`;
    toastRoot.append(node);
    localizeDom(node);
    requestAnimationFrame(() => node.classList.add("is-visible"));
    window.setTimeout(() => {
      node.classList.remove("is-visible");
      window.setTimeout(() => node.remove(), 280);
    }, tone === "danger" ? 6500 : 4200);
  }
  function focusToken(element = document.activeElement) {
    if (!(element instanceof HTMLElement) || !app.contains(element)) return null;
    return {
      id: element.id || "",
      action: element.dataset.action || "",
      key: element.dataset.id || element.dataset.tab || element.dataset.slot || element.dataset.section || element.dataset.mission || element.dataset.ending || ""
    };
  }
  function restoreFocus(token) {
    if (!token || modalRoot.firstElementChild) return;
    let target = token.id ? document.getElementById(token.id) : null;
    if (!target && token.action) {
      target = [...app.querySelectorAll(`[data-action="${token.action}"]`)].find((candidate) => {
        const key3 = candidate.dataset.id || candidate.dataset.tab || candidate.dataset.slot || candidate.dataset.section || candidate.dataset.mission || candidate.dataset.ending || "";
        return key3 === token.key;
      });
    }
    (target || app).focus({ preventScroll: true });
  }
  function viewAnnouncement() {
    if (!state) return route === "setup" ? "Initialisation d’un nouveau protocole." : "Écran titre.";
    if (state.phase === "assembly") return "Phase 1 : sélection des neuf modules corporels.";
    if (state.phase === "surgery") return state.surgery.complete ? "Réanimation terminée. Nommez le sujet." : `Phase 2 : réanimation, calibration ${state.surgery.scores.length + 1} sur 12.`;
    if (state.phase === "raising") {
      const tab = TABS.find((item) => item.id === state.ui.activeTab)?.label || "Habitat";
      return `Jour ${state.day}, ${formatGameTime(state)}. Onglet ${tab}.`;
    }
    if (state.phase === "ending") return `Conclusion : ${state.ending?.title || "fin du protocole"}.`;
    return "";
  }
  function announceCurrentView() {
    const message = viewAnnouncement();
    if (!message || message === announcedView) return;
    announcedView = message;
    routeStatus.textContent = message;
  }
  function formatNumber(value) {
    return Math.round(Number(value || 0)).toLocaleString("fr-FR");
  }
  function statTone(key3, value) {
    const adverse = ["infection", "stress", "fatigue", "suspicion"];
    if (adverse.includes(key3)) {
      if (value >= 75) return "danger";
      if (value >= 48) return "warning";
      return "good";
    }
    if (value <= 25) return "danger";
    if (value <= 48) return "warning";
    return "good";
  }
  function meter(label, value, key3, detail = "") {
    const numeric = clamp(value);
    const tone = statTone(key3, numeric);
    return `<div class="meter meter-${tone}" role="progressbar" aria-label="${escapeHtml(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(numeric)}">
    <div class="meter-head"><span><b>${RESOURCE_CODES[key3] || "—"}</b>${escapeHtml(label)}</span><strong>${Math.round(numeric)}%</strong></div>
    <div class="meter-track"><span style="width:${numeric}%"></span></div>
    ${detail ? `<small>${escapeHtml(detail)}</small>` : ""}
  </div>`;
  }
  function resourceCost(costs = {}) {
    const entries = Object.entries(costs || {});
    if (!entries.length) return '<span class="cost-free">Sans ressource</span>';
    return entries.map(([key3, value]) => `<span class="cost-token"><b>${RESOURCE_CODES[key3] || "—"}</b>${formatNumber(value)} ${escapeHtml(humanizeStat(key3))}</span>`).join("");
  }
  function disabledAttributes(availability, fallback = "Action indisponible.") {
    if (availability?.available) return "";
    const reason = escapeHtml(availability?.reason || fallback);
    return `aria-disabled="true" data-disabled-reason="${reason}" title="${reason}"`;
  }
  var l10nMissing = (() => {
    try {
      return localStorage.getItem("lazarus-l10n-debug") ? /* @__PURE__ */ new Set() : null;
    } catch {
      return null;
    }
  })();
  if (l10nMissing) window.__l10nMissing = l10nMissing;
  function localizeDom(...roots) {
    if (ACTIVE_LOCALE !== "en") return;
    const names = { name: state?.creature?.name, name2: state?.twin?.other?.name, dead: state?.twin?.deadName, operator: state?.profile?.operatorName, lab: state?.profile?.labName };
    for (const root of roots) if (root) translateTree(root, EN_UI, names, l10nMissing);
  }
  function render() {
    if (!activeCinematic && !finalNightShown && state?.pendingEvent?.id === "final_audit") {
      finalNightShown = true;
      playCinematic(CINEMATICS.final_night);
    }
    const previousFocus = focusToken();
    cancelAnimationFrame(calibrationFrame);
    calibrationFrame = 0;
    applySettings();
    if (!state) {
      app.innerHTML = route === "setup" ? renderSetup() : route === "campaign" ? renderCampaign() : renderTitle();
    } else if (state.phase === "assembly") {
      app.innerHTML = renderAssembly();
    } else if (state.phase === "surgery") {
      app.innerHTML = renderSurgery();
    } else if (state.phase === "raising") {
      app.innerHTML = renderGame();
    } else if (state.phase === "ending") {
      if (recordActResult(campaignCache, state).recorded) saveCampaign(campaignCache);
      app.innerHTML = renderEnding();
    } else {
      app.innerHTML = renderTitle();
    }
    renderModalLayer();
    localizeDom(app);
    announceCurrentView();
    requestAnimationFrame(() => restoreFocus(previousFocus));
    if (state?.phase === "surgery" && !state.surgery.complete) startCalibrationLoop();
  }
  function renderTitle() {
    const continuation = hasSave();
    const continuationAvailability = { available: continuation, reason: "Aucune sauvegarde locale disponible." };
    return `<main class="title-screen">
    ${gameArt(ART.core.title, "title-art", { eager: true, width: 1600, height: 900 })}
    <div class="title-noise" aria-hidden="true"></div>
    <header class="title-topbar">
      <span>SIMULATION NARRATIVE // PROTOCOLE FICTIF</span>
      <button class="icon-button" data-action="open-settings" aria-label="Paramètres">${tabArt("workshop", "button-art")}</button>
    </header>
    <section class="title-hero">
      <div class="title-sigil" aria-hidden="true">${gameArt(ART.branding.mark, "title-sigil-art", { eager: true, width: 512, height: 512 })}</div>
      <p class="eyebrow">UN JEU DE CRÉATION, DE SOIN ET DE RESPONSABILITÉ</p>
      <h1><span>LAZARUS</span><small>// ASSEMBLY</small></h1>
      <p class="title-pitch">Assemblez un revenant à partir de neuf modules, déclenchez son éveil, puis accompagnez quatorze jours de survie clandestine. Chaque choix façonne son corps, son intelligence et ce qu’il pense de vous.</p>
      <div class="title-actions">
        <button class="button primary large" data-action="show-setup"><span>NOUVEAU PROTOCOLE</span></button>
        <button class="button secondary large" data-action="show-campaign"><span>CAMPAGNE</span></button>
        <button class="button secondary large" data-action="continue-game" ${disabledAttributes(continuationAvailability)}><span>CONTINUER</span>${continuation ? tabArt("records", "inline-art") : '<small class="continue-unavailable">AUCUNE SAUVEGARDE</small>'}</button>
      </div>
      <button class="text-button" data-action="open-help">Comment fonctionne le protocole ?</button>
      <button class="text-button" data-action="replay-intro">Revoir l’introduction</button>
    </section>
    <section class="title-features" aria-label="Caractéristiques du jeu">
      <article><b>09</b><span>modules corporels aux effets croisés</span></article>
      <article><b>14</b><span>jours de simulation continue</span></article>
      <article><b>08</b><span>conclusions selon votre conduite</span></article>
      <article><b>05+</b><span>axes comportementaux émergents</span></article>
    </section>
    <footer class="title-footer"><span>VERSION ${escapeHtml(GAME_VERSION)}</span><span>SAUVEGARDE LOCALE · JOUABLE HORS LIGNE</span><span>SCIENCE ENTIÈREMENT FICTIONNELLE</span></footer>
  </main>`;
  }
  function renderCampaign() {
    const c = campaignCache;
    const outcome = PROLOGUE.outcomes.find((o) => o.id === c.prologue.outcome);
    const mods = prologueModifiers(c);
    const actResults = (act) => c.results.filter((r) => r.act === act);
    return `<main class="campaign-screen">
    ${gameArt(ART.core.title, "campaign-art", { eager: true, width: 1600, height: 900 })}
    <section class="campaign-panel">
      <button class="back-button" data-action="go-title">Retour</button>
      <p class="eyebrow">CAMPAGNE // LES CINQ CORPS</p>
      <h1>Le dossier ORPHÉE</h1>
      ${campaignComplete(c) ? `<p class="campaign-complete">CAMPAGNE ACHEVÉE — ${escapeHtml(ENDING_TITLE[campaignComplete(c).ending] || "")}. Rejouez n’importe quel acte pour changer l’histoire.</p>` : ""}
      <p>Chaque acte se joue en quatorze jours. Vos fins et votre héritage se transmettent d’un corps à l’autre.</p>
      <article class="campaign-card prologue panel"><div><small>PROLOGUE</small><h2>La Main</h2><p>${outcome ? escapeHtml("Choix : " + outcome.label + ". Héritage : " + summarizeEffects(mods) + ".") : "Trois nuits avec une main réanimée. Votre décision fixe l’héritage de départ de la campagne."}</p></div><button class="button ${outcome ? "secondary" : "primary"}" data-action="start-prologue">${outcome ? "REJOUER" : "JOUER LE PROLOGUE"}</button></article>
      ${renderCampaignMeta(c)}
      ${ACTS.map((act) => {
      const results = actResults(act.id);
      const last = results.at(-1);
      return `<article class="campaign-card panel ${act.playable ? "" : "locked"}"><div><small>${escapeHtml(act.place.toUpperCase())}</small><h2>${escapeHtml(act.title)}</h2><p>${escapeHtml(act.pitch)}</p>${last ? `<p class="campaign-result">Dernière fin : <b>${escapeHtml(ENDING_TITLE[last.ending] || last.ending)}</b> (${escapeHtml(last.name)}, jour ${last.day}) · ${results.length} partie(s)<br><em>${escapeHtml(ENDING_CONSEQUENCES[last.ending])}</em></p>` : ""}</div>${act.playable ? actUnlocked(c, act) ? `<button class="button primary" data-action="start-act" data-act="${act.id}">JOUER</button>` : '<span class="campaign-lock">TERMINEZ L’ACTE I</span>' : '<span class="campaign-lock">EN PRODUCTION</span>'}</article>`;
    }).join("")}
    </section>
  </main>`;
  }
  function renderPrologueModal() {
    const explicit2 = explicitEnabled(state || settingsCache);
    const { step, choices, lastText } = activePrologue;
    const art = gameArt(actScene("hand"), "modal-header-art", { width: 1600, height: 900 });
    if (step < PROLOGUE.steps.length) {
      const data = PROLOGUE.steps[step];
      const content2 = `<header class="modal-header has-art">${art}<p class="eyebrow">PROLOGUE // ${escapeHtml(data.kicker)}</p><h2 id="modal-title">La Main</h2>${lastText ? `<p class="dialogue-close">${escapeHtml(lastText)}</p>` : ""}<p class="dialogue-line">${escapeHtml(explicit2 && data.explicit ? data.explicit : data.text)}</p></header><div class="dialogue-replies">${data.choices.map((choice, index) => `<button data-action="prologue-choice" data-choice="${choice.id}"><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(choice.label)}</strong></div></button>`).join("")}</div>`;
      return modalFrame(content2, { size: "medium", closable: false });
    }
    const tally = prologueTally(choices);
    const lean = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0];
    const leanText = { bond: "Vous l’avez traitée comme quelqu’un.", research: "Vous l’avez traitée comme une donnée.", control: "Vous l’avez traitée comme une menace." }[lean];
    const content = `<header class="modal-header danger has-art">${art}<p class="eyebrow">PROLOGUE // DÉCISION</p><h2 id="modal-title">Que faire de la main ?</h2>${lastText ? `<p class="dialogue-close">${escapeHtml(lastText)}</p>` : ""}<p>${escapeHtml(leanText)} Le NEX ne tiendra plus longtemps.</p></header><div class="dialogue-replies">${PROLOGUE.outcomes.map((o, index) => `<button data-action="prologue-outcome" data-outcome="${o.id}"><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(o.label)}</strong><small>Héritage : ${escapeHtml(summarizeEffects(o.modifiers))}</small></div></button>`).join("")}</div>`;
    return modalFrame(content, { size: "medium", closable: false });
  }
  var ENDING_TITLE = Object.fromEntries(Object.entries(ENDINGS).map(([id, e]) => [id, e.title.replace(/^(Fin de campagne|Fin|Ending|Campaign ending) — /, "")]));
  function renderSetup() {
    return `<main class="setup-screen">
    <div class="setup-visual" aria-hidden="true">
      ${gameArt(ART.core.setup, "setup-art", { eager: true, width: 1e3, height: 1250 })}
      <div class="setup-readout">SIGNAL // ABSENT<br>MODULES // 0/9<br>STATUT // EN ATTENTE</div>
    </div>
    <section class="setup-panel">
      <button class="back-button" data-action="go-title">Retour</button>
      <div class="setup-copy">
        <p class="eyebrow">OUVERTURE D’UN DOSSIER CLANDESTIN</p>
        <h1>${pendingAct === 6 ? "Générations" : pendingAct === 5 ? "Acte V — Le Caisson" : pendingAct === 4 ? "Acte IV — La Ferme" : pendingAct === 3 ? "Acte III — La Morgue" : pendingAct === 2 ? "Acte II — Les Jumeaux" : "Initialiser le protocole"}</h1>
        <p>Votre identité n’a qu’une fonction narrative. Le laboratoire et le sujet seront sauvegardés sur cet appareil.</p>
      </div>
      <form id="setup-form" class="setup-form" autocomplete="off">
        <label><span>Nom de l’opérateur</span><input id="operator-name" name="operator" maxlength="40" value="Dr. Moreau" required /></label>
        <label><span>Nom du laboratoire</span><input id="lab-name" name="lab" maxlength="50" value="Sous-sol 17" required /></label>
        <label><span>Graine de simulation <small>optionnelle</small></span><input id="game-seed" name="seed" maxlength="60" placeholder="Laisser vide pour une partie unique" /></label>
        <fieldset class="difficulty-selector"><legend>Intensité de la campagne</legend><div>
          ${DIFFICULTIES.filter((d) => !d.locked || campaignComplete(loadCampaign())).map((difficulty) => `<label><input type="radio" name="difficulty" value="${difficulty.id}" ${difficulty.id === "standard" ? "checked" : ""} />${uiArt(ART.icons.difficulty[difficulty.id], "difficulty-art")}<span><b>${escapeHtml(difficulty.title)}</b><small>${escapeHtml(difficulty.description)}</small></span></label>`).join("")}
        </div></fieldset>
        <div class="protocol-warning"><b>NOTE NEX</b><p>Les actes biologiques montrés sont abstraits, fictifs et non reproductibles. Le jeu traite surtout de responsabilité, de santé et de relation.</p></div>
        <button type="submit" class="button primary large" data-action="start-game">Ouvrir le catalogue biologique</button>
      </form>
    </section>
  </main>`;
  }
  function selectedPartMap() {
    if (!state) return {};
    const map = {};
    for (const slot of SLOT_DEFS) {
      const id = state.selectedParts[slot.id];
      map[slot.id] = (state.market[slot.id] || []).find((part) => part.id === id) || null;
    }
    return map;
  }
  function renderAssembly() {
    const parts = selectedPartMap();
    const selectedSlot = SLOT_DEFS.find((slot) => slot.id === state.ui.selectedSlot) || SLOT_DEFS[0];
    const candidates = state.market[selectedSlot.id] || [];
    const selectedParts = getSelectedPartObjects(state);
    const compatibility = calculateCompatibility(selectedParts);
    const total = selectedCost(state);
    const complete = assemblyComplete(state);
    const commit = canCommitAssembly(state);
    return `<main class="assembly-screen">
    <header class="protocol-header">
      <div class="brand-mini">${brandMark()}<div><b>LAZARUS // ASSEMBLY</b><small>${escapeHtml(state.profile.labName)}</small></div></div>
      <div class="phase-steps"><span class="active">01 · SOURCING</span><span>02 · ASSEMBLAGE</span><span>03 · ÉVEIL</span></div>
      <div class="header-actions"><span class="currency">CR ${formatNumber(state.credits)}</span><button class="icon-button" data-action="open-settings" aria-label="Paramètres">${tabArt("workshop", "button-art")}</button></div>
    </header>
    <h1 class="sr-only">Assemblage du sujet</h1>

    <section class="assembly-layout">
      <aside class="module-sidebar">
        ${state.act === 5 ? '<p class="twin-banner">LABORATOIRE LAZARE — vous reconstruisez L-7 : chaque module remplace une pièce de 1996 qui a pourri dans le caisson.</p>' : ""}${state.act === 4 ? '<p class="twin-banner">FERME DELORME — la chambre froide garde ce qu’ORPHÉE a pu faire livrer avant la neige. Ensuite, il faudra se débrouiller.</p>' : ""}${state.act === 3 ? '<p class="twin-banner">CHU SAINT-AUBERT — les modules proviennent des onze tiroirs non réclamés de la chambre mortuaire.</p>' : ""}${state.act === 2 ? '<p class="twin-banner">LOT JUMELÉ — vous assemblez le premier sujet ; le second sera composé automatiquement à partir des modules voisins du même accident.</p>' : ""}<div class="panel-heading"><p class="eyebrow">ANATOMIE MODULAIRE</p><h2>Neuf décisions</h2><span>${selectedParts.length}/9 acquis</span></div>
        <nav class="slot-list" aria-label="Modules corporels">
          ${SLOT_DEFS.map((slot, index) => {
      const part = parts[slot.id];
      return `<button class="slot-button ${slot.id === selectedSlot.id ? "active" : ""} ${part ? "filled" : ""}" data-action="select-slot" data-slot="${slot.id}">
              <span class="slot-index">${String(index + 1).padStart(2, "0")}</span><b class="slot-state">${part ? "OK" : "—"}</b><span><strong>${escapeHtml(slot.short)}</strong><small>${part ? escapeHtml(part.label) : "Non attribué"}</small></span><i>${uiArt(ART.icons.tabs[part ? "records" : "workshop"], "slot-status-art")}</i>
            </button>`;
    }).join("")}
        </nav>
        <div class="assembly-tools">
          <button class="button secondary" data-action="auto-select">Sélection équilibrée</button>
          <button class="button ghost" data-action="refresh-market">Nouveau catalogue <small>−45 CR</small></button>
        </div>
      </aside>

      <section class="body-workbench panel">
        <div class="workbench-top"><div><p class="eyebrow">PROJECTION MORPHOLOGIQUE</p><h2>${complete ? "Sujet complet" : "Assemblage en cours"}</h2></div><div class="workbench-code">DOSSIER ${escapeHtml(String(state.seed).slice(0, 12).toUpperCase())}</div></div>
        <div class="body-stage">${gameArt(ART.core.assembly, "assembly-art", { width: 1600, height: 900 })}${assemblyHotspots(selectedSlot.id)}<div class="body-callout"><span>${escapeHtml(selectedSlot.short)}</span><b>${escapeHtml(selectedSlot.label)}</b><small>Cliquez sur la zone éclairée du corps ou dans la liste.</small></div></div>
        <div class="assembly-summary">
          ${compatibilityRing(compatibility)}
          <div class="summary-metrics">
            <div><span>Budget engagé</span><strong>${formatNumber(total)} CR</strong><small>Disponible : ${formatNumber(state.credits)} CR</small></div>
            <div><span>Cohérence globale</span><strong>${compatibility >= 75 ? "Haute" : compatibility >= 55 ? "Acceptable" : "Fragile"}</strong><small>Qualité, intégrité, fraîcheur et symétrie</small></div>
          </div>
          <button class="button primary commit-button" data-action="commit-assembly" ${disabledAttributes(commit)}><span>Valider l’assemblage</span><small>${commit.available ? `${formatNumber(total)} crédits` : escapeHtml(commit.reason)}</small></button>
        </div>
      </section>

      <section class="catalog-panel">
        <div class="catalog-heading module-heading"><div><p class="eyebrow">CATALOGUE // ${escapeHtml(selectedSlot.label.toUpperCase())}</p><h2>Choisir un module</h2></div><span>${candidates.length} profils</span>${uiArt(moduleArt(selectedSlot.id), "module-film")}</div>
        <div class="part-cards">
          ${candidates.map((part) => {
      const chosen = state.selectedParts[selectedSlot.id] === part.id;
      const composite = Math.round(part.quality * 0.42 + part.integrity * 0.36 + part.freshness * 0.22);
      return `<button class="part-card ${chosen ? "selected" : ""}" data-action="select-part" data-slot="${selectedSlot.id}" data-part="${part.id}">
              <div class="part-card-top"><span class="part-sample">${brandMark("part-sample-art")}</span><span class="part-batch">${escapeHtml(part.batch)}</span><i>${chosen ? "SÉLECTIONNÉ" : `${formatNumber(part.price)} CR`}</i></div>
              <h3>${escapeHtml(part.label)}</h3><p>${escapeHtml(part.description)}</p>${part.donor ? `<p class="donor-line">${provenanceBadge(part.provenance)} ${escapeHtml(part.donor.first)}, ${part.donor.age} ans · ${escapeHtml(part.donor.job)} · ${escapeHtml(part.donor.cause)}</p>` : ""}
              <div class="trait-line"><b>${escapeHtml(part.trait)}</b><span>Profil ${escapeHtml(part.profile)} · Donneur ${escapeHtml(part.donorCode)}</span></div>
              <div class="part-bars">
                <span><small>Qualité</small><i><b style="width:${part.quality}%"></b></i><strong>${part.quality}</strong></span>
                <span><small>Intégrité</small><i><b style="width:${part.integrity}%"></b></i><strong>${part.integrity}</strong></span>
                <span><small>Fraîcheur</small><i><b style="width:${part.freshness}%"></b></i><strong>${part.freshness}</strong></span>
              </div>
              <footer><span>Indice composite ${composite}</span><strong>${chosen ? "RETIRER" : "ATTRIBUER"}</strong></footer>
            </button>`;
    }).join("")}
        </div>
      </section>
    </section>
  </main>`;
  }
  function surgeryProgress() {
    const completed = state.surgery.scores.length;
    return { completed, total: SURGERY_STEPS.reduce((sum, step) => sum + step.passes, 0) };
  }
  function currentSurgeryStep() {
    return SURGERY_STEPS[Math.min(state.surgery.stepIndex, SURGERY_STEPS.length - 1)];
  }
  function surgeryTarget() {
    const step = currentSurgeryStep();
    const pass = state.surgery.scores.length;
    const raw = (String(state.seed).length * 17 + pass * 31 + state.surgery.stepIndex * 13) % 61;
    const width = step?.targetWidth || 20;
    return { left: 10 + raw * 0.72, width };
  }
  function renderSurgery() {
    const progress = surgeryProgress();
    const compatibility = calculateCompatibility(getSelectedPartObjects(state));
    const meanScore = state.surgery.scores.length ? state.surgery.scores.reduce((sum, score) => sum + score, 0) / state.surgery.scores.length : 0;
    const complete = state.surgery.complete;
    const step = currentSurgeryStep();
    const target = surgeryTarget();
    return `<main class="surgery-screen">
    <header class="protocol-header surgery-header">
      <div class="brand-mini">${brandMark("pulse")}<div><b>PROTOCOLE NEX // RÉANIMATION</b><small>${escapeHtml(state.profile.operatorName)} · ${escapeHtml(state.profile.labName)}</small></div></div>
      <div class="surgery-vitals"><span><i></i> CIRCUIT STABLE</span><span>ÉNERGIE ${Math.round(state.power)}%</span></div>
      <button class="icon-button" data-action="open-settings" aria-label="Paramètres">${tabArt("workshop", "button-art")}</button>
    </header>

    <section class="surgery-layout">
      <aside class="surgery-sequence">
        <p class="eyebrow">SÉQUENCE OPÉRATOIRE</p>
        <h2>${progress.completed}/${progress.total} calibrations</h2>
        <div class="sequence-list">
          ${SURGERY_STEPS.map((item, index) => {
      const status = index < state.surgery.stepIndex || complete ? "done" : index === state.surgery.stepIndex ? "active" : "";
      return `<div class="sequence-step ${status}"><span>${status === "done" ? "OK" : String(index + 1).padStart(2, "0")}</span><div><b>${escapeHtml(item.short)}</b><small>${item.passes} verrouillages</small></div><i></i></div>`;
    }).join("")}
        </div>
        <div class="surgery-score-block">
          <span>Compatibilité anatomique<strong>${Math.round(compatibility)}%</strong></span>
          <span>Précision manuelle<strong>${Math.round(meanScore)}%</strong></span>
          <span>Qualité projetée<strong>${Math.round(state.surgery.quality || compatibility * 0.42)}%</strong></span>
        </div>
      </aside>

      <section class="surgery-main">
        <div class="surgery-visual panel">
          ${gameArt(ART.core.surgery, "surgery-art", { width: 1600, height: 900 })}
          ${lockTrace(state.surgery.scores, progress.total)}
          <div class="visual-overlay"><span>CAM 03 // TABLE NEX</span><span>ENREGISTREMENT ACTIF</span></div>
          ${complete ? '<div class="awakening-flash"><span>IMPULSION ACCEPTÉE</span></div>' : ""}
        </div>

        ${complete ? `<section class="awakening-panel panel">
          <p class="eyebrow">DERNIÈRE DÉCISION AVANT L’ÉVEIL</p>
          <h1>Donnez-lui un nom.</h1>
          <p>Ce nom sera le premier mot stable du dossier et pourra devenir son premier repère d’identité.</p>
          <label class="name-field"><span>DÉSIGNATION DU SUJET</span><input id="creature-name" maxlength="28" value="${state.act === 5 ? "L-7" : state.act === 4 ? "Élu" : state.act === 3 ? "Anonyme" : state.act === 2 ? "Castor" : "Lazarus"}" autocomplete="off" /></label>${state.act === 2 ? '<label class="name-field"><span>SECOND SUJET</span><input id="twin-name" maxlength="28" value="Pollux" autocomplete="off" /></label>' : ""}
          <div class="awakening-stats"><span><b>${Math.round(compatibility)}%</b> compatibilité</span><span><b>${Math.round(state.surgery.quality)}%</b> qualité</span><span><b>${state.surgery.assistanceUsed ? "OUI" : "NON"}</b> assistance</span></div>
          <button class="button primary danger-pulse large" data-action="finalize-surgery">Déclencher l’éveil</button>
        </section>` : `<section class="calibration-panel panel">
          <div class="calibration-copy"><div><p class="eyebrow">ÉTAPE ${String(state.surgery.stepIndex + 1).padStart(2, "0")}</p><h1>${escapeHtml(step.title)}</h1></div><span>PASSAGE ${state.surgery.passIndex + 1}/${step.passes}</span></div>
          <p>${escapeHtml(step.description)}</p>${explicitEnabled(state) ? `<p class="explicit-note">${escapeHtml(explicitText(state, "surgery", step.id))}</p>` : ""}
          <div class="calibration-scope" aria-label="Mini-jeu de calibration">
            <div class="target-zone" style="left:${target.left}%;width:${target.width}%"><span>ZONE STABLE</span></div><div id="calibration-marker" class="calibration-marker"><i></i></div>
          </div>
          <div class="calibration-actions">
            <button class="button primary large" data-action="surgery-lock" aria-keyshortcuts="Space">${state.settings.reducedMotion ? "VALIDER LA MESURE STATIQUE" : "VERROUILLER AU SIGNAL"}</button>
            <button class="button secondary" data-action="surgery-assist" aria-keyshortcuts="A" ${state.difficulty === "autopsy" ? 'disabled aria-disabled="true"' : ""}>Assistance automatique <small>score plafonné à 74</small></button>
          </div>
          <small class="control-hint">Clavier : Espace pour verrouiller · A pour l’assistance${state.settings.reducedMotion ? " · le mode statique applique le plafond d’assistance" : ""}</small>
          <small class="fiction-note">La procédure NEX est une mécanique de science-fiction abstraite, sans correspondance médicale réelle.</small>
        </section>`}
      </section>

      <aside class="surgery-monitor panel">
        <p class="eyebrow">BIO-SIGNAL SYNTHÉTIQUE</p>
        ${gameArt(ART.ui.biosignal, "tiny-pulse", { width: 1200, height: 240 })}
        <div class="monitor-readouts"><span><small>PERFUSION</small><b>${complete ? "ACTIVE" : "CALIBRATION"}</b></span><span><small>INTERFACE NEURALE</small><b>${progress.completed}/${progress.total}</b></span><span><small>TEMPÉRATURE</small><b>31,4° NEX</b></span><span><small>REJET PROJETÉ</small><b>${Math.max(3, Math.round(100 - compatibility))}%</b></span></div>
        <div class="score-history"><h3>Derniers verrouillages</h3>${state.surgery.scores.slice(-6).reverse().map((score, index) => `<span><i>${String(progress.completed - index).padStart(2, "0")}</i><b style="width:${score}%"></b><strong>${Math.round(score)}</strong></span>`).join("") || "<p>Aucune mesure.</p>"}</div>
      </aside>
    </section>
  </main>`;
  }
  function startCalibrationLoop() {
    const marker = document.querySelector("#calibration-marker");
    if (!marker) return;
    const reduced = Boolean((state?.settings || settingsCache).reducedMotion);
    if (reduced) {
      const target = surgeryTarget();
      calibrationPosition = target.left + target.width / 2;
      marker.style.left = `${calibrationPosition}%`;
      marker.classList.add("is-static");
      return;
    }
    const offset = state.surgery.scores.length * 0.173;
    const loop = (time) => {
      const speed = 2200;
      const cycle = (time / speed + offset) % 2;
      calibrationPosition = cycle <= 1 ? cycle * 100 : (2 - cycle) * 100;
      marker.style.left = `${calibrationPosition}%`;
      calibrationFrame = requestAnimationFrame(loop);
    };
    calibrationFrame = requestAnimationFrame(loop);
  }
  function currentObjective() {
    const creature = state.creature;
    if (state.campaignReady) return { title: "Choisir une conclusion", text: "Le protocole est arrivé à son terme. Consultez les issues rendues possibles par vos décisions.", tab: "records", section: "conclusion" };
    if (creature.needs.tissue <= 38 || creature.needs.infection >= 52) return { title: "Stabiliser les tissus", text: "L’intégrité biologique devient prioritaire. Un diagnostic ou un soin évitera une cascade de complications.", tab: "clinic" };
    if (creature.needs.hydration <= 38) return { title: "Rétablir l’hydratation", text: "La déshydratation accélère les complications et la perte d’intégrité.", tab: "habitat" };
    if (creature.needs.nutrition <= 38) return { title: "Rétablir la nutrition", text: "Les réserves sont basses. Nourrir le sujet protège les prochaines heures.", tab: "habitat" };
    if (state.suspicion >= 68) return { title: "Réduire l’exposition", text: "La couverture du laboratoire est fragile. Évitez les approches directes et améliorez le camouflage.", tab: "workshop" };
    if (!state.missionHistory.some((entry) => entry.day === state.day)) return { title: "Préparer une sortie", text: "Les réserves sont stables : choisissez une mission et une approche adaptées au profil du sujet.", tab: "city" };
    if (creature.personality.trust < 42) return { title: "Construire la confiance", text: "La survie est assurée pour l’instant ; la qualité de la relation déterminera les conclusions possibles.", tab: "habitat" };
    if (creature.attributes.cognition < 38 || creature.attributes.empathy < 34) return { title: "Développer l’autonomie", text: "Un apprentissage mesuré ouvre des solutions au-delà du simple contrôle.", tab: "training" };
    return { title: "Consolider le protocole", text: "Maintenez les besoins, diversifiez les interactions et préparez plusieurs issues avant le jour 14.", tab: "records", section: "overview" };
  }
  function campaignProgress() {
    const elapsedHours = Math.max(0, (state.day - 1) * 24 + state.hour - 6);
    if (state.community) return clamp(((state.day - 1) % GEN_RULES.seasonLength * 24 + state.hour) / (GEN_RULES.seasonLength * 24) * 100);
    return clamp(elapsedHours / ((CAMPAIGN_DAYS - 1) * 24) * 100);
  }
  function renderGame() {
    const creature = state.creature;
    const profile = behaviorProfile(state);
    const difficulty = DIFFICULTIES.find((item) => item.id === state.difficulty) || DIFFICULTIES[1];
    const progress = campaignProgress();
    const objective = currentObjective();
    const resting = creature.attributes.mobility < 22 || creature.needs.fatigue >= 86;
    const critical = creature.needs.tissue < 30 || creature.needs.infection > 70;
    const location2 = { 2: twinAlive(state) ? "twins" : "", 3: "morgue", 4: "coldroom", 5: "caisson" }[state.act];
    const habitatArt = actScene(location2, explicitEnabled(state)) || (resting ? ART.core.habitatResting : ART.core.habitatStanding);
    const compactViewport = state.ui.activeTab === "habitat" ? "" : "compact";
    return `<main class="game-shell">
    <header class="game-header">
      <div class="brand-mini">${brandMark()}<div><b>LAZARUS // ASSEMBLY</b><small>${escapeHtml(state.profile.labName)} · ${escapeHtml(difficulty.title)}</small></div></div>
      <div class="campaign-clock"><div>${state.community ? `<span>SAISON <b>${seasonIndex(state)}</b> · JOUR <b>${String(state.day).padStart(2, "0")}</b></span>` : `<span>JOUR <b>${String(state.day).padStart(2, "0")}</b> / ${CAMPAIGN_DAYS}</span>`}<strong>${formatGameTime(state)}</strong></div><i><b style="width:${progress}%"></b></i></div>
      <div class="header-resources"><span title="Crédits"><b>CR</b>${formatNumber(state.credits)}</span><span title="Recherche"><b>RX</b>${formatNumber(state.research)}</span><span title="Énergie"><b>PW</b>${Math.round(state.power)}%</span><span class="${statTone("suspicion", state.suspicion)}" title="Suspicion"><b>SP</b>${Math.round(state.suspicion)}%</span></div>
      <div class="header-buttons"><button class="icon-button" data-action="quick-save" aria-label="Sauvegarder">${tabArt("records", "button-art")}</button><button class="icon-button" data-action="open-settings" aria-label="Paramètres">${tabArt("workshop", "button-art")}</button></div>
    </header>
    <h1 class="sr-only">Laboratoire de ${escapeHtml(state.profile.labName)}</h1>

    <div class="mobile-resource-hud" aria-label="Ressources essentielles"><span>Crédits<strong>CR ${formatNumber(state.credits)}</strong></span><span>Recherche<strong>RX ${formatNumber(state.research)}</strong></span><span>Énergie<strong>PW ${Math.round(state.power)}%</strong></span><span>Suspicion<strong>SP ${Math.round(state.suspicion)}%</strong></span></div>

    <div class="game-layout">
      <aside class="game-nav">
        <div class="subject-mini">${subjectPortrait("mini-portrait")}<div><strong>${escapeHtml(creature.name)}</strong><small>${escapeHtml(profile.title)}</small></div><i class="${statTone("tissue", creature.needs.tissue)}"></i></div>
        <nav role="tablist" aria-label="Sections du laboratoire">${TABS.map((tab) => `<button id="lab-tab-${tab.id}" role="tab" aria-selected="${state.ui.activeTab === tab.id}" aria-controls="game-tab-panel" aria-keyshortcuts="${tab.shortcut}" tabindex="${state.ui.activeTab === tab.id ? "0" : "-1"}" class="nav-tab ${state.ui.activeTab === tab.id ? "active" : ""}" data-action="switch-tab" data-tab="${tab.id}" title="${escapeHtml(tab.label)} (${tab.shortcut})">${tabArt(tab.id, "nav-tab-art")}<span>${escapeHtml(tab.label)}</span><kbd>${tab.shortcut}</kbd></button>`).join("")}</nav>
        <div class="nav-bottom"><button class="button secondary compact" data-action="sleep-until-morning"><span>Passer à 06:00</span><b>REPOS</b></button><small>Les besoins continuent d’évoluer.</small></div>
      </aside>

      <section class="game-main">
        <section class="game-objective-banner" aria-labelledby="daily-objective-title">${tabArt(objective.tab, "objective-art")}<div><small class="eyebrow">OBJECTIF PRIORITAIRE</small><strong id="daily-objective-title">${escapeHtml(objective.title)}</strong><p>${escapeHtml(objective.text)}</p></div><button class="button secondary compact" data-action="follow-objective" data-tab="${objective.tab}" data-section="${objective.section || ""}" aria-label="Voir l’objectif : ${escapeHtml(objective.title)}">VOIR</button></section>
        <div class="lab-viewport panel ${compactViewport} ${resting ? "is-resting" : "is-standing"} ${critical ? "is-critical" : ""}">
          ${gameArt(habitatArt, "habitat-art", { width: 1600, height: 900 })}
          <div class="lab-viewport-top"><span>CAMÉRA // HABITAT PRINCIPAL</span><div><i class="live-dot"></i>EN DIRECT</div></div>
          <div class="subject-caption"><div><p class="eyebrow">SUJET ${escapeHtml(creature.id.slice(-6).toUpperCase())}</p><h2>${escapeHtml(creature.name)}</h2></div><span>${subjectPortrait("caption-portrait")}<b>${escapeHtml(profile.title)}</b></span></div>
        </div>
        <div id="game-tab-panel" class="tab-view" role="tabpanel" aria-labelledby="lab-tab-${state.ui.activeTab}" tabindex="0">${renderActiveTab()}</div>
      </section>

      <aside class="status-rail">
        ${state.twin ? renderTwinCard() : ""}
        <section class="status-section"><div class="status-title"><h3>État biologique</h3><span>${escapeHtml(tissueAssessment(state).title)}</span></div>${meter("Nutrition", creature.needs.nutrition, "nutrition")}${meter("Hydratation", creature.needs.hydration, "hydration")}${meter("Intégrité", creature.needs.tissue, "tissue")}${meter("Complications", creature.needs.infection, "infection")}${meter("Stress", creature.needs.stress, "stress")}${meter("Fatigue", creature.needs.fatigue, "fatigue")}</section>
        <section class="status-section inventory-section"><div class="status-title"><h3>Réserves</h3><span>${Object.values(state.inventory).reduce((a, b) => a + b, 0)} unités</span></div><div class="inventory-grid">${Object.entries(INVENTORY_DEFS).map(([key3, def]) => `<div title="${escapeHtml(def.label)}"><b>${RESOURCE_CODES[key3] || "—"}</b><span>${formatNumber(state.inventory[key3])}</span><small>${escapeHtml(def.label)}</small></div>`).join("")}</div></section>
        <section class="status-section behavior-brief"><div class="status-title"><h3>Lecture comportementale</h3>${subjectPortrait("status-portrait")}</div><strong>${escapeHtml(profile.title)}</strong><p>${escapeHtml(profile.description)}</p><div class="trait-chips">${getDominantTraits(state, 3).map((trait) => `<span>${escapeHtml(trait.label)} ${Math.round(trait.value)}</span>`).join("")}</div></section>
      </aside>
    </div>
  </main>`;
  }
  function tabHeading(kicker, title, description, aside = "") {
    return `<header class="tab-heading"><div><p class="eyebrow">${escapeHtml(kicker)}</p><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></div>${aside}</header>`;
  }
  function renderActiveTab() {
    switch (state.ui.activeTab) {
      case "clinic":
        return renderClinicTab();
      case "training":
        return renderTrainingTab();
      case "city":
        return renderCityTab();
      case "workshop":
        return renderWorkshopTab();
      case "records":
        return renderRecordsTab();
      case "habitat":
      default:
        return renderHabitatTab();
    }
  }
  function renderActionCards(section) {
    return `<div class="action-grid">${(ACTIONS[section] || []).map((action) => {
      const availability = actionAvailability(state, action);
      const repetitionNote = availability.repetition?.reduced ? `<small class="repetition-note">Rendement aujourd’hui : ${Math.round(availability.repetition.multiplier * 100)}% · variez les interactions</small>` : "";
      return `<button class="action-card" data-action="perform-action" data-id="${action.id}" ${disabledAttributes(availability)}>
      <span class="action-icon">${tabArt(section, "action-art")}</span><div class="action-copy"><h3>${escapeHtml(action.title)}</h3><p>${escapeHtml(action.description)}</p><div class="action-meta"><span>TEMPS ${formatDuration(action.time)}</span>${resourceCost(action.costs)}</div>${repetitionNote}${availability.available ? "" : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</div>
    </button>`;
    }).join("")}</div>`;
  }
  function renderHabitatTab() {
    const profile = behaviorProfile(state);
    const survival = projectedSurvival(state);
    return `${tabHeading("HABITAT // RELATION ET BESOINS", "Vivre avec ce que vous avez créé", "Les gestes ordinaires modifient autant le sujet que les interventions techniques.", `<div class="tab-score"><span>Projection</span><b>${escapeHtml(survival.label)}</b><small>${survival.hours} h sans prise en charge</small></div>`)}
    <div class="insight-strip"><span class="insight-icon">${subjectPortrait("insight-portrait")}</span><div><strong>${escapeHtml(profile.title)}</strong><p>${escapeHtml(profile.description)}</p></div><div class="insight-values"><span>Confiance <b>${Math.round(state.creature.personality.trust)}</b></span><span>Attachement <b>${Math.round(state.creature.personality.attachment)}</b></span><span>Agressivité <b>${Math.round(state.creature.personality.aggression)}</b></span></div></div>
    ${state.community ? renderCommunityPanel() : ""}
    ${renderTouchPanel()}
    ${renderConversationPanel()}
    ${renderTwinActions()}
    ${renderActionCards("habitat")}`;
  }
  function renderClinicTab() {
    const assessment = tissueAssessment(state);
    const survival = projectedSurvival(state);
    return `${tabHeading("CLINIQUE NEX // ENTRETIEN FICTIONNEL", "Maintenir une biologie impossible", "Surveillez les jonctions, les complications et les réserves. Les traitements NEX n’existent que dans cet univers.", `<div class="tab-score ${assessment.level}"><span>Pronostic</span><b>${escapeHtml(assessment.title)}</b><small>${survival.score}% de stabilité</small></div>`)}
    <div class="clinic-dashboard">
      <section class="diagnostic-card"><div><p class="eyebrow">SYNTHÈSE</p><h2>${escapeHtml(assessment.title)}</h2><p>${escapeHtml(assessment.description)}</p>${explicitEnabled(state) ? `<p class="explicit-note">${escapeHtml(explicitText(state, "tissue", assessment.level))}</p>` : ""}</div>${gameArt(ART.ui.biosignal, "tiny-pulse", { width: 1200, height: 240 })}<footer><span>Intégrité <b>${Math.round(state.creature.needs.tissue)}%</b></span><span>Complications <b>${Math.round(state.creature.needs.infection)}%</b></span><span>Qualité initiale <b>${Math.round(state.creature.surgeryQuality)}%</b></span></footer></section>
      <section class="survival-card"><span class="survival-number">${Math.round(survival.score)}</span><div><strong>${escapeHtml(survival.label)}</strong><p>Projection algorithmique interne, sans valeur médicale réelle.</p></div></section>
    </div>
    ${renderGraftPanel()}
    ${renderActionCards("clinic")}`;
  }
  function renderTrainingTab() {
    const creature = state.creature;
    return `${tabHeading("ÉDUCATION // APPRENTISSAGE ÉMERGENT", "Une créature n’est pas un objet programmable", "Enseignez des compétences, construisez une relation ou imposez l’obéissance. Les résultats ne racontent pas la même histoire.", `<div class="tab-score"><span>Actions</span><b>${state.stats.compassionateActions} relationnelles</b><small>${state.stats.coerciveActions} coercitives</small></div>`)}
    <div class="training-dashboard"><section class="radar-panel">${radarChart(creature.attributes)}<div><p class="eyebrow">APTITUDES DOMINANTES</p>${getDominantTraits(state, 5).map((trait) => `<span><b>${escapeHtml(trait.label)}</b><i><u style="width:${trait.value}%"></u></i><strong>${Math.round(trait.value)}</strong></span>`).join("")}</div></section><section class="ethics-panel ${state.ethics >= 0 ? "positive" : "negative"}"><span>${tabArt("records", "ethics-art")}</span><div><small>ORIENTATION ÉTHIQUE</small><strong>${state.ethics >= 15 ? "Protectrice" : state.ethics <= -15 ? "Instrumentale" : "Ambivalente"}</strong><p>Indice interne : ${Math.round(state.ethics)}. Il influence les conclusions possibles.</p></div></section></div>
    ${renderActionCards("training")}`;
  }
  function selectedMission() {
    let mission = state.missions.find((item) => item.uid === state.ui.selectedMission);
    if (!mission) mission = state.missions.find((item) => !item.completed) || state.missions[0];
    if (mission) state.ui.selectedMission = mission.uid;
    return mission;
  }
  function renderMissionCard(item, selected) {
    return `<button class="mission-card ${item.uid === selected?.uid ? "selected" : ""} ${item.completed ? "completed" : ""}" data-action="select-mission" data-mission="${item.uid}"><span class="mission-icon">${uiArt(artFor("missions", item.id, ART.icons.tabs.city), "mission-card-art")}</span><div><small>${escapeHtml(item.district)}</small><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(explicitText(state, "missions", item.id, item.description))}</p><footer><span>TEMPS ${item.time} h</span><span>Risque ${Math.round(item.risk)}%</span><span>${item.completed ? escapeHtml(humanizeStat(item.result?.tier || "success")) : "Disponible"}</span></footer></div></button>`;
  }
  function renderApproachCard(mission, approach) {
    const availability = missionAvailability(state, mission, approach);
    const forecast = missionForecast(state, mission, approach);
    const detail = availability.available && forecast ? `${forecast.label} · issue utile ${forecast.viableChance}% · succès franc ${forecast.successChance}% · risque ${Math.round(forecast.risk)}` : availability.reason;
    return `<button class="approach-card forecast-${availability.available ? forecast?.id || "uncertain" : "locked"}" data-action="resolve-mission" data-mission="${mission.uid}" data-approach="${approach.id}" ${disabledAttributes(availability)}><span>${tabArt("city", "approach-art")}</span><div><strong>${escapeHtml(approach.title)}</strong><p>${escapeHtml(approach.description)}</p><small>${escapeHtml(detail)}</small></div></button>`;
  }
  function renderCityTab() {
    const base = state.act === 5 ? renderCaissonTab() + renderCityMissions() : state.act === 3 ? renderSurfaceTab() : state.act === 4 ? renderFarmTab() : renderCityMissions();
    return base + renderExcursionsPanel();
  }
  function renderCityMissions() {
    const mission = selectedMission();
    const exposure = state.suspicion < 35 ? "Couverture crédible" : state.suspicion < 70 ? "Anomalies remarquées" : "Enquête probable";
    const missionPlan = mission ? `<section class="mission-plan panel">
        <div class="mission-plan-art">${gameArt(artFor("missions", mission.id), "mission-image", { width: 1200, height: 800 })}<span>${escapeHtml(mission.district)}</span></div>
        <div class="mission-plan-head"><span>${tabArt("city", "mission-plan-icon")}</span><div><p class="eyebrow">PLANIFICATION</p><h2>${escapeHtml(mission.title)}</h2><small>${escapeHtml(mission.district)} · ${mission.time} h</small></div></div>
        <p>${escapeHtml(explicitText(state, "missions", mission.id, mission.description))}</p>
        <div class="expected-rewards"><small>RÉCUPÉRATION POSSIBLE</small><div>${Object.entries(mission.rewards).map(([key3, range]) => `<span><b>${RESOURCE_CODES[key3] || "—"}</b>${escapeHtml(humanizeStat(key3))} ${Array.isArray(range) ? `${range[0]}–${range[1]}` : range}</span>`).join("")}</div></div>
        <h3>Choisir une approche</h3><div class="approach-list">${APPROACHES.map((approach) => renderApproachCard(mission, approach)).join("")}</div>
      </section>` : '<section class="mission-plan empty-state">Aucune mission disponible.</section>';
    return `${tabHeading("EXTÉRIEUR // VILLE CONTEMPORAINE", "Sortir sans révéler l’impossible", "Récupérez de quoi maintenir le laboratoire. La réussite dépend du corps assemblé, de l’éducation et de votre discrétion.", `<div class="tab-score ${statTone("suspicion", state.suspicion)}"><span>Exposition publique</span><b>${Math.round(state.suspicion)}% suspicion</b><small>${exposure}</small></div>`)}
    <div class="mission-layout"><div class="mission-list">${state.missions.map((item) => renderMissionCard(item, mission)).join("")}</div>${missionPlan}</div>`;
  }
  function renderWorkshopTab() {
    return `${tabHeading("ATELIER // INFRASTRUCTURE CLANDESTINE", "Transformer un sous-sol en refuge", "Les installations réduisent les risques ou améliorent l’apprentissage. Chaque dépense ferme d’autres possibilités.", `<div class="tab-score"><span>Infrastructure</span><b>${Object.values(state.upgrades).reduce((sum, level) => sum + level, 0)} niveaux</b><small>${formatNumber(state.credits)} crédits disponibles</small></div>`)}
    ${state.community ? renderRoomsPanel() : ""}
    <div class="upgrade-grid">${UPGRADES.map((upgrade) => {
      const availability = upgradeAvailability(state, upgrade);
      const level = state.upgrades[upgrade.id] || 0;
      return `<article class="upgrade-card ${level >= upgrade.levelMax ? "maxed" : ""}"><div class="upgrade-top"><span>${tabArt("workshop", "upgrade-art")}</span><div><small>NIVEAU ${level}/${upgrade.levelMax}</small><h3>${escapeHtml(upgrade.title)}</h3></div></div><p>${escapeHtml(upgrade.description)}</p><div class="level-pips">${Array.from({ length: upgrade.levelMax }, (_, index) => `<i class="${index < level ? "filled" : ""}"></i>`).join("")}</div><footer><div>${availability.cost ? resourceCost(availability.cost) : '<span class="cost-free">Installation complète</span>'}</div><button class="button ${availability.available ? "primary" : "secondary"} compact" data-action="buy-upgrade" data-id="${upgrade.id}" ${disabledAttributes(availability)}>${level >= upgrade.levelMax ? "MAXIMUM" : "INSTALLER"}</button></footer>${!availability.available && level < upgrade.levelMax ? `<small class="unavailable">${escapeHtml(availability.reason)}</small>` : ""}</article>`;
    }).join("")}</div>`;
  }
  function renderRecordsTab() {
    const sections = [
      ["overview", "Vue générale"],
      ["anatomy", "Anatomie"],
      ["identity", "Identités"],
      ["journal", "Journal"],
      ["saves", "Sauvegardes"],
      ["conclusion", "Conclusion"]
    ];
    return `${tabHeading("DOSSIER LAZARUS // ARCHIVES", "Tout ce que le laboratoire sait", "Anatomie, décisions, incidents et possibilités de sortie sont consignés ici.", "")}
    <nav class="records-nav" aria-label="Sections du dossier">${sections.map(([id, label]) => `<button aria-current="${state.ui.recordsSection === id ? "page" : "false"}" class="${state.ui.recordsSection === id ? "active" : ""}" data-action="records-section" data-section="${id}">${escapeHtml(label)}</button>`).join("")}</nav>
    <div class="records-content">${renderRecordsSection()}</div>`;
  }
  function renderIdentitySection() {
    const explicit2 = explicitEnabled(state);
    const availability = investigationAvailability(state);
    const fragments = identityFragments(state);
    const total = Object.keys(DONOR_FRAGMENTS).length;
    const stanceAvailability = identityStanceAvailability(state);
    const chosen = state.identity?.stance ? IDENTITY_STANCES[state.identity.stance] : null;
    const fragmentCards = fragments.map((fragment) => `<article class="identity-fragment panel"><header><small>${escapeHtml(fragment.slot?.label || "")} · DONNEUR ${escapeHtml(fragment.donorCode)}</small><h3>${escapeHtml(fragment.title)}</h3></header><p>${escapeHtml(fragment.life)}</p><p class="identity-memory">${escapeHtml(fragment.memory)}</p>${explicit2 ? `<p class="explicit-note">${escapeHtml(fragment.explicit)}</p>` : ""}</article>`).join("");
    const stances = chosen ? `<section class="identity-stance chosen panel"><p class="eyebrow">IDENTITÉ TRANCHÉE</p><h2>${escapeHtml(chosen.title)}</h2><p>${escapeHtml(explicit2 ? chosen.explicit : chosen.text)}</p></section>` : `<section class="identity-stances"><header><p class="eyebrow">À QUI APPARTIENT CE CORPS ?</p><h2>Décider de son identité</h2><p>${escapeHtml(stanceAvailability.available ? "Décision irréversible. Elle oriente durablement sa personnalité." : stanceAvailability.reason)}</p></header><div class="identity-stance-grid">${Object.values(IDENTITY_STANCES).map((stance) => `<button class="identity-stance panel" data-action="identity-stance" data-stance="${stance.id}" ${disabledAttributes(stanceAvailability)}><strong>${escapeHtml(stance.title)}</strong><p>${escapeHtml(explicit2 ? stance.explicit : stance.text)}</p><small>${escapeHtml(summarizeEffects(stance.effects))}</small></button>`).join("")}</div></section>`;
    return `<div class="identity-record"><section class="identity-intro panel"><div><p class="eyebrow">IDENTITÉS RÉSIDUELLES // ${fragments.length}/${total} DONNEURS</p><h2>Les morts qui l’habitent</h2><p>Recoupez registres, avis de décès et dossiers de prélèvement pour découvrir qui étaient les donneurs. Chaque révélation éveille des souvenirs qui ne lui appartiennent pas.</p></div><div class="identity-action"><span>TEMPS ${formatDuration(IDENTITY_RULES.time)}</span>${resourceCost(IDENTITY_RULES.costs)}<button class="button primary" data-action="investigate-donor" ${disabledAttributes(availability)}>ENQUÊTER SUR UN DONNEUR</button>${availability.available ? "" : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</div></section>${fragmentCards ? `<div class="identity-fragments">${fragmentCards}</div>` : '<p class="identity-empty">Aucun donneur identifié pour l’instant.</p>'}${stances}</div>`;
  }
  function renderRecordsSection() {
    const creature = state.creature;
    switch (state.ui.recordsSection) {
      case "anatomy":
        return `<div class="anatomy-record"><section class="anatomy-figure panel">${gameArt(ART.core.assembly, "anatomy-assembly-art", { width: 1600, height: 900 })}<div>${compatibilityRing(creature.compatibility, "Compatibilité")}</div></section><section class="anatomy-table panel"><header><h2>Origine des modules</h2><span>Qualité opératoire ${Math.round(creature.surgeryQuality)}%</span></header>${creature.parts.map((part) => {
          const slot = SLOT_DEFS.find((item) => item.id === part.slotId);
          return `<article><span class="module-code">${uiArt(moduleArt(part.slotId), "module-film module-record-art") || escapeHtml(slot?.short || "NEX")}</span><div><strong>${escapeHtml(slot?.label || part.slotId)}</strong><p>${escapeHtml(part.label)} · ${escapeHtml(part.trait)}</p><small>Donneur ${escapeHtml(part.donorCode)} · Profil ${escapeHtml(part.profile)}</small></div><div class="part-quality"><b>${Math.round(part.quality)}</b><small>qualité</small></div></article>`;
        }).join("")}</section></div>`;
      case "identity":
        return renderIdentitySection();
      case "journal": {
        const summary = state.dailySummary;
        const milestoneLabels = { walk: "Marche autonome", word: "Communication intentionnelle", empathy: "Réponse empathique", stable: "Homéostasie avancée", bond: "Lien réciproque" };
        return `<div class="journal-stack">
        ${summary ? `<section class="protocol-snapshot panel"><header><div><p class="eyebrow">BILAN ACTUEL // JOUR ${summary.day}</p><h2>${escapeHtml(summary.title || "État du protocole")}</h2></div>${subjectPortrait("snapshot-portrait")}</header><div><span><small>Comportement</small><b>${escapeHtml(summary.behavior.title)}</b></span><span><small>Biologie</small><b>${escapeHtml(summary.tissue.title)}</b></span><span><small>Projection</small><b>${escapeHtml(summary.survival.label)}</b></span><span><small>Suspicion</small><b>${Math.round(summary.suspicion)}%</b></span></div></section>` : ""}
        <section class="history-cards"><article class="panel"><header>${tabArt("city", "history-art")}<div><small>SORTIES</small><strong>${state.missionHistory.length}</strong></div></header>${state.missionHistory.slice(0, 3).map((entry) => `<p><b>J${entry.day}</b> ${escapeHtml(entry.title)} <small>${escapeHtml(humanizeStat(entry.tier))} · ${Math.round(entry.score)}</small></p>`).join("") || "<p>Aucune sortie consignée.</p>"}</article><article class="panel"><header>${tabArt("records", "history-art")}<div><small>DÉCISIONS</small><strong>${state.eventHistory.length}</strong></div></header>${state.eventHistory.slice(0, 3).map((entry) => `<p><b>J${entry.day}</b> ${escapeHtml(entry.title)} <small>${escapeHtml(entry.choiceLabel)}</small></p>`).join("") || "<p>Aucune décision critique consignée.</p>"}</article><article class="panel"><header>${brandMark("history-art")}<div><small>JALONS</small><strong>${state.milestones.length}</strong></div></header>${state.milestones.map((id) => `<p>${escapeHtml(milestoneLabels[id] || id)}</p>`).join("") || "<p>Aucun jalon atteint.</p>"}</article></section>
        <section class="journal panel"><header><div><h2>Journal chronologique</h2><p>${state.log.length} entrées conservées localement.</p></div><span>J${state.day} · ${formatGameTime(state)}</span></header><div class="journal-list">${state.log.map((entry) => `<article class="log-${entry.type}"><time>J${entry.day} · ${formatGameTime(entry.hour)}</time><i></i><p>${escapeHtml(entry.text)}</p></article>`).join("")}</div></section>
      </div>`;
      }
      case "saves":
        return `<section class="save-center panel"><div class="save-hero">${tabArt("records", "save-art")}<div><p class="eyebrow">DONNÉES LOCALES</p><h2>Votre laboratoire vous appartient</h2><p>La sauvegarde automatique reste dans ce navigateur. L’export JSON permet de la déplacer vers un autre appareil.</p></div></div><div class="save-actions"><button class="button primary" data-action="quick-save">Sauvegarder maintenant</button><button class="button secondary" data-action="export-save">Exporter en JSON</button><button class="button secondary" data-action="import-save">Importer un fichier</button><button class="button danger" data-action="confirm-delete-save">Effacer la sauvegarde</button></div><div class="save-meta"><span>Créée le <b>${new Date(state.createdAt).toLocaleString("fr-FR")}</b></span><span>Dernière modification <b>${new Date(state.updatedAt).toLocaleString("fr-FR")}</b></span><span>Version <b>${escapeHtml(state.version)}</b></span></div></section>`;
      case "conclusion":
        return renderConclusionRecord();
      case "overview":
      default: {
        const profile = behaviorProfile(state);
        const assessment = tissueAssessment(state);
        return `<div class="record-overview"><section class="subject-record panel"><div class="record-id">${subjectPortrait("record-portrait")}<div><p class="eyebrow">SUJET ${escapeHtml(creature.id.slice(-6).toUpperCase())}</p><h2>${escapeHtml(creature.name)}</h2><small>Éveillé le ${new Date(creature.bornAt).toLocaleString("fr-FR")}</small></div></div><div class="record-status"><span><small>Comportement</small><b>${escapeHtml(profile.title)}</b></span><span><small>Biologie</small><b>${escapeHtml(assessment.title)}</b></span><span><small>Éthique opérateur</small><b>${Math.round(state.ethics)}</b></span></div></section><section class="record-metrics panel"><div><span>${Math.round(creature.compatibility)}%</span><small>Compatibilité</small></div><div><span>${state.stats.daysStable}</span><small>Jours stables</small></div><div><span>${state.stats.successfulMissions}</span><small>Sorties réussies</small></div><div><span>${state.milestones.length}</span><small>Jalons</small></div><div><span>${state.stats.actions}</span><small>Interactions</small></div><div><span>${Math.round(state.stats.maxSuspicion)}%</span><small>Suspicion max.</small></div></section><section class="record-traits panel"><header><h2>Profil actuel</h2>${subjectPortrait("trait-portrait")}</header><p>${escapeHtml(profile.description)}</p>${getDominantTraits(state, 6).map((trait) => `<div><span>${escapeHtml(trait.label)}</span><i><b style="width:${trait.value}%"></b></i><strong>${Math.round(trait.value)}</strong></div>`).join("")}</section><section class="record-radar panel">${radarChart(creature.attributes, 290)}</section></div>`;
      }
    }
  }
  function renderConclusionRecord() {
    if (state.day < CAMPAIGN_DAYS) {
      const percent = campaignProgress();
      return `<section class="conclusion-locked panel"><span class="lock-sigil">${CAMPAIGN_DAYS - state.day + 1}</span><div><p class="eyebrow">PROTOCOLE EN COURS</p><h2>La conclusion s’ouvrira au jour ${CAMPAIGN_DAYS}</h2><p>Il reste environ ${Math.max(0, CAMPAIGN_DAYS - state.day)} jours pour stabiliser le corps, développer son autonomie et décider quelle relation vous construisez.</p><i><b style="width:${percent}%"></b></i><small>${Math.round(percent)}% du protocole écoulé</small></div></section>`;
    }
    const options = campaignOptions(state);
    return `<section class="ending-options"><header><p class="eyebrow">JOUR ${CAMPAIGN_DAYS} // DÉCISION IRRÉVERSIBLE</p><h2>Que devient ${escapeHtml(state.creature.name)} ?</h2><p>Les possibilités reflètent son état réel et vos méthodes. Une conclusion verrouillée peut être comprise, mais pas choisie.</p></header><div class="ending-option-grid">${options.map((option) => `<article class="ending-option ${option.available ? "" : "locked"}">${uiArt(artFor("endings", option.id, ART.branding.mark, explicitEnabled(state)), "ending-option-art")}<div><small>SCORE ${Math.round(option.score)}</small><h3>${escapeHtml(option.title.replace(/^Fin — /, ""))}</h3><p>${escapeHtml(explicitText(state, "endings", option.id, option.text))}</p><em>${escapeHtml(option.reason)}</em></div><button class="button ${option.available ? "primary" : "secondary"}" data-action="choose-ending" data-ending="${option.id}" ${disabledAttributes(option)}>${option.available ? "CHOISIR CETTE FIN" : "CONDITION INSUFFISANTE"}</button></article>`).join("")}</div></section>`;
  }
  function renderEnding() {
    const ending = state.ending;
    const creature = state.creature;
    const profile = creature ? behaviorProfile(state) : null;
    return `<main class="ending-screen ending-${escapeHtml(ending?.tone || "ambiguous")}">
    <div class="ending-background">${gameArt(artFor("endings", ending?.id, "", explicitEnabled(state)), "ending-art", { eager: true, width: 1600, height: 900 })}<i></i></div>
    <header><div class="brand-mini">${brandMark()}<div><b>LAZARUS // ASSEMBLY</b><small>DOSSIER CLOS</small></div></div><button class="icon-button" data-action="open-settings" aria-label="Paramètres">${tabArt("workshop", "button-art")}</button></header>
    <section class="ending-story">
      <span class="ending-icon">${brandMark("ending-mark")}</span>
      <p class="eyebrow">CONCLUSION // JOUR ${state.day} · ${formatGameTime(state)}</p>
      <h1>${escapeHtml((ending?.title || "Fin du protocole").replace(/^Fin — /, ""))}</h1>
      <p class="ending-text">${escapeHtml(explicitText(state, "endings", ending?.id, ending?.text || ""))}</p>
      ${creature ? `<div class="ending-subject">${subjectPortrait("ending-portrait")}<div><strong>${escapeHtml(creature.name)}</strong><small>${escapeHtml(profile.title)} · intégrité ${Math.round(creature.needs.tissue)}% · confiance ${Math.round(creature.personality.trust)}%</small></div></div>` : ""}
      <div class="ending-stats"><span><b>${state.stats.actions}</b> interactions</span><span><b>${state.stats.daysStable}</b> jours stables</span><span><b>${state.stats.successfulMissions}</b> sorties réussies</span><span><b>${Math.round(state.ethics)}</b> indice éthique</span><span><b>${Math.round(state.stats.maxSuspicion)}%</b> suspicion max.</span></div>
      <div class="ending-actions"><button class="button primary large" data-action="new-protocol">Nouveau protocole</button><button class="button secondary large" data-action="export-save">Exporter ce dossier</button><button class="text-button" data-action="go-title">Retour au titre</button></div>
    </section>
  </main>`;
  }
  function modalFrame(content, options = {}) {
    const size = options.size || "medium";
    return `<div class="modal-backdrop" data-modal-backdrop="true"><section class="modal modal-${size}" role="dialog" aria-modal="true" aria-labelledby="modal-title">${options.closable === false ? "" : `<button class="modal-close" data-action="close-modal" aria-label="Fermer">${brandMark("modal-close-art")}</button>`}${content}</section></div>`;
  }
  function renderModalLayer() {
    let markup = "";
    let modalKey = "";
    if (activeCinematic) markup = renderCinematic();
    else if (activePrologue) markup = renderPrologueModal();
    else if (activeCrisis) markup = renderCrisisModal();
    else if (state?.excursions?.active) markup = renderExcursionModal();
    else if (activeDialogue) markup = renderDialogueModal();
    else if (activeModal === "settings") markup = renderSettingsModal();
    else if (activeModal === "help") markup = renderHelpModal();
    else if (activeModal === "new-game") markup = renderNewGameModal();
    else if (activeModal === "delete") markup = renderDeleteModal();
    else if (activeModal === "assembly-confirm") markup = renderAssemblyConfirmModal();
    else if (activeModal === "ending-confirm") markup = renderEndingConfirmModal();
    else if (transientMissionResult) markup = renderMissionResultModal();
    else if (state?.pendingEvent) markup = renderEventModal();
    else if (state?.ui?.tutorialOpen) markup = renderTutorialModal();
    if (!activeCinematic && activePrologue) modalKey = `prologue:${activePrologue.step}`;
    else if (!activeCinematic && activeCrisis) modalKey = `crisis:${activeCrisis.index}`;
    else if (!activeCinematic && state?.excursions?.active) modalKey = `excursion:${state.excursions.active.id}:${state.excursions.active.node}`;
    else if (activeCinematic) modalKey = `cine:${activeCinematic.data.id}:${activeCinematic.index}`;
    else if (activeDialogue) modalKey = `dlg:${activeDialogue.topicId}:${activeDialogue.nodeId}:${activeDialogue.closeText ? "end" : "open"}`;
    else if (activeModal) modalKey = activeModal;
    else if (transientMissionResult) modalKey = `mission:${transientMissionResult.mission.uid}`;
    else if (state?.pendingEvent) modalKey = `event:${state.pendingEvent.id}`;
    else if (state?.ui?.tutorialOpen) modalKey = `tutorial:${state.ui.tutorialIndex}`;
    const wasOpen = Boolean(renderedModalKey);
    const opening = Boolean(modalKey && modalKey !== renderedModalKey);
    if (opening && !wasOpen) modalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalRoot.innerHTML = markup;
    localizeDom(modalRoot);
    if (markup) {
      if (opening) {
        const initialFocus = modalRoot.querySelector('[autofocus], input:not([type="hidden"]), button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
        initialFocus?.focus({ preventScroll: true });
      }
      app.inert = true;
      app.setAttribute("aria-hidden", "true");
    } else {
      app.inert = false;
      app.removeAttribute("aria-hidden");
      if (wasOpen) {
        const returnTarget = modalReturnFocus?.isConnected ? modalReturnFocus : app;
        requestAnimationFrame(() => returnTarget.focus({ preventScroll: true }));
        modalReturnFocus = null;
      }
    }
    renderedModalKey = modalKey;
  }
  function renderSettingsModal() {
    const settings = state?.settings || settingsCache;
    const volume = Math.round((settings.volume ?? 0.75) * 100);
    const content = `<header class="modal-header"><p class="eyebrow">SYSTÈME</p><h2 id="modal-title">Paramètres</h2><p>Les options d’accessibilité sont appliquées immédiatement.</p></header><div class="settings-list">
    ${[
      ["audio", "Effets sonores", "Signaux procéduraux de l’interface."],
      ["ambient", "Ambiance du laboratoire", "Bourdonnement continu généré dans le navigateur."],
      ["reducedMotion", "Réduire les mouvements", "Ralentit ou supprime les animations décoratives."],
      ["largeText", "Texte agrandi", "Augmente la taille des informations importantes."],
      ["highContrast", "Contraste renforcé", "Accentue les contours et les niveaux de gris."],
      ["tutorial", "Tutoriel au réveil", "Affiche quatre écrans d’aide lors d’une nouvelle partie."],
      ["cinematics", "Cinématiques", "Séquences d’introduction, d’éveil, de dernière nuit et d’épilogue. Toujours passables avec Échap."],
      ["explicit", "Mode Explicite (18+)", EXPLICIT_WARNING]
    ].map(([key3, label, text]) => `<label class="setting-row"><span><strong>${escapeHtml(label)}</strong><small>${escapeHtml(text)}</small></span><input type="checkbox" data-setting="${key3}" ${settings[key3] ? "checked" : ""}/><i></i></label>`).join("")}
    <label class="volume-setting"><span><strong>Langue / Language</strong><small>Le contenu de jeu est traduit ; l’interface anglaise est en cours (bêta). Rechargement automatique.</small></span><select data-locale aria-label="Langue">${LOCALES.map((l) => `<option value="${l.id}" ${l.id === ACTIVE_LOCALE ? "selected" : ""}>${escapeHtml(l.label)}</option>`).join("")}</select></label>
    <label class="volume-setting"><span><strong>Volume général</strong><small>Règle les signaux et l’ambiance sans modifier leur équilibre.</small></span><input type="range" min="0" max="1" step="0.05" value="${volume / 100}" data-setting="volume" aria-label="Volume général"/><output data-volume-output>${volume}%</output></label>
  </div><footer class="modal-footer settings-footer">${state ? '<button class="button secondary" data-action="open-help">Aide et commandes</button><button class="button secondary" data-action="save-go-title">Sauvegarder et revenir au titre</button>' : ""}<button class="button secondary" data-action="toggle-fullscreen">Plein écran (F)</button><a class="text-button" href="./PRIVACY.md" target="_blank" rel="noopener">Confidentialité</a><button class="button primary" data-action="close-modal">Terminé</button></footer>`;
    return modalFrame(content, { size: "small" });
  }
  function renderHelpModal() {
    const content = `<header class="modal-header"><p class="eyebrow">DOSSIER D’ORIENTATION</p><h2 id="modal-title">Créer, éveiller, élever</h2><p>LAZARUS // ASSEMBLY est une simulation narrative solo. Elle ne cherche pas à enseigner une procédure réelle.</p></header><div class="help-grid"><article><span>01</span><div><h3>Assembler</h3><p>Choisissez un encéphale, une tête, un tronc, deux organes et quatre membres. Prix, qualité, profil et symétrie déterminent la compatibilité.</p></div></article><article><span>02</span><div><h3>Réanimer</h3><p>Verrouillez douze calibrations. Votre précision se combine à la compatibilité pour créer l’état de départ du sujet.</p></div></article><article><span>03</span><div><h3>Élever</h3><p>Nourrissez, soignez, dialoguez et enseignez. Besoins, aptitudes et personnalité évoluent en continu.</p></div></article><article><span>04</span><div><h3>Rester caché</h3><p>Les ressources viennent de sorties en ville. Plus elles sont directes, plus la suspicion et le danger augmentent.</p></div></article><article><span>05</span><div><h3>Assumer</h3><p>Au jour 14, les fins disponibles dépendent de l’autonomie, du lien, des méthodes et de la santé du sujet.</p></div></article><article><span>06</span><div><h3>Commandes</h3><p>Souris, tactile, clavier ou manette. Touches 1 à 6 ou LB/RB : onglets. Échap ou B : fermer. F ou Select : plein écran. Espace : faire avancer une cinématique.</p></div></article></div><div class="fiction-banner"><b>Science-fiction responsable</b><p>Le fluide NEX, les greffes, la réanimation et leurs instruments sont volontairement abstraits et impossibles à reproduire.</p></div><footer class="modal-footer"><button class="button primary" data-action="close-modal">Compris</button></footer>`;
    return modalFrame(content, { size: "large" });
  }
  function renderNewGameModal() {
    const content = `<header class="modal-header danger"><p class="eyebrow">SAUVEGARDE EXISTANTE</p><h2 id="modal-title">Ouvrir un nouveau protocole ?</h2><p>Le nouveau dossier remplacera la sauvegarde automatique actuelle lorsque vous validerez le formulaire. Exportez d’abord le dossier depuis l’onglet Sauvegardes si vous souhaitez le conserver.</p></header><footer class="modal-footer split"><button class="button secondary" data-action="close-modal">Conserver le dossier actuel</button><button class="button danger" data-action="confirm-new-protocol">Préparer un nouveau dossier</button></footer>`;
    return modalFrame(content, { size: "small", closable: false });
  }
  function renderDeleteModal() {
    const content = `<header class="modal-header danger"><p class="eyebrow">OPÉRATION IRRÉVERSIBLE</p><h2 id="modal-title">Effacer la sauvegarde ?</h2><p>Le fichier local de ce navigateur sera supprimé. Un export JSON déjà téléchargé restera intact.</p></header><footer class="modal-footer split"><button class="button secondary" data-action="close-modal">Annuler</button><button class="button danger" data-action="delete-save">Effacer définitivement</button></footer>`;
    return modalFrame(content, { size: "small" });
  }
  function renderAssemblyConfirmModal() {
    const selectedParts = getSelectedPartObjects(state);
    const compatibility = calculateCompatibility(selectedParts);
    const total = selectedCost(state);
    const commit = canCommitAssembly(state);
    const content = `<header class="modal-header has-brand-art">${brandMark("confirm-art")}<p class="eyebrow">POINT DE NON-RETOUR</p><h2 id="modal-title">Engager cet assemblage ?</h2><p>Les neuf modules seront achetés et scellés. Le catalogue ne sera plus accessible pendant ce protocole.</p></header><div class="confirmation-summary"><span><small>Modules</small><b>${selectedParts.length}/9</b></span><span><small>Compatibilité</small><b>${Math.round(compatibility)}%</b></span><span><small>Coût</small><b>${formatNumber(total)} CR</b></span><span><small>Reste</small><b>${formatNumber(state.credits - total)} CR</b></span></div><footer class="modal-footer split"><button class="button secondary" data-action="close-modal">Revoir les modules</button><button class="button primary" data-action="confirm-commit-assembly" ${disabledAttributes(commit)}>Confirmer l’assemblage</button></footer>`;
    return modalFrame(content, { size: "small", closable: false });
  }
  function renderEndingConfirmModal() {
    const option = campaignOptions(state).find((item) => item.id === pendingEndingId);
    if (!option) return modalFrame('<header class="modal-header danger"><h2 id="modal-title">Conclusion indisponible</h2><p>Cette issue ne correspond plus à l’état courant du dossier.</p></header><footer class="modal-footer"><button class="button primary" data-action="close-modal">Retour</button></footer>', { size: "small" });
    const content = `<header class="modal-header has-brand-art">${brandMark("confirm-art")}<p class="eyebrow">DÉCISION IRRÉVERSIBLE</p><h2 id="modal-title">${escapeHtml(option.title.replace(/^Fin — /, ""))}</h2><p>${escapeHtml(explicitText(state, "endings", option.id, option.text))}</p></header><div class="ending-confirm-score"><span>Score d’issue</span><strong>${Math.round(option.score)}</strong><p>${escapeHtml(option.reason)}</p></div><footer class="modal-footer split"><button class="button secondary" data-action="close-modal">Comparer les issues</button><button class="button primary" data-action="confirm-ending" data-ending="${option.id}" ${disabledAttributes(option)}>Clore le dossier</button></footer>`;
    return modalFrame(content, { size: "small", closable: false });
  }
  function renderMissionResultModal() {
    const result = transientMissionResult;
    const titles = { exceptional: "Récupération exceptionnelle", success: "Sortie réussie", partial: "Retour difficile", failure: "Sortie compromise" };
    const tone = result.tier === "failure" ? "danger" : result.tier === "partial" ? "warning" : "success";
    const content = `<header class="modal-header has-art result-${tone}">${gameArt(artFor("missions", result.mission.id), "modal-header-art", { width: 1200, height: 800 })}${uiArt(artFor("missions", result.mission.id, ART.icons.tabs.city), "result-icon")}<p class="eyebrow">COMPTE RENDU EXTÉRIEUR</p><h2 id="modal-title">${escapeHtml(titles[result.tier])}</h2><p>${escapeHtml(result.mission.title)} · approche ${escapeHtml(result.approach.title.toLowerCase())}</p></header><div class="result-score"><span><small>SCORE D’ISSUE</small><b>${Math.round(result.score)}</b></span><i><b style="width:${clamp(result.score)}%"></b></i></div><div class="result-rewards"><h3>Ressources récupérées</h3>${Object.keys(result.rewards).length ? Object.entries(result.rewards).map(([key3, value]) => `<span><b>${RESOURCE_CODES[key3] || "—"}</b><strong>+${formatNumber(value)}</strong><small>${escapeHtml(humanizeStat(key3))}</small></span>`).join("") : "<p>Aucune ressource exploitable n’a été ramenée.</p>"}</div><p class="result-consequence">Suspicion : +${Math.round(result.suspicionGain)}. Le temps et l’état du sujet ont continué d’évoluer pendant la sortie.</p><footer class="modal-footer"><button class="button primary" data-action="close-mission-result">Fermer le rapport</button></footer>`;
    return modalFrame(content, { size: "medium", closable: false });
  }
  function renderCinematic() {
    const { data, index } = activeCinematic;
    const shot = data.shots[index];
    const explicit2 = explicitEnabled(state || settingsCache);
    const lines = explicit2 && shot.explicit ? shot.explicit : shot.lines;
    const src = campaignCinematicArt(data.id, index, explicit2) || artFor(shot.art[0], shot.art[1], ART.core.title, explicit2);
    const last = index >= data.shots.length - 1;
    return `<div class="cinematic-layer" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">
    ${gameArt(src, "cinematic-art", { eager: true, width: 1600, height: 900 })}<i class="cinematic-shade" aria-hidden="true"></i>
    <div class="cinematic-bars" aria-hidden="true"><span></span><span></span></div>
    <section class="cinematic-copy" aria-live="polite">
      ${shot.kicker ? `<p class="eyebrow cinematic-kicker">${escapeHtml(cinematicText(shot.kicker))}</p>` : ""}
      <h2 id="modal-title" class="cinematic-title">${escapeHtml(data.title)}</h2>
      ${lines.map((line, lineIndex) => `<p class="cinematic-line" style="--line:${lineIndex}">${escapeHtml(cinematicText(line))}</p>`).join("")}
    </section>
    <footer class="cinematic-controls"><span class="cinematic-progress">${index + 1}/${data.shots.length}</span><button class="button primary" data-action="cinematic-next">${last ? "CONTINUER" : "SUITE"}</button><button class="text-button" data-action="cinematic-skip">Passer (Échap)</button></footer>
  </div>`;
  }
  function renderDialogueModal() {
    const topic = DIALOGUE_TOPICS.find((item) => item.id === activeDialogue.topicId) || NPC_TOPICS.find((item) => item.id === activeDialogue.topicId);
    const npc = topic.npc ? NPCS[topic.npc] : null;
    const node = topic.nodes[activeDialogue.nodeId];
    const line = dialogueLine(state, node);
    const explicit2 = explicitEnabled(state) && line.explicit;
    const body = activeDialogue.closeText ? `<div class="dialogue-close"><p>${escapeHtml(activeDialogue.closeText)}</p></div><footer class="modal-footer"><button class="button primary" data-action="dialogue-end">Terminer la conversation</button></footer>` : `<div class="dialogue-replies">${node.replies.map((reply, replyIndex) => `<button data-action="dialogue-reply" data-reply="${escapeHtml(reply.id)}" ${disabledAttributes(replyAvailability(state, reply))}><span>${String(replyIndex + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(reply.text)}</strong>${reply.costs ? resourceCost(reply.costs) : ""}${reply.effects ? `<small>${escapeHtml(summarizeEffects(reply.effects))}</small>` : ""}</div></button>`).join("")}</div>`;
    const content = `<header class="modal-header dialogue-header">${npc ? uiArt(npcPortrait(topic.npc), "dialogue-portrait npc-portrait") || actorFigure(topic.npc === "lazarus" ? "subject_hoodie" : topic.npc) || brandMark("dialogue-portrait") : subjectPortrait("dialogue-portrait")}<p class="eyebrow">${npc ? escapeHtml(("Visite // " + npc.role).toUpperCase()) : `CONVERSATION // ${escapeHtml(topic.title.toUpperCase())} · ${escapeHtml(line.stage.label.toUpperCase())}`}</p><h2 id="modal-title">${escapeHtml(npc ? npc.name : state.creature.name)}</h2><p class="dialogue-line">${escapeHtml(line.text)}</p>${explicit2 ? `<p class="explicit-note">${escapeHtml(line.explicit)}</p>` : ""}</header>${body}`;
    return modalFrame(content, { size: "medium", closable: false });
  }
  function renderTouchPanel() {
    const crisis = crisisAvailability(state);
    const options = SLOT_DEFS.map((slot) => `<option value="${slot.id}" ${touchSlot === slot.id ? "selected" : ""}>${escapeHtml(slot.label)}</option>`).join("");
    const modes = Object.entries(TOUCH_MODES).map(([id, m]) => {
      const a = touchAvailability(state, touchSlot, id);
      return `<button class="button secondary compact" data-action="touch" data-mode="${id}" ${disabledAttributes(a)}>${plateArt("gestures", id)}${escapeHtml(m.label)}</button>`;
    }).join("");
    return `<section class="touch-panel panel" aria-labelledby="touch-title"><div><p class="eyebrow">CONTACT</p><h3 id="touch-title">Toucher le corps</h3><label class="member-role">Zone <select data-touch-slot>${options}</select></label><div class="member-actions">${modes}</div>${lastTouch ? `<p class="touch-reaction">${escapeHtml(lastTouch)}</p>` : ""}</div>
    <div class="crisis-box"><h4>${plateArt("gestures", "crisis")}Crise</h4><p>Quand le stress ou l’agressivité débordent, une séquence de gestes rapides (touches 1 à 4) permet de le contenir. Une erreur n’est jamais fatale.</p><button class="button danger compact" data-action="crisis-start" ${disabledAttributes(crisis)}>CONTENIR LA CRISE</button>${crisis.available ? "" : `<small class="unavailable">${escapeHtml(crisis.reason)}</small>`}</div></section>`;
  }
  function renderGraftPanel() {
    const offers = graftOffers(state, graftSlot);
    const current = state.creature.parts.find((p) => p.slotId === graftSlot);
    return `<section class="graft-panel panel" aria-labelledby="graft-title"><p class="eyebrow">CHIRURGIE // GREFFE SECONDAIRE</p><h3 id="graft-title">Remplacer un module</h3><p>${formatDuration(6)} d’opération. Le sujet perd de la confiance, le souvenir du donneur retiré s’efface, et un rejet partiel reste possible.</p>
    <label class="member-role">Emplacement <select data-graft-slot>${SLOT_DEFS.map((slot) => `<option value="${slot.id}" ${graftSlot === slot.id ? "selected" : ""}>${escapeHtml(slot.label)}</option>`).join("")}</select></label>
    <div class="graft-current">${uiArt(moduleArt(graftSlot, "equipment"), "module-equipment")}<p class="member-stats">Actuel : ${escapeHtml(current?.label || "—")}${current?.grafted ? " (déjà regreffé)" : ""}</p></div>
    <div class="source-grid">${offers.map((part) => {
      const a = graftAvailability(state, graftSlot, part.id);
      return `<article class="source-card panel"><header><h3>${escapeHtml(part.label)}</h3><span>Q ${Math.round(part.quality)}</span></header><p>${escapeHtml(part.trait)}</p>${part.donor ? `<p class="donor-line">${provenanceBadge(part.provenance)} ${escapeHtml(part.donor.first)}, ${part.donor.age} ans</p>` : ""}<button class="button primary compact" data-action="graft" data-id="${part.id}" ${disabledAttributes(a)}>GREFFER (${part.price} CR)</button>${a.available ? "" : `<small class="unavailable">${escapeHtml(a.reason)}</small>`}</article>`;
    }).join("")}</div></section>`;
  }
  function renderExcursionsPanel() {
    const list = availableExcursions(state);
    if (!list.length) return "";
    return `<section class="excursions-panel" aria-labelledby="excursions-title"><h3 id="excursions-title">Sorties jouables</h3><p class="member-stats">Des missions d’infiltration au tour par tour hors du laboratoire, une fois par partie chacune. Être repéré n’est jamais mortel : la sortie s’arrête et la suspicion monte.</p><div class="source-grid">${list.map((ex) => {
      const a = excursionAvailability(state, ex.id);
      const done = state.excursions.done.includes(ex.id);
      return `<article class="source-card panel ${done ? "locked" : ""}"><header><h3>${escapeHtml(ex.title)}</h3><span>${formatDuration(ex.time)}</span></header><p class="faction-leader">${escapeHtml(ex.place)}</p><p>${escapeHtml(ex.summary)}</p><p class="member-stats">${escapeHtml(ex.gameplay)}</p><small>${ex.withSubject ? "Avec le sujet" : "Seul"}</small><button class="button primary compact" data-action="excursion-start" data-id="${ex.id}" ${disabledAttributes(a)}>${done ? "TERMINÉE" : "PARTIR"}</button>${a.available || done ? "" : `<small class="unavailable">${escapeHtml(a.reason)}</small>`}</article>`;
    }).join("")}</div></section>`;
  }
  function renderExcursionModal() {
    const active = state.excursions.active;
    const ex = EXCURSIONS.find((e) => e.id === active.id);
    if (!active.node) return renderExcursionMap(ex, active.run);
    const node = ex.nodes[active.node];
    const explicit2 = explicitEnabled(state) && node.explicit;
    const src = artFor("excursions", ex.id + "-" + active.node, artFor(...node.art), Boolean(explicit2));
    const detail = ex.id === "river_bridge" ? bridgeCamp() : sceneDressing(EXCURSION_DRESSING[ex.id]?.[active.node]);
    const content = `<header class="modal-header event-header has-art">${gameArt(src, "modal-header-art", { width: 1200, height: 675 })}<p class="eyebrow">SORTIE // ${escapeHtml(ex.place.toUpperCase())}</p><h2 id="modal-title">${escapeHtml(ex.title)}</h2>${excursionLines.length ? `<p class="dialogue-close">${escapeHtml(excursionLines.join(" "))}</p>` : ""}${excursionText ? `<p class="dialogue-close">${escapeHtml(excursionText)}</p>` : ""}<p>${escapeHtml(node.text)}</p>${explicit2 ? `<p class="explicit-note">${escapeHtml(node.explicit)}</p>` : ""}</header>
    ${detail}<div class="event-choices">${node.choices.map((choice, index) => {
      const a = excursionChoiceAvailability(state, choice);
      return `<button data-action="excursion-choice" data-choice="${choice.id}" ${disabledAttributes(a)}><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(choice.label)}</strong>${choice.check ? `<small>Test : ${escapeHtml(humanizeStat(choice.check.stat))} ${choice.check.min}${active.run.bonus[choice.check.stat] ? `, bonus du terrain +${active.run.bonus[choice.check.stat]}` : ""}</small>` : ""}${choice.costs ? resourceCost(choice.costs) : ""}</div></button>`;
    }).join("")}</div>
    <footer class="modal-footer"><button class="text-button" data-action="excursion-abandon">Abandonner la sortie</button></footer>`;
    return modalFrame(content, { size: "medium", closable: false });
  }
  var TILE_CLASS = { "#": "wall", ".": "floor", "~": "creak", H: "hide", w: "water", T: "tomb", D: "door", "*": "decor", r: "revenant" };
  var TILE_LABEL = { wall: "mur", floor: "sol", creak: "plancher qui grince", hide: "cachette", water: "eau", tomb: "tombe", door: "porte de voisin", decor: "plantes mortes", revenant: "revenant" };
  var OBJECTIVE_HINTS = { lazare: "Fouillez les étagères pour trouver le carton LAZARE.", greeted: "Rendez le salut des revenants, près du feu.", safeOpen: "Trouvez la combinaison du coffre dans les pièces." };
  function excursionObjective(ex, run) {
    if (run.phase === "exit") return "Regagnez la sortie (⇱) sans vous faire repérer.";
    const sc = ex.map.scenes[run.target];
    if (!sc) return "";
    if (sc.requires && !run.flags.includes(sc.requires)) return OBJECTIVE_HINTS[sc.requires] || "Explorez les lieux.";
    if (sc.subjectAt) return "Suivez le sujet (◎) sans le perdre de vue.";
    return "Rejoignez le point marqué ✦.";
  }
  function renderExcursionMap(ex, run) {
    const map = ex.map;
    const explicit2 = explicitEnabled(state);
    const vision = /* @__PURE__ */ new Map();
    const guardAt = /* @__PURE__ */ new Map();
    run.guards.forEach((gs, i) => {
      if (!gs.active) return;
      const g = map.guards[i];
      const p = expandPath(g.path)[gs.i];
      const cone = visionArt(visionTiles(map, g, gs), p, g.range);
      for (const [k, style] of cone.cells) vision.set(k, style);
      guardAt.set(p.join(","), { g, arrow: cone.arrow, rotation: cone.rotation, token: guardToken(ex, i) });
    });
    const target = run.phase === "explore" ? map.scenes[run.target] : null;
    const targetAt = target?.at && (!target.requires || run.flags.includes(target.requires)) ? target.at.join(",") : "";
    const rows = map.rows.map((row, y) => [...row].map((ch, x) => {
      const k = x + "," + y;
      const known = isKnownTile(run, map, x, y);
      const lit = isVisibleTile(run, map, x, y);
      if (!known) return '<span class="xt unknown" aria-hidden="true"></span>';
      let cls = "xt " + (TILE_CLASS[ch] || "floor");
      let glyph = "";
      let token;
      let rotation = 0;
      let label = TILE_LABEL[TILE_CLASS[ch] || "floor"];
      if (ch === "D" && run.opened.includes(k)) {
        cls += " open";
        label = "porte entrouverte";
      }
      if (!lit) cls += " dim";
      if (lit && vision.has(k)) cls += " seen";
      const search = searchAt(ex, run, x, y);
      if (search && !run.searched.includes(k) && lit) {
        glyph = searchHint(ex, run, search, envForUi()) ? "?" : "·";
        cls += " search";
        label = search.label;
      }
      const special2 = specialAt(ex, run, x, y);
      if (special2 && lit) {
        glyph = special2 === "haggle" ? "€" : special2 === "gesture" ? "♨" : "▤";
        cls += " special";
        label = special2 === "haggle" ? map.haggle.label : special2 === "gesture" ? "le feu des revenants" : "coffre mural";
      }
      if (k === targetAt) {
        glyph = "✦";
        cls += " target";
        label = "objectif";
      }
      if (run.phase === "exit" && x === map.start[0] && y === map.start[1]) {
        glyph = "⇱";
        cls += " target";
        label = "sortie";
      } else if (x === map.start[0] && y === map.start[1] && !glyph) glyph = "⇱";
      const guard = guardAt.get(k);
      if (guard && lit) {
        glyph = guard.arrow || "●";
        cls += " guard";
        label = guard.g.name;
        token = guard.token;
        rotation = guard.rotation;
      }
      if (run.sub && run.sub[0] === x && run.sub[1] === y && !(run.x === x && run.y === y)) {
        glyph = "◎";
        cls += " subject";
        label = "le sujet";
        token = TACTICAL_ART.tokens.subject;
        rotation = 0;
      }
      if (run.x === x && run.y === y) {
        glyph = "◉";
        cls += " player";
        label = "vous";
        token = TACTICAL_ART.tokens.player;
        rotation = 0;
      }
      const terrain = terrainArt(ex, run, x, y, ch, search, explicit2);
      const layers = terrain ? `<i class="xterrain" style="background-image:url('${escapeHtml(terrain)}')"></i>` : "";
      const cone = lit && vision.has(k) ? `<i class="xvision" style="${vision.get(k)}"></i>` : "";
      const actor = token ? `<i class="xtoken" style="background-image:url('${escapeHtml(token)}');transform:rotate(${rotation}deg)"></i>` : "";
      return `<span class="${cls}" aria-hidden="true" title="${escapeHtml(label)}">${layers}${cone}${actor}${glyph ? '<b class="xglyph">' + glyph + "</b>" : ""}</span>`;
    }).join("")).join("");
    const here = searchAt(ex, run, run.x, run.y);
    const canSearch = here && !run.searched.includes(run.x + "," + run.y);
    const special = specialAt(ex, run, run.x, run.y);
    const env = envForUi();
    const threats = run.guards.map((gs, i) => {
      if (!gs.active) return "";
      const p = expandPath(map.guards[i].path)[gs.i];
      if (!isVisibleTile(run, map, p[0], p[1])) return "";
      const dx = p[0] - run.x, dy = p[1] - run.y;
      return map.guards[i].name + " : " + (Math.abs(dx) + Math.abs(dy)) + " cases" + (dy < 0 ? " au nord" : dy > 0 ? " au sud" : "") + (dx < 0 ? " à l’ouest" : dx > 0 ? " à l’est" : "");
    }).filter(Boolean);
    const meter2 = (label, value, cls) => '<div class="xmeter ' + cls + '"><span>' + label + '</span><div class="xbar" role="meter" aria-label="' + label + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(value) + '"><i style="width:' + Math.round(value) + '%"></i></div><b>' + Math.round(value) + "</b></div>";
    let panel = "";
    if (special === "haggle" && run.haggleOpen && run.haggle && !run.haggle.done) {
      const floor = haggleFloor(ex, run, env);
      panel = `<section class="xpanel" aria-labelledby="xp-title"><h3 id="xp-title">${escapeHtml(map.haggle.label)}</h3><p>Deux ampoules de stabilisant. Prix demandé : <strong>${run.haggle.price} crédits</strong>. Patience : ${"●".repeat(Math.max(0, run.haggle.patience))}${"○".repeat(Math.max(0, map.haggle.patience - run.haggle.patience))}.</p>${state.research >= 20 ? `<p class="member-stats">Votre expérience vous souffle sa vraie valeur : environ ${floor} crédits.</p>` : ""}<div class="xactions"><button class="button compact" data-action="excursion-play" data-op="haggle" data-arg="low">Offre basse (−30)</button><button class="button compact" data-action="excursion-play" data-op="haggle" data-arg="mid">Offre raisonnable (−15)</button><button class="button primary compact" data-action="excursion-play" data-op="haggle" data-arg="accept" ${state.credits < run.haggle.price ? "disabled" : ""}>Accepter</button><button class="text-button" data-action="excursion-play" data-op="haggle" data-arg="leave">Partir</button></div></section>`;
    } else if (special === "gesture" && run.gestureOpen && run.gesture && run.gesture.stage !== "done") {
      if (run.gesture.stage === "show") panel = `<section class="xpanel" aria-labelledby="xp-title"><h3 id="xp-title">Le salut des revenants</h3><p>L’un d’eux vous montre leur salut, lentement. Retenez l’ordre des gestes :</p><ol class="xgestures">${run.gestureSeq.map((g) => `<li><span aria-hidden="true">${GESTURES[g].glyph}</span> ${escapeHtml(GESTURES[g].label)}</li>`).join("")}</ol><button class="button primary compact" data-action="excursion-play" data-op="gesture-ready">J’ai retenu</button></section>`;
      else panel = `<section class="xpanel" aria-labelledby="xp-title"><h3 id="xp-title">Rendre le salut</h3><p>Geste ${run.gesture.input.length + 1} sur ${run.gestureSeq.length}. Ils attendent.</p><div class="xactions">${Object.entries(GESTURES).map(([id, g]) => `<button class="button compact" data-action="excursion-play" data-op="gesture" data-arg="${id}"><span aria-hidden="true">${g.glyph}</span> ${escapeHtml(g.label)}</button>`).join("")}</div></section>`;
    } else if (special === "safe" && !run.flags.includes(map.safe.flag)) {
      const clues = map.searches.filter((s) => s.item && run.found.includes(s.item) && /^d\d$|^note$/.test(s.item));
      panel = `<section class="xpanel" aria-labelledby="xp-title"><h3 id="xp-title">Coffre mural</h3><p>Combinaison à trois chiffres : <strong class="xcode">${escapeHtml((run.code + "___").slice(0, 3))}</strong>${run.codeTries ? ` — ${run.codeTries} essai(s) manqué(s)` : ""}</p>${clues.length ? `<ul class="xclues">${clues.map((c) => `<li>${escapeHtml(c.text)}</li>`).join("")}</ul>` : '<p class="member-stats">Aucun indice pour l’instant. Fouillez les pièces.</p>'}<div class="xkeypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d) => `<button class="button compact" data-action="excursion-play" data-op="safe" data-arg="${d}">${d}</button>`).join("")}<button class="text-button" data-action="excursion-play" data-op="safe" data-arg="clear">Effacer</button></div></section>`;
    }
    const specialLabel = special === "haggle" ? "Marchander" : special === "gesture" ? "Approcher du feu" : "";
    const specialOp = special === "haggle" ? "haggle-open" : special === "gesture" ? "gesture-open" : "";
    const content = `<header class="modal-header xheader"><p class="eyebrow">SORTIE // ${escapeHtml(ex.place.toUpperCase())}</p><h2 id="modal-title">${escapeHtml(ex.title)}</h2><p class="xobjective"><strong>Objectif :</strong> ${escapeHtml(excursionObjective(ex, run))}</p></header>
    <div class="xlayout">
      <div class="xmap-wrap"><div class="xmap" role="img" aria-label="${escapeHtml("Plan : vous êtes en colonne " + (run.x + 1) + ", ligne " + (run.y + 1) + ". " + excursionObjective(ex, run))}" style="grid-template-columns:repeat(${map.rows[0].length}, var(--xt));--vision-art:url('${escapeHtml(TACTICAL_ART.fx.vision_cone)}')">${rows}</div>
        <p class="xlegend" aria-hidden="true">◉ vous · ◎ sujet · ▲▶▼◀ regard d’un garde (cases rouges : vu) · ▣ cachette · ≈ plancher qui grince · ? à fouiller · ✦ objectif · ⇱ sortie</p></div>
      <aside class="xside">
        ${expeditionFigure(ex, run, special)}
        ${meter2("Alerte", run.alert, run.alert >= 60 ? "danger" : "alert")}
        ${meter2("Bruit", run.noise, "noise")}
        ${run.battery !== null ? meter2("Lampe", run.battery / 0.7, "battery") : ""}
        <p class="member-stats">Tour ${run.turn} · ${run.sneak ? "Se faufiler (2 tours par case, presque sans bruit)" : "Marcher"}${map.wander ? " · Perdu de vue : " + run.lost : ""} · Discrétion : ${stealthRating(run)}</p>
        <div class="xpad" role="group" aria-label="Déplacements">
          <button class="button compact xup" data-action="excursion-play" data-op="move" data-arg="up" aria-label="Haut">↑</button>
          <button class="button compact xleft" data-action="excursion-play" data-op="move" data-arg="left" aria-label="Gauche">←</button>
          <button class="button compact xwait" data-action="excursion-play" data-op="wait">Attendre</button>
          <button class="button compact xright" data-action="excursion-play" data-op="move" data-arg="right" aria-label="Droite">→</button>
          <button class="button compact xdown" data-action="excursion-play" data-op="move" data-arg="down" aria-label="Bas">↓</button>
        </div>
        <div class="xactions">
          <button class="button compact" data-action="excursion-play" data-op="sneak" aria-pressed="${run.sneak}">${run.sneak ? "Marcher" : "Se faufiler"}</button>
          <button class="button compact" data-action="excursion-play" data-op="search" ${canSearch ? "" : "disabled"}>Fouiller${canSearch ? " : " + escapeHtml(here.label) : ""}</button>
          ${specialOp ? `<button class="button primary compact" data-action="excursion-play" data-op="${specialOp}">${specialLabel}</button>` : ""}
        </div>
        <p class="member-stats xkeys">Clavier : flèches, ZQSD ou WASD · Espace : attendre · C : se faufiler · E : fouiller ou interagir</p>
        ${threats.length ? `<ul class="xthreats" aria-label="Menaces visibles">${threats.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>` : ""}
      </aside>
    </div>
    ${panel}
    <div class="xlog" aria-live="polite">${excursionLines.map((l) => `<p>${escapeHtml(l)}</p>`).join("")}</div>
    <footer class="modal-footer"><button class="text-button" data-action="excursion-abandon">Abandonner la sortie</button></footer>`;
    return modalFrame(content, { size: "large", closable: false });
  }
  function envForUi() {
    return { stat: (k) => state?.creature ? Number(getStatValue(state, k)) : 0, research: state?.research || 0 };
  }
  function excursionPlay(op, arg) {
    const before = state.excursions.active?.run;
    const previous = before && { noise: before.noise, alert: before.alert, noisy: before.stats.noisy };
    const result = excursionAction(state, op, arg);
    if (!result.ok) {
      audio.error();
      excursionLines = [result.reason];
      render();
      return;
    }
    const run = state.excursions.active?.run;
    if (run) {
      const previous2 = excursionPose?.run === run ? excursionPose.direction : 0;
      const direction = { down: 0, left: 2, up: 4, right: 6 }[arg] ?? previous2;
      const action = op === "move" ? "marche" : op === "wait" || op === "sneak" ? "idle" : "interaction";
      excursionPose = { run, action, direction };
    }
    excursionLines = result.texts || [];
    if (op === "move" || op === "wait") audio.click?.();
    persist();
    render();
    showExcursionCues(modalRoot, excursionCues(previous, run, result));
    if (result.ended) {
      excursionLines = [];
      if (result.spotted) toast("Repéré : la sortie s’arrête là.", "danger");
      else toast("Sortie terminée — discrétion : " + result.rating + ".", "success");
    }
    const again = modalRoot.querySelector('[data-op="' + op + '"]' + (arg && op === "move" ? '[data-arg="' + arg + '"]' : ""));
    again?.focus({ preventScroll: true });
  }
  function renderCrisisModal() {
    const { sequence, index, hits, deadline } = activeCrisis;
    const step = sequence[index];
    const timed = !state.settings.reducedMotion;
    const content = `<header class="modal-header danger crisis-step">${plateArt("gestures", "crisis")}<p class="eyebrow">CRISE // ÉTAPE ${index + 1}/${sequence.length} · ${hits} RÉUSSITE(S)</p><h2 id="modal-title">${escapeHtml(step.prompt)}</h2><p>Appuyez sur la touche <b class="crisis-key">${step.key}</b> ou cliquez sur le bon geste${timed ? " avant la fin du compte à rebours" : " (mode statique : pas de minuteur)"}.</p>${timed ? `<div class="crisis-timer"><i style="animation-duration:${CRISIS_RULES.windowMs}ms"></i></div>` : ""}</header>
    <div class="crisis-keys">${CRISIS_RULES.keys.map((k) => `<button class="button ${k === step.key ? "primary" : "secondary"}" data-action="crisis-key" data-key="${k}">${k}</button>`).join("")}</div>`;
    return modalFrame(content, { size: "small", closable: false });
  }
  function crisisInput(key3) {
    if (!activeCrisis) return;
    clearTimeout(activeCrisis.timer);
    const step = activeCrisis.sequence[activeCrisis.index];
    if (key3 === step.key) {
      activeCrisis.hits += 1;
      audio.click();
    } else audio.error();
    activeCrisis.index += 1;
    if (activeCrisis.index >= activeCrisis.sequence.length) {
      const { hits, sequence } = activeCrisis;
      activeCrisis = null;
      const result = resolveCrisis(state, hits, sequence.length);
      persist();
      render();
      if (result.ok) toast("Crise contenue : " + Math.round(result.ratio * 100) + " % de gestes justes.", result.ratio >= 0.6 ? "success" : "danger");
      return;
    }
    scheduleCrisis();
    render();
  }
  function scheduleCrisis() {
    if (!activeCrisis || state.settings.reducedMotion) return;
    activeCrisis.timer = setTimeout(() => crisisInput(null), CRISIS_RULES.windowMs);
  }
  function renderCampaignMeta(c) {
    const m = c.meta;
    const branches = [...new Set(KNOWLEDGE_NODES.map((n) => n.branch))];
    return `<section class="campaign-meta panel"><h2>Savoir, archives et succès</h2>
    <p>Points de savoir : <b>${m.prp}</b> (gagnés à chaque fin d’acte). Les nœuds acquis s’appliquent à toutes les nouvelles parties.</p>
    <div class="knowledge-grid">${branches.map((b) => `<div><h3>${escapeHtml(b)}</h3>${KNOWLEDGE_NODES.filter((n) => n.branch === b).map((n) => {
      const owned = m.nodes.includes(n.id);
      const a = knowledgeAvailability(c, n.id);
      return `<article class="knowledge-node ${owned ? "owned" : ""}">${plateArt("knowledge", n.id)}<strong>${escapeHtml(n.title)}</strong><small>${escapeHtml(n.description)}</small>${owned ? "<em>ACQUIS</em>" : `<button class="button secondary compact" data-action="knowledge-buy" data-id="${n.id}" ${disabledAttributes(a)}>${n.cost} PTS</button>`}</article>`;
    }).join("")}</div>`).join("")}</div>
    <details><summary>Succès (${m.achievements.length}/${ACHIEVEMENTS.length})</summary><ul class="achievement-list">${ACHIEVEMENTS.map((a) => `<li class="${m.achievements.includes(a.id) ? "met" : ""}">${plateArt("achievements", a.id)}<span><b>${escapeHtml(a.title)}</b> — ${escapeHtml(a.description)}</span></li>`).join("")}</ul></details>
    <details><summary>Archives LAZARE (${m.archives.length}/${ARCHIVES.length})</summary><ul class="archive-list">${ARCHIVES.map((a) => m.archives.includes(a.id) ? `<li><b>${escapeHtml(a.title)}</b><p>${escapeHtml(a.text)}</p></li>` : '<li class="missing">???</li>').join("")}</ul></details>
    <details><summary>Codex des donneurs (${m.codex.length})</summary><ul class="archive-list">${m.codex.slice().reverse().map((d) => `<li><b>${escapeHtml(d.name)}</b> · ${escapeHtml(d.job)} · ${escapeHtml(d.cause)} · ${provenanceBadge(d.provenance)}</li>`).join("") || '<li class="missing">Aucun donneur consigné pour l’instant.</li>'}</ul></details>
  </section>`;
  }
  function renderCommunityPanel() {
    const c = state.community;
    const members = communityMembers(state);
    const season = seasonStatus(state);
    const dayInSeason = (state.day - 1) % GEN_RULES.seasonLength + 1;
    const add = newMemberAvailability(state);
    const card = (m, active) => {
      const age = Math.max(0, state.day - (m.genBorn ?? 1));
      const repair = repairAvailability(state, m.id);
      return `<article class="member-card panel ${active ? "active" : ""}"><header><h4>${escapeHtml(m.name)}</h4><span>${active ? "ACTIF" : ""}</span></header>
      <p class="member-stats">Âge ${age} j · intégrité ${Math.round(m.needs.tissue)} / ${Math.round(m.maxTissue ?? 100)} · nutrition ${Math.round(m.needs.nutrition)} % · stress ${Math.round(m.needs.stress)} %</p>
      <label class="member-role">Rôle <select data-role="${escapeHtml(m.id)}">${Object.entries(ROLES).map(([id, role]) => `<option value="${id}" ${(c.roles[m.id] || "none") === id ? "selected" : ""}>${escapeHtml(role.label)}</option>`).join("")}</select></label>
      <div class="member-actions">${active ? "" : `<button class="button secondary compact" data-action="gen-switch" data-id="${escapeHtml(m.id)}">S’OCCUPER DE LUI</button>`}${c.rooms.workshop ? `<button class="button secondary compact" data-action="gen-repair" data-id="${escapeHtml(m.id)}" ${disabledAttributes(repair)}>PROTHÈSE</button>` : ""}</div></article>`;
    };
    return `<section class="community-panel panel" aria-labelledby="community-title">
    <header class="community-head"><div><p class="eyebrow">GÉNÉRATIONS // SAISON ${seasonIndex(state)} · JOUR ${dayInSeason}/${GEN_RULES.seasonLength}</p><h3 id="community-title">La communauté (${members.length}/${communityCapacity(state)})</h3></div>
      <div class="season-goals"><b>Objectifs de saison</b><ul>${season.map((o) => `<li class="${o.met ? "met" : ""}"><span aria-hidden="true">${o.met ? "✓" : "○"}</span> <span>${escapeHtml(o.title)}</span></li>`).join("")}</ul></div></header>
    <div class="member-grid">${card(state.creature, true)}${c.members.map((m) => card(m, false)).join("")}</div>
    <div class="community-foot"><label class="name-field compact-name"><span>NOUVEAU SUJET</span><input id="gen-name" maxlength="28" placeholder="Sujet ${c.born + 1}" autocomplete="off"/></label><button class="button primary compact" data-action="gen-add" ${disabledAttributes(add)}>ASSEMBLER (${GEN_RULES.newSubjectCost.credits} CR, 1 STABILISANT)</button>${add.available ? "" : `<small class="unavailable">${escapeHtml(add.reason)}</small>`}
      <span class="culture">Culture : ${escapeHtml(Object.entries(c.culture).map(([k, v]) => humanizeStat(k) + " +" + v).join(" · ") || "aucune pour l’instant")}</span>
      <button class="text-button" data-action="gen-end">Clore la lignée</button></div>
    ${c.memorial.length ? `<details class="ossuary"><summary>Ossuaire (${c.memorial.length})</summary><ul>${c.memorial.map((m) => `<li>${escapeHtml(m.name)} — mort au jour ${m.day}, à ${m.age} jours (${escapeHtml(m.cause)})</li>`).join("")}</ul></details>` : ""}
  </section>`;
  }
  function renderRoomsPanel() {
    const c = state.community;
    return `<section class="rooms-panel"><h3>Salles du laboratoire</h3><div class="source-grid">${ROOMS_GEN.map((room) => {
      const level = c.rooms[room.id] || 0;
      const availability = roomAvailability(state, room.id);
      return `<article class="source-card panel"><header class="room-card-heading">${plateArt("rooms", room.id)}<h3>${escapeHtml(room.title)}</h3><span>NIV. ${level}/${room.max}</span></header><p>${escapeHtml(room.description)}</p><div class="action-meta">${availability.cost ? resourceCost(availability.cost) : ""}</div><button class="button primary compact" data-action="gen-build" data-id="${room.id}" ${disabledAttributes(availability)}>${level >= room.max ? "MAXIMUM" : "CONSTRUIRE"}</button>${availability.available || level >= room.max ? "" : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</article>`;
    }).join("")}</div></section>`;
  }
  function renderCaissonTab() {
    const explicit2 = explicitEnabled(state);
    const tape = tapeAvailability(state);
    const heard = state.caisson.tapes.map((id) => TAPES.find((t) => t.id === id)).filter(Boolean);
    const factions = Object.entries(FACTIONS).map(([id, f]) => {
      const availability = negotiationAvailability(state, id);
      const absent = f.requiresFlag && !flagActive(state, f.requiresFlag);
      return `<article class="source-card panel ${absent ? "locked" : ""}"><header><h3>${escapeHtml(f.name)}</h3><span>Relation ${relationOf(state, id)}</span></header><p>${escapeHtml(f.description)}</p><p class="faction-leader">Interlocuteur : ${escapeHtml(f.leader)}</p><div class="action-meta"><span>TEMPS ${formatDuration(2)}</span><small>${escapeHtml(f.offer)} : ${escapeHtml(summarizeEffects(f.effects))}</small></div><button class="button primary compact" data-action="caisson-negotiate" data-id="${id}" ${disabledAttributes(availability)}>NÉGOCIER</button>${availability.available ? "" : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</article>`;
    }).join("");
    return `${tabHeading("LABORATOIRE LAZARE // CONVERGENCE", "Tout le monde veut le premier revenant", "Une négociation par jour, une bande de 1996 par jour. Hermès resserre l’étau chaque nuit. Au jour 13, toutes les factions frappent à la porte.", `<div class="tab-score"><span>Bandes</span><b>${heard.length}/${TAPES.length}</b><small>Hermès ${relationOf(state, "hermes")} · Veilleurs ${relationOf(state, "watchers")}</small></div>`)}
    <section class="farm-wood panel tapes-panel">${actorFigure("l7")}<div><h3>Bandes de 1996</h3><p>Écouter avec L-7 réveille sa mémoire, au prix de son calme.</p></div><button class="button secondary compact" data-action="caisson-tape" ${disabledAttributes(tape)}>ÉCOUTER LA SUIVANTE</button>${tape.available ? "" : `<small class="unavailable">${escapeHtml(tape.reason)}</small>`}
      ${heard.length ? `<ol class="tape-list">${heard.map((t) => `<li><b>${escapeHtml(t.title)}</b><p>${escapeHtml(t.text)}</p>${explicit2 && t.explicit ? `<p class="explicit-note">${escapeHtml(t.explicit)}</p>` : ""}</li>`).join("")}</ol>` : ""}</section>
    <div class="source-grid">${factions}</div>`;
  }
  function renderFarmTab() {
    const explicit2 = explicitEnabled(state);
    const wood = woodAvailability(state);
    const cards = SOURCES.map((src) => {
      const forecast = sourceForecast(state, src.id, { withSubject: farmWithSubject });
      const availability = sourceAvailability(state, src.id, { withSubject: farmWithSubject });
      return `<article class="source-card panel ${src.murder ? "murder" : ""}"><header><h3>${escapeHtml(src.title)}</h3><span>Réussite ${forecast.success} %</span></header><p>${sceneProp(FARM_SOURCE_PROPS[src.id], "farm-source-prop")}${escapeHtml(src.description)}</p>${explicit2 && src.explicit ? `<p class="explicit-note">${escapeHtml(src.explicit)}</p>` : ""}
      <div class="action-meta"><span>TEMPS ${formatDuration(src.time)}</span>${resourceCost(src.costs)}<small>Butin : ${escapeHtml(Object.keys(src.rewards).map((k) => humanizeStat(k)).join(", "))}</small>${src.ethics ? `<small class="ethics-cost">Éthique ${src.ethics}</small>` : ""}</div>
      <button class="button ${src.murder ? "danger" : "primary"} compact" data-action="farm-source" data-id="${src.id}" ${disabledAttributes(availability)}>${src.murder ? "S’ARRÊTER" : "PARTIR"}</button>${availability.available ? "" : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</article>`;
    }).join("");
    return `${tabHeading("FERME DELORME // HIVER", "Trouver soi-même ses morts", "Plus de ville, plus de marché. Chaque source se visite une fois par jour. L’hiver consomme l’énergie : coupez du bois, ou le froid entrera dans la grange.", `<div class="tab-score"><span>Énergie</span><b>${Math.round(state.power)} %</b><small>-${FARM_RULES.winterPowerDrain} par nuit · Élise ${relationOf(state, "elise")}</small></div>`)}
    <section class="farm-wood panel"><div class="farm-detail-pair" aria-hidden="true">${sceneProp("hay_bale")}${actorFigure("farm_dog")}</div><div><h3>Couper du bois</h3><p>${formatDuration(FARM_RULES.woodTime)} · +${FARM_RULES.woodPower} énergie (+8 avec le sujet).</p></div><label class="surface-check"><input type="checkbox" data-farm="withSubject" ${farmWithSubject ? "checked" : ""}/> Emmener ${escapeHtml(state.creature.name)} (sources : butin ×1,3)</label><button class="button secondary compact" data-action="farm-wood" ${disabledAttributes(wood)}>COUPER</button>${wood.available ? "" : `<small class="unavailable">${escapeHtml(wood.reason)}</small>`}</section>
    <div class="source-grid">${cards}</div>`;
  }
  function renderSurfaceTab() {
    const s = state.surface;
    const guards = guardPositions(state.hour);
    const roomById = Object.fromEntries(ROOMS.map((room) => [room.id, room]));
    const edges = [];
    for (const room of ROOMS) for (const link of room.links) if (room.id < link) edges.push([room, roomById[link]]);
    const roomInView = roomById[surfaceOptions.room] || roomById.morgue;
    const selected = roomInView.base ? null : roomInView;
    const explicit2 = explicitEnabled(state);
    const backdrop = gameArt(surfaceRoomArt(roomInView.id, explicit2), "surface-room-art", { width: 1600, height: 900 });
    const plan = `<svg class="surface-plan" viewBox="-10 0 690 400" role="img" aria-label="Plan de nuit du CHU : salles, couloirs et positions du personnel à ${formatGameTime(state)}">
    ${edges.map(([a, b]) => `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="surface-edge"/>`).join("")}
    ${ROOMS.map((room) => {
      const visited = s.visited[room.id];
      const watched = guards.some((g) => g.room === room.id);
      return `<g class="surface-room ${room.base ? "base" : ""} ${visited ? "visited" : ""} ${watched ? "watched" : ""} ${roomInView.id === room.id ? "selected" : ""}" data-action="surface-room" data-room="${room.id}"><rect x="${room.x - 60}" y="${room.y - 22}" width="120" height="44" rx="4"/><text x="${room.x}" y="${room.y + 4}">${escapeHtml(room.label)}</text></g>`;
    }).join("")}
    ${guards.map((g, i) => guardFigure(g, roomById[g.room], i)).join("")}
  </svg>`;
    const disguiseChoices = [["", "Aucun"]].concat(Object.entries(DISGUISES).filter(([id]) => s.disguises[id] > 0).map(([id, d]) => [id, d.label + " (" + Math.round(s.disguises[id]) + " %)"]));
    const outfits = Object.entries(SURFACE_OUTFITS);
    const subjectOutfitPicker = surfaceOptions.withSubject ? `<label>Apparence du sujet <select data-surface="subjectOutfit">${outfits.map(([id, label]) => `<option value="${id}" ${id === state.ui.subjectOutfit ? "selected" : ""}>${escapeHtml(label)}</option>`).join("")}</select></label>` : "";
    const forecast = selected ? surfaceForecast(state, selected.id, surfaceOptions) : null;
    const availability = selected ? surfaceAvailability(state, selected.id, surfaceOptions) : { available: false, reason: "Choisissez une salle sur le plan." };
    const detail = selected ? `<section class="surface-detail panel">${backdrop}<div class="surface-crew" aria-hidden="true">${actorFigure("operator")}${surfaceOptions.withSubject ? actorFigure(state.ui.subjectOutfit) : ""}${roomProp(selected.id)}${selected.id === "chapel" ? actorFigure("family", "regard") : ""}${sceneProp({ corridor: "hospital_vending_machine", laundry: "hospital_bin" }[selected.id])}</div><p class="eyebrow">DESTINATION</p><h3>${escapeHtml(selected.label)}</h3><p>${escapeHtml(selected.description)}</p>${explicit2 && selected.explicit ? `<p class="explicit-note">${escapeHtml(selected.explicit)}</p>` : ""}
      <div class="surface-stats"><span>Trajet <b>${formatDuration(forecast.travel)}</b></span><span>Arrivée <b>${formatGameTime(state.day * 24 + forecast.arrival)}</b></span><span>Détection <b>${forecast.detection} %</b></span><span>Présents <b>${forecast.guards.length ? escapeHtml(forecast.guards.map((g) => g.name).join(", ")) : "personne"}</b></span></div>
      <p class="surface-loot">Butin possible : ${escapeHtml(Object.keys(selected.loot || {}).map((k) => humanizeStat(k)).join(", ") || "rien")}${selected.disguises ? " · déguisements" : ""}</p>
      <div class="surface-options"><label class="disguise-picker">Déguisement <span class="disguise-selection">${s.disguises[surfaceOptions.disguise] > 0 ? plateArt("disguises", surfaceOptions.disguise) : ""}<select data-surface="disguise">${disguiseChoices.map(([id, label]) => `<option value="${id}" ${surfaceOptions.disguise === id ? "selected" : ""}>${escapeHtml(label)}</option>`).join("")}</select></span></label><label class="surface-check"><input type="checkbox" data-surface="withSubject" ${surfaceOptions.withSubject ? "checked" : ""}/> Emmener ${escapeHtml(state.creature.name)} (butin ×1,4, détection +15)</label>${subjectOutfitPicker}</div>
      <button class="button primary" data-action="surface-go" ${disabledAttributes(availability)}>Y ALLER</button>${availability.available ? "" : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</section>` : `<section class="surface-detail panel">${backdrop}<h3>${escapeHtml(roomInView.label)}</h3><p>${escapeHtml(explicit2 && roomInView.explicit ? roomInView.explicit : roomInView.description)}</p><p>Choisissez une salle sur le plan. Les points indiquent le personnel de nuit à l’heure actuelle ; ses rondes changent d’heure en heure.</p></section>`;
    return `${tabHeading("CHU SAINT-AUBERT // NUIT", "Se déplacer sans être vu", "Chaque salle se fouille une fois par nuit. Les rondes suivent un horaire : attendez le bon moment, déguisez-vous, ou passez seul.", `<div class="tab-score"><span>Alerte</span><b>${Math.round(s.alert)} %</b><small>${s.incidents} incident(s) · Sorel ${relationOf(state, "sorel")}</small></div>`)}
    <div class="surface-layout"><section class="surface-map panel">${plan}<div class="surface-room-list">${ROOMS.map((room) => `<button class="button secondary compact ${roomInView.id === room.id ? "active" : ""}" data-action="surface-room" data-room="${room.id}" aria-pressed="${roomInView.id === room.id}">${escapeHtml(room.label)}${guards.some((g) => g.room === room.id) ? " •" : ""}</button>`).join("")}</div><ul class="surface-legend"><li><i class="dot night_guard"></i>Agent de sécurité</li><li><i class="dot nurse"></i>Infirmière de nuit</li><li><i class="dot sorel"></i>Dr Sorel</li></ul></section>${detail}</div>`;
  }
  function renderTwinCard() {
    const t = state.twin;
    if (!twinAlive(state)) return `<section class="status-section twin-card"><div class="status-title"><h3>Jumeaux</h3><span>Seul</span></div><p>${escapeHtml(t.deadName || "Son jumeau")} est mort. ${escapeHtml(state.creature.name)} reste seul.</p></section>`;
    const o = t.other;
    return `<section class="status-section twin-card" aria-label="Jumeaux"><div class="status-title"><h3>Jumeaux</h3><span>Actif : ${escapeHtml(state.creature.name)}</span></div>
    <div class="twin-figures">${actorFigure("castor", "marche_duo", 7)}${actorFigure("pollux", "marche_duo", 7)}</div>
    ${meter("Lien", t.bond, "bond")}${meter("Rivalité", t.rivalry, "rivalry")}
    <p class="twin-other">${uiArt(campaignSubjectPortrait(2, o, explicitEnabled(state)), "twin-portrait")}<b>${escapeHtml(o.name)}</b> · intégrité ${Math.round(o.needs.tissue)} % · nutrition ${Math.round(o.needs.nutrition)} % · stress ${Math.round(o.needs.stress)} %</p>
    <button class="button secondary compact" data-action="switch-twin">S’occuper de ${escapeHtml(o.name)}</button></section>`;
  }
  function renderTwinActions() {
    if (!state.twin) return "";
    return `<section class="duo-actions" aria-labelledby="duo-title"><h3 id="duo-title">À deux</h3><div class="action-grid">${TWIN_ACTIONS.map((action) => {
      const availability = twinActionAvailability(state, action);
      return `<button class="action-card" data-action="twin-action" data-id="${action.id}" ${disabledAttributes(availability)}><span class="action-icon">${tabArt("habitat", "action-art")}</span><div class="action-copy"><h3>${escapeHtml(action.title)}</h3><p>${escapeHtml(action.description)}</p><div class="action-meta"><span>TEMPS ${formatDuration(action.time)}</span>${resourceCost(action.costs)}</div>${availability.available ? "" : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</div></button>`;
    }).join("")}</div></section>`;
  }
  function renderConversationPanel() {
    const availability = dialogueAvailability(state);
    const topics = availableDialogueTopics(state);
    const visits = availableNpcVisits(state);
    const stage = dialogueLine(state, { line: {} }).stage;
    const bark = pickBark(state.creature, stage.id, absoluteHour(state), explicitEnabled(state));
    return `<section class="conversation-panel panel" aria-labelledby="conversation-title"><div><p class="eyebrow">DIALOGUE // ${escapeHtml(stage.label.toUpperCase())}</p><h3 id="conversation-title">Parler avec ${escapeHtml(state.creature.name)}</h3><p class="bark">${escapeHtml(bark)}</p><p>Une conversation dure ${formatDuration(DIALOGUE_RULES.time)}. Ses réponses dépendent de son langage, de sa confiance et de ce que vous lui avez déjà dit.</p></div>${availability.available ? `<div class="conversation-topics">${visits.map((topic) => `<button class="button primary compact" data-action="start-dialogue" data-topic="${topic.id}">${escapeHtml(topic.title)} · ${escapeHtml(NPCS[topic.npc].name)}</button>`).join("")}${topics.map((topic) => `<button class="button secondary compact" data-action="start-dialogue" data-topic="${topic.id}">${escapeHtml(topic.title)}</button>`).join("")}</div>` : `<small class="unavailable">${escapeHtml(availability.reason)}</small>`}</section>`;
  }
  function renderEventModal() {
    const event = explicitEvent(state, state.pendingEvent);
    const content = `<header class="modal-header event-header has-art">${gameArt(artFor("events", event.id), "modal-header-art", { width: 1200, height: 675 })}${uiArt(artFor("events", event.id, ART.icons.tabs.records), "event-icon")}<p class="eyebrow">ÉVÉNEMENT // JOUR ${state.day}</p><h2 id="modal-title">${escapeHtml(event.title)}</h2><p>${escapeHtml(event.body)}</p></header>${sceneDressing(EVENT_DRESSING[event.id])}<div class="event-choices">${event.choices.map((choice, index) => {
      const availability = eventChoiceAvailability(state, event, choice);
      return `<button data-action="event-choice" data-choice="${escapeHtml(choice.id)}" ${disabledAttributes(availability)}><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(choice.label)}</strong><p>${escapeHtml(choice.text)}</p><footer>${resourceCost(choice.costs)}${choice.effects ? `<small>${escapeHtml(summarizeEffects(choice.effects))}</small>` : ""}</footer>${availability.available ? "" : `<em>${escapeHtml(availability.reason)}</em>`}</div></button>`;
    }).join("")}</div>`;
    return modalFrame(content, { size: "medium", closable: false });
  }
  function renderTutorialModal() {
    const index = clamp(state.ui.tutorialIndex || 0, 0, TUTORIAL_STEPS.length - 1);
    const step = TUTORIAL_STEPS[index];
    const content = `<header class="modal-header tutorial-header"><span class="tutorial-count">${index + 1}/${TUTORIAL_STEPS.length}</span><p class="eyebrow">PRISE EN MAIN</p><h2 id="modal-title">${escapeHtml(step.title)}</h2><p>${escapeHtml(step.text)}</p></header><div class="tutorial-visual tutorial-${step.id}">${gameArt(ART.tutorial[step.id], "tutorial-art", { width: 1200, height: 400 })}</div><footer class="modal-footer split"><button class="text-button" data-action="close-tutorial">Ignorer</button><button class="button primary" data-action="next-tutorial">${index >= TUTORIAL_STEPS.length - 1 ? "Commencer" : "Suivant"}</button></footer>`;
    return modalFrame(content, { size: "small", closable: false });
  }
  function closeModal() {
    if (activeModal === "ending-confirm") pendingEndingId = null;
    activeModal = null;
    renderModalLayer();
  }
  function initializeAudio() {
    audio.init().catch(() => {
    });
  }
  async function handleAction(element, event) {
    const action = element.dataset.action;
    initializeAudio();
    audio.click();
    switch (action) {
      case "show-setup":
        pendingAct = 1;
      case "new-protocol":
        if (hasSave()) {
          activeModal = "new-game";
          renderModalLayer();
          break;
        }
        state = null;
        route = "setup";
        activeModal = null;
        render();
        break;
      case "confirm-new-protocol":
        state = null;
        route = "setup";
        activeModal = null;
        transientMissionResult = null;
        render();
        break;
      case "go-title":
        state = null;
        route = "title";
        activeModal = null;
        render();
        break;
      case "continue-game": {
        const loaded = loadState();
        if (!loaded) return toast("Aucune sauvegarde valide trouvée.", "danger");
        state = loaded;
        settingsCache = { ...settingsCache, ...state.settings };
        render();
        audio.success();
        break;
      }
      case "start-game": {
        event.preventDefault();
        const form = document.querySelector("#setup-form");
        if (!form?.reportValidity()) return;
        const operator = document.querySelector("#operator-name")?.value.trim();
        const lab = document.querySelector("#lab-name")?.value.trim();
        const seed = document.querySelector("#game-seed")?.value.trim();
        const difficulty = form.querySelector('[name="difficulty"]:checked')?.value || "standard";
        if (!operator || !lab) return toast("Renseignez l’opérateur et le laboratoire.", "danger");
        state = createGameState({ operatorName: operator, labName: lab, seed: seed || void 0, difficulty, settings: settingsCache, legacy: prologueModifiers(loadCampaign()), act: pendingAct, flags: campaignFlags(loadCampaign()), knowledge: loadCampaign().meta?.nodes || [] });
        pendingAct = 1;
        persist();
        playCinematic(state.act === 6 ? GEN_CINEMATIC : state.act === 5 ? ACT5_CINEMATIC : state.act === 4 ? ACT4_CINEMATIC : state.act === 3 ? ACT3_CINEMATIC : state.act === 2 ? ACT2_CINEMATIC : CINEMATICS.assembly);
        render();
        audio.success();
        break;
      }
      case "open-settings":
        activeModal = "settings";
        renderModalLayer();
        break;
      case "open-help":
        activeModal = "help";
        renderModalLayer();
        break;
      case "close-modal":
        closeModal();
        break;
      case "select-slot":
        state.ui.selectedSlot = element.dataset.slot;
        render();
        break;
      case "select-part": {
        const slotId = element.dataset.slot;
        const partId = element.dataset.part;
        state.selectedParts[slotId] = state.selectedParts[slotId] === partId ? null : partId;
        state.ui.selectedSlot = slotId;
        persist();
        render();
        break;
      }
      case "auto-select": {
        const result = autoSelectBalanced(state);
        persist();
        render();
        toast(`Assemblage équilibré : ${Math.round(result.compatibility)}% de compatibilité.`, "success");
        audio.success();
        break;
      }
      case "refresh-market": {
        const result = refreshMarket(state);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        render();
        toast("Catalogue renouvelé. Les anciens choix ont été libérés.", "info");
        break;
      }
      case "commit-assembly": {
        activeModal = "assembly-confirm";
        renderModalLayer();
        break;
      }
      case "confirm-commit-assembly": {
        const result = commitAssembly(state);
        if (!result.ok) return toast(result.reason, "danger");
        activeModal = null;
        persist();
        render();
        audio.heartbeat();
        break;
      }
      case "surgery-lock": {
        const target = surgeryTarget();
        const center = target.left + target.width / 2;
        const distance = Math.abs(calibrationPosition - center);
        const score = clamp(100 - distance * 2.05 - Math.max(0, distance - target.width / 2) * 1.4);
        const staticMode = Boolean(state.settings.reducedMotion);
        const result = recordSurgeryPass(state, staticMode ? 72 : score, staticMode);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        if (result.score >= 80) {
          audio.success();
          toast(`Verrouillage précis : ${Math.round(result.score)}.`, "success");
        } else if (result.score < 45) {
          audio.warning();
          toast(`Signal instable : ${Math.round(result.score)}.`, "danger");
        }
        render();
        app.querySelector(".nex-trace")?.classList.add("capture");
        break;
      }
      case "surgery-assist": {
        const result = recordSurgeryPass(state, 72, true);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        render();
        app.querySelector(".nex-trace")?.classList.add("capture");
        toast("Assistance appliquée : mesure sécurisée mais plafonnée.", "info");
        break;
      }
      case "finalize-surgery": {
        const name = document.querySelector("#creature-name")?.value.trim();
        const twinName = document.querySelector("#twin-name")?.value.trim();
        const result = finalizeSurgery(state, name || (state.act === 2 ? "Castor" : "Lazarus"), twinName);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        playCinematic(CINEMATICS.awakening);
        audio.heartbeat();
        window.setTimeout(() => audio.success(), 350);
        render();
        break;
      }
      case "switch-tab":
        state.ui.activeTab = element.dataset.tab;
        persist();
        render();
        break;
      case "follow-objective":
        state.ui.activeTab = element.dataset.tab || "habitat";
        if (element.dataset.section) state.ui.recordsSection = element.dataset.section;
        persist();
        render();
        break;
      case "perform-action": {
        const result = performAction(state, element.dataset.id);
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        persist();
        render();
        toast(result.repetition?.reduced ? `${result.action.title} terminé · rendement ${Math.round(result.repetition.multiplier * 100)}% aujourd’hui.` : `${result.action.title} terminé.`, "success");
        if (state.ending) audio.warning();
        break;
      }
      case "sleep-until-morning": {
        const result = sleepUntilMorning(state);
        if (!result.ok) return toast(result.reason, "danger");
        addLog(state, `Cycle nocturne de ${formatDuration(result.hours)} terminé.`, "day");
        persist();
        render();
        break;
      }
      case "select-mission":
        state.ui.selectedMission = element.dataset.mission;
        persist();
        render();
        break;
      case "resolve-mission": {
        const result = resolveMission(state, element.dataset.mission, element.dataset.approach);
        if (!result.ok) return toast(result.reason, "danger");
        transientMissionResult = result;
        persist();
        render();
        result.tier === "failure" ? audio.error() : audio.success();
        break;
      }
      case "close-mission-result":
        transientMissionResult = null;
        render();
        break;
      case "buy-upgrade": {
        const result = buyUpgrade(state, element.dataset.id);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        render();
        toast(`${result.upgrade.title} installé.`, "success");
        audio.success();
        break;
      }
      case "investigate-donor": {
        const result = investigateDonor(state);
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        persist();
        render();
        toast(`Donneur identifié : ${result.fragment.title}.`, "success");
        break;
      }
      case "identity-stance": {
        const result = chooseIdentityStance(state, element.dataset.stance);
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        persist();
        render();
        toast(`Identité : ${result.stance.title}.`, "success");
        audio.success();
        break;
      }
      case "start-act":
        pendingAct = [2, 3, 4, 5, 6].includes(Number(element.dataset.act)) ? Number(element.dataset.act) : 1;
        route = "setup";
        render();
        break;
      case "show-campaign":
        campaignCache = loadCampaign();
        route = "campaign";
        render();
        break;
      case "start-prologue":
        activePrologue = { step: 0, choices: [], lastText: "" };
        playCinematic(PROLOGUE.cinematic, { force: true });
        render();
        break;
      case "prologue-choice": {
        if (!activePrologue) return;
        const data = PROLOGUE.steps[activePrologue.step];
        const choice = data?.choices.find((c) => c.id === element.dataset.choice);
        if (!choice) return;
        activePrologue.choices.push({ step: data.id, choice: choice.id });
        activePrologue.lastText = choice.text;
        activePrologue.step += 1;
        audio.click();
        render();
        break;
      }
      case "prologue-outcome": {
        if (!activePrologue) return;
        const outcome = PROLOGUE.outcomes.find((o) => o.id === element.dataset.outcome);
        if (!outcome) return;
        campaignCache.prologue = { done: true, choices: activePrologue.choices, outcome: outcome.id };
        saveCampaign(campaignCache);
        activePrologue = null;
        const explicit2 = explicitEnabled(state || settingsCache);
        playCinematic({ id: "prologue-end", title: "Prologue — Fin", shots: [{ art: ["core", "setup"], kicker: "PROLOGUE // FIN", lines: [explicit2 && outcome.explicit ? outcome.explicit : outcome.text, "Héritage de campagne : " + summarizeEffects(outcome.modifiers) + "."], sfx: "success" }] }, { force: true });
        render();
        break;
      }
      case "touch": {
        const result = touchBody(state, touchSlot, element.dataset.mode);
        if (!result.ok) return toast(result.reason, "danger");
        lastTouch = result.reaction + (result.memory ? " " + result.memory : "") + " " + (explicitEnabled(state) && result.mode.explicit ? result.mode.explicit : result.mode.text);
        persist();
        render();
        break;
      }
      case "crisis-start": {
        const a = crisisAvailability(state);
        if (!a.available) return toast(a.reason, "danger");
        activeCrisis = { sequence: crisisSequence(state), index: 0, hits: 0 };
        scheduleCrisis();
        render();
        break;
      }
      case "crisis-key":
        crisisInput(element.dataset.key);
        break;
      case "graft": {
        if (!window.confirm("Greffe secondaire : opération de 6 heures, irréversible. Continuer ?")) return;
        const result = graftModule(state, graftSlot, element.dataset.id);
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        persist();
        render();
        toast(result.rejected ? "Rejet partiel : complications en hausse." : "Greffe réussie.", result.rejected ? "danger" : "success");
        break;
      }
      case "excursion-start": {
        const result = startExcursion(state, element.dataset.id);
        if (!result.ok) return toast(result.reason, "danger");
        excursionText = "";
        excursionLines = [];
        persist();
        render();
        break;
      }
      case "excursion-choice": {
        const result = chooseExcursion(state, element.dataset.choice);
        if (!result.ok) return toast(result.reason, "danger");
        excursionText = "";
        excursionLines = result.text ? [result.text] : [];
        persist();
        render();
        break;
      }
      case "excursion-play": {
        excursionPlay(element.dataset.op, element.dataset.arg);
        break;
      }
      case "excursion-abandon": {
        const result = abandonExcursion(state);
        if (!result.ok) return toast(result.reason, "danger");
        excursionText = "";
        persist();
        render();
        break;
      }
      case "knowledge-buy": {
        const c = loadCampaign();
        const result = buyKnowledge(c, element.dataset.id);
        if (!result.ok) return toast(result.reason, "danger");
        saveCampaign(c);
        campaignCache = c;
        render();
        toast("Savoir acquis : " + result.node.title + ".", "success");
        break;
      }
      case "gen-switch": {
        const result = setActiveMember(state, element.dataset.id);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        render();
        toast("Vous vous occupez maintenant de " + result.creature.name + ".", "info");
        break;
      }
      case "gen-add": {
        const result = addMember(state, document.querySelector("#gen-name")?.value);
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        persist();
        render();
        audio.heartbeat();
        toast(result.creature.name + " rejoint la communauté.", "success");
        break;
      }
      case "gen-build": {
        const result = buildRoom(state, element.dataset.id);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        render();
        toast(result.room.title + " construite.", "success");
        break;
      }
      case "gen-repair": {
        const result = repairMember(state, element.dataset.id);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        render();
        toast("Prothèse posée sur " + result.member.name + ".", "success");
        break;
      }
      case "gen-end": {
        if (!window.confirm("Clore la lignée ? La partie Générations se terminera et sera consignée dans la campagne.")) return;
        const result = endLineage(state);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        playCinematic(endingCinematic(state.ending.id, state.ending.title, explicitText(state, "endings", state.ending.id, state.ending.text)));
        render();
        break;
      }
      case "caisson-tape": {
        const result = listenTape(state);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        render();
        toast(result.tape.title, "info");
        break;
      }
      case "caisson-negotiate": {
        const result = negotiate(state, element.dataset.id);
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        persist();
        render();
        toast(result.faction.name + " — " + result.faction.offer + ".", "success");
        break;
      }
      case "farm-source": {
        const src = SOURCES.find((s) => s.id === element.dataset.id);
        if (src?.murder && !window.confirm(src.title + " — " + src.description + "\n\nCe choix est irréversible et lourd de conséquences. Continuer ?")) return;
        const result = visitSource(state, element.dataset.id, { withSubject: farmWithSubject });
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        if (result.success) audio.success();
        else audio.warning();
        persist();
        render();
        toast(result.source.title + (result.success ? " : retour sans encombre." : " : ça a mal tourné."), result.success ? "success" : "danger");
        break;
      }
      case "farm-wood": {
        const result = chopWood(state, farmWithSubject);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        render();
        toast("Bois coupé.", "success");
        break;
      }
      case "surface-room":
        surfaceOptions.room = element.dataset.room;
        render();
        break;
      case "surface-go": {
        const result = surfaceVisit(state, surfaceOptions.room, surfaceOptions);
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        if (result.detected) audio.warning();
        else audio.success();
        persist();
        render();
        toast(result.room.label + (result.detected ? " : repéré." : " : passage discret.") + (Object.keys(result.rewards).length ? " " + summarizeRewards(result.rewards) + "." : ""), result.detected ? "danger" : "success");
        break;
      }
      case "switch-twin": {
        const result = switchTwin(state);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        render();
        toast("Vous vous occupez maintenant de " + result.creature.name + ".", "info");
        break;
      }
      case "twin-action": {
        const result = performTwinAction(state, element.dataset.id);
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        persist();
        render();
        toast(result.action.title + " terminé.", "success");
        break;
      }
      case "toggle-fullscreen":
        toggleFullscreen();
        break;
      case "cinematic-next":
        advanceCinematic(false);
        break;
      case "cinematic-skip":
        advanceCinematic(true);
        break;
      case "replay-intro":
        playCinematic(CINEMATICS.intro, { force: true });
        render();
        break;
      case "start-dialogue": {
        const result = beginDialogue(state, element.dataset.topic);
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        activeDialogue = { topicId: result.topic.id, nodeId: result.nodeId, closeText: "" };
        persist();
        render();
        break;
      }
      case "dialogue-reply": {
        if (!activeDialogue) return;
        const result = dialogueReply(state, activeDialogue.topicId, activeDialogue.nodeId, element.dataset.reply);
        if (!result.ok) {
          audio.error();
          return toast(result.reason, "danger");
        }
        if (result.nextNode) activeDialogue.nodeId = result.nextNode;
        else activeDialogue.closeText = result.close || "Le silence retombe.";
        persist();
        render();
        break;
      }
      case "dialogue-end":
        activeDialogue = null;
        render();
        break;
      case "records-section":
        state.ui.recordsSection = element.dataset.section;
        persist();
        render();
        break;
      case "quick-save":
        if (persist()) {
          toast("Dossier sauvegardé localement.", "success");
          audio.success();
        }
        break;
      case "save-go-title":
        persist();
        state = null;
        route = "title";
        activeModal = null;
        render();
        toast("Dossier sauvegardé. Retour au titre.", "success");
        break;
      case "export-save":
        if (!state) return;
        exportSave();
        break;
      case "import-save":
        saveFileInput.click();
        break;
      case "confirm-delete-save":
        activeModal = "delete";
        renderModalLayer();
        break;
      case "delete-save":
        if (!deleteSave()) return toast("La sauvegarde locale n’a pas pu être effacée sur cet appareil.", "danger");
        state = null;
        route = "title";
        activeModal = null;
        render();
        toast("Sauvegarde locale effacée.", "info");
        break;
      case "event-choice": {
        const result = resolveEventChoice(state, element.dataset.choice);
        if (!result.ok) return toast(result.reason, "danger");
        persist();
        render();
        toast(result.choice.label, "info");
        break;
      }
      case "next-tutorial":
        if (state.ui.tutorialIndex >= TUTORIAL_STEPS.length - 1) state.ui.tutorialOpen = false;
        else state.ui.tutorialIndex += 1;
        persist();
        renderModalLayer();
        break;
      case "close-tutorial":
        state.ui.tutorialOpen = false;
        persist();
        renderModalLayer();
        break;
      case "choose-ending": {
        pendingEndingId = element.dataset.ending;
        activeModal = "ending-confirm";
        renderModalLayer();
        break;
      }
      case "confirm-ending": {
        const result = chooseCampaignEnding(state, element.dataset.ending || pendingEndingId);
        if (!result.ok) return toast(result.reason, "danger");
        pendingEndingId = null;
        activeModal = null;
        persist();
        if (state.ending) playCinematic(endingCinematic(state.ending.id, state.ending.title, explicitText(state, "endings", state.ending.id, state.ending.text)));
        render();
        audio.heartbeat();
        break;
      }
      default:
        break;
    }
  }
  function exportSave() {
    try {
      const blob = new Blob([serializeState(state)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const safeName = (state.creature?.name || "dossier").replace(/[^a-z0-9_-]/gi, "-").toLowerCase();
      link.href = url;
      link.download = `lazarus-${safeName}-jour-${state.day}.json`;
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      toast("Dossier JSON exporté.", "success");
    } catch {
      toast("L’export a échoué sur cet appareil.", "danger");
    }
  }
  app.addEventListener("click", (event) => {
    const slotNode = event.target.closest("[data-slot]:not([data-action])");
    if (slotNode && state?.phase === "assembly") {
      state.ui.selectedSlot = slotNode.dataset.slot;
      render();
      return;
    }
    const element = event.target.closest("[data-action]");
    if (!element || element.disabled) return;
    if (element.getAttribute("aria-disabled") === "true") {
      toast(element.dataset.disabledReason || "Cette action est indisponible.", "info");
      return;
    }
    handleAction(element, event).catch((error) => {
      console.error(error);
      toast("Une erreur inattendue a interrompu cette action.", "danger");
    });
  });
  app.addEventListener("submit", (event) => {
    if (event.target.matches("#setup-form")) {
      event.preventDefault();
      const button = event.target.querySelector('[data-action="start-game"]');
      if (button) handleAction(button, event);
    }
  });
  modalRoot.addEventListener("click", (event) => {
    if (event.target.matches("[data-modal-backdrop]") && activeModal && !["delete", "new-game"].includes(activeModal)) {
      closeModal();
      return;
    }
    const element = event.target.closest("[data-action]");
    if (!element || element.disabled) return;
    if (element.getAttribute("aria-disabled") === "true") {
      toast(element.dataset.disabledReason || "Cette action est indisponible.", "info");
      return;
    }
    handleAction(element, event).catch((error) => {
      console.error(error);
      toast("Impossible d’appliquer ce choix.", "danger");
    });
  });
  app.addEventListener("change", (event) => {
    const touchSel = event.target.closest("[data-touch-slot]");
    if (touchSel) {
      touchSlot = touchSel.value;
      render();
      return;
    }
    const graftSel = event.target.closest("[data-graft-slot]");
    if (graftSel) {
      graftSlot = graftSel.value;
      render();
      return;
    }
    const roleSelect = event.target.closest("[data-role]");
    if (roleSelect && state?.community) {
      setRole(state, roleSelect.dataset.role, roleSelect.value);
      persist();
      render();
      return;
    }
    const farmToggle = event.target.closest("[data-farm]");
    if (farmToggle) {
      farmWithSubject = farmToggle.checked;
      render();
      return;
    }
    const control = event.target.closest("[data-surface]");
    if (!control) return;
    if (control.dataset.surface === "disguise") surfaceOptions.disguise = control.value;
    if (control.dataset.surface === "subjectOutfit" && Object.hasOwn(SURFACE_OUTFITS, control.value)) {
      state.ui.subjectOutfit = control.value;
      persist();
    }
    if (control.dataset.surface === "withSubject") surfaceOptions.withSubject = control.checked;
    render();
  });
  modalRoot.addEventListener("change", (event) => {
    const select = event.target.closest("[data-locale]");
    if (!select) return;
    writeLocale(select.value);
    if (state) persist();
    location.reload();
  });
  modalRoot.addEventListener("input", (event) => {
    const input = event.target.closest("[data-setting]");
    if (!input) return;
    const key3 = input.dataset.setting;
    const target = state?.settings || settingsCache;
    const value = input.type === "checkbox" ? input.checked : Number(input.value);
    if (key3 === "explicit" && value && !window.confirm(`Mode Explicite — ${EXPLICIT_WARNING}

Confirmez-vous avoir 18 ans ou plus et vouloir l’activer ?`)) {
      input.checked = false;
      return;
    }
    target[key3] = value;
    settingsCache = { ...settingsCache, [key3]: value };
    if (key3 === "volume") {
      const output = modalRoot.querySelector("[data-volume-output]");
      if (output) output.textContent = `${Math.round(value * 100)}%`;
    }
    saveSettings(settingsCache);
    if (state) persist();
    applySettings();
  });
  saveFileInput.addEventListener("change", async () => {
    const file = saveFileInput.files?.[0];
    saveFileInput.value = "";
    if (!file) return;
    try {
      if (file.size > 15e5) throw new RangeError("Fichier trop volumineux.");
      const imported = deserializeState(await file.text());
      const previousState = state;
      const previousSettings = settingsCache;
      state = imported;
      settingsCache = { ...settingsCache, ...state.settings };
      activeModal = null;
      transientMissionResult = null;
      try {
        render();
        if (!persist()) throw new Error("Stockage local indisponible.");
      } catch (error) {
        state = previousState;
        settingsCache = previousSettings;
        render();
        throw error;
      }
      toast("Dossier importé avec succès.", "success");
      audio.success();
    } catch {
      toast("Import refusé : le fichier est invalide, incomplet ou trop volumineux.", "danger");
      audio.error();
    }
  });
  function modalFocusableElements() {
    return [...modalRoot.querySelectorAll('button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')].filter((element) => !element.hasAttribute("hidden") && element.getAttribute("aria-hidden") !== "true");
  }
  var EXCURSION_KEYS = { ArrowUp: ["move", "up"], ArrowDown: ["move", "down"], ArrowLeft: ["move", "left"], ArrowRight: ["move", "right"], z: ["move", "up"], w: ["move", "up"], s: ["move", "down"], q: ["move", "left"], a: ["move", "left"], d: ["move", "right"], " ": ["wait"], c: ["sneak"], e: ["interact"] };
  function excursionKey(event) {
    const active = state?.excursions?.active;
    if (!active || active.node || activeCinematic || activeCrisis || event.ctrlKey || event.metaKey || event.altKey) return false;
    const k = EXCURSION_KEYS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
    if (!k) return false;
    if (event.key === " " && event.target instanceof HTMLButtonElement) return false;
    event.preventDefault();
    if (k[0] === "interact") {
      const run = active.run;
      const ex = EXCURSIONS.find((e) => e.id === active.id);
      const sp = specialAt(ex, run, run.x, run.y);
      if (sp === "haggle") return excursionPlay("haggle-open"), true;
      if (sp === "gesture") return excursionPlay("gesture-open"), true;
      excursionPlay("search");
      return true;
    }
    excursionPlay(k[0], k[1]);
    return true;
  }
  document.addEventListener("keydown", (event) => {
    if (activeCrisis && CRISIS_RULES.keys.includes(event.key)) {
      event.preventDefault();
      crisisInput(event.key);
      return;
    }
    if (excursionKey(event)) return;
    if (activeCinematic) {
      if (event.key === "Escape") {
        event.preventDefault();
        advanceCinematic(true);
        return;
      }
      if ([" ", "ArrowRight"].includes(event.key) || event.key === "Enter" && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault();
        advanceCinematic(false);
        return;
      }
    }
    const dialog = modalRoot.querySelector('[role="dialog"]');
    if (dialog) {
      if (event.key === "Escape" && activeModal) {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key === "Tab") {
        const focusable = modalFocusableElements();
        if (!focusable.length) {
          event.preventDefault();
          dialog.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }
    const editing = event.target instanceof HTMLElement && event.target.matches('input, textarea, select, [contenteditable="true"]');
    if (!editing && state?.phase === "surgery" && !state.surgery.complete) {
      if (event.code === "Space") {
        event.preventDefault();
        document.querySelector('[data-action="surgery-lock"]')?.click();
        return;
      }
      if (event.key.toLowerCase() === "a") {
        event.preventDefault();
        document.querySelector('[data-action="surgery-assist"]')?.click();
        return;
      }
    }
    if (state?.phase !== "raising" || state.pendingEvent || editing) return;
    const focusedTab = event.target instanceof HTMLElement ? event.target.closest('[role="tab"]') : null;
    if (focusedTab && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const currentIndex = TABS.findIndex((item) => item.id === focusedTab.dataset.tab);
      const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? TABS.length - 1 : (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
      state.ui.activeTab = TABS[nextIndex].id;
      persist();
      render();
      requestAnimationFrame(() => document.querySelector(`[data-tab="${TABS[nextIndex].id}"]`)?.focus());
      return;
    }
    const tab = TABS.find((item) => item.shortcut === event.key);
    if (tab) {
      state.ui.activeTab = tab.id;
      persist();
      render();
      requestAnimationFrame(() => document.querySelector(`[data-tab="${tab.id}"]`)?.focus());
    }
  });
  window.addEventListener("beforeunload", () => persist());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      persist();
      audio.suspend().catch(() => {
      });
    } else {
      audio.resume().catch(() => {
      });
    }
  });
  window.addEventListener("offline", () => toast("Mode hors ligne actif · la campagne reste jouable.", "info"));
  window.addEventListener("online", () => toast("Connexion rétablie.", "success"));
  if ("serviceWorker" in navigator && ["http:", "https:"].includes(location.protocol)) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {
    }));
  }
  initGamepad({
    onTab(direction) {
      if (state?.phase !== "raising" || activeCinematic || activeDialogue || activeModal || state.pendingEvent) return;
      const index = TABS.findIndex((item) => item.id === state.ui.activeTab);
      state.ui.activeTab = TABS[(index + direction + TABS.length) % TABS.length].id;
      persist();
      render();
    },
    onSettings() {
      if (!activeCinematic) {
        activeModal = "settings";
        render();
      }
    },
    onFullscreen: toggleFullscreen
  });
  document.addEventListener("keydown", (event) => {
    const editing = event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement;
    if (!editing && (event.key === "f" || event.key === "F") && !event.ctrlKey && !event.metaKey && !event.altKey) toggleFullscreen();
  });
  try {
    if (!state && cinematicsEnabled() && !localStorage.getItem(INTRO_SEEN_KEY)) playCinematic(CINEMATICS.intro);
  } catch {
  }
  render();
})();
