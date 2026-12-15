// Niveau 3, unité 27 : Au centre de santé (contrat §10).
// Feuilleton : à Kimbanseke (Kinshasa), le petit Moïse a de la fièvre et vomit ; sa grande sœur Séphora et leur mère, Mama Nsimba,
// l'emmènent au centre de santé, où l'infirmier, Papa Kabeya, le pèse, le soigne et donne le traitement ; trois jours plus tard, ils reviennent.
// Vocabulaire du programme national (guide de 1re année, « Bokono », « Ngonga ya mangbele » ; livre de 3e année, « Bisika bya lobiko ») :
// bokono, kobela, mobeli, kosukosu, apolo, bukabuka, mangbele, lifulume, disipasele, lopitalo, monganga, nkisi, ntonga, makila.
import { L, P, C, T, R } from './lib.mjs';

const tx = (texte) => ({ type: 'texte', texte });
const ast = (texte) => ({ type: 'astuce', texte });
const tab = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exs = (...l) => ({ type: 'exemples', exemples: l.map(([texte, fr, o]) => ({ texte, fr, ...(o ?? {}) })) });

export const fiches = [
  {
    id: 'g-depuis',
    titre: 'Depuis hier, trois fois par jour : banda et mbala',
    resume: "Banda dit « depuis » (nabeli banda lobi) ; mbala + nombre dit combien de fois, et na mokolo « par jour » : mbala misato na mokolo, trois fois par jour.",
    blocs: [
      tx("Au centre de santé, l'infirmier pose toujours les mêmes questions : depuis quand es-tu malade ? Combien de fois as-tu vomi ? Et il donne le traitement : tant de fois par jour, pendant tant de jours. Voici les mots pour comprendre et répondre."),
      tab(['Lingala', 'Français'], [
        ['banda lobi', 'depuis hier'],
        ['banda mikolo misato', 'depuis trois jours'],
        ['banda ntango nini?', 'depuis quand ?'],
        ['mbala moko, mbala mibale', 'une fois, deux fois'],
        ['mbala misato na mokolo', 'trois fois par jour'],
        ['mokolo na mokolo', 'chaque jour'],
        ['mikolo boni?', 'combien de jours ?'],
        ['tii nkisi esila', "jusqu'à la fin du médicament"],
      ]),
      tx("Banda vient de kobanda, commencer : « à partir de ». Le verbe qui l'accompagne se met souvent en -i, parce que la chose a commencé et dure encore : « nabeli banda lobi », je suis malade depuis hier ; ou au présent en cours : « azali kokosola banda ntongo », il tousse depuis ce matin."),
      tx("Pour compter les fois, mbala suivi du nombre, que tu as vu pour multiplier (unité 19). Pour dire « par jour », « par semaine », na suffit : mbala mibale na mokolo, deux fois par jour ; mbala moko na poso, une fois par semaine."),
      exs(
        ['Nabeli banda lobi.', 'Je suis malade depuis hier.'],
        ['Mela nkisi mbala misato na mokolo.', 'Prends le médicament trois fois par jour.'],
        ['Azali na pulupulu banda mikolo mibale.', 'Il a la diarrhée depuis deux jours.'],
        ['Koba komela nkisi.', 'Continue à prendre le médicament.'],
      ),
      ast("Banda regarde en arrière (depuis), tii regarde en avant (jusqu'à) : banda lobi tii lelo, depuis hier jusqu'à aujourd'hui."),
    ],
  },
];

export const images = {};

export const propres = ['Séphora', 'Moïse', 'Nsimba', 'Kabeya', 'Kimbanseke'];

