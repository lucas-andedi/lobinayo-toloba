// Niveau 4, unité 32 : Parents et ados (contrat §13).
// Mots relevés dans le corpus de textes traduits (édition « Swahili (Congo) ») :
// shauri (mashauri), kutii, kuruhusu, sheria, kijana (vijana), kuonya, azabu,
// kuzungumuza, kujivunia, kutia moyo, heshima, kiburi, kuamua, ujana,
// kukataza, kuahidi. Ruhusa n'y paraît que deux fois : aVerifier.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u32',
  titre: 'Parents et ados',
  objectif: "Parler des règles de la maison, demander la permission, obéir ou discuter, dire ce que tes parents te demandent de faire (ameniambia nirudi…), et dire que tu es fier de quelqu'un.",
  grammaire: ['g-kuambia'],
  nomsPropres: 'uvira neema bulambo sifa riziki kalundu tanganyika',
  culture: {
    titre: 'Shikamoo, mais aussi tuzungumuze',
    texte: "Dans une famille de l'Est, un enfant ne coupe pas la parole à son père, ne le regarde pas toujours dans les yeux quand il est grondé, et salue les aînés avec respect. Heshima, le respect, est le premier mot qu'on apprend aux enfants. Mais les choses bougent. À Uvira, à Bukavu ou à Goma, beaucoup de parents disent aujourd'hui « tuzungumuze », parlons ensemble : on explique la règle au lieu de l'imposer, on écoute l'avis de l'adolescent, kijana, et on négocie l'heure du retour.\n\nKuzungumuza, avec ce -mu- au milieu, est la forme qu'on entend au Congo et que les livres de l'école écrivent ; en Tanzanie, on dit kuzungumza. Et quand les parents sont contents de toi, ils ne disent pas toujours « je suis fier de toi » : souvent, ils le disent aux autres, devant toi. « Ninajivunia mwanangu », je suis fier de mon enfant.",
  },
  fiche: {
    id: 'g-kuambia',
    titre: 'Papa m\'a dit de rentrer tôt : kuambia, kuomba, kutaka + subjonctif',
    resume: "Pour rapporter un ordre, une demande ou un souhait, le second verbe se met au subjonctif : baba ameniambia nirudi mapema (papa m'a dit de rentrer tôt), mama anataka usome (maman veut que tu étudies).",
    blocs: [
      tx("Le français dit « papa m'a dit DE rentrer » ou « maman veut QUE tu étudies ». Le kiswahili n'a besoin ni de « de », ni de « que » : le second verbe se met simplement au subjonctif, avec la personne qui doit agir au début et -e à la fin. Baba ameniambia nirudi mapema : papa m'a dit, que je rentre tôt. C'est le subjonctif de l'unité 16, qui sert pour tout ce qu'on demande."),
      tab(['Verbe', 'Exemple', 'Sens'], [
        ['kuambia (dire à)', 'Baba ameniambia nirudi mapema.', 'Papa m\'a dit de rentrer tôt.'],
        ['kutaka (vouloir)', 'Mama anataka usome.', 'Maman veut que tu étudies.'],
        ['kuomba (demander)', 'Ninakuomba unisaidie.', 'Je te demande de m\'aider.'],
        ['kuruhusu (permettre)', 'Baba ameniruhusu niende.', 'Papa m\'a permis d\'y aller.'],
        ['kukataza (interdire)', 'Mama amenikataza nisitoke usiku.', 'Maman m\'a interdit de sortir la nuit.'],
      ]),
      tx("Pour un ordre négatif, mets -si- dans le subjonctif : baba ameniambia nisitoke, papa m'a dit de ne pas sortir. Et attention : si c'est la MÊME personne qui veut et qui fait, on garde l'infinitif, comme à l'unité 5 : ninataka kwenda, je veux y aller. Mais ninataka uende, je veux que TU y ailles."),
      ex(['Baba ameniambia nirudi saa tatu.', "Papa m'a dit de rentrer à neuf heures."], ['Mama anataka tuzungumuze.', 'Maman veut que nous parlions.'], ['Wazazi wameniruhusu niende.', "Mes parents m'ont permis d'y aller."], ['Ameniambia nisitoke usiku.', "Il m'a dit de ne pas sortir la nuit."]),
      ast("Pour demander la permission poliment, la tournure la plus courante est « Ninaomba ruhusa ya… » (je demande la permission de…) : « Baba, ninaomba ruhusa ya kwenda kwa Riziki. » Et si la réponse est non, ne réponds pas « kwa nini ? » d'un ton sec : « Samahani, baba, tunaweza kuzungumuza ? » ouvre plus de portes."),
    ],
  },
  lecons: [
    {
      titre: 'Les règles de la maison',
      type: 'vocabulaire',
      mots: [
        nom('shauri', 'conseil', 'mashauri', '5/6 (ji-/ma-)', { note: "Kutoa shauri : donner un conseil. Mashauri mazuri : de bons conseils." }),
        verbe('kutii', 'obéir', { note: "Kutii wazazi : obéir à ses parents." }),
        nom('ruhusa', 'permission', null, '9/10 (n-)', { autres: ['autorisation'], v: true, note: "Kuomba ruhusa : demander la permission." }),
        verbe('kuruhusu', 'permettre', { autres: ['autoriser', 'laisser'], note: "Baba ameniruhusu : papa m'a permis." }),
        nom('sheria', 'règle', 'sheria', '9/10 (n-)', { autres: ['loi'], note: "Sheria za nyumba : les règles de la maison." }),
        nom('kijana', 'jeune', 'vijana', '7/8 (ki-/vi-)', { autres: ['adolescent', 'jeune homme'], note: "Mais l'accord se fait souvent comme pour une personne : kijana mzuri, vijana wengi." }),
        verbe('kuonya', 'avertir', { autres: ['mettre en garde'], note: "Nimekuonya ! : je t'ai prévenu !" }),
        nom('azabu', 'punition', 'azabu', '9/10 (n-)', { autres: ['sanction'], note: "Kupata azabu : être puni. En Tanzanie, on écrit adhabu." }),
      ],
      phrases: [
        p('Baba anatoa shauri zuri.', 'Papa donne un bon conseil.'),
        p('Watoto wanapashwa kutii wazazi.', 'Les enfants doivent obéir aux parents.'),
        p('Ninaomba ruhusa, mama.', 'Je demande la permission, maman.'),
        p('Baba hataniruhusu.', 'Papa ne me le permettra pas.'),
        p('Sheria za nyumba ni hizi.', 'Voici les règles de la maison.'),
        p('Neema ni kijana mzuri.', 'Neema est une bonne jeune fille.', { vfr: ['Neema est une gentille adolescente.'] }),
        p('Nimekuonya mara mbili!', "Je t'ai prévenue deux fois !"),
        p('Utapata azabu.', 'Tu seras punie.'),
      ],
    },
    {
      titre: 'Parler ensemble',
      type: 'vocabulaire',
      mots: [
        verbe('kuzungumuza', 'parler ensemble', { autres: ['discuter', 'causer', 'converser'], note: "La forme du Congo et des livres de l'école. Tuzungumuze : parlons-en. En Tanzanie, kuzungumza." }),
        verbe('kujivunia', 'être fier de', { note: "Ninakujivunia : je suis fier de toi." }),
        m('kutia moyo', 'encourager', 'expression', { f: ['ananitia', 'anatutia', 'wanatutia', 'ninakutia', 'nitakutia', 'unanitia'], note: "Mot à mot « mettre du cœur ». Ananitia moyo : il m'encourage." }),
        nom('heshima', 'respect', null, '9/10 (n-)', { autres: ['politesse'], note: "Kwa heshima : avec respect, poliment." }),
        nom('kiburi', 'orgueil', null, '7 (ki-)', { autres: ['insolence', 'arrogance'], note: "Usiwe na kiburi : ne fais pas l'insolent." }),
        verbe('kuamua', 'décider'),
        nom('ujana', 'jeunesse', null, '11 (u-)', { note: "De kijana, jeune : le u- fait une idée (unité 20)." }),
      ],
      phrases: [
        p('Tuzungumuze, mwanangu.', 'Parlons-en, mon enfant.'),
        p('Ninakujivunia, Neema.', 'Je suis fier de toi, Neema.'),
        p('Mama ananitia moyo kila siku.', "Maman m'encourage chaque jour."),
        p('Ongea na baba kwa heshima.', 'Parle à papa avec respect.'),
        p('Usiwe na kiburi!', "Ne fais pas l'insolente !"),
        p('Wazazi wameamua pamoja.', 'Les parents ont décidé ensemble.'),
        p('Ujana ni muda mzuri.', 'La jeunesse est un beau moment.'),
        p('Baba anajivunia matokeo yako.', 'Papa est fier de tes résultats.'),
      ],
    },
    {
      titre: 'Papa m\'a dit de rentrer tôt',
      type: 'grammaire',
      fiche: 'g-kuambia',
      mots: [
        verbe('kukataza', 'interdire', { autres: ['défendre'], note: "Toujours suivi d'un subjonctif négatif : amenikataza nisitoke, il m'a interdit de sortir. Tu connais déjà imekatazwa, c'est interdit (unité 23)." }),
      ],
      phrases: [
        p('Baba ameniambia nirudi mapema.', "Papa m'a dit de rentrer tôt."),
        p('Mama anataka usome.', 'Maman veut que tu étudies.'),
        p('Ninakuomba unisaidie.', "Je te demande de m'aider."),
        p('Wazazi wameniruhusu niende.', "Mes parents m'ont permis d'y aller."),
        p('Mama amenikataza nisitoke usiku.', "Maman m'a interdit de sortir la nuit."),
        p('Ameniambia nisiceze na simu.', "Il m'a dit de ne pas jouer avec le téléphone."),
        p('Baba anataka tuzungumuze.', 'Papa veut que nous parlions.'),
      ],
      exercices: [
        t('Baba ameniambia ___ mapema.', "Papa m'a dit de rentrer tôt.", ['nirudi', 'ninarudi', 'kurudi'], "Après kuambia, le verbe se met au subjonctif. Kurudi finit déjà par -i : il le garde, ni-rudi."),
        c('Comment dit-on « maman veut que tu étudies » ?', ['Mama anataka usome.', 'Mama anataka kusoma.', 'Mama anasoma.'], "Ce n'est pas maman qui étudie : subjonctif, u-som-e. Mama anataka kusoma, c'est « maman veut étudier »."),
        t('Mama amenikataza ___ usiku.', "Maman m'a interdit de sortir la nuit.", ['nisitoke', 'nitoke', 'ninatoka'], "Kukataza + subjonctif négatif : ni-si-tok-e."),
        c('« Ninataka kwenda » ou « Ninataka uende » : laquelle veut dire « je veux que tu y ailles » ?', ['Ninataka uende.', 'Ninataka kwenda.', 'Ninaenda.'], "Quand c'est une autre personne qui agit : le subjonctif, u-end-e."),
        t('Ninakuomba ___.', "Je te demande de m'aider.", ['unisaidie', 'ninakusaidia', 'nisaidie'], "La personne qui doit aider, c'est toi : u-ni-saidi-e."),
        c('« Ameniambia nisiceze na simu » veut dire :', ["Il m'a dit de ne pas jouer avec le téléphone.", "Il m'a dit de jouer avec le téléphone.", "Il ne m'a pas parlé au téléphone."], "Le -si- du subjonctif fait la défense : ni-si-cez-e."),
        t('Wazazi ___ niende.', "Mes parents m'ont permis d'y aller.", ['wameniruhusu', 'wamenikataza', 'wameniambia'], "Kuruhusu : permettre. Kukataza, c'est le contraire."),
        c('Comment demander poliment la permission à ton père ?', ['Baba, ninaomba ruhusa ya kwenda.', 'Baba, nitaenda tu.', 'Baba, niruhusu sasa!'], "Ninaomba ruhusa : je demande la permission. Les deux autres sont des phrases justes, mais impolies."),
      ],
    },
    {
      titre: 'La fête de samedi',
      type: 'dialogue',
      mots: [
        verbe('kuahidi', 'promettre', { note: "Ninakuahidi : je te le promets. La promesse : ahadi (unité 20)." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Jeudi soir, à Uvira, dans le quartier Kalundu. Riziki, l'amie de Neema, fête ses seize ans samedi soir. Neema attend que son père ait fini de manger pour lui parler.",
        personnes: { A: 'Neema', B: 'Baba Bulambo' },
        repliques: [
          r('A', 'Baba, ninaomba ruhusa ya kwenda kwa Riziki Jumamosi.', 'Papa, je demande la permission d\'aller chez Riziki samedi.'),
          r('B', 'Jumamosi usiku? Hapana. Unajua sheria ya nyumba.', 'Samedi soir ? Non. Tu connais la règle de la maison.'),
          r('A', 'Samahani, baba, tunaweza kuzungumuza?', 'Pardon, papa, on peut en parler ?'),
          r('B', 'Sawa. Sema, ninasikiliza.', "D'accord. Parle, j'écoute."),
          r('A', 'Ni siku ya kuzaliwa ya Riziki. Mama yake atakuwa pale.', "C'est l'anniversaire de Riziki. Sa mère sera là."),
          r('B', 'Na utarudi saa ngapi?', 'Et tu rentreras à quelle heure ?'),
          r('A', 'Saa tatu. Kaka anaweza kunisindikiza.', 'À neuf heures. Mon frère peut m\'accompagner.'),
          r('B', 'Sawa. Ninakuruhusu, lakini urudi saa tatu.', "Bon. Je te le permets, mais rentre à neuf heures."),
          r('A', 'Ninakuahidi, baba. Asante sana!', 'Je te le promets, papa. Merci beaucoup !'),
          r('B', 'Umezungumuza kwa heshima. Ninakujivunia.', "Tu as parlé avec respect. Je suis fier de toi."),
        ],
      },
      exercices: [
        c('Que demande Neema à son père ?', ["La permission d'aller chez Riziki samedi", "De l'argent pour un cadeau", 'Un nouveau téléphone'], "« Ninaomba ruhusa ya kwenda kwa Riziki Jumamosi »."),
        c('Que répond le père au début ?', ['Non, à cause de la règle de la maison', 'Oui, tout de suite', "Qu'il doit demander à la mère"], "« Hapana. Unajua sheria ya nyumba »."),
        c('À quelle heure Neema doit-elle rentrer ?', ['À neuf heures', 'À minuit', 'À six heures'], "« Saa tatu » : à neuf heures du soir (la troisième heure après six heures)."),
        c('Pourquoi le père est-il fier de Neema ?', ['Elle a parlé avec respect', 'Elle a eu de bonnes notes', 'Elle a fait la cuisine'], "« Umezungumuza kwa heshima. Ninakujivunia »."),
      ],
    },
  ],
};
