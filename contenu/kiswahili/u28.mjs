// Niveau 4, unité 28 : Les émotions (contrat §13).
// Mots relevés dans le corpus de textes traduits (édition « Swahili (Congo) ») :
// kuhangaika, mahangaiko, wasiwasi, kukasirika, kasirani, macozi, kujisikia,
// kutulia, mtulivu, kutuliza, kufariji, faraja, kupumuzika, kushangaa.
// Les mots jamais ou presque vus dans le corpus portent aVerifier.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u28',
  titre: 'Les émotions',
  objectif: "Dire ce que tu ressens (inquiet, fâché, triste, soulagé), demander à quelqu'un comment il se sent, et trouver les mots pour calmer et consoler.",
  grammaire: ['g-hali'],
  nomsPropres: 'bukavu mapendo mirindi nabintu namegabe bahizire nyawera kivu',
  culture: {
    titre: 'Pole, et rester là',
    texte: "Dans l'Est du Congo, le premier mot qu'on dit à quelqu'un qui a du chagrin, c'est « pole », le même mot que pour une chute ou une journée trop dure. On le répète, on le dit doucement : « pole sana, dada ». Et la personne répond « asante », merci, même au plus mauvais moment.\n\nQuand une famille perd un proche, les voisins viennent s'asseoir chez elle, parfois pendant plusieurs jours : c'est le matanga. On n'y fait pas de grands discours. On s'assoit, on boit le thé, on reste. Consoler, kufariji, c'est d'abord être là. Dans les textes traduits au Congo, tu croiseras aussi deux mots qu'on entend partout dans la rue à Bukavu ou à Goma : wasiwasi, le stress, l'inquiétude qui tourne dans la tête, et kasirani, la colère, que l'école appelle plutôt hasira.",
  },
  fiche: {
    id: 'g-hali',
    titre: 'Je suis fâché parce que… : le -me- des états et kwa sababu',
    resume: "Pour dire comment tu te sens maintenant, le kiswahili met souvent le verbe au -me- : nimecoka (je suis fatigué), amekasirika (il est fâché). Pour dire pourquoi : kwa sababu, parce que.",
    blocs: [
      tx("Tu connais nimecoka depuis l'unité 9 : mot à mot « je me suis fatigué », c'est-à-dire « je suis fatigué ». Beaucoup de verbes des émotions marchent comme lui. Kukasirika veut dire « se mettre en colère » ; nimekasirika, « je me suis mis en colère », donc « je suis fâché » en ce moment. Le -me- dit que le changement a eu lieu et que son résultat est là : la colère est encore dans la pièce."),
      tab(['Verbe', 'Je suis…', 'Il, elle est…'], [
        ['kucoka (se fatiguer)', 'nimecoka (je suis fatigué)', 'amecoka'],
        ['kukasirika (se fâcher)', 'nimekasirika (je suis fâché)', 'amekasirika'],
        ['kuhuzunika (s\'attrister)', 'nimehuzunika (je suis triste)', 'amehuzunika'],
        ['kufurahi (se réjouir)', 'nimefurahi (je suis content)', 'amefurahi'],
        ['kutulia (se calmer)', 'nimetulia (je suis calme)', 'ametulia'],
        ['kushangaa (s\'étonner)', 'nimeshangaa (je suis étonné)', 'ameshangaa'],
      ]),
      tx("Avec -na-, ces mêmes verbes disent ce qui arrive en ce moment, ou d'habitude : ninakasirika haraka, je me fâche vite ; anahuzunika kila jioni, elle devient triste chaque soir. Et au négatif, le -me- devient -ja- : sijakasirika, je ne suis pas fâché. Pour dire POURQUOI, ajoute kwa sababu, parce que. Tu connais déjà la question : kwa nini ? pourquoi ?"),
      ex(['Nimecoka kwa sababu nilifanya kazi sana.', "Je suis fatigué parce que j'ai beaucoup travaillé."], ['Kwa nini umehuzunika?', 'Pourquoi es-tu triste ?'], ['Sijakasirika, lakini nimecoka.', 'Je ne suis pas fâché, mais je suis fatigué.'], ['Tumefurahi kwa sababu umefaulu.', 'Nous sommes contents parce que tu as réussi.']),
      ast("Pour demander à quelqu'un comment il se sent, dis : « Unajisikia vipi ? » (comment te sens-tu ?). On répond : « Ninajisikia vizuri » (je me sens bien) ou « Ninajisikia vibaya » (je me sens mal). Au Congo, tu entendras souvent la forme en -aka, qui dit l'habitude : « Sema vile unajisikiaka », dis ce que tu ressens d'habitude."),
    ],
  },
  lecons: [
    {
      titre: 'Ce que je ressens',
      type: 'vocabulaire',
      mots: [
        verbe('kuhangaika', "s'inquiéter", { autres: ['se faire du souci', 'se tracasser'], note: "Usihangaike ! : ne t'inquiète pas ! L'inquiétude elle-même se dit mahangaiko." }),
        nom('wasiwasi', 'stress', null, '9/10 (n-)', { autres: ['inquiétude', 'anxiété', 'angoisse'], note: "Nina wasiwasi : je stresse, je suis inquiet." }),
        verbe('kukasirika', 'se fâcher', { autres: ['se mettre en colère'], note: "Amekasirika : il est fâché. Au Congo, la colère se dit souvent kasirani." }),
        verbe('kulia', 'pleurer', { id: 'kulia-pleurer', note: "Le même mot que kulia, « à droite » (unité 8) : la phrase dit lequel des deux. Mtoto analia : l'enfant pleure." }),
        nom('macozi', 'larmes', null, '6 (ma-)', { note: "Le pluriel de cozi, une larme. On dit presque toujours macozi. En Tanzanie, on écrit machozi." }),
        verbe('kuhuzunika', "s'attrister", { autres: ['être triste', 'avoir de la peine'], note: "De huzuni, la tristesse (unité 20). Amehuzunika : il est triste." }),
        verbe('kujisikia', 'se sentir', { autres: ['ressentir'], note: "Unajisikia vipi ? : comment te sens-tu ?" }),
        nom('hisia', 'sentiment', 'hisia', '9/10 (n-)', { autres: ['émotion'] }),
      ],
      phrases: [
        p('Mapendo anahangaika sana.', 'Mapendo est très inquiète.'),
        p('Usihangaike, mwanangu.', "Ne t'inquiète pas, mon enfant."),
        p('Nina wasiwasi juu ya mtihani.', "Je stresse pour l'examen.", { vfr: ["Je suis inquiète pour l'examen."] }),
        p('Mtoto analia usiku.', "L'enfant pleure la nuit."),
        p('Mapendo ana macozi.', 'Mapendo a les larmes aux yeux.'),
        p('Usikasirike, rafiki yangu.', 'Ne te fâche pas, mon ami.'),
        p('Unajisikia vipi leo?', "Comment te sens-tu aujourd'hui ?"),
        p('Ninajisikia vizuri.', 'Je me sens bien.'),
      ],
    },
    {
      titre: 'Calme-toi',
      type: 'vocabulaire',
      mots: [
        verbe('kutulia', 'se calmer', { autres: ['être calme', "s'apaiser"], note: "Tulia ! : calme-toi ! Celui qui reste calme est mtulivu." }),
        m('-tulivu', 'calme', 'adjectif', { note: "S'accorde comme un adjectif : mtoto mtulivu, un enfant calme ; watu watulivu, des gens calmes. Au Congo, on entend aussi mutulivu." }),
        verbe('kutuliza', 'calmer', { autres: ['apaiser', 'rassurer'], note: "Calmer quelqu'un d'autre. Kutulia, c'est se calmer soi-même." }),
        verbe('kufariji', 'consoler', { autres: ['réconforter'], note: "Le réconfort, c'est faraja, qui est aussi un prénom." }),
        verbe('kupumua', 'respirer', { v: true }),
        verbe('kukumbatia', 'serrer dans ses bras', { autres: ['étreindre', 'prendre dans ses bras'] }),
        verbe('kupumuzika', 'se reposer', { note: "La forme des livres de l'école au Congo. En Tanzanie, on dit kupumzika." }),
      ],
      phrases: [
        p('Tulia, mwanangu.', 'Calme-toi, mon enfant.'),
        p('Bibi anamtuliza Mapendo.', 'Grand-mère calme Mapendo.', { vfr: ['Grand-mère rassure Mapendo.'] }),
        p('Bahizire anamfariji rafiki yake.', 'Bahizire console son amie.'),
        p('Pumua polepole.', 'Respire doucement.'),
        p('Mama anamkumbatia mtoto.', "Maman serre l'enfant dans ses bras."),
        p('Kuwa mtulivu.', 'Reste calme.', { vfr: ['Sois calme.'] }),
        p('Pumuzika kidogo.', 'Repose-toi un peu.'),
        p('Asante, umenifariji sana.', "Merci, tu m'as beaucoup réconfortée."),
      ],
    },
    {
      titre: 'Je suis fâché parce que…',
      type: 'grammaire',
      fiche: 'g-hali',
      mots: [
        m('kwa sababu', 'parce que', 'mot-outil', { autres: ['car', 'à cause de'], note: "Sababu, c'est la raison. Kwa nini ? Kwa sababu… : pourquoi ? Parce que…" }),
        verbe('kushangaa', "s'étonner", { autres: ['être surpris'], note: "Nimeshangaa : je suis étonné." }),
      ],
      phrases: [
        p('Nimecoka sana leo.', "Je suis très fatiguée aujourd'hui."),
        p('Baba amekasirika kwa sababu umecelewa.', 'Papa est fâché parce que tu es en retard.'),
        p('Kwa nini umehuzunika?', 'Pourquoi es-tu triste ?'),
        p('Nimehuzunika kwa sababu rafiki yangu ameondoka.', 'Je suis triste parce que mon amie est partie.'),
        p('Sijakasirika, lakini nimecoka.', 'Je ne suis pas fâchée, mais je suis fatiguée.'),
        p('Tumefurahi kwa sababu umefaulu.', 'Nous sommes contents parce que tu as réussi.'),
        p('Ninaogopa kwa sababu ni usiku.', "J'ai peur parce qu'il fait nuit."),
      ],
      exercices: [
        t('Baba ___ kwa sababu umecelewa.', 'Papa est fâché parce que tu es en retard.', ['amekasirika', 'atakasirika', 'hakasiriki'], "Il est fâché maintenant : la colère est arrivée et elle est là. C'est le -me- : a-me-kasirika."),
        c('Comment dit-on « je suis fatigué » ?', ['nimecoka', 'ninacoka', 'nitacoka'], "Nimecoka : je me suis fatigué, donc je suis fatigué. Nitacoka, c'est « je serai fatigué »."),
        t('Nimehuzunika ___ rafiki yangu ameondoka.', 'Je suis triste parce que mon amie est partie.', ['kwa sababu', 'kwa nini', 'lakini'], "Kwa sababu : parce que. Kwa nini, c'est la question « pourquoi ? »."),
        c('« Kwa nini umehuzunika ? » Quelle est la bonne réponse ?', ['Kwa sababu simu yangu imepotea.', 'Ndiyo, nimehuzunika.', 'Kesho asubuhi.'], "À « pourquoi ? » on répond par « kwa sababu… », parce que…"),
        t('___, lakini nimecoka.', 'Je ne suis pas fâchée, mais je suis fatiguée.', ['Sijakasirika', 'Nimekasirika', 'Ninakasirika'], "Au négatif, le -me- devient -ja- : si-ja-kasirika."),
        c('« Ninakasirika haraka » veut dire :', ['Je me fâche vite.', 'Je suis fâché depuis hier.', 'Je ne suis pas fâché.'], "Avec -na-, le verbe dit ce qui arrive d'habitude : je me fâche vite."),
        c('Quelle phrase veut dire « nous sommes contents » ?', ['Tumefurahi.', 'Tutafurahi.', 'Hatufurahi.'], "Tu-me-furahi : nous nous sommes réjouis, donc nous sommes contents."),
        t('Mama ___ sana: mtoto amepona haraka!', "Maman est très étonnée : l'enfant a guéri vite !", ['ameshangaa', 'amecoka', 'amelala'], "Kushangaa : s'étonner. Ameshangaa : elle est étonnée."),
      ],
    },
    {
      titre: 'Les résultats',
      type: 'dialogue',
      mots: [
        nom('matokeo', 'résultats', null, '6 (ma-)', { note: "Toujours au pluriel. Matokeo ya mtihani : les résultats de l'examen." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Trois semaines plus tard, à Bukavu. Les résultats de l'examen sont affichés devant l'école. Bahizire court jusque chez Mapendo, qui n'ose pas y aller.",
        personnes: { A: 'Bahizire', B: 'Mapendo' },
        repliques: [
          r('A', 'Mapendo! Matokeo yametoka!', 'Mapendo ! Les résultats sont sortis !'),
          r('B', 'Kweli? Ninaogopa kuyaangalia.', "C'est vrai ? J'ai peur de les regarder."),
          r('A', 'Usihangaike. Twende tuangalie pamoja.', 'Ne t\'inquiète pas. Allons regarder ensemble.'),
          r('B', 'Sawa, lakini wewe usome kwanza.', "D'accord, mais toi, lis en premier."),
          r('A', 'Ona jina lako hapa! Umefaulu!', 'Regarde ton nom, ici ! Tu as réussi !'),
          r('B', 'Kweli? Nimeshangaa sana!', "C'est vrai ? Je n'en reviens pas !"),
          r('A', 'Na sasa, kwa nini unalia?', 'Et maintenant, pourquoi tu pleures ?'),
          r('B', 'Ninalia kwa sababu nimefurahi sana!', 'Je pleure parce que je suis trop contente !'),
          r('A', 'Twende tumwambie mama yako.', 'Allons le dire à ta mère.'),
          r('B', 'Ndiyo! Bibi pia atafurahi sana.', 'Oui ! Et grand-mère sera très contente aussi.'),
        ],
      },
      exercices: [
        c('Pourquoi Mapendo ne veut-elle pas regarder les résultats ?', ['Elle a peur', 'Elle est fatiguée', 'Elle est fâchée contre Bahizire'], "« Ninaogopa kuyaangalia » : j'ai peur de les regarder."),
        c('Qui lit les résultats en premier ?', ['Bahizire', 'Mapendo', 'La mère de Mapendo'], "Mapendo lui dit « wewe usome kwanza », toi, lis en premier."),
        c('Pourquoi Mapendo pleure-t-elle à la fin ?', ['Parce qu\'elle est très contente', "Parce qu'elle a échoué", "Parce qu'elle a mal"], "« Ninalia kwa sababu nimefurahi sana » : on peut pleurer de joie."),
      ],
    },
  ],
};
