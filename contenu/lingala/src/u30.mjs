// Niveau 4, unité 30 : L'argent du ménage (contrat §13).
// Feuilleton : à Masina (Kinshasa), Papa Didier touche son salaire ; Mama Bibiche, qui tient un petit commerce au marché,
// fait le budget du mois avec sa fille Gracia, 15 ans ; Noko Fabrice rend l'argent prêté ; à la fin du mois, on fait les comptes.
// Le corpus parle peu d'argent : mobola, bozwi, banki, mombongo, eteni et kobomba mbongo y sont attestés ; les mots de Kinshasa
// (kobimisa mbongo, likelemba, manaka, mozwi) portent aVerifier.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-causatif',
    titre: "Prêter, c'est faire emprunter : la finale -isa",
    resume: "La finale -isa fait faire l'action à quelqu'un d'autre : kodefa, emprunter → kodefisa, prêter ; kobima, sortir → kobimisa, faire sortir, dépenser.",
    blocs: [
      tx("Tu connais déjà beaucoup de ces verbes sans le savoir. Kodefa, c'est emprunter ; kodefisa, c'est faire emprunter quelqu'un, donc lui prêter. Kozonga, revenir ; kozongisa, faire revenir, donc rendre. Il suffit de remplacer le -a final par -isa : le sujet ne fait plus l'action lui-même, il la fait faire, ou il la provoque chez quelqu'un."),
      tab(['Verbe', 'Avec -isa', 'Sens'], [
        ['kodefa', 'kodefisa', 'emprunter → prêter'],
        ['kozonga', 'kozongisa', 'revenir → rendre'],
        ['kobima', 'kobimisa', 'sortir → faire sortir, dépenser'],
        ['kosila', 'kosilisa', 'être fini → finir, épuiser'],
        ['koyeba', 'koyebisa', 'savoir → faire savoir, dire'],
        ['komela', 'komelisa', 'boire → faire boire'],
        ['koseka', 'kosekisa', 'rire → faire rire'],
        ['kobanga', 'kobangisa', 'avoir peur → faire peur'],
      ]),
      tx("Le verbe en -isa se conjugue comme les autres : adefisi, il a prêté ; akozongisa, il rendra ; yebisa ngai, dis-moi. La personne à qui on fait faire l'action vient juste après le verbe, puis la chose : « Tata adefisi noko mbongo », papa a prêté de l'argent à l'oncle ; « melisa leki na yo mai », fais boire de l'eau à ton petit frère."),
      tx("Un seul verbe très courant n'obéit pas : kolya, manger, donne koleisa, nourrir. « Mama aleisi bana », maman a nourri les enfants."),
      exs(
        ['Tata adefisi noko mbongo.', "Papa a prêté de l'argent à l'oncle."],
        ['Noko akozongisa mbongo yango.', "L'oncle rendra cet argent."],
        ['Yebisa ngai ntalo na yango.', 'Dis-moi combien ça coûte.'],
        ['Ozali kobimisa mbongo mingi koleka.', "Tu dépenses trop d'argent."],
      ),
      ast("Pour ne pas confondre kodefa et kodefisa : celui qui tend la main pour recevoir l'argent adefi ; celui qui ouvre son porte-monnaie adefisi. Le verbe le plus long est celui de la personne qui donne."),
    ],
  },
];

export const images = {};

export const propres = ['Didier', 'Bibiche', 'Gracia', 'Fabrice'];

