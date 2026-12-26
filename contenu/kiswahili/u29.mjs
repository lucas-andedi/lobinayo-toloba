// Niveau 4, unité 29 : L'amitié (contrat §13).
// Mots relevés dans le corpus de textes traduits (édition « Swahili (Congo) ») :
// kuamini, mwaminifu, siri, kuambia, kufica, kutunza, kusaliti, kugombana,
// kukosea, kuumiza, kudanganya, msamaha (musamaha), kucekelea, kuweza, hakika,
// kikundi, kukataa, kulazimisha.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u29',
  titre: "L'amitié",
  objectif: "Parler d'un vrai ami, de confiance et de secret, se disputer et se réconcilier, demander pardon, et savoir dire non à la bande.",
  grammaire: ['g-kuweza'],
  nomsPropres: 'goma kahindo masika kasereka kahambu kivu birere',
  culture: {
    titre: 'Mwenzangu',
    texte: "Pour parler de ses amis, on dit bien sûr rafiki, au pluriel marafiki. Mais à Goma, entre élèves, tu entendras aussi sans cesse mwenzangu, « mon compagnon, celui qui est avec moi » : celui de ton banc, de ta rue, de ton équipe. Wenzangu, ce sont « les miens », la petite bande avec qui l'on rentre de l'école.\n\nUn ami, au Congo, ne reste pas à la porte. Il salue les parents, il mange à la maison, il est envoyé au marché comme les enfants de la famille, et la mère de ton ami peut te gronder comme son propre fils. C'est aussi pour cela qu'une trahison fait si mal : quand un secret circule, c'est vite tout le quartier qui le sait. D'où le conseil qu'on donne aux jeunes : « Usimwambie kila mtu siri yako », ne confie pas ton secret à n'importe qui.",
  },
  fiche: {
    id: 'g-kuweza',
    titre: 'Je peux, je ne peux pas : kuweza et l\'infinitif',
    resume: "Pour dire « pouvoir », conjugue kuweza et mets l'autre verbe à l'infinitif, avec ku- : ninaweza kukusaidia (je peux t'aider), siwezi kuja (je ne peux pas venir).",
    blocs: [
      tx("En français, après « pouvoir », le verbe reste à l'infinitif : je peux venir. Le kiswahili fait exactement pareil. Seul kuweza se conjugue ; le second verbe garde son ku- : ninaweza kuja, je peux venir ; tunaweza kuceza, nous pouvons jouer. Si tu veux un « me, te, le » sur le second verbe, il se colle après le ku- : unaweza kuniamini, tu peux me faire confiance ; siwezi kukuambia, je ne peux pas te le dire."),
      tab(['Temps', 'Oui', 'Non'], [
        ['présent', 'ninaweza kuja (je peux venir)', 'siwezi kuja (je ne peux pas venir)'],
        ['passé', 'niliweza kuja (j\'ai pu venir)', 'sikuweza kuja (je n\'ai pas pu venir)'],
        ['futur', 'nitaweza kuja (je pourrai venir)', 'sitaweza kuja (je ne pourrai pas venir)'],
        ['question', 'Unaweza kunisaidia? (peux-tu m\'aider ?)', 'Huwezi kunisaidia? (tu ne peux pas m\'aider ?)'],
      ]),
      tx("Au négatif du présent, kuweza suit la règle de l'unité 5 : le -na- tombe et le -a final devient -i. Ninaweza → siwezi ; unaweza → huwezi ; anaweza → hawezi ; tunaweza → hatuwezi. Et pour dire qu'une chose est possible, sans personne : inawezekana, c'est possible ; haiwezekani, c'est impossible."),
      ex(['Unaweza kuniamini.', 'Tu peux me faire confiance.'], ['Siwezi kukuambia siri yake.', 'Je ne peux pas te dire son secret.'], ['Sikuweza kuja jana.', "Je n'ai pas pu venir hier."], ['Je, unaweza kunisamehe?', 'Est-ce que tu peux me pardonner ?']),
      ast("Siwezi tout seul, c'est aussi « je n'en peux plus » ou « je n'y arrive pas » : « Siwezi, nimecoka ! ». Et ne confonds pas avec sijui, je ne sais pas : siwezi kuogelea, je ne peux pas nager (aujourd'hui, j'ai mal au bras) ; sijui kuogelea, je ne sais pas nager (je n'ai jamais appris)."),
    ],
  },
  lecons: [
    {
      titre: 'Un vrai ami',
      type: 'vocabulaire',
      mots: [
        verbe('kuamini', 'faire confiance', { autres: ['croire', 'se fier à'], note: "Ninakuamini : je te fais confiance. Usimwamini : ne lui fais pas confiance." }),
        m('-aminifu', 'digne de confiance', 'adjectif', { autres: ['fidèle', 'loyal', 'honnête'], note: "Rafiki mwaminifu : un ami fidèle, sur qui on peut compter. Au Congo, on entend aussi muaminifu." }),
        nom('siri', 'secret', 'siri', '9/10 (n-)', { note: "Kwa siri : en secret. Kutunza siri : garder un secret." }),
        verbe('kuambia', 'dire à', { autres: ['raconter à'], note: "Toujours avec la personne dans le verbe : aliniambia, il m'a dit ; usimwambie, ne lui dis pas. Kusema, c'est « dire » tout court." }),
        verbe('kufica', 'cacher', { note: "Cacher quelque chose. Se cacher soi-même, c'est kuficama (unité 26). En Tanzanie, on écrit kuficha." }),
        verbe('kutunza', 'garder', { autres: ['prendre soin de', 'conserver'], note: "Kutunza siri : garder un secret. Kutunza mtoto : prendre soin d'un enfant." }),
        verbe('kusaliti', 'trahir'),
      ],
      phrases: [
        p('Masika ni rafiki mwaminifu.', 'Masika est une amie fidèle.'),
        p('Ninakuamini, rafiki yangu.', 'Je te fais confiance, mon amie.'),
        p('Nina siri moja.', "J'ai un secret."),
        p('Usimwambie mtu.', 'Ne le dis à personne.'),
        p('Kahindo anafica buku yake.', 'Kahindo cache son cahier.'),
        p('Tunza siri yangu, tafazali.', "Garde mon secret, s'il te plaît."),
        p('Rafiki wa kweli hasaliti.', 'Un vrai ami ne trahit pas.'),
        p('Aliniambia ukweli.', "Elle m'a dit la vérité."),
      ],
    },
    {
      titre: 'La dispute',
      type: 'vocabulaire',
      mots: [
        verbe('kugombana', 'se disputer', { autres: ['se quereller'], note: "La dispute elle-même : ugomvi (unité 20). Wamegombana : ils se sont disputés." }),
        verbe('kukosea', 'avoir tort', { autres: ['se tromper', 'faire une faute'], note: "Nimekosea : j'ai eu tort, je me suis trompé. Kosa (unité 19) : la faute." }),
        verbe('kuumiza', 'faire du mal', { autres: ['blesser', 'faire de la peine'], note: "Umeniumiza : tu m'as fait mal, tu m'as blessé (au corps ou au cœur)." }),
        verbe('kudanganya', 'mentir à', { autres: ['tromper', 'duper'], note: "Usinidanganye ! : ne me mens pas !" }),
        verbe('kucekelea', 'se moquer de', { autres: ['rire de quelqu\'un'], note: "Un mot des livres de l'école. Wanamcekelea : ils se moquent de lui." }),
        verbe('kuomba', 'demander', { note: "Kuomba msamaha : demander pardon. Kuomba ruhusa : demander la permission." }),
        nom('msamaha', 'pardon', null, '3 (m-)', { note: "Ninakuomba msamaha : je te demande pardon. Au Congo, on entend aussi musamaha." }),
      ],
      phrases: [
        p('Kahindo na Masika wamegombana.', 'Kahindo et Masika se sont disputées.'),
        p('Nimekosea, rafiki yangu.', "J'ai eu tort, mon amie."),
        p('Umeniumiza sana.', "Tu m'as fait beaucoup de peine."),
        p('Usinidanganye tena!', 'Ne me mens plus !'),
        p('Wanafunzi wanamcekelea Kahindo.', 'Les élèves se moquent de Kahindo.'),
        p('Ninakuomba msamaha.', 'Je te demande pardon.'),
        p('Kwa nini umeniambia uongo?', "Pourquoi m'as-tu menti ?"),
        p('Usimcekelee rafiki yako.', 'Ne te moque pas de ton ami.'),
      ],
    },
    {
      titre: 'Tu peux me faire confiance',
      type: 'grammaire',
      fiche: 'g-kuweza',
      mots: [
        verbe('kuweza', 'pouvoir', { note: "Toujours suivi d'un infinitif : ninaweza kuja, je peux venir. Siwezi : je ne peux pas." }),
        nom('hakika', 'certitude', null, '9/10 (n-)', { autres: ['assurance'], note: "Una hakika ? : tu es sûr ? Nina hakika : j'en suis sûr. Kwa hakika : certainement." }),
      ],
      phrases: [
        p('Unaweza kuniamini.', 'Tu peux me faire confiance.'),
        p('Siwezi kukuambia siri yake.', 'Je ne peux pas te dire son secret.'),
        p('Sikuweza kuja jana.', "Je n'ai pas pu venir hier."),
        p('Unaweza kunisamehe?', 'Tu peux me pardonner ?'),
        p('Masika hawezi kutunza siri.', 'Masika ne sait pas garder un secret.', { vfr: ['Masika ne peut pas garder un secret.'] }),
        p('Una hakika?', 'Tu es sûre ?'),
        p('Kesho tutaweza kuongea.', 'Demain, nous pourrons parler.'),
      ],
      exercices: [
        t('Ninaweza ___ kesho.', 'Je peux venir demain.', ['kuja', 'ninakuja', 'nilikuja'], "Après kuweza, le second verbe reste à l'infinitif, avec ku- : kuja."),
        c('Comment dit-on « je ne peux pas » ?', ['siwezi', 'sijui', 'sitaki'], "Siwezi : je ne peux pas. Sijui : je ne sais pas ; sitaki : je ne veux pas."),
        t('Unaweza ___?', 'Tu peux me pardonner ?', ['kunisamehe', 'kukusamehe', 'kumsamehe'], "« Me » se dit -ni-, collé après ku- : ku-ni-samehe."),
        c('« Sikuweza kuja jana » veut dire :', ["Je n'ai pas pu venir hier.", 'Je ne pourrai pas venir demain.', 'Je ne veux pas venir.'], "Si-ku-weza : le négatif du passé. Jana : hier."),
        t('Masika ___ kutunza siri.', 'Masika ne sait pas garder un secret.', ['hawezi', 'siwezi', 'huwezi'], "Pour « elle », le négatif commence par ha- : ha-wezi."),
        c('Quelle phrase veut dire « nous pourrons parler demain » ?', ['Kesho tutaweza kuongea.', 'Kesho tunaweza kuongea?', 'Jana tuliweza kuongea.'], "Tu-ta-weza : nous pourrons. Kesho : demain."),
        c('Ton ami doute de toi. Que lui dis-tu ?', ['Unaweza kuniamini.', 'Siwezi kukuamini.', 'Huwezi kuniambia.'], "Unaweza kuniamini : tu peux me faire confiance."),
        t('Una ___? Ni kweli?', "Tu es sûr ? C'est vrai ?", ['hakika', 'siri', 'msamaha'], "Una hakika ? : tu es sûr ? mot à mot « tu as la certitude ? »."),
      ],
    },
    {
      titre: 'La bande de Kasereka',
      type: 'dialogue',
      mots: [
        nom('kikundi', 'groupe', 'vikundi', '7/8 (ki-/vi-)', { autres: ['bande'] }),
        verbe('kukataa', 'refuser', { autres: ['dire non'], note: "Ninakataa : je refuse." }),
        verbe('kulazimisha', 'forcer', { autres: ['obliger'], note: "De lazima, il faut (unité 16). Usinilazimishe : ne me force pas." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Mercredi, à la récréation, dans la cour de l'école à Goma. Kasereka et sa bande veulent filer au bord du lac au lieu d'aller au cours de l'après-midi, et ils veulent emmener Kahindo. Masika, réconciliée avec elle, est à ses côtés.",
        personnes: { A: 'Kasereka', B: 'Kahindo' },
        repliques: [
          r('A', 'Kahindo, twende ziwani na kikundi cetu!', 'Kahindo, viens au lac avec notre bande !'),
          r('B', 'Sasa? Tuna masomo mcana.', "Maintenant ? On a cours cet après-midi."),
          r('A', 'Masomo si kitu. Wote wanakuja.', "Les cours, ce n'est rien. Tout le monde vient."),
          r('B', 'Hapana. Ninakataa.', 'Non. Je refuse.'),
          r('A', 'Unaogopa? Watu watakucekelea!', 'Tu as peur ? Les gens vont se moquer de toi !'),
          r('B', 'Waceke. Usinilazimishe, Kasereka.', "Qu'ils rient. Ne me force pas, Kasereka."),
          r('A', 'Na Masika? Yeye anakuja?', 'Et Masika ? Elle vient, elle ?'),
          r('B', 'Hapana. Masika anabaki na mimi.', 'Non. Masika reste avec moi.'),
          r('A', 'Sawa basi, mubaki!', 'Bon, eh bien, restez !'),
          r('B', 'Tunabaki. Rafiki wa kweli hakulazimishi.', "On reste. Un vrai ami ne te force pas."),
        ],
      },
      exercices: [
        c('Que veut faire la bande de Kasereka ?', ['Aller au lac au lieu du cours', 'Jouer au football après le cours', 'Réviser ensemble'], "« Twende ziwani » alors qu'il y a cours l'après-midi : « tuna masomo mcana »."),
        c('Que répond Kahindo ?', ['Elle refuse', 'Elle accepte', 'Elle demande la permission à sa mère'], "« Hapana. Ninakataa » : non, je refuse."),
        c('Comment Kasereka essaie-t-il de la convaincre ?', ['Il dit que les autres vont se moquer d\'elle', 'Il lui offre un cadeau', 'Il lui promet de l\'aider en maths'], "« Watu watakucekelea » : les gens vont se moquer de toi."),
        c('Que fait Masika ?', ['Elle reste avec Kahindo', 'Elle part avec la bande', 'Elle va le dire au directeur'], "« Masika anabaki na mimi » : Masika reste avec moi."),
      ],
    },
  ],
};
