// Niveau 4, unité 34 : Projets et avenir (contrat §13).
// Mots relevés dans le corpus de textes traduits (édition « Swahili (Congo) ») :
// ndoto, mpango (mipango), maisha, kujikaza, ufundi, barua, ujuzi, kufukuza,
// mfanyakazi, kuendelea, kuvumilia, uvumilivu, wakati wenye kuja.
// Sans exemple sûr (aVerifier) : lengo, mkubwa wa kazi, kuajiri.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u34',
  titre: 'Projets et avenir',
  objectif: "Parler de ton rêve et de ton projet, chercher du travail et parler au patron, dire ce qui arrivera si… (nikipata kazi…), et ne pas abandonner après un échec.",
  grammaire: ['g-ki'],
  nomsPropres: 'kolwezi kaponda kafula ngandu kabwe katanga lualaba',
  formes: { 'u34-l3': ['nikiwa', 'ukiwa', 'akiwa', 'tukiwa', 'wakiwa'] },
  culture: {
    titre: 'Kujikaza',
    texte: "À Kolwezi, au cœur du pays du cuivre et du cobalt, beaucoup de jeunes rêvent d'un emploi dans les mines. Mais la plupart des métiers s'apprennent ailleurs : chez le mécanicien du quartier, le soudeur, la couturière, l'électricien. On y entre comme apprenti, souvent sans salaire au début, et on apprend « kazini », sur le tas, en regardant le fundi, le maître artisan.\n\nLe mot qu'on entend pour « faire des efforts », au Congo, c'est kujikaza, mot à mot « se serrer soi-même », comme on serre une vis. Les textes traduits au Congo l'emploient sans cesse : « inaomba kujikaza », il faut s'accrocher. En Tanzanie, on dit plutôt kujitahidi. Et pour celui qui ne lâche pas, on parle d'uvumilivu, la persévérance, ce qui reste quand on a échoué une fois et qu'on recommence.",
  },
  fiche: {
    id: 'g-ki',
    titre: 'Si je trouve du travail… : le -ki- du « si »',
    resume: "Pour dire « si » (une condition), glisse -ki- dans le verbe à la place du temps : nikipata kazi, nitasaidia familia (si je trouve du travail, j'aiderai la famille). La suite est souvent au futur.",
    blocs: [
      tx("Le français met « si » devant le verbe : si je trouve du travail. Le kiswahili n'a pas besoin de mot à part : il remplace le morceau du temps (-na-, -li-, -ta-) par -ki-. Ni-na-pata (je trouve) devient ni-ki-pata (si je trouve). La deuxième moitié de la phrase, ce qui arrivera alors, se met d'habitude au futur : nikipata kazi, nitasaidia familia."),
      tab(['Personne', 'Si… (-ki-)', 'Exemple'], [
        ['je', 'nikipata', 'Nikipata kazi, nitasaidia familia.'],
        ['tu', 'ukijikaza', 'Ukijikaza, utafaulu.'],
        ['il, elle', 'akishindwa', 'Akishindwa, atajaribu tena.'],
        ['nous', 'tukiendelea', 'Tukiendelea, tutafika.'],
        ['ils, elles', 'wakikuajiri', 'Wakikuajiri, utapata mshahara.'],
        ['avec kuwa', 'nikiwa na…', 'Nikiwa na feza, nitafungua duka.'],
      ]),
      tx("Le négatif du « si » est un peu à part : on dit -sipo- au lieu de -ki- : usipojikaza, utashindwa, si tu ne fais pas d'efforts, tu échoueras. Retiens surtout la forme positive, c'est elle que tu entendras le plus."),
      ex(['Nikipata kazi, nitasaidia familia.', "Si je trouve du travail, j'aiderai ma famille."], ['Ukijikaza, utafaulu.', 'Si tu fais des efforts, tu réussiras.'], ['Akishindwa, atajaribu tena.', "S'il échoue, il réessaiera."], ['Nikiwa na feza, nitafungua duka.', "Si j'ai de l'argent, j'ouvrirai une boutique."]),
      ast("Au Congo, tu entendras aussi kama suivi du verbe ordinaire : « kama nitapata kazi », si je trouve du travail ; « kama unaona… », si tu vois… Les deux se comprennent partout. Et attention : -ki- ne se met jamais avec -ta- dans le même verbe. On dit nikipata, jamais « nikitapata »."),
    ],
  },
  lecons: [
    {
      titre: 'Mon rêve',
      type: 'vocabulaire',
      mots: [
        nom('ndoto', 'rêve', 'ndoto', '9/10 (n-)', { note: "Le rêve de la nuit comme celui de la vie : ndoto yangu ni kuwa fundi, mon rêve, c'est d'être artisan." }),
        nom('mpango', 'projet', 'mipango', '3/4 (m-/mi-)', { autres: ['plan', 'programme'], note: "De kupanga, organiser (unité 30)." }),
        nom('maisha', 'vie', null, '6 (ma-)', { note: "Toujours au pluriel : maisha yangu, ma vie ; maisha ni mazuri, la vie est belle." }),
        nom('lengo', 'but', 'malengo', '5/6 (ji-/ma-)', { autres: ['objectif'], v: true }),
        verbe('kujikaza', 'faire des efforts', { autres: ["s'appliquer", "s'accrocher"], note: "Le mot du Congo, mot à mot « se serrer soi-même ». En Tanzanie, on dit kujitahidi." }),
        nom('ufundi', 'métier', null, '11 (u-)', { autres: ['savoir-faire', 'technique'], note: "De fundi, l'artisan (unité 24). Shule ya ufundi : l'école professionnelle." }),
        nom('ujuzi', 'savoir', null, '11 (u-)', { autres: ['compétence', 'connaissances'], note: "De kujua, savoir." }),
      ],
      phrases: [
        p('Ndoto yangu ni kuwa fundi.', "Mon rêve, c'est d'être artisan."),
        p('Kaponda ana mpango mzuri.', 'Kaponda a un bon projet.'),
        p('Maisha ni magumu sasa.', 'La vie est dure en ce moment.'),
        p('Lengo langu ni kufungua duka.', "Mon but, c'est d'ouvrir une boutique."),
        p('Jikaze, mwanangu!', 'Accroche-toi, mon enfant !'),
        p('Ufundi ni kazi nzuri.', 'Un métier manuel, c\'est un bon travail.'),
        p('Ana ujuzi mwingi.', 'Il a beaucoup de savoir-faire.'),
        p('Tunapanga maisha yetu.', 'Nous préparons notre vie.', { vfr: ['Nous organisons notre vie.'] }),
      ],
    },
    {
      titre: 'Chercher du travail',
      type: 'vocabulaire',
      mots: [
        m('mkubwa wa kazi', 'patron', 'expression', { autres: ['chef', 'employeur'], v: true, note: "Mot à mot « le grand du travail ». Au Congo, on dit aussi mukubwa wa kazi, ou simplement patron." }),
        nom('barua', 'lettre', 'barua', '9/10 (n-)', { note: "Barua ya kuomba kazi : la lettre de demande d'emploi." }),
        verbe('kuajiri', 'embaucher', { autres: ['engager'], v: true }),
        verbe('kufukuza', 'renvoyer', { autres: ['chasser', 'licencier'], note: "Wamemfukuza kazini : on l'a renvoyé du travail." }),
        nom('mfanyakazi', 'travailleur', 'wafanyakazi', '1/2 (m-/wa-)', { autres: ['employé', 'ouvrier'], note: "De kufanya kazi, travailler. Au Congo, on entend aussi mufanyakazi." }),
        m('kazini', 'au travail', 'adverbe', { autres: ['sur le lieu de travail'], note: "Kazi + -ni : au travail. Ninaenda kazini : je vais au travail." }),
      ],
      phrases: [
        p('Kaponda anatafuta kazi.', 'Kaponda cherche du travail.'),
        p('Mkubwa wa kazi iko ofisini.', 'Le patron est au bureau.'),
        p('Nimeandika barua ya kuomba kazi.', "J'ai écrit une lettre de demande d'emploi."),
        p('Bwana Ngandu atakuajiri.', "Monsieur Ngandu va t'embaucher."),
        p('Usicelewe, watakufukuza!', 'Ne sois pas en retard, on te renverra !'),
        p('Bwana Ngandu ana wafanyakazi watano.', 'Monsieur Ngandu a cinq employés.'),
        p('Kesho ninaenda kazini mapema.', 'Demain, je vais au travail tôt.'),
        p('Mkubwa wa kazi amenipa kazi.', "Le patron m'a donné du travail."),
      ],
    },
    {
      titre: 'Si je trouve du travail…',
      type: 'grammaire',
      fiche: 'g-ki',
      mots: [
        verbe('kuendelea', 'continuer', { autres: ['poursuivre', 'avancer'], note: "Endelea ! : continue ! Kuendelea na shule : poursuivre ses études." }),
      ],
      phrases: [
        p('Nikipata kazi, nitasaidia familia.', "Si je trouve du travail, j'aiderai ma famille."),
        p('Ukijikaza, utafaulu.', 'Si tu fais des efforts, tu réussiras.'),
        p('Akishindwa, atajaribu tena.', "S'il échoue, il réessaiera."),
        p('Tukiendelea, tutafika.', 'Si nous continuons, nous y arriverons.'),
        p('Nikiwa na feza, nitafungua duka.', "Si j'ai de l'argent, j'ouvrirai une boutique."),
        p('Ukicelewa, mkubwa wa kazi atakasirika.', 'Si tu es en retard, le patron se fâchera.'),
        p('Endelea, usiace!', "Continue, n'abandonne pas !"),
      ],
      exercices: [
        t('___ kazi, nitasaidia familia.', "Si je trouve du travail, j'aiderai ma famille.", ['Nikipata', 'Ninapata', 'Nilipata'], "Pour « si », le -ki- remplace le temps : ni-ki-pata."),
        c('Comment dit-on « si tu fais des efforts, tu réussiras » ?', ['Ukijikaza, utafaulu.', 'Unajikaza, umefaulu.', 'Ulijikaza, ulifaulu.'], "U-ki-jikaza : si tu fais des efforts. Puis le futur : u-ta-faulu."),
        t('Akishindwa, ___ tena.', "S'il échoue, il réessaiera.", ['atajaribu', 'alijaribu', 'amejaribu'], "Après le « si », ce qui arrivera se met au futur : a-ta-jaribu."),
        c('« Tukiendelea, tutafika » veut dire :', ['Si nous continuons, nous y arriverons.', 'Nous avons continué et nous sommes arrivés.', 'Nous ne continuerons pas.'], "Tu-ki-endelea : si nous continuons."),
        t('___ na feza, nitafungua duka.', "Si j'ai de l'argent, j'ouvrirai une boutique.", ['Nikiwa', 'Nina', 'Nilikuwa'], "Avec kuwa na (avoir) : ni-ki-wa na, si j'ai."),
        c('Laquelle de ces formes est juste ?', ['nikipata', 'nikitapata', 'nikinapata'], "-ki- prend la place du temps : jamais -ki- et -ta- ensemble."),
        t('Endelea, ___!', "Continue, n'abandonne pas !", ['usiace', 'uace', 'niace'], "U-si-ac-e : ne laisse pas, n'abandonne pas. Kuaca (unité 31) : arrêter, laisser."),
        c('Ton petit frère a peur de rater son examen. Que lui dis-tu ?', ['Ukijikaza, utafaulu.', 'Ukishindwa, utafaulu.', 'Ukilala, utafaulu.'], "Si tu fais des efforts, tu réussiras : u-ki-jikaza."),
      ],
    },
    {
      titre: "Ne pas abandonner",
      type: 'dialogue',
      mots: [
        verbe('kuvumilia', 'persévérer', { autres: ['tenir bon', 'supporter', 'endurer'], note: "Vumilia ! : tiens bon ! La persévérance : uvumilivu." }),
        nom('uvumilivu', 'persévérance', null, '11 (u-)', { autres: ['patience', 'endurance'] }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Fin de journée, au garage de Bwana Ngandu, à Kolwezi. Kaponda, apprenti depuis deux semaines, n'a pas réussi à réparer le moteur d'une moto. Il range ses outils en silence, prêt à ne plus revenir.",
        personnes: { A: 'Bwana Ngandu', B: 'Kaponda' },
        repliques: [
          r('A', 'Kaponda, kwa nini uko kimya leo?', 'Kaponda, pourquoi tu ne dis rien aujourd\'hui ?'),
          r('B', 'Nimeshindwa kutengeneza pikipiki, bwana.', "Je n'ai pas réussi à réparer la moto, patron."),
          r('A', 'Na sasa unataka kuaca kazi?', 'Et maintenant, tu veux abandonner le travail ?'),
          r('B', 'Ndiyo. Sina ujuzi. Sitaweza.', "Oui. Je n'ai pas le savoir-faire. Je n'y arriverai pas."),
          r('A', 'Sikiliza. Mimi pia nilishindwa mara nyingi.', "Écoute. Moi aussi, j'ai échoué souvent."),
          r('B', 'Wewe? Lakini wewe ni fundi mkubwa!', 'Toi ? Mais tu es un grand mécanicien !'),
          r('A', 'Kwa sababu niliendelea. Ufundi unaomba uvumilivu.', "Parce que j'ai continué. Le métier demande de la persévérance."),
          r('B', 'Basi nikijikaza, nitaweza kama wewe?', "Alors, si je fais des efforts, j'y arriverai comme toi ?"),
          r('A', 'Ndiyo. Ukivumilia, utakuwa fundi mzuri.', 'Oui. Si tu tiens bon, tu deviendras un bon mécanicien.'),
          r('B', 'Asante, bwana. Kesho nitakuja mapema.', 'Merci, patron. Demain, je viendrai tôt.'),
        ],
      },
      exercices: [
        c("Pourquoi Kaponda est-il triste ?", ["Il n'a pas réussi à réparer une moto", 'Il a été renvoyé', "Il n'a pas reçu son salaire"], "« Nimeshindwa kutengeneza pikipiki » : je n'ai pas réussi à réparer la moto."),
        c('Que veut faire Kaponda ?', ['Abandonner le travail', 'Acheter une moto', 'Changer de patron'], "« Unataka kuaca kazi ? — Ndiyo »."),
        c('Que raconte Bwana Ngandu ?', ["Qu'il a échoué souvent, lui aussi", "Qu'il n'a jamais échoué", "Qu'il va le renvoyer"], "« Mimi pia nilishindwa mara nyingi »."),
        c('Que décide Kaponda à la fin ?', ['De revenir tôt le lendemain', "De chercher un autre travail", "De retourner à l'école"], "« Kesho nitakuja mapema »."),
      ],
    },
  ],
};