export default {
  id: 'u30',
  titre: "L'argent du ménage",
  objectif: "Parler du salaire, des dépenses et des économies, faire un budget, prêter, emprunter et rendre.",
  grammaire: ['g-causatif'],
  culture: {
    titre: 'La tontine et la fin du mois',
    texte: "À Kinshasa, l'argent du ménage arrive rarement d'un seul endroit : le salaire de l'un, le petit commerce de l'autre au marché ou devant la parcelle, un neveu qui envoie quelque chose de Lubumbashi. Les prix se disent en francs congolais, mais les gros montants, le loyer ou une moto, souvent en dollars. Et quand le salaire tarde, on parle de la « fin du mois » qui dure, et chacun « bat la pierre », kobeta libanga, pour s'en sortir.\n\nPour économiser, beaucoup de mamans comptent plus sur le likelemba que sur la banque. Le principe est simple : un groupe de voisines, de collègues ou de commerçantes verse chaque semaine ou chaque mois la même somme, et à tour de rôle l'une d'elles ramasse tout. C'est avec le likelemba qu'on paie la rentrée scolaire, un frigo, la dot d'un fils. La confiance y est essentielle : celle qui a touché sa part et cesse de payer, tout le quartier le saura. Aujourd'hui, l'argent passe aussi par le téléphone, avec le mobile money, jusque dans les petits villages.",
  },
  lecons: [
    {
      id: 'u30-l1', titre: 'Le salaire du mois', type: 'vocabulaire',
      nouveaux: [
        L('kobimisa', 'kobimisa', 'dépenser', 'verbe', { autresFr: ['faire sortir', 'sortir (quelque chose)'], ex: ['Tobimisi mbongo mingi.', "Nous avons dépensé beaucoup d'argent."], note: "De kobima, sortir : « kobimisa mbongo », faire sortir l'argent, le dépenser. On dit aussi « kobimisa mpisoli », verser des larmes.", aVerifier: true }),
        L('mobola', 'mobola', 'pauvre', 'nom', { autresFr: ['un pauvre'], pluriel: 'babola', classe: '1/2 (mo-/ba-)' }),
        L('mozwi', 'mozwi', 'riche', 'nom', { autresFr: ['un riche'], pluriel: 'bazwi', classe: '1/2 (mo-/ba-)', note: "Celui qui a beaucoup obtenu : de kozwa, recevoir, obtenir.", aVerifier: true }),
        L('bozwi', 'bozwi', 'richesse', 'nom', { autresFr: ['les moyens', 'la fortune'], classe: '14 (bo-)' }),
        L('banki', 'banki', 'banque', 'nom', { ex: ['Abombaka mbongo na banki.', "Elle garde son argent à la banque."] }),
        L('likelemba', 'likelemba', 'tontine', 'nom', { pluriel: 'makelemba', classe: '5/6 (li-/ma-)', note: "Le groupe qui cotise chaque mois la même somme ; chacun ramasse tout à son tour. « Kozwa likelemba » : toucher sa part.", aVerifier: true }),
      ],
      phrases: [
        P('Tata azwi lifuta na ye lelo.', "Papa a touché son salaire aujourd'hui."),
        P('Tobimisi mbongo mingi sanza oyo.', "Nous avons dépensé beaucoup d'argent ce mois-ci."),
        P('Tozali bazwi te, tozali mpe babola te.', 'Nous ne sommes pas riches, ni pauvres non plus.'),
        P('Mama abombaka mbongo na banki.', "Maman garde de l'argent à la banque."),
        P('Bozwi ya solo ezali libota.', "La vraie richesse, c'est la famille."),
        P('Mama azali na likelemba na bamama ya kartie.', "Maman fait une tontine avec les mamans du quartier."),
        P('Lelo, mama akozwa likelemba.', "Aujourd'hui, maman touche la tontine."),
        P('Kobimisa mbongo nyonso te!', "Ne dépense pas tout l'argent !"),
        P('Mozwi asalisaki mobola.', 'Le riche a aidé le pauvre.'),
        P('Tofuti ndako mpe kelasi.', "Nous avons payé le loyer et l'école."),
      ],
      exercices: [],
    },
    {
      id: 'u30-l2', titre: 'Faire le budget', type: 'vocabulaire',
      nouveaux: [
        L('manaka', 'manaka', 'plan', 'nom', { autresFr: ['programme', 'budget'], note: "« Kosala manaka » : faire des plans, prévoir. « Manaka ya mbongo » : le budget.", aVerifier: true }),
        L('eteni', 'eteni', 'part', 'nom', { autresFr: ['partie', 'morceau'], pluriel: 'biteni', classe: '7/8 (e-/bi-)' }),
        L('mombongo', 'mombongo', 'commerce', 'nom', { autresFr: ['affaires'], note: "« Kosala mombongo » : faire du commerce." }),
        L('mpamba', 'mpamba', 'pour rien', 'adverbe', { autresFr: ['en vain', 'sans valeur'], ex: ['Kobebisa mbongo mpamba te.', "Ne gaspille pas l'argent pour rien."] }),
      ],
      phrases: [
        P('Tosala manaka ya mbongo ya sanza.', 'Faisons le budget du mois.'),
        P('Eteni moko mpo na bilei.', 'Une part pour la nourriture.'),
        P('Eteni mosusu mpo na kelasi ya bana.', "Une autre part pour l'école des enfants."),
        P('Tokotia mwa mbongo pembeni.', "Nous allons mettre un peu d'argent de côté."),
        P('Mama asalaka mombongo na zando.', 'Maman fait du commerce au marché.'),
        P('Kobebisa mbongo mpamba te.', "Ne gaspille pas l'argent pour rien."),
        P('Mombongo na ye ezali kokola.', 'Son commerce grandit.'),
        P('Tata alingi kosomba telefone na nyongo.', 'Papa veut acheter un téléphone à crédit.', { aVerifier: true }),
        P('Ndambo ya lifuta ekokende na ndako.', 'La moitié du salaire ira au loyer.'),
        P('Manaka oyo ezali malamu.', 'Ce budget est bien.'),
      ],
      exercices: [],
    },
    {
      id: 'u30-l3', titre: 'Prêter et rendre', type: 'grammaire', fiche: 'g-causatif',
      nouveaux: [
        L('koyebisa', 'koyebisa', 'dire', 'verbe', { autresFr: ['informer', 'faire savoir', 'annoncer'], ex: ['Yebisa ngai.', 'Dis-moi.'], note: "De koyeba, savoir : faire savoir." }),
        L('koleisa', 'koleisa', 'nourrir', 'verbe', { autresFr: ['faire manger'], ex: ['Mama aleisi bana.', 'Maman a nourri les enfants.'], note: "La forme en -isa de kolya, manger, qui ne suit pas la règle." }),
        L('komelisa', 'komelisa', 'faire boire', 'verbe', { autresFr: ['donner à boire'], ex: ['Melisa ye mai.', 'Donne-lui à boire.'], aVerifier: true }),
      ],
      phrases: [
        P('Tata adefisi noko mbongo.', "Papa a prêté de l'argent à l'oncle."),
        P('Noko akozongisa mbongo yango lobi.', "L'oncle rendra cet argent demain."),
        P('Yebisa ngai ntalo na yango.', 'Dis-moi combien ça coûte.'),
        P('Mama aleisi bana liboso.', "Maman a d'abord nourri les enfants."),
        P('Melisa leki na yo mai.', 'Donne de l’eau à boire à ton petit frère.'),
        P('Tosilisi mbongo ya sanza.', "Nous avons épuisé l'argent du mois."),
        P('Ozali kobimisa mbongo mingi koleka.', "Tu dépenses trop d'argent."),
        P('Koyebisa tata te!', 'Ne le dis pas à papa !'),
      ],
      exercices: [
        C('Kodefa veut dire « emprunter ». Comment dit-on « prêter » ?', ['kodefisa', 'kodefama', 'kodefana'], 0, "-isa fait faire : kodefisa, c'est faire emprunter, donc prêter."),
        T('Mama ___ bana liboso.', "Maman a d'abord nourri les enfants.", ['aleisi', 'alei', 'amelisi'], 0, "Kolya, manger ; koleisa, faire manger, nourrir. Alei voudrait dire « elle a mangé »."),
        T('___ ngai ntalo na yango.', 'Dis-moi combien ça coûte.', ['Yebisa', 'Yeba', 'Yebana'], 0, "Koyeba, savoir ; koyebisa, faire savoir, dire."),
        C('Kobima veut dire « sortir ». Que veut dire « kobimisa mbongo » ?', ["Dépenser de l'argent", "Gagner de l'argent", "Compter l'argent"], 0, "Faire sortir l'argent de la poche : le dépenser."),
        T('Noko ___ mbongo yango lobi.', "L'oncle rendra cet argent demain.", ['akozongisa', 'akozonga', 'azongi'], 0, "Kozonga, revenir ; kozongisa, faire revenir, rendre. Akozonga voudrait dire « il reviendra »."),
        C('« Ozali kosekisa ngai » veut dire :', ['Tu me fais rire', 'Tu ris de moi', 'Tu ris avec moi'], 0, "Koseka, rire ; kosekisa, faire rire."),
        C('Quelle finale fait « faire faire » une action ?', ['-isa', '-ana', '-ama'], 0, "-isa fait faire ; -ana, l'un l'autre (unité 26) ; -ama, le passif (unité 25)."),
      ],
    },
    {
      id: 'u30-l4', titre: 'La fin du mois', type: 'dialogue',
      nouveaux: [
        L('kosuka', 'kosuka', 'se terminer', 'verbe', { autresFr: ['prendre fin', "s'arrêter"], ex: ['Sanza ekosuka lobi.', 'Le mois se termine demain.'], note: "Proche de kosila (unité 27) ; kosuka se dit surtout d'un temps, d'une route, d'une histoire qui arrive à son bout." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Le 29 au soir, dans le salon, à Masina. Gracia et sa mère vident sur la table l'enveloppe du mois et comptent ce qui reste.",
        personnes: { A: 'Gracia', B: 'Mama Bibiche' },
        repliques: [
          R('A', 'Mama, sanza ekosuka lobi.', 'Maman, le mois se termine demain.'),
          R('B', 'Ee. Totala mbongo oyo etikali.', "Oui. Regardons l'argent qui reste."),
          R('A', 'Totikali na nkoto zomi.', 'Il nous reste dix mille francs.'),
          R('B', 'Malamu! Manaka na biso esalaki malamu.', 'Bien ! Notre budget a bien marché.'),
          R('A', 'Tata asombaki telefone na nyongo te?', "Papa n'a pas acheté le téléphone à crédit ?"),
          R('B', 'Te. Alingaki, kasi aboyaki nyongo.', 'Non. Il en avait envie, mais il a refusé la dette.'),
          R('A', 'Bongo mbongo oyo etikali, tokosala nini?', "Alors l'argent qui reste, on en fait quoi ?"),
          R('B', 'Tokotia yango na likelemba.', 'On le met dans la tontine.'),
          R('A', 'Mpe ngai, nakoki kozwa ndambo mpo na kaye?', 'Et moi, je peux en prendre un peu pour des cahiers ?'),
          R('B', 'Ee, kasi kobimisa yango mpamba te!', 'Oui, mais ne le dépense pas pour rien !'),
        ],
      },
      exercices: [
        C("Combien d'argent reste-t-il ?", ['Dix mille francs', 'Mille francs', 'Rien du tout'], 0, "« Totikali na nkoto zomi »."),
        C('Papa a-t-il acheté le téléphone à crédit ?', ['Non, il a refusé la dette', 'Oui, la semaine dernière', 'Oui, avec la tontine'], 0, "« Alingaki, kasi aboyaki nyongo »."),
        C("Que vont-elles faire de l'argent qui reste ?", ['Le mettre dans la tontine', 'Acheter une télévision', 'Le prêter au voisin'], 0, "« Tokotia yango na likelemba »."),
        C('Que demande Gracia pour elle ?', ['Un peu d’argent pour des cahiers', 'Une robe neuve', 'Un téléphone'], 0, "« Nakoki kozwa ndambo mpo na kaye ? »"),
      ],
    },
  ],
};
