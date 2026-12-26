// Unité 33 (niveau 4, la vie de tous les jours) : Téléphone et écrans. Le
// feuilleton : à Tshikapa, quartier Mabondo, Kasonga, quinze ans, sa grande
// sœur Luiza, étudiante, et leur grand-mère, Kaku Mbuyi, restée au village.
// Les messages et les photos pour la grand-mère, les nuits passées devant les
// films, ce qu'on écrit et envoie à quelqu'un, puis l'appel du dimanche.
// Mots relevés dans le corpus de textes traduits (contrat §13) : mesaje,
// kutuma, foto, kuandamuna, enternete, filme, programe, kufundilangana,
// kupicisha diba, ciamu, kufundila, kutumina.
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-applicatif',
    titre: 'Écrire à, acheter pour : -il-, -el-',
    resume: "Pour dire « à quelqu'un » ou « pour quelqu'un », on glisse -il- (ou -el-) avant la dernière voyelle du verbe : kufunda, écrire ; kufundila, écrire à. Luiza udi ufundila kaku mesaje : Luiza écrit un message à grand-mère.",
    blocs: [
      texte("En français, on ajoute un petit mot : écrire à grand-mère, acheter pour Kasonga. Le ciluba, lui, change le verbe. Il glisse -il- juste avant le a final : kufunda, écrire, devient kufundila, écrire à ; kutuma, envoyer, devient kutumina, envoyer à (après un m ou un n, le l devient n). Puis il met la personne tout de suite après le verbe, et la chose ensuite."),
      tableau(['Verbe', 'À ou pour quelqu’un', 'Exemple'], [
        ['kufunda, écrire', 'kufundila, écrire à', 'Luiza udi ufundila kaku mesaje.'],
        ['kutuma, envoyer', 'kutumina, envoyer à', 'Kasonga udi utumina kaku foto.'],
        ['kusumba, acheter', 'kusumbila, acheter pour', 'Tatu udi usumbila Kasonga telefone.'],
        ['kuenza, faire', 'kuenzela, faire pour', 'Kasonga udi uenzela kaku mudimu.'],
        ['kuamba, dire', 'kuambila, dire à', 'Ambila kaku moyo.']
      ]),
      texte("Quand le verbe contient un e ou un o, -il- devient -el- : kuenza, kuenzela. Tu l'as déjà rencontré avec kuenda, marcher, et wendela. Et pour « me », « te », glisse la personne devant le verbe, comme dans ndi nkulomba : ndi nkufundila, je t'écris ; udi untumina, tu m'envoies."),
      exemples(
        X('Luiza udi ufundila kaku mesaje.', 'Luiza écrit un message à grand-mère.'),
        X('Kasonga udi utumina kaku foto.', 'Kasonga envoie une photo à grand-mère.'),
        X('Tatu udi usumbila Kasonga telefone.', 'Papa achète un téléphone pour Kasonga.'),
        X('Ambila kaku moyo.', 'Dis bonjour à grand-mère.'),
        X('Ndi nkufundila mesaje.', "Je t'écris un message."),
        X('Ndi nkutumina foto.', "Je t'envoie une photo."),
        X('Kasonga udi uenzela kaku mudimu.', 'Kasonga travaille pour grand-mère.', true)
      ),
      astuce("Fais attention à l'ordre : ufundila kaku mesaje, mot à mot « écrit-à grand-mère un message ». La personne vient d'abord, la chose ensuite. Si tu dis ufunda kaku, tu dis presque « tu écris grand-mère » : il manque le à.")
    ]
  }
];

const kasonga = (pose, regard, bulle = null, tenue = 'tshirt', tient = null) => Pe('Kasonga', 'ado', 'm', tenue, 'cacao', 'courts', pose, regard, tient, bulle);
const luiza = (pose, regard, bulle = null, tenue = 'robe', tient = null) => Pe('Luiza', 'adulte', 'f', tenue, 'noisette', 'nattes', pose, regard, tient, bulle);

