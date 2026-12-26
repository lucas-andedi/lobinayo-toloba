// Niveau 4, unité 31 : Prendre soin de soi (contrat §13).
// Mots relevés dans le corpus de textes traduits (édition « Swahili (Congo) ») :
// usingizi, nguvu, uzito, kunenepa, mazoezo (mazoezi), kulinda, kinywaji,
// pombe, kulewa, kunawa, kuepuka, moshi, kuliko, kupita kiasi, kuaca.
// Sans exemple sûr dans le corpus (aVerifier) : mapema, kuvuta, sigara,
// sabuni, bora.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u31',
  titre: 'Prendre soin de soi',
  objectif: "Parler du sommeil, de la fatigue, du sport et de ce qu'on mange et boit, dire non à l'alcool et au tabac, se laver les mains, et comparer (plus que, mieux que).",
  grammaire: ['g-kuliko'],
  nomsPropres: 'kisangani asumani salama hamadi tshopo lubunga',
  culture: {
    titre: 'Kunawa mikono',
    texte: "Avant le repas, dans beaucoup de familles de l'Est, l'enfant le plus jeune fait le tour des grands avec une cuvette et une bouilloire d'eau : chacun tend les mains, on verse, on rince, et seulement après on attaque l'ugali. Se laver les mains se dit kunawa mikono, un verbe à part, qui ne sert que pour les mains et le visage ; kuosha, c'est laver le linge ou la vaisselle, et kuoga, se laver tout le corps.\n\nÀ Kisangani, au bord du fleuve, le soir, on voit aussi beaucoup de jeunes courir le long de la corniche ou jouer au football jusqu'à la nuit tombée. Le sport se dit kufanya mazoezo, « faire des exercices », le même mot que les exercices de la classe. Et quand quelqu'un exagère, avec la bière, le sucre ou les écrans, on dit qu'il le fait « kupita kiasi », au-delà de la mesure.",
  },
  fiche: {
    id: 'g-kuliko',
    titre: 'Plus que, mieux que : kuliko, zaidi ya et bora',
    resume: "Pour comparer, mets kuliko (que) après l'adjectif : maji ni mazuri kuliko pombe, l'eau est meilleure que l'alcool. Zaidi ya : plus de. Ni bora… : il vaut mieux…",
    blocs: [
      tx("Le kiswahili n'a pas de mot pour « plus » devant l'adjectif. Il dit simplement la qualité, puis kuliko, « que » : Asumani ni mrefu kuliko Salama, mot à mot « Asumani est grand par rapport à Salama », donc plus grand qu'elle. L'adjectif s'accorde comme d'habitude avec le premier nom : maji ni mazuri kuliko pombe (maji, famille ma-)."),
      tab(['Pour dire…', 'Kiswahili', 'Exemple'], [
        ['plus … que', '… kuliko …', 'Asumani ni mrefu kuliko Salama.'],
        ['le plus … de tous', '… kuliko wote', 'Asumani ni mrefu kuliko wote.'],
        ['plus de …', 'zaidi ya …', 'Lala zaidi ya saa munane.'],
        ['il vaut mieux …', 'ni bora …', 'Ni bora kulala mapema.'],
        ['trop, à l\'excès', 'kupita kiasi', 'Usinywe pombe kupita kiasi.'],
      ]),
      tx("Avec un verbe, kuliko marche aussi : ninapenda matunda kuliko sukari, j'aime les fruits plus que le sucre. Et pour dire « moins », on retourne la phrase : au lieu de « la bière est moins bonne que l'eau », on dit « l'eau est meilleure que la bière »."),
      ex(['Maji ni mazuri kuliko pombe.', "L'eau est meilleure que l'alcool."], ['Ni bora kulala mapema.', 'Il vaut mieux se coucher tôt.'], ['Ninapenda matunda kuliko sukari.', "J'aime les fruits plus que le sucre."], ['Usinywe pombe kupita kiasi.', "Ne bois pas d'alcool à l'excès."]),
      ast("Au Congo, on entend aussi kupita à la place de kuliko : « mrefu kupita wote », le plus grand de tous. C'est le même kupita que dans kupita kiasi, « passer la mesure ». Et pour donner un conseil sans faire la leçon, ni bora + infinitif est très doux : ni bora kunywa maji, il vaut mieux boire de l'eau."),
    ],
  },
  lecons: [
    {
      titre: 'Dormir, manger, bouger',
      type: 'vocabulaire',
      mots: [
        nom('usingizi', 'sommeil', null, '11 (u-)', { note: "Nina usingizi : j'ai sommeil. Kukosa usingizi : ne pas trouver le sommeil." }),
        nom('nguvu', 'force', 'nguvu', '9/10 (n-)', { autres: ['énergie', 'puissance'], note: "Sina nguvu : je n'ai pas de force, je suis à plat." }),
        nom('uzito', 'poids', null, '11 (u-)', { note: "De -zito, lourd (unité 17)." }),
        verbe('kunenepa', 'grossir', { autres: ['prendre du poids'] }),
        nom('mazoezo', 'exercices', null, '6 (ma-)', { autres: ['sport', 'entraînement'], note: "Kufanya mazoezo : faire du sport. C'est aussi le mot des exercices de la classe. En Tanzanie : mazoezi." }),
        verbe('kulinda', 'protéger', { autres: ['garder', 'préserver'], note: "Kulinda afya : prendre soin de sa santé." }),
        m('mapema', 'tôt', 'adverbe', { autres: ['de bonne heure'], v: true }),
        nom('kinywaji', 'boisson', 'vinywaji', '7/8 (ki-/vi-)', { note: "De kunywa, boire." }),
      ],
      phrases: [
        p('Nina usingizi sana.', "J'ai très sommeil."),
        p('Asumani hana nguvu leo.', "Asumani n'a pas de force aujourd'hui."),
        p('Lala mapema, mwanangu.', 'Couche-toi tôt, mon enfant.'),
        p('Tunafanya mazoezo kila jioni.', 'Nous faisons du sport chaque soir.'),
        p('Mjomba amenenepa sana.', "L'oncle a beaucoup grossi."),
        p('Kula matunda ili kulinda afya.', 'Mange des fruits pour rester en bonne santé.'),
        p('Maji ni kinywaji kizuri.', "L'eau est une bonne boisson."),
        p('Uzito wa mtoto ni mzuri.', "Le poids de l'enfant est bon."),
      ],
    },
    {
      titre: 'Alcool, tabac et mains propres',
      type: 'vocabulaire',
      mots: [
        nom('pombe', 'alcool', 'pombe', '9/10 (n-)', { autres: ['bière'], note: "Toute boisson alcoolisée, de la bière du marché à la bière en bouteille." }),
        verbe('kulewa', "s'enivrer", { autres: ['être ivre', 'se soûler'], note: "Amelewa : il est ivre. L'ivrogne : mlevi." }),
        verbe('kuvuta', 'tirer', { autres: ['fumer', 'aspirer'], v: true, note: "Kuvuta sigara : fumer une cigarette, mot à mot « tirer sur la cigarette »." }),
        nom('sigara', 'cigarette', 'sigara', '9/10 (n-)', { v: true }),
        verbe('kunawa', 'se laver les mains', { autres: ['se laver le visage'], note: "Kunawa mikono : se laver les mains. Kuoga (unité 6), c'est se laver tout le corps." }),
        nom('sabuni', 'savon', 'sabuni', '9/10 (n-)', { v: true }),
        verbe('kuepuka', 'éviter', { note: "Epuka pombe ! : évite l'alcool !" }),
      ],
      phrases: [
        p('Mjomba anakunywa pombe sana.', "L'oncle boit beaucoup d'alcool."),
        p('Usinywe pombe, wewe ni mtoto!', "Ne bois pas d'alcool, tu es un enfant !"),
        p('Amelewa tena leo.', "Il est encore ivre aujourd'hui."),
        p('Mjomba Hamadi anavuta sigara.', "L'oncle Hamadi fume des cigarettes."),
        p('Nawa mikono kwa sabuni.', 'Lave-toi les mains au savon.'),
        p('Tunanawa mikono kabla ya kula.', 'Nous nous lavons les mains avant de manger.'),
        p('Epuka sigara na pombe.', "Évite la cigarette et l'alcool."),
        p('Sigara inaharibu kifua.', 'La cigarette abîme la poitrine.'),
      ],
    },
    {
      titre: "L'eau vaut mieux que la bière",
      type: 'grammaire',
      fiche: 'g-kuliko',
      mots: [
        m('kuliko', 'que', 'mot-outil', { autres: ['plus que', 'par rapport à'], note: "Après un adjectif : mrefu kuliko Salama, plus grand que Salama." }),
        m('kupita kiasi', "à l'excès", 'expression', { autres: ['trop', 'exagérément'], note: "Mot à mot « dépasser la mesure ». Kula kupita kiasi : manger trop." }),
        m('bora', 'meilleur', 'adjectif', { autres: ['mieux'], v: true, note: "Ne change pas : kinywaji bora, maji bora. Ni bora… : il vaut mieux…" }),
      ],
      phrases: [
        p('Maji ni mazuri kuliko pombe.', "L'eau est meilleure que l'alcool."),
        p('Asumani ni mrefu kuliko Salama.', 'Asumani est plus grand que Salama.'),
        p('Ni bora kulala mapema.', 'Il vaut mieux se coucher tôt.'),
        p('Ninapenda matunda kuliko sukari.', "J'aime les fruits plus que le sucre."),
        p('Salama ni mdogo kuliko Asumani.', 'Salama est plus jeune qu\'Asumani.'),
        p('Usinywe pombe kupita kiasi.', "Ne bois pas d'alcool à l'excès."),
        p('Mazoezo ni bora kuliko sigara.', 'Le sport vaut mieux que la cigarette.'),
      ],
      exercices: [
        t('Maji ni mazuri ___ pombe.', "L'eau est meilleure que l'alcool.", ['kuliko', 'kwa sababu', 'ili'], "Pour comparer : l'adjectif, puis kuliko, « que »."),
        c('Comment dit-on « Asumani est plus grand que Salama » ?', ['Asumani ni mrefu kuliko Salama.', 'Asumani ni mrefu na Salama.', 'Salama ni mrefu kuliko Asumani.'], "A ni mrefu kuliko B : A est plus grand que B. La troisième dit le contraire."),
        t('Asumani ni mrefu kuliko ___.', 'Asumani est le plus grand de tous.', ['wote', 'yote', 'kila'], "Le plus grand de tous : mrefu kuliko wote (wote, des personnes)."),
        c('« Ni bora kulala mapema » veut dire :', ['Il vaut mieux se coucher tôt.', 'Il faut se lever tôt.', "Je n'arrive pas à dormir tôt."], "Ni bora + infinitif : il vaut mieux…"),
        t('Usinywe pombe ___ kiasi.', "Ne bois pas d'alcool à l'excès.", ['kupita', 'kuliko', 'zaidi'], "Kupita kiasi : au-delà de la mesure, à l'excès."),
        c('Tu préfères les fruits au sucre. Que dis-tu ?', ['Ninapenda matunda kuliko sukari.', 'Ninapenda sukari kuliko matunda.', 'Sipendi matunda na sukari.'], "Ce qu'on préfère vient en premier, puis kuliko et l'autre."),
        t('Maji ni ___ kuliko pombe.', "L'eau est meilleure que l'alcool.", ['mazuri', 'nzuri', 'mzuri'], "L'adjectif s'accorde avec maji, de la famille ma- : ma-zuri."),
        c('Que veut dire « kinywaji bora » ?', ['la meilleure boisson', 'une boisson sucrée', 'trop de boisson'], "Bora : meilleur. Il ne change pas de forme."),
      ],
    },
    {
      titre: "L'oncle Hamadi",
      type: 'dialogue',
      mots: [
        verbe('kuaca', 'arrêter', { autres: ['cesser', 'laisser', 'abandonner'], note: "Kuaca kuvuta sigara : arrêter de fumer. Niace ! : laisse-moi ! En Tanzanie, on écrit kuacha." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Dimanche matin, à Kisangani, dans la parcelle familiale. Asumani rentre de son footing le long du fleuve. Sous le manguier, l'oncle Hamadi tousse, une cigarette à la main.",
        personnes: { A: 'Asumani', B: 'Mjomba Hamadi' },
        repliques: [
          r('A', 'Mjomba, unakohoa sana leo.', 'Tonton, tu tousses beaucoup aujourd\'hui.'),
          r('B', 'Ni kidogo tu. Sigara hii ni ya mwisho.', "Ce n'est rien. C'est ma dernière cigarette."),
          r('A', 'Ulisema hivyo jana pia!', "Tu as dit la même chose hier aussi !"),
          r('B', 'Ni kweli. Lakini ni vigumu kuaca.', "C'est vrai. Mais c'est difficile d'arrêter."),
          r('A', 'Muuguzi alisema sigara inaharibu kifua.', "L'infirmier a dit que la cigarette abîme la poitrine."),
          r('B', 'Najua, mwanangu. Sina nguvu kama zamani.', "Je sais, mon garçon. Je n'ai plus de force comme avant."),
          r('A', 'Kesho asubuhi, ukimbie pamoja na mimi.', 'Demain matin, viens courir avec moi.'),
          r('B', 'Kukimbia? Mimi? Nitacoka haraka!', 'Courir ? Moi ? Je serai vite fatigué !'),
          r('A', 'Tutaenda polepole. Mazoezo ni bora kuliko sigara.', 'On ira doucement. Le sport vaut mieux que la cigarette.'),
          r('B', 'Sawa basi. Leo ninaaca sigara.', "Bon, d'accord. Aujourd'hui, j'arrête la cigarette."),
        ],
      },
      exercices: [
        c("Pourquoi Asumani s'inquiète-t-il pour son oncle ?", ['Il tousse beaucoup', 'Il a trop mangé', "Il s'est blessé au pied"], "« Unakohoa sana leo » : tu tousses beaucoup aujourd'hui."),
        c("Que dit l'oncle de sa cigarette ?", ["C'est la dernière", "C'est sa première de la journée", "Il n'en a plus"], "« Sigara hii ni ya mwisho » : c'est ma dernière. Mais il l'a déjà dit hier !"),
        c('Que lui propose Asumani ?', ['De courir avec lui demain matin', "D'aller au centre de santé", 'De manger des fruits'], "« Kesho asubuhi, ukimbie pamoja na mimi »."),
        c('Que décide finalement l\'oncle ?', ["D'arrêter la cigarette aujourd'hui", 'De fumer moins le dimanche', 'De courir seul le soir'], "« Leo ninaaca sigara » : aujourd'hui, j'arrête la cigarette."),
      ],
    },
  ],
};
