// Niveau 3, unité 27 : Au centre de santé (contrat §10).
// Vocabulaire du programme national (3e année, « Vituo vya afya », « Waganga wenyi
// ujuzi », « Mafundisho ya mganga » ; 2e année, la leçon sur la malaria) :
// kituo ca afya, afya, magonjwa, vidudu vya tumbo, muuguzi, mizani, kipimo ca
// homa, canjo, kutapika, maumivu, candarua, kukinga.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u27',
  titre: 'Au centre de santé',
  objectif: "Dire de quoi tu souffres et depuis quand, comprendre l'infirmier et l'ordonnance (combien de fois par jour, pendant combien de jours), et savoir se protéger du paludisme.",
  grammaire: ['g-tangu'],
  nomsPropres: 'likasi banza mujinga nkulu mbayo kapenda katanga',
  culture: {
    titre: 'Le centre de santé du quartier',
    texte: "Pour une fièvre, une toux ou une diarrhée, on ne va pas d'abord à l'hôpital : on va au centre de santé du quartier, le kituo ca afya. Dans beaucoup de villages, c'est un infirmier titulaire qui le tient, avec quelques collègues : il pèse les bébés, prend la température, fait le test du paludisme, vaccine et soigne. Les cas graves partent à l'hôpital général. Les livres de l'école présentent ces « vituo vya afya » à toute une classe, avec la balance (mizani), le thermomètre (kipimo ca homa) et la seringue.\n\nLe paludisme, malaria, reste la première raison pour laquelle on consulte au Congo, surtout pour les enfants. D'où la phrase que l'infirmier répète à chaque visite, et que les livres de l'école recopient : « Lala cini ya candarua », dors sous la moustiquaire. Un dernier mot : au Congo, mganga veut dire le médecin ou l'infirmier, comme dans les livres de l'école ; en Tanzanie, le mganga est plutôt le guérisseur traditionnel, et le médecin s'appelle daktari.",
  },
  fiche: {
    id: 'g-tangu',
    titre: 'Depuis quand ? Trois fois par jour : tangu, kwa siku, mara',
    resume: "« Depuis » se dit tangu (tangu jana, depuis hier) ; « pendant » se dit kwa (kwa siku tano, pendant cinq jours) ; « par jour » se dit kwa siku (mara tatu kwa siku, trois fois par jour) ; avant et après : kabla ya, baada ya.",
    blocs: [
      tx("Au centre de santé, l'infirmier te pose toujours la même question : « Tangu lini ? », depuis quand ? Tangu veut dire « depuis » et se met devant le moment où tout a commencé : tangu jana (depuis hier), tangu Jumatatu (depuis lundi), tangu asubuhi (depuis ce matin). Le verbe reste au présent, comme en français : ninakohoa tangu jana, je tousse depuis hier."),
      tx("Quand tu parles d'une durée, avec un nombre, on emploie plutôt kwa, « pendant » : kwa siku tatu (pendant trois jours), kwa juma moja (pendant une semaine). Et pour l'ordonnance, on compte les fois avec mara, que tu connais depuis le calcul : mara moja (une fois), mara mbili (deux fois), mara tatu kwa siku (trois fois par jour)."),
      tab(['Pour dire…', 'Kiswahili', 'Exemple'], [
        ['depuis', 'tangu', 'Ana homa tangu jana. (Il a de la fièvre depuis hier.)'],
        ['depuis quand ?', 'tangu lini ?', 'Unakohoa tangu lini ? (Tu tousses depuis quand ?)'],
        ['pendant', 'kwa', 'Kunywa dawa kwa siku tano. (Prends le médicament pendant cinq jours.)'],
        ['… fois par jour', 'mara … kwa siku', 'Meza kidonge mara tatu kwa siku. (Avale un comprimé trois fois par jour.)'],
        ['avant', 'kabla ya', 'Osha mikono kabla ya kula. (Lave-toi les mains avant de manger.)'],
        ['après', 'baada ya', 'Meza kidonge baada ya kula. (Avale le comprimé après le repas.)'],
      ]),
      ex(['Ninakohoa tangu jana.', 'Je tousse depuis hier.'], ['Meza vidonge viwili mara tatu kwa siku.', 'Avale deux comprimés trois fois par jour.'], ['Kunywa dawa kwa siku tano.', 'Prends le médicament pendant cinq jours.'], ['Osha mikono kabla ya kula.', 'Lave-toi les mains avant de manger.']),
      ast("Après kabla ya et baada ya, le verbe reste à l'infinitif, avec ku- : kabla ya kula, avant de manger ; baada ya kuoga, après le bain. Et méfie-toi de « meza » : c'est la table (unité 6), mais aussi l'ordre « avale ! », du verbe kumeza. La phrase dit toujours lequel des deux."),
    ],
  },
  lecons: [
    {
      titre: 'Banza est malade',
      type: 'vocabulaire',
      mots: [
        nom('ugonjwa', 'maladie', 'magonjwa', '11/6 (u-/ma-)', { note: "Les livres de l'école : « Waganga wanatunza magonjwa mbalimbali », les médecins soignent toutes sortes de maladies." }),
        nom('kikohozi', 'toux', null, '7 (ki-)'),
        verbe('kukohoa', 'tousser'),
        verbe('kuhara', 'avoir la diarrhée', { note: "Anahara : il a la diarrhée. Dangereux pour les petits : il faut les faire boire." }),
        verbe('kutapika', 'vomir'),
        nom('mafua', 'rhume', null, '6 (ma-)', { autres: ['grippe'], note: "Toujours au pluriel : nina mafua, j'ai un rhume." }),
        nom('maumivu', 'douleur', null, '6 (ma-)', { autres: ['mal'], note: "Maumivu ya kicwa : le mal de tête. Tu connais déjà kuuma : kicwa kinauma, la tête fait mal." }),
        nom('kidudu', 'petite bête', 'vidudu', '7/8 (ki-/vi-)', { autres: ['microbe', 'ver'], note: "Vidudu vya tumbo : les vers intestinaux, dans les livres de l'école." }),
      ],
      phrases: [
        p('Banza ana homa na kikohozi.', 'Banza a de la fièvre et de la toux.'),
        p('Anakohoa usiku wote.', 'Il tousse toute la nuit.'),
        p('Mtoto anahara sana.', "L'enfant a une forte diarrhée."),
        p('Nkulu anatapika leo.', "Nkulu vomit aujourd'hui."),
        p('Nina mafua.', "J'ai un rhume."),
        p('Malaria ni ugonjwa hatari.', 'Le paludisme est une maladie dangereuse.'),
        p('Nina maumivu ya kicwa.', "J'ai mal à la tête."),
        p('Vidudu vya tumbo vinaleta maumivu.', 'Les vers intestinaux font mal au ventre.'),
      ],
    },
    {
      titre: 'Au centre de santé',
      type: 'vocabulaire',
      mots: [
        m('kituo ca afya', 'centre de santé', 'expression', { note: "Kituo : le poste, l'arrêt (unité 8) ; afya : la santé. Au pluriel : vituo vya afya." }),
        nom('afya', 'santé', null, '9/10 (n-)', { note: "Le dicton : afya ni mali, la santé, c'est la richesse." }),
        nom('muuguzi', 'infirmier', 'wauguzi', '1/2 (m-/wa-)', { autres: ['infirmière'] }),
        nom('mizani', 'balance', 'mizani', '9/10 (n-)', { note: "Pour peser les bébés et les sacs de farine." }),
        m('kipimo ca homa', 'thermomètre', 'expression', { note: "Kipimo : l'instrument de mesure. Mot à mot « la mesure de la fièvre »." }),
        nom('canjo', 'vaccin', 'canjo', '9/10 (n-)', { autres: ['vaccination'], note: "Kupata canjo : être vacciné. En Tanzanie, on écrit chanjo." }),
        verbe('kupona', 'guérir', { autres: ['se rétablir'], note: "Se dit du malade : amepona, il est guéri." }),
      ],
      phrases: [
        p('Kituo ca afya kiko karibu.', 'Le centre de santé est tout près.'),
        p('Afya ni mali.', "La santé, c'est la richesse."),
        p('Muuguzi anapima homa.', "L'infirmier prend la température."),
        p('Muuguzi anampima mtoto kwa mizani.', "L'infirmier pèse l'enfant sur la balance."),
        p('Lete kipimo ca homa.', 'Apporte le thermomètre.'),
        p('Leo kuna canjo ya watoto.', "Aujourd'hui, il y a la vaccination des enfants."),
        p('Muuguzi anampiga Nkulu sindano.', "L'infirmier fait une piqûre à Nkulu."),
        p('Sasa nimepona.', 'Maintenant, je suis guéri.'),
      ],
    },
    {
      titre: 'Depuis quand ?',
      type: 'grammaire',
      fiche: 'g-tangu',
      mots: [
        m('tangu', 'depuis', 'mot-outil', { note: "Tangu lini ? : depuis quand ?" }),
        nom('kidonge', 'comprimé', 'vidonge', '7/8 (ki-/vi-)', { autres: ['pilule'] }),
        verbe('kumeza', 'avaler', { note: "Meza ! : avale ! Ne le confonds pas avec meza, la table." }),
        m('kabla ya', 'avant', 'mot-outil', { note: "Kabla ya kula : avant de manger." }),
        m('baada ya', 'après', 'mot-outil', { note: "Baada ya kula : après le repas. Baadaye (unité 10) : plus tard." }),
      ],
      phrases: [
        p('Ninakohoa tangu jana.', 'Je tousse depuis hier.'),
        p('Ana homa tangu Jumatatu.', 'Il a de la fièvre depuis lundi.'),
        p('Tangu lini?', 'Depuis quand ?'),
        p('Meza vidonge viwili mara tatu kwa siku.', 'Avale deux comprimés trois fois par jour.'),
        p('Kunywa dawa kwa siku tano.', 'Prends le médicament pendant cinq jours.'),
        p('Meza kidonge baada ya kula.', 'Avale le comprimé après le repas.'),
        p('Osha mikono kabla ya kula.', 'Lave-toi les mains avant de manger.'),
      ],
      exercices: [
        t('Ninakohoa ___ jana.', 'Je tousse depuis hier.', ['tangu', 'kwa', 'mara'], "Tangu : depuis, devant le moment où cela a commencé."),
        c('Comment demande-t-on « Depuis quand ? » ?', ['Tangu lini?', 'Mara ngapi?', 'Kwa nini?'], "Tangu lini ? : depuis quand ? Mara ngapi ? : combien de fois ? Kwa nini ? : pourquoi ?"),
        t('Meza kidonge mara tatu ___ siku.', 'Avale un comprimé trois fois par jour.', ['kwa', 'tangu', 'ya'], "« Par jour » se dit kwa siku."),
        t('Kunywa dawa ___ siku tano.', 'Prends le médicament pendant cinq jours.', ['kwa', 'tangu', 'mara'], "Pour une durée avec un nombre : kwa, « pendant »."),
        c('« Osha mikono kabla ya kula » veut dire :', ['Lave-toi les mains avant de manger.', 'Lave-toi les mains après avoir mangé.', 'Mange avant de te laver les mains.'], "Kabla ya : avant. Après, c'est baada ya."),
        t('Meza kidonge ___ kula.', 'Avale le comprimé après le repas.', ['baada ya', 'kabla ya', 'tangu'], "Baada ya : après."),
        c("L'infirmier dit « mara mbili kwa siku ». Combien de fois prends-tu le médicament ?", ['Deux fois par jour', 'Pendant deux jours', 'Tous les deux jours'], "Mara mbili : deux fois ; kwa siku : par jour."),
        c('Que veut dire « meza » dans « Meza vidonge viwili » ?', ['avale', 'la table', 'mesure'], "Ici, c'est l'ordre du verbe kumeza, avaler. Meza, la table, n'a pas de sens devant vidonge."),
      ],
    },
    {
      titre: 'Le paludisme de Nkulu',
      type: 'dialogue',
      mots: [
        nom('candarua', 'moustiquaire', 'candarua', '9/10 (n-)', { note: "Les livres de l'école : « Lala cini ya candarua », dors sous la moustiquaire. En Tanzanie, on écrit chandarua." }),
        verbe('kujikinga', 'se protéger', { note: "De kukinga, protéger (unité 23), avec -ji- : soi-même. Kujikinga na malaria : se protéger du paludisme." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Mardi matin, au centre de santé d'un quartier de Likasi. Mama Mujinga arrive avec son petit garçon Nkulu, trois ans, brûlant de fièvre. Mganga Kapenda, l'infirmière, les reçoit.",
        personnes: { A: 'Mganga Kapenda', B: 'Mama Mujinga' },
        repliques: [
          r('A', 'Karibu, mama. Mtoto ana nini?', "Bienvenue, madame. Qu'est-ce qu'il a, l'enfant ?"),
          r('B', 'Ana homa kali na anatapika.', "Il a une forte fièvre et il vomit."),
          r('A', 'Tangu lini?', 'Depuis quand ?'),
          r('B', 'Tangu juzi usiku. Ni malaria, mganga?', "Depuis avant-hier soir. C'est le paludisme, docteur ?"),
          r('A', 'Tumempima damu. Ndiyo, ni malaria, lakini atapona.', "Nous avons fait le test : oui, c'est le paludisme, mais il va guérir."),
          r('B', 'Nimpe dawa namna gani?', 'Comment dois-je lui donner le médicament ?'),
          r('A', 'Kidonge kimoja mara mbili kwa siku, kwa siku tatu.', 'Un comprimé deux fois par jour, pendant trois jours.'),
          r('B', 'Na tunajikinga namna gani?', 'Et comment nous protéger ?'),
          r('A', 'Mulale cini ya candarua kila usiku.', 'Dormez sous une moustiquaire chaque nuit.'),
          r('B', 'Asante sana, mganga.', 'Merci beaucoup, docteur.'),
        ],
      },
      exercices: [
        c('Depuis quand Nkulu est-il malade ?', ['Depuis avant-hier soir', 'Depuis une semaine', 'Depuis ce matin'], "« Tangu juzi usiku » : depuis avant-hier soir."),
        c("De quoi souffre-t-il ?", ['Du paludisme', 'D\'un rhume', "D'une blessure"], "« Ni malaria » : c'est le paludisme."),
        c('Comment prendre le médicament ?', ['Un comprimé deux fois par jour, pendant trois jours', 'Deux comprimés une fois, le soir', 'Trois comprimés par jour, pendant deux jours'], "« Kidonge kimoja mara mbili kwa siku, kwa siku tatu »."),
        c("Quel conseil donne l'infirmière ?", ['Dormir sous une moustiquaire', "Boire beaucoup de thé", "Rester à l'hôpital"], "« Mulale cini ya candarua kila usiku » : dormez sous une moustiquaire chaque nuit."),
      ],
    },
  ],
};