export const unite = {
  id: 'u33',
  titre: 'Téléphone et écrans',
  objectif: 'Écrire et envoyer un message ou une photo, répondre, parler d’internet, des films et des applications, du temps passé devant les écrans, et dire ce qu’on fait pour quelqu’un.',
  grammaire: ['g-applicatif'],
  culture: {
    titre: 'Le téléphone de la famille',
    texte:
      "À Tshikapa comme ailleurs au Kasaï, le téléphone relie la ville et le village. Les grands-parents restés à Kamonia ou au bord de la Lovua ont souvent un petit téléphone à touches, et ce sont les petits-enfants qui écrivent les messages, mesaje, qui envoient les photos, foto, et qui achètent le crédit au kiosque du coin. Le dimanche, l'appel au village est un rendez-vous : on passe le téléphone de main en main, chacun dit moyo, et la grand-mère demande des nouvelles de tout le monde, un par un.\n\nLes jeunes, eux, vivent avec internet, enternete, sur leurs applications, programe, et regardent des films, filme, tard dans la nuit. Beaucoup de parents s'en inquiètent. Les mots pour le dire existent déjà : kupicisha diba, passer du temps. Le tout est de savoir avec qui et à quoi on le passe."
  },
  lecons: [
    {
      id: 'u33-l1', titre: 'Messages et photos', type: 'vocabulaire',
      lex: [
        L('mesaje', 'mesaje', 'message', 'nom', { af: ['SMS', 'texto'], cl: '9/10 (invariable)', ex: ['Kasonga udi ufunda mesaje.', 'Kasonga écrit un message.'], note: 'Du français « message ».' }),
        L('kutuma', 'kutuma', 'envoyer', 'verbe', { ex: ['Kasonga udi utuma mesaje.', 'Kasonga envoie un message.'] }),
        L('foto', 'foto', 'photo', 'nom', { cl: '9/10 (invariable)', ex: ['Luiza udi ne foto wa kaku.', 'Luiza a une photo de grand-mère.'] }),
        L('kuandamuna', 'kuandamuna', 'répondre', 'verbe', { ex: ['Kaku udi wandamuna lukasa.', 'Grand-mère répond vite.'] }),
        L('nimero', 'nimero', 'numéro', 'nom', { cl: '9/10 (invariable)', ex: ['Udi ne nimero wa kaku anyi ?', 'Tu as le numéro de grand-mère ?'], note: 'Nimero wa telefone : le numéro de téléphone.', av: true })
      ],
      phrases: [
        P('Kasonga udi ufunda mesaje.', 'Kasonga écrit un message.'),
        P('Kasonga udi utuma mesaje.', 'Kasonga envoie un message.'),
        P('Luiza udi ne foto wa kaku.', 'Luiza a une photo de grand-mère.'),
        P('Kaku udi wandamuna lukasa.', 'Grand-mère répond vite.'),
        P('Udi ne nimero wa kaku anyi ?', 'Tu as le numéro de grand-mère ?', { av: true }),
        P('Kaku kena wandamuna to.', 'Grand-mère ne répond pas.'),
        P('Luiza udi utuma foto.', 'Luiza envoie une photo.'),
        P('Lekela telefone wanyi !', 'Lâche mon téléphone !'),
        P('Kasonga udi ufunda mesaje lukasa.', 'Kasonga écrit un message vite.')
      ],
      scene: {
        decor: 'parcelle', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          kasonga('assis', 'droite', 'Ndi ntuma foto.', 'tshirt', 'telephone'),
          luiza('rit', 'gauche', null)
        ],
        objets: ['telephone', 'chaise'],
        recit: "Samedi, midi, à Mabondo. Luiza a prêté son téléphone à Kasonga pour envoyer à Kaku Mbuyi la photo de la nouvelle chèvre. Kasonga tape vite, avec les deux pouces ; Luiza se penche pour vérifier ce qu'il écrit.",
        echange: [
          E('Luiza', 'Udi ne nimero wa kaku anyi ?', 'Tu as le numéro de grand-mère ?', true),
          E('Kasonga', 'Eyo. Ndi ntuma foto.', "Oui. J'envoie la photo.", true),
          E('Luiza', 'Kaku udi wandamuna lukasa.', 'Grand-mère répond vite.')
        ]
      },
      situations: [
        S("Ton cousin attend de tes nouvelles. Ta mère te voit taper sur ton téléphone et demande ce que tu fais.", ['Ndi ntuma mesaje.', 'Kaku kena wandamuna to.', 'Lekela telefone wanyi !'], 0, 'kutuma mesaje : envoyer un message.', true),
        S("Tu appelles ta tante trois fois. Personne ne décroche. Ton père demande ce qui se passe.", ['Kena wandamuna to.', 'Udi wandamuna lukasa.', 'Luiza udi utuma foto.'], 0, 'kena… to : il, elle ne… pas.'),
        S("Ton petit frère arrache ton téléphone pour jouer.", ['Lekela telefone wanyi !', 'Udi ne nimero wa kaku anyi ?', 'Kasonga udi ufunda mesaje.'], 0, 'kulekela : lâcher.'),
        S("Ton amie veut appeler ta grand-mère pour la saluer. Elle te demande si tu peux lui donner le moyen de la joindre.", ['Udi ne nimero wa kaku anyi ?', 'Luiza udi ne foto wa kaku.', 'Kaku udi wandamuna lukasa.'], 0, 'nimero : le numéro.', true)
      ],
      plusLoin: [
        M('kufundilangana mesaje', "s'envoyer des messages"),
        M('mandamuna', 'les réponses'),
        M('kubikila ku telefone', 'appeler au téléphone', true),
        M('kredi', 'le crédit de téléphone', true),
        M('batri', 'la batterie', true)
      ]
    },
    {
      id: 'u33-l2', titre: 'Internet et films', type: 'vocabulaire',
      lex: [
        L('enternete', 'enternete', 'internet', 'nom', { cl: '9 (invariable)', ex: ['Kasonga udi ukeba malu ku enternete.', 'Kasonga cherche des choses sur internet.'], note: 'On dit ku enternete, sur internet.' }),
        L('filme', 'filme', 'film', 'nom', { cl: '9/10 (invariable)', ex: ['Kasonga udi umona filme.', 'Kasonga regarde un film.'], note: 'Kumona filme : regarder un film.' }),
        L('programe', 'programe', 'application', 'nom', { af: ['programme', 'logiciel'], cl: '9/10 (invariable)', ex: ['Luiza udi ne programe wa kufundilangana mesaje.', 'Luiza a une application de messagerie.'] }),
        L('kupicisha-diba', 'kupicisha diba', 'passer du temps', 'expression', { ex: ['Kasonga udi upicisha diba ku telefone.', 'Kasonga passe du temps sur le téléphone.'], note: 'Mot à mot « faire passer l’heure ».' }),
        L('ciamu', 'ciamu', 'appareil', 'nom', { pl: 'biamu', cl: '7/8 (ci-/bi-)', ex: ['Biamu bidi ne mushinga.', 'Les appareils sont utiles.'] })
      ],
      phrases: [
        P('Kasonga udi ukeba malu ku enternete.', 'Kasonga cherche des choses sur internet.'),
        P('Kasonga udi umona filme.', 'Kasonga regarde un film.'),
        P('Luiza udi ne programe wa kufundilangana mesaje.', 'Luiza a une application de messagerie.'),
        P('Kasonga udi upicisha diba ku telefone.', 'Kasonga passe du temps sur le téléphone.'),
        P('Biamu bidi ne mushinga.', 'Les appareils sont utiles.'),
        P('Kasonga udi umona filme butuku.', 'Kasonga regarde des films la nuit.'),
        P('Kasonga udi umona filme ku telefone.', 'Kasonga regarde un film sur le téléphone.'),
        P('Kasonga udi mucioke dinda.', 'Kasonga est fatigué le matin.', { av: true })
      ],
      scene: {
        decor: 'chambre', moment: 'nuit', paysage: 'aucun',
        personnages: [
          kasonga('allonge', 'droite', null, 'tshirt', 'telephone'),
          luiza('parle', 'gauche', 'Kasonga, lala !', 'pagne')
        ],
        objets: ['lit', 'moustiquaire'],
        recit: "Une heure du matin. Sous la moustiquaire, l'écran du téléphone éclaire le visage de Kasonga : un film d'action, le son tout bas. Luiza, qui révise ses cours dans la pièce d'à côté, a vu la lumière bleue sous la porte.",
        echange: [
          E('Luiza', 'Udi umona filme butuku ?', 'Tu regardes des films la nuit ?', true),
          E('Kasonga', 'Eyo, filme muimpe.', 'Oui, un bon film.', true),
          E('Luiza', 'Kasonga, lala ! Udi mucioke dinda.', 'Kasonga, dors ! Tu es fatigué le matin.', true)
        ]
      },
      situations: [
        S("Ton camarade ne trouve pas l'adresse d'une école de Tshikapa. Tu lui dis où chercher.", ['Keba ku enternete.', 'Tudi tupicisha diba pamue.', 'Biamu bidi ne mushinga.'], 0, 'ku enternete : sur internet.', true),
        S("Ta mère demande pourquoi tu as les yeux rouges chaque matin. Tu avoues.", ['Ndi mmona filme butuku.', 'Ndi ntuma mesaje.', 'Luiza udi ne programe.'], 0, 'kumona filme : regarder un film.', true),
        S("Le dimanche, toute la famille joue aux cartes dans la cour. Tu le racontes à ton ami.", ['Tudi tupicisha diba pamue.', 'Kasonga udi upicisha diba ku telefone.', 'Kasonga udi umona filme.'], 0, 'kupicisha diba pamue : passer du temps ensemble.'),
        S("Ton oncle demande à quoi sert l'application installée sur ton téléphone.", ['Programe wa kufundilangana mesaje.', 'Filme muimpe.', 'Biamu bidi ne mushinga.'], 0, 'programe : une application.', true)
      ],
      plusLoin: [
        M('biamu', 'les appareils'),
        M('video', 'la vidéo'),
        M('tablete', 'la tablette'),
        M('site', 'le site internet'),
        M('kuambula mu ciamu', 'télécharger sur un appareil', true),
        M('mesu', 'les yeux')
      ]
    },
    {
      id: 'u33-l3', titre: 'Pour grand-mère', type: 'grammaire', fiche: 'g-applicatif',
      lex: [
        L('kufundila', 'kufundila', 'écrire à', 'verbe', { ex: ['Luiza udi ufundila kaku mesaje.', 'Luiza écrit un message à grand-mère.'], note: 'De kufunda, écrire, avec -il- : écrire à quelqu’un.' })
      ],
      phrases: [
        P('Luiza udi ufundila kaku mesaje.', 'Luiza écrit un message à grand-mère.'),
        P('Kasonga udi utumina kaku foto.', 'Kasonga envoie une photo à grand-mère.'),
        P('Tatu udi usumbila Kasonga telefone.', 'Papa achète un téléphone pour Kasonga.'),
        P('Ambila kaku moyo.', 'Dis bonjour à grand-mère.'),
        P('Ndi nkufundila mesaje.', "Je t'écris un message."),
        P('Ndi nkutumina foto.', "Je t'envoie une photo."),
        P('Kasonga udi uenzela kaku mudimu.', 'Kasonga travaille pour grand-mère.', { av: true })
      ],
      exercices: [
        T('Luiza udi ___ kaku mesaje.', 'Luiza écrit un message à grand-mère.', ['ufundila', 'ufunda', 'ufundilangana'], 0, 'écrire à : kufundila.'),
        T('Kasonga udi ___ kaku foto.', 'Kasonga envoie une photo à grand-mère.', ['utumina', 'utuma', 'utumika'], 0, 'envoyer à : kutumina. Après m, le l devient n.'),
        C('Comment dit-on « acheter pour » ?', ['kusumbila', 'kusumba', 'kusumbisha'], 0, 'kusumba + -il- : kusumbila.'),
        C('Quel verbe prend -el- et non -il- ?', ['kuenza → kuenzela', 'kufunda → kufundila', 'kutuma → kutumina'], 0, 'Avec un e ou un o dans le verbe : -el-.'),
        T('Ndi ___ mesaje.', "Je t'écris un message.", ['nkufundila', 'nkufunda', 'ufundila'], 0, 'te : ku-, devant le verbe ; à quelqu’un : -il-.'),
        C('Dans « Luiza udi ufundila kaku mesaje », qui reçoit le message ?', ['Kaku', 'Luiza', 'Personne'], 0, 'La personne vient juste après le verbe : kaku.'),
        T('___ kaku moyo.', 'Dis bonjour à grand-mère.', ['Ambila', 'Amba', 'Ambuluisha'], 0, 'dire à : kuambila.'),
        C('Que veut dire « Ndi nkutumina foto » ?', ["Je t'envoie une photo", 'Tu m’envoies une photo', 'Je prends une photo'], 0, 'nku- : te ; -tumina : envoyer à.')
      ],
      scene: {
        decor: 'rue', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          luiza('montre', 'droite', 'Ambila kaku moyo.', 'robe', 'telephone'),
          kasonga('ecoute', 'gauche', null, 'uniforme')
        ],
        objets: ['telephone'],
        recit: "Lundi matin, devant le kiosque de crédit du coin de la rue. Kasonga part pour l'école ; Luiza vient d'acheter des unités et écrit à Kaku Mbuyi. Elle tend le téléphone à son frère pour qu'il ajoute un mot.",
        echange: [
          E('Luiza', 'Ndi nkufundila mesaje, kaku.', "Je t'écris un message, grand-mère."),
          E('Luiza', 'Kasonga, ambila kaku moyo.', 'Kasonga, dis bonjour à grand-mère.'),
          E('Kasonga', 'Ndi nkutumina foto, kaku !', "Je t'envoie une photo, grand-mère !")
        ]
      },
      situations: [
        S("Ton père part au marché et rapporte un cahier neuf pour ta petite sœur. Tu l'expliques à ta tante.", ['Tatu udi usumbila Ngalula mukanda.', 'Tatu udi usumba.', 'Ambila kaku moyo.'], 0, 'kusumbila : acheter pour.', true),
        S("Ton ami se plaint de ne jamais recevoir de nouvelles. Tu lui promets d'écrire.", ['Ndi nkufundila mesaje.', 'Ambila kaku moyo.', 'Tatu udi usumbila Kasonga telefone.'], 0, 'nkufundila : je t’écris.'),
        S("Tu raccroches avec ta tante, et ton oncle passe à côté de toi.", ['Ambila kaku moyo.', 'Kasonga udi utumina kaku foto.', 'Ndi nkutumina foto.'], 0, 'Kuambila moyo : dire bonjour à quelqu’un.', true),
        S("Ta grand-mère veut voir ton nouvel uniforme. Tu lui promets une photo.", ['Ndi nkutumina foto.', 'Ndi nkufundila mesaje.', 'Luiza udi utuma foto.'], 0, 'nkutumina : je t’envoie.')
      ]
    },
    {
      id: 'u33-l4', titre: "L'appel du dimanche", type: 'dialogue',
      lex: [
        L('muana-wanyi', 'muana wanyi', 'mon enfant', 'expression', { ex: ['Shala bimpe, muana wanyi.', 'Reste bien, mon enfant.'], note: 'Les aînés le disent à tous les jeunes de la famille, même aux petits-enfants.' })
      ],
      dialogue: {
        contexte: "Dimanche soir. Le téléphone de Luiza sonne : c'est Kaku Mbuyi, au village. Kasonga décroche le premier.",
        personnes: { A: 'Kasonga', B: 'Kaku Mbuyi' },
        repliques: [
          R('B', 'Moyo, Kasonga ! Udi bimpe anyi ?', 'Bonjour, Kasonga ! Tu vas bien ?'),
          R('A', 'Eyo, kaku. Ndi bimpe.', 'Oui, grand-mère. Je vais bien.'),
          R('B', 'Kuena umfundila mesaje to.', "Tu ne m'écris pas de messages.", true),
          R('A', 'Ndi nkulomba luse, kaku.', 'Je te demande pardon, grand-mère.'),
          R('B', 'Ndi musue kumona foto webe.', 'Je veux voir ta photo.'),
          R('A', 'Eyo. Ndi nkutumina foto lelu.', "Oui. Je t'envoie une photo aujourd'hui."),
          R('B', 'Bimpe be ! Ambila Luiza moyo.', 'Très bien ! Dis bonjour à Luiza.'),
          R('A', 'Eyo, kaku. Shala bimpe.', 'Oui, grand-mère. Au revoir.'),
          R('B', 'Shala bimpe, muana wanyi.', 'Au revoir, mon enfant.')
        ]
      },
      exercices: [
        C('Qui appelle ?', ['Kaku Mbuyi', 'Luiza', 'Le papa de Kasonga'], 0, '« Moyo, Kasonga ! »'),
        C('De quoi la grand-mère se plaint-elle ?', ["Kasonga ne lui écrit pas", 'Kasonga ne mange pas', 'Kasonga dort trop'], 0, '« Kuena umfundila mesaje to. »'),
        C('Que promet Kasonga ?', ["D'envoyer une photo", "De venir au village", "D'acheter du crédit"], 0, '« Ndi nkutumina foto lelu. »'),
        C('À qui Kaku Mbuyi dit-elle bonjour ?', ['À Luiza', 'À Kasonga seulement', 'Au voisin'], 0, '« Ambila Luiza moyo. »')
      ],
      scene: {
        decor: 'parcelle', moment: 'soir', paysage: 'terre-rouge',
        personnages: [
          kasonga('parle', 'face', 'Ndi nkutumina foto !', 'tshirt', 'telephone'),
          luiza('rit', 'gauche', null, 'pagne')
        ],
        objets: ['lampe', 'chaise'],
        recit: "Dimanche, dix-neuf heures, sous le manguier de Mabondo. Kasonga parle fort, le téléphone collé à l'oreille, comme si la voix devait traverser toute la savane jusqu'au village. Luiza rit en silence et attend son tour."
      },
      situations: [
        S("Ta tante t'appelle de Kananga et te demande si tu vas bien.", ['Eyo. Ndi bimpe.', 'Kuena umfundila mesaje to.', 'Shala bimpe, muana wanyi.'], 0, 'Ndi bimpe : je vais bien.'),
        S("Ton grand-père termine l'appel. Il te dit au revoir avec tendresse.", ['Shala bimpe, muana wanyi.', 'Moyo, Kasonga !', 'Bimpe be !'], 0, 'muana wanyi : mon enfant.'),
        S("Tu as oublié d'écrire à ton cousin pour son anniversaire. Il te le reproche.", ['Ndi nkulomba luse.', 'Ndi nsanka.', 'Ambila Luiza moyo.'], 0, 'kulomba luse : demander pardon.')
      ]
    }
  ]
};