export default {
  id: 'u27',
  titre: 'Au centre de santé',
  objectif: "Dire de quoi on souffre et depuis quand, comprendre l'infirmier, le traitement et la vaccination.",
  grammaire: ['g-depuis'],
  culture: {
    titre: 'Le centre de santé, la première porte',
    texte: "Avant l'hôpital, il y a le centre de santé du quartier, souvent tenu par des infirmiers. On y vient pour la fièvre, la toux, la diarrhée, une plaie qui s'infecte. Le paludisme, transmis par les moustiques, est de loin la première cause de consultation, surtout pour les enfants : une fièvre qui monte, des frissons, des vomissements, et l'infirmier fait souvent un test rapide avant de donner le traitement. Dormir sous une moustiquaire imprégnée, distribuée gratuitement lors des campagnes, reste la meilleure protection.\n\nLe centre de santé, c'est aussi la pesée des bébés, les consultations des femmes enceintes et les vaccins. Les petits y reçoivent gratuitement les vaccins contre la rougeole, la polio, la tuberculose et d'autres maladies, notés dans un carnet que les mamans gardent précieusement. Quand une épidémie de rougeole touche une province, des équipes passent dans les quartiers et les écoles pour vacciner tous les enfants. Contre la diarrhée, on apprend aux familles à faire bouillir l'eau et à donner au malade beaucoup à boire, avec les sels qu'on trouve au centre.",
  },
  lecons: [
    {
      id: 'u27-l1', titre: 'Les maladies fréquentes', type: 'vocabulaire',
      nouveaux: [
        L('bokono', 'bokono', 'maladie', 'nom', { pluriel: 'makono', classe: '14/6 (bo-/ma-)', note: "Le mot du livre de lecture. On entend aussi maladi, du français." }),
        L('mobeli', 'mobeli', 'malade', 'nom', { autresFr: ['patient'], pluriel: 'babeli', classe: '1/2 (mo-/ba-)', note: "De kobela, être malade : la règle des noms de métier (unité 24)." }),
        L('kosukosu', 'kosukosu', 'toux', 'nom', { note: "Le nom de la toux ; le verbe tousser, c'est kokosola (unité 7). « Nazali na kosukosu » : j'ai la toux." }),
        L('pulupulu', 'pulupulu', 'diarrhée', 'nom', { note: "« Kobela pulupulu » : avoir la diarrhée." }),
        L('kosanza', 'kosanza', 'vomir', 'verbe', { ex: ['Mwana asanzi mbala mibale.', "L'enfant a vomi deux fois."] }),
        L('apolo', 'apolo', 'conjonctivite', 'nom', { note: "La maladie des yeux rouges, qui passe vite d'un enfant à l'autre. Le nom viendrait d'une épidémie de 1969, l'année où la fusée Apollo est allée sur la Lune." }),
        L('bukabuka', 'bukabuka', 'rougeole', 'nom', { note: "La maladie de la fièvre et des petits boutons rouges, contre laquelle on vaccine les bébés : mangbele ya bukabuka.", aVerifier: true }),
      ],
      phrases: [
        P('Moïse azali na bokono.', 'Moïse est malade.'),
        P('Mobeli azali kozela monganga.', 'Le malade attend le médecin.'),
        P('Nazali na kosukosu makasi.', "J'ai une forte toux."),
        P('Mwana azali kobela pulupulu.', "L'enfant a la diarrhée."),
        P('Asanzi bilei nyonso.', 'Il a vomi tout son repas.'),
        P('Miso na ye ezali motane: ezali apolo.', "Ses yeux sont rouges : c'est la conjonctivite."),
        P('Bukabuka ezali bokono ya bana.', "La rougeole est une maladie d'enfants."),
        P('Ngungi ememaka palu.', 'Le moustique transmet le paludisme.'),
        P('Babeli bazali ebele lelo.', "Il y a beaucoup de malades aujourd'hui."),
        P('Azali na molunge makasi.', 'Il a beaucoup de fièvre.'),
      ],
      exercices: [],
    },
    {
      id: 'u27-l2', titre: 'Au centre de santé', type: 'vocabulaire',
      nouveaux: [
        L('disipasele', 'disipasele', 'centre de santé', 'nom', { autresFr: ['dispensaire'], pluriel: 'badisipasele', note: "Le mot du livre de lecture de 1re année, du français « dispensaire ». À Kinshasa, on dit aussi simplement « centre » ou « santé ».", aVerifier: true }),
        L('lifulume', 'lifulume', 'infirmier', 'nom', { autresFr: ['infirmière'], note: "Du français « infirmier ». Le livre de lecture écrit aussi lufulume.", aVerifier: true }),
        L('mangbele', 'mangbele', 'vaccin', 'nom', { autresFr: ['vaccination'], note: "« Kozwa mangbele » : se faire vacciner. Mangbele ya bukabuka : le vaccin contre la rougeole." }),
        L('kopima', 'kopima', 'peser', 'verbe', { autresFr: ['mesurer'], ex: ['Lifulume apimi mwana.', "L'infirmier a pesé l'enfant."] }),
        L('kobikisa', 'kobikisa', 'soigner', 'verbe', { autresFr: ['guérir', 'sauver'], note: "De kobika, guérir : kobikisa, c'est faire guérir quelqu'un." }),
        L('zemi', 'zemi', 'grossesse', 'nom', { note: "« Azali na zemi » : elle est enceinte." }),
      ],
      phrases: [
        P('Tokendeki na disipasele.', 'Nous sommes allés au centre de santé.'),
        P('Lifulume ayambi mobeli.', "L'infirmier a reçu le malade."),
        P('Lifulume apimi Moïse.', "L'infirmier a pesé Moïse."),
        P('Lelo, bana bakozwa mangbele.', "Aujourd'hui, les enfants vont être vaccinés."),
        P('Mangbele ya bukabuka ebatelaka bana.', 'Le vaccin contre la rougeole protège les enfants.'),
        P('Monganga abikisi mobeli.', 'Le médecin a guéri le malade.'),
        P('Mwasi oyo azali na zemi.', 'Cette femme est enceinte.'),
        P('Basi ya zemi bafandi na molongo.', 'Les femmes enceintes attendent leur tour.'),
        P('Lifulume azali kopesa mobeli ntonga.', 'L’infirmier fait une piqûre au malade.'),
        P('Disipasele ezali pene na ndako na biso.', 'Le centre de santé est près de chez nous.'),
      ],
      exercices: [],
    },
    {
      id: 'u27-l3', titre: 'Depuis quand ?', type: 'grammaire', fiche: 'g-depuis',
      nouveaux: [
        L('banda', 'banda', 'depuis', 'mot-outil', { autresFr: ['à partir de'], ex: ['Nabeli banda lobi.', 'Je suis malade depuis hier.'], note: 'Vient de kobanda, commencer.' }),
        L('kosila', 'kosila', 'être fini', 'verbe', { autresFr: ['finir', 'être épuisé'], ex: ['Nkisi esili.', 'Le médicament est fini.'], note: "Kosila : la chose se termine ; kosilisa (unité 9) : terminer quelque chose." }),
        L('kokoba', 'kokoba', 'continuer', 'verbe', { ex: ['Koba komela nkisi.', 'Continue à prendre le médicament.'] }),
      ],
      phrases: [
        P('Nabeli banda lobi.', 'Je suis malade depuis hier.'),
        P('Mwana azali kokosola banda ntongo.', "L'enfant tousse depuis ce matin."),
        P('Mela nkisi mbala misato na mokolo.', 'Prends le médicament trois fois par jour.'),
        P('Mela yango mokolo na mokolo tii nkisi esila.', "Prends-le chaque jour jusqu'à la fin du médicament.", { aVerifier: true }),
        P('Azali na pulupulu banda mikolo mibale.', 'Il a la diarrhée depuis deux jours.'),
        P('Nkisi esili, kasi nazali naino kobela.', 'Le médicament est fini, mais je suis encore malade.'),
        P('Koba komela nkisi.', 'Continue à prendre le médicament.'),
        P('Ozali na molunge banda ntango nini?', 'Depuis quand as-tu de la fièvre ?'),
      ],
      exercices: [
        C('Comment dit-on « depuis hier » ?', ['banda lobi', 'tii lobi', 'mbala lobi'], 0, "Banda : depuis. Tii : jusqu'à."),
        T('Mela nkisi ___ misato na mokolo.', 'Prends le médicament trois fois par jour.', ['mbala', 'banda', 'tii'], 0, "Mbala + nombre : combien de fois."),
        C('« Mbala mibale na mokolo » veut dire :', ['Deux fois par jour', 'Pendant deux jours', 'Dans deux jours'], 0, "Mbala mibale : deux fois ; na mokolo : par jour."),
        T('Ozali na molunge ___ ntango nini?', 'Depuis quand as-tu de la fièvre ?', ['banda', 'tii', 'mbala'], 0, "Depuis quand ? Banda ntango nini ?"),
        C('« Nkisi esili » veut dire :', ['Le médicament est fini', 'Le médicament est bon', 'Le médicament est cher'], 0, "Kosila : être fini, épuisé."),
        T('___ komela nkisi.', 'Continue à prendre le médicament.', ['Koba', 'Tika', 'Banda'], 0, "Kokoba : continuer. « Tika komela nkisi », ce serait arrêter."),
        C('Pour dire « chaque jour » :', ['mokolo na mokolo', 'mokolo moko', 'mokolo mobimba'], 0, "Mokolo moko : un jour ; mokolo mobimba : toute la journée (unité 17)."),
      ],
    },
    {
      id: 'u27-l4', titre: 'Trois jours plus tard', type: 'dialogue',
      nouveaux: [
        L('molangi', 'molangi', 'bouteille', 'nom', { autresFr: ['flacon'], pluriel: 'milangi', classe: '3/4 (mo-/mi-)' }),
        L('motoki', 'motoki', 'sueur', 'nom', { note: "« Kotoka motoki » : transpirer. Une fièvre qui tombe fait souvent transpirer." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Trois jours plus tard, au centre de santé de Kimbanseke. Séphora revient avec sa mère et Moïse, qui va mieux, pour revoir l'infirmier, Papa Kabeya.",
        personnes: { A: 'Séphora', B: 'Papa Kabeya' },
        repliques: [
          R('A', 'Mbote, lifulume! Tozongi mpo na Moïse.', "Bonjour, l'infirmier ! Nous revenons pour Moïse."),
          R('B', 'Mbote! Ndenge nini sikawa?', 'Bonjour ! Comment va-t-il maintenant ?'),
          R('A', 'Molunge esili, kasi azali kotoka motoki.', "La fièvre est partie, mais il transpire."),
          R('B', 'Ezali malamu. Nzoto na ye ezali kobika.', "C'est bien. Son corps est en train de guérir."),
          R('A', 'Mpe molangi ya nkisi esili.', 'Et la bouteille de sirop est finie.'),
          R('B', 'Amelaki yango mbala misato na mokolo?', "Il l'a pris trois fois par jour ?"),
          R('A', 'Ee, mokolo na mokolo.', 'Oui, chaque jour.'),
          R('B', 'Malamu. Nakopesa bino molangi mosusu.', 'Bien. Je vais vous donner une autre bouteille.'),
          R('A', 'Mpe mangbele na ye?', 'Et son vaccin ?'),
          R('B', 'Soki abiki, bozonga poso ekoya.', 'Quand il sera guéri, revenez la semaine prochaine.'),
        ],
      },
      exercices: [
        C('Comment va Moïse ?', ["Il n'a plus de fièvre, mais il transpire", 'Il a encore beaucoup de fièvre', 'Il vomit toujours'], 0, "« Molunge esili, kasi azali kotoka motoki »."),
        C("Qu'est-ce qui est fini ?", ['La bouteille de sirop', 'Le vaccin', 'Les vacances'], 0, "« Molangi ya nkisi esili »."),
        C('Combien de fois par jour Moïse a-t-il pris son sirop ?', ['Trois fois', 'Une fois', 'Deux fois'], 0, "« Mbala misato na mokolo »."),
        C('Quand doivent-ils revenir pour le vaccin ?', ['La semaine prochaine, quand il sera guéri', 'Demain matin', 'Dans un an'], 0, "« Soki abiki, bozonga poso ekoya »."),
      ],
    },
  ],
};
