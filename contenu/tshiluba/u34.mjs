// Unité 34 (niveau 4, la vie de tous les jours) : Projets et avenir. Le
// feuilleton : à Kananga, quartier Ndesha, Tshiela, dix-sept ans, vient de
// finir l'école secondaire ; son ami Kalala veut aller à l'université ; sa
// tante, Mamu Ntumba, est couturière au grand marché, dans l'atelier de Tatu
// Tshimanga. Les résultats et les choix, l'atelier de la tante, ce qu'on veut
// devenir, puis le jour où Tshiela demande une place d'apprentie.
// Mots relevés dans le corpus de textes traduits (contrat §13) : cipacila,
// matuku acilualua, kusungula, iniversite, kutungunuka, kukumbaja, muena
// mudimu, kukeba mudimu, kutuadija, kudifundila cipacila, kulua (devenir).
import { P, L, C, T, R, X, Pe, E, S, M } from './h.mjs';

const texte = (t) => ({ type: 'texte', texte: t });
const astuce = (t) => ({ type: 'astuce', texte: t });
const tableau = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const exemples = (...ex) => ({ type: 'exemples', exemples: ex });

export const images = {};

export const fiches = [
  {
    id: 'g-devenir',
    titre: 'Je deviendrai couturière : kulua, nendue',
    resume: "Devenir se dit kulua, le verbe « venir », suivi d'un nom : kulua mutungi, devenir couturier. Pour un projet : ndi musue kulua mutungi, je veux devenir couturier ; au futur : nendue mutungi, je deviendrai couturier.",
    blocs: [
      texte("Tu connais kulua, venir. Suivi d'un nom de personne ou de métier, il veut dire devenir : on « vient à être » couturière, enseignant, ami. Pour parler d'un projet, mets-le après ndi musue, je veux : ndi musue kulua mutungi. Pour l'annoncer comme une chose sûre, prends le futur que tu connais (ne-, puis la personne, et -e à la fin) : nendue mutungi, je deviendrai couturière. Avec « je », n et l se fondent en nd : n-lue donne ndue."),
      tableau(['Personne', 'Je veux devenir…', 'Je deviendrai…'], [
        ['je', 'ndi musue kulua', 'nendue'],
        ['tu', 'udi musue kulua', 'neulue'],
        ['il, elle', 'udi musue kulua', 'nealue'],
        ['nous', 'tudi basue kulua', 'netulue'],
        ['vous', 'nudi basue kulua', 'nenulue'],
        ['ils, elles', 'badi basue kulua', 'nebalue']
      ]),
      texte("Remarque basue au pluriel : on dit ndi musue pour une personne, tudi basue pour plusieurs. Et regarde bien matuku acilualua, l'avenir : mot à mot « les jours qui viennent ». Le même lua s'y cache. Pour dire ce que tu auras ou ce que tu seras, kuikala au futur sert aussi : nengikale ne mudimu, j'aurai du travail."),
      exemples(
        X('Ndi musue kulua mutungi.', 'Je veux devenir couturière.'),
        X('Nendue mutungi.', 'Je deviendrai couturière.'),
        X('Kalala udi musue kulua mulongeshi.', 'Kalala veut devenir enseignant.'),
        X('Nealue mulongeshi.', 'Il deviendra enseignant.'),
        X('Netulue balunda.', 'Nous deviendrons amis.'),
        X('Badi basue kulua balongeshi.', 'Ils veulent devenir enseignants.'),
        X('Nengikale ne mudimu wanyi.', "J'aurai mon propre travail.", true)
      ),
      astuce("Ne confonds pas : ndi ndua, je viens (en marchant vers toi) ; ndi musue kulua mutungi, je veux devenir couturière. C'est le nom qui suit qui change le sens. Sans nom derrière, kulua reste un simple « venir ».")
    ]
  }
];

const tshiela = (pose, regard, bulle = null, tenue = 'robe', tient = null) => Pe('Tshiela', 'ado', 'f', tenue, 'brun', 'tresses', pose, regard, tient, bulle);
const kalala = (pose, regard, bulle = null) => Pe('Kalala', 'ado', 'm', 'chemise', 'ebene', 'ras', pose, regard, null, bulle);
const ntumba = (pose, regard, bulle = null, tient = null) => Pe('Mamu Ntumba', 'adulte', 'f', 'pagne', 'cannelle', 'foulard', pose, regard, tient, bulle);
const tshimanga = (pose, regard, bulle = null) => Pe('Tatu Tshimanga', 'adulte', 'm', 'chemise', 'cacao', 'gris', pose, regard, null, bulle);

export const unite = {
  id: 'u34',
  titre: 'Projets et avenir',
  objectif: 'Parler de ses objectifs et de l’avenir, choisir un métier ou des études, chercher du travail, commencer et continuer, et dire ce qu’on veut devenir.',
  grammaire: ['g-devenir'],
  culture: {
    titre: 'Après le diplôme d’État',
    texte:
      "À Kananga, la fin de l'école secondaire se joue au diplôme d'État, l'examen national. Quand les résultats tombent, des familles entières se pressent devant les listes, et la question arrive vite : et maintenant ? Certains partent à l'université, iniversite, à Kananga même ou à Kinshasa. D'autres, souvent faute d'argent, apprennent un métier auprès d'un aîné : couture, menuiserie, mécanique, coiffure. Au grand marché, beaucoup de jeunes filles commencent ainsi, assises à côté d'une tante couturière, à coudre d'abord des ourlets, puis des pagnes entiers.\n\nPour parler de ses projets, le ciluba a un mot simple : cipacila, l'objectif, le but que l'on vise. Kudifundila cipacila, se fixer un objectif, c'est mot à mot « s'écrire un but pour soi ». Et l'avenir, ce sont matuku acilualua, les jours qui viennent."
  },
  lecons: [
    {
      id: 'u34-l1', titre: 'Après les examens', type: 'vocabulaire',
      lex: [
        L('cipacila', 'cipacila', 'objectif', 'nom', { af: ['but'], pl: 'bipacila', cl: '7/8 (ci-/bi-)', ex: ['Tshiela udi ne cipacila cimpe.', 'Tshiela a un bel objectif.'] }),
        L('matuku-acilualua', 'matuku acilualua', 'avenir', 'expression', { af: ['les jours à venir'], ex: ['Tudi tuela meji a matuku acilualua.', "Nous pensons à l'avenir."], note: 'Mot à mot « les jours qui viennent ».' }),
        L('kusungula', 'kusungula', 'choisir', 'verbe', { ex: ['Tshiela wakasungula mudimu wa kutunga.', 'Tshiela a choisi le métier de couturière.'] }),
        L('iniversite', 'iniversite', 'université', 'nom', { cl: '9 (invariable)', ex: ['Kalala udi musue kuya ku iniversite.', "Kalala veut aller à l'université."] }),
        L('kutungunuka', 'kutungunuka', 'continuer', 'verbe', { af: ['poursuivre'], ex: ['Kalala udi musue kutungunuka ne kulonga.', 'Kalala veut continuer ses études.'], note: 'Kutungunuka ne… : continuer à…' }),
        L('kukumbaja', 'kukumbaja', 'réaliser', 'verbe', { af: ['accomplir', 'atteindre'], ex: ['Tshiela udi ukumbaja cipacila ciende.', 'Tshiela réalise son objectif.'] })
      ],
      phrases: [
        P('Tshiela udi ne cipacila cimpe.', 'Tshiela a un bel objectif.'),
        P('Tudi tuela meji a matuku acilualua.', "Nous pensons à l'avenir."),
        P('Tshiela wakasungula mudimu wa kutunga.', 'Tshiela a choisi le métier de couturière.'),
        P('Kalala udi musue kuya ku iniversite.', "Kalala veut aller à l'université."),
        P('Kalala udi musue kutungunuka ne kulonga.', 'Kalala veut continuer ses études.'),
        P('Tshiela udi ukumbaja cipacila ciende.', 'Tshiela réalise son objectif.'),
        P('Matuku acilualua adi ne mushinga.', "L'avenir est important."),
        P('Tshiela kena musue kuya ku iniversite to.', "Tshiela ne veut pas aller à l'université.", { av: true }),
        P('Kalala udi ne cipacila cimpe.', 'Kalala a un bel objectif.')
      ],
      scene: {
        decor: 'cour-ecole', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          tshiela('parle', 'droite', 'Ndi ne cipacila cimpe.', 'robe', 'cahier'),
          kalala('rit', 'gauche', null)
        ],
        objets: ['ecole', 'cahier'],
        recit: "Un matin d'août, dans la cour de l'institut de Ndesha. Les listes du diplôme d'État sont affichées au mur ; Tshiela et Kalala ont trouvé leurs deux noms. Assis sur le muret, ils parlent de la suite.",
        echange: [
          E('Kalala', 'Ndi musue kuya ku iniversite.', "Je veux aller à l'université.", true),
          E('Tshiela', 'Meme, ngakasungula mudimu wa kutunga.', "Moi, j'ai choisi le métier de couturière.", true),
          E('Tshiela', 'Ndi ne cipacila cimpe.', "J'ai un bel objectif.", true)
        ]
      },
      situations: [
        S("Ton oncle te demande ce que tu vas faire après le secondaire. Tu veux faire des études.", ['Ndi musue kuya ku iniversite.', 'Tshiela wakasungula mudimu wa kutunga.', 'Matuku acilualua adi ne mushinga.'], 0, 'iniversite : l’université.', true),
        S("Ta mère hésite à payer encore une année d'études. Tu insistes pour ne pas t'arrêter.", ['Ndi musue kutungunuka ne kulonga.', 'Ndi musue kuya ku cibilu.', 'Tshiela udi ne cipacila cimpe.'], 0, 'kutungunuka ne kulonga : continuer ses études.', true),
        S("Ta cousine a ouvert le salon de coiffure dont elle parlait depuis trois ans. Tu le racontes.", ['Udi ukumbaja cipacila ciende.', 'Udi ukeba cipacila.', 'Kalala udi musue kuya ku iniversite.'], 0, 'kukumbaja cipacila : réaliser son objectif.'),
        S("Un ami ne pense qu'à la fête de ce soir. Tu lui rappelles qu'il faut aussi préparer la suite.", ['Matuku acilualua adi ne mushinga.', 'Tudi tupicisha diba pamue.', 'Ndi mucioke.'], 0, 'matuku acilualua : l’avenir.')
      ],
      plusLoin: [
        M('bipacila', 'les objectifs'),
        M('kukumbaja bipacila', 'atteindre ses objectifs'),
        M('dipolome', 'le diplôme', true),
        M('kulonga ku iniversite', "étudier à l'université"),
        M('kuela meji', 'réfléchir, penser')
      ]
    },
    {
      id: 'u34-l2', titre: "L'atelier de la tante", type: 'vocabulaire',
      lex: [
        L('muena-mudimu', 'muena mudimu', 'employé', 'expression', { af: ['travailleur'], pl: 'bena mudimu', ex: ['Mamu Ntumba udi muena mudimu muimpe.', 'Maman Ntumba est une bonne employée.'] }),
        L('mfumu-wa-mudimu', 'mfumu wa mudimu', 'patron', 'expression', { af: ['employeur', 'patronne'], ex: ['Tatu Tshimanga udi mfumu wa mudimu.', 'Papa Tshimanga est le patron.'], av: true }),
        L('kukeba-mudimu', 'kukeba mudimu', 'chercher du travail', 'expression', { ex: ['Tshiela udi ukeba mudimu.', 'Tshiela cherche du travail.'] }),
        L('kutuadija', 'kutuadija', 'commencer', 'verbe', { ex: ['Tshiela udi utuadija mudimu lelu.', "Tshiela commence le travail aujourd'hui."] })
      ],
      phrases: [
        P('Mamu Ntumba udi muena mudimu muimpe.', 'Maman Ntumba est une bonne employée.'),
        P('Tatu Tshimanga udi mfumu wa mudimu.', 'Papa Tshimanga est le patron.', { av: true }),
        P('Tshiela udi ukeba mudimu.', 'Tshiela cherche du travail.'),
        P('Tshiela udi utuadija mudimu lelu.', "Tshiela commence le travail aujourd'hui."),
        P('Mutungi udi utunga bilamba.', 'La couturière coud des habits.'),
        P('Tatu Tshimanga udi ne bena mudimu basatu.', 'Papa Tshimanga a trois employés.'),
        P('Mamu Ntumba udi utunga cilamba.', 'Maman Ntumba coud un vêtement.'),
        P('Tshiela udi mutungi muimpe.', 'Tshiela est une bonne couturière.'),
        P('Tshiela udi ukeba mudimu mu cisalu.', 'Tshiela cherche du travail au marché.')
      ],
      scene: {
        decor: 'marche', moment: 'midi', paysage: 'terre-rouge',
        personnages: [
          ntumba('assis', 'droite', 'Mutungi udi utunga bilamba.', 'pagne'),
          tshiela('ecoute', 'gauche', null, 'pagne')
        ],
        objets: ['pagne', 'robe', 'chaise'],
        recit: "Midi, au grand marché de Kananga. Dans l'atelier de Tatu Tshimanga, trois machines tournent sous une bâche bleue. Mamu Ntumba coud une robe de fête sans lever les yeux ; Tshiela, venue lui apporter son repas, regarde ses mains.",
        echange: [
          E('Tshiela', 'Mamu, ndi nkeba mudimu.', 'Tante, je cherche du travail.', true),
          E('Mamu Ntumba', 'Tatu Tshimanga udi mfumu wa mudimu.', 'Papa Tshimanga est le patron.', true),
          E('Mamu Ntumba', 'Udi ne bena mudimu basatu.', 'Il a trois employés.', true)
        ]
      },
      situations: [
        S("Ton cousin a fini sa formation de menuisier et fait le tour des ateliers. Ta mère demande ce qu'il devient.", ['Udi ukeba mudimu.', 'Udi utuadija mudimu lelu.', 'Udi mfumu wa mudimu.'], 0, 'kukeba mudimu : chercher du travail.'),
        S("C'est ton premier jour à la boutique de ton oncle. Tu l'annonces à ton amie le matin.", ['Ndi ntuadija mudimu lelu.', 'Ndi nkeba mudimu.', 'Mutungi udi utunga bilamba.'], 0, 'kutuadija : commencer.', true),
        S("Une cliente demande à parler à celui qui dirige l'atelier.", ['Tatu Tshimanga udi mfumu wa mudimu.', 'Mamu Ntumba udi muena mudimu muimpe.', 'Tshiela udi ukeba mudimu.'], 0, 'mfumu wa mudimu : le patron.', true),
        S("Ta voisine admire la robe que ta tante a cousue pour toi.", ['Mamu Ntumba udi mutungi muimpe.', 'Mamu Ntumba udi ukeba mudimu.', 'Tshiela udi utuadija mudimu lelu.'], 0, 'mutungi muimpe : une bonne couturière.', true)
      ],
      plusLoin: [
        M('bena mudimu', 'les employés'),
        M('mashinyi wa kutunga', 'la machine à coudre', true),
        M('kuangata ku mudimu', 'embaucher'),
        M('difutu', 'le salaire'),
        M('kuya kumpala', 'progresser, avancer')
      ]
    },
    {
      id: 'u34-l3', titre: 'Ce que je deviendrai', type: 'grammaire', fiche: 'g-devenir',
      lex: [
        L('kudifundila-cipacila', 'kudifundila cipacila', 'se fixer un objectif', 'expression', { ex: ['Tshiela wakadifundila cipacila.', "Tshiela s'est fixé un objectif."], note: 'Mot à mot « s’écrire un but pour soi » : di-, soi-même, et -il-, pour.' })
      ],
      phrases: [
        P('Ndi musue kulua mutungi.', 'Je veux devenir couturière.', { vf: ['Je veux devenir couturier.'] }),
        P('Nendue mutungi.', 'Je deviendrai couturière.', { vf: ['Je deviendrai couturier.'] }),
        P('Kalala udi musue kulua mulongeshi.', 'Kalala veut devenir enseignant.'),
        P('Nealue mulongeshi.', 'Il deviendra enseignant.'),
        P('Netulue balunda.', 'Nous deviendrons amis.'),
        P('Badi basue kulua balongeshi.', 'Ils veulent devenir enseignants.'),
        P('Tshiela wakadifundila cipacila.', "Tshiela s'est fixé un objectif."),
        P('Nengikale ne mudimu wanyi.', "J'aurai mon propre travail.", { av: true })
      ],
      exercices: [
        T('Ndi musue ___ mutungi.', 'Je veux devenir couturière.', ['kulua', 'kuya', 'kutunga'], 0, 'devenir : kulua suivi du nom.'),
        T('___ mutungi.', 'Je deviendrai couturière.', ['Nendue', 'Ndi ndua', 'Nealue'], 0, 'je, au futur : ne-n-lue, qui donne nendue.'),
        C('Comment dit-on « il deviendra enseignant » ?', ['Nealue mulongeshi.', 'Nendue mulongeshi.', 'Udi ulua mulongeshi.'], 0, 'il, au futur : nealue.'),
        T('Tudi ___ kulua balongeshi.', 'Nous voulons devenir enseignants.', ['basue', 'musue', 'kusua'], 0, 'À plusieurs : basue.'),
        C('Que veut dire « Netulue balunda » ?', ['Nous deviendrons amis', 'Nous venons avec des amis', 'Nos amis sont venus'], 0, 'netulue : nous deviendrons.'),
        C('Dans quelle phrase kulua veut-il dire « venir » ?', ['Ndi ndua.', 'Nendue mutungi.', 'Ndi musue kulua mulongeshi.'], 0, 'Sans nom derrière, kulua reste « venir ».'),
        T('Kalala udi musue kulua ___.', 'Kalala veut devenir enseignant.', ['mulongeshi', 'mulongi', 'cilongelu'], 0, 'mulongeshi : enseignant ; mulongi : élève.'),
        C('Que veut dire « Tshiela wakadifundila cipacila » ?', ["Tshiela s'est fixé un objectif", 'Tshiela a écrit une lettre', 'Tshiela a choisi une école'], 0, 'kudifundila cipacila : se fixer un objectif.')
      ],
      scene: {
        decor: 'salon', moment: 'soir', paysage: 'aucun',
        personnages: [
          tshiela('parle', 'droite', 'Nendue mutungi.', 'pagne'),
          ntumba('rit', 'gauche', null),
          kalala('assis', 'gauche', null)
        ],
        objets: ['chaise', 'lampe'],
        recit: "Le soir, chez Mamu Ntumba. Kalala est passé avec des beignets ; la conversation tourne autour de ce que chacun fera dans cinq ans. Tshiela a déjà dessiné, dans un cahier, l'enseigne de son futur atelier.",
        echange: [
          E('Kalala', 'Ndi musue kulua mulongeshi.', 'Je veux devenir enseignant.'),
          E('Tshiela', 'Meme, nendue mutungi.', 'Moi, je deviendrai couturière.', true),
          E('Tshiela', 'Nengikale ne mudimu wanyi.', "J'aurai mon propre travail.", true)
        ]
      },
      situations: [
        S("Ton petit frère soigne toutes les poules malades du quartier. Ta grand-mère dit en riant ce qu'il sera plus tard.", ['Nealue munganga.', 'Nendue munganga.', 'Udi ulua.'], 0, 'nealue : il deviendra. Munganga : le médecin.', true),
        S("Ta camarade te demande ce que tu veux faire plus tard. Tu aimes expliquer les leçons aux petits.", ['Ndi musue kulua mulongeshi.', 'Ndi ndua.', 'Netulue balunda.'], 0, 'ndi musue kulua : je veux devenir.'),
        S("Tu viens de rencontrer un garçon très drôle au marché. Tu es sûre de le revoir.", ['Netulue balunda.', 'Nealue mulongeshi.', 'Badi basue kulua balongeshi.'], 0, 'netulue : nous deviendrons.'),
        S("Avant l'examen, tu as écrit sur ton cahier ce que tu veux obtenir cette année. Ta mère le trouve.", ['Ngakadifundila cipacila.', 'Ngakasungula mudimu.', 'Ndi nkeba mudimu.'], 0, 'kudifundila cipacila : se fixer un objectif.', true)
      ]
    },
    {
      id: 'u34-l4', titre: 'Une place d’apprentie', type: 'dialogue',
      lex: [
        L('mulongi-wa-mudimu', 'mulongi wa mudimu', 'apprenti', 'expression', { af: ['apprentie', 'stagiaire'], ex: ['Tshiela udi mulongi wa mudimu.', 'Tshiela est apprentie.'], note: 'Mot à mot « élève du travail ».', av: true })
      ],
      dialogue: {
        contexte: "Le lundi suivant, à l'atelier du grand marché. Tshiela a mis sa plus belle robe, celle qu'elle a cousue elle-même. Tatu Tshimanga lève la tête de sa machine.",
        personnes: { A: 'Tshiela', B: 'Tatu Tshimanga' },
        repliques: [
          R('A', 'Moyo, tatu. Ndi Tshiela, muana wa Mamu Ntumba.', "Bonjour, monsieur. Je suis Tshiela, l'enfant de Maman Ntumba.", true),
          R('B', 'Moyo, muana wanyi. Udi ukeba cinyi ?', 'Bonjour, mon enfant. Que cherches-tu ?'),
          R('A', 'Ndi nkeba mudimu. Ndi musue kulua mutungi.', 'Je cherche du travail. Je veux devenir couturière.', true),
          R('B', 'Udi mumanye kutunga anyi ?', 'Tu sais coudre ?', true),
          R('A', 'Eyo. Ngakatunga cilamba eci.', "Oui. J'ai cousu ce vêtement.", true),
          R('B', 'Cidi cimpe be ! Udi ne cipacila cimpe.', 'Il est très beau ! Tu as un bel objectif.'),
          R('B', 'Luaku malaba. Neutuadije mudimu.', 'Viens demain. Tu commenceras le travail.', true),
          R('A', 'Tuasakidila, tatu ! Nengikale mulongi wa mudimu muimpe.', 'Merci, monsieur ! Je serai une bonne apprentie.', true)
        ]
      },
      exercices: [
        C('Que cherche Tshiela ?', ['Du travail', 'Sa tante', 'Un tissu'], 0, '« Ndi nkeba mudimu. »'),
        C('Que veut-elle devenir ?', ['Couturière', 'Enseignante', 'Infirmière'], 0, '« Ndi musue kulua mutungi. »'),
        C('Comment prouve-t-elle qu’elle sait coudre ?', ['Elle montre le vêtement qu’elle porte', 'Elle montre un diplôme', 'Sa tante parle pour elle'], 0, '« Ngakatunga cilamba eci. »'),
        C('Quand commence-t-elle ?', ['Demain', 'Tout de suite', 'Dans un mois'], 0, '« Luaku malaba. Neutuadije mudimu. »')
      ],
      scene: {
        decor: 'marche', moment: 'matin', paysage: 'terre-rouge',
        personnages: [
          tshiela('montre', 'droite', 'Ngakatunga cilamba eci.', 'robe'),
          tshimanga('assis', 'gauche', 'Cidi cimpe be !')
        ],
        objets: ['robe', 'pagne'],
        recit: "Huit heures, au grand marché de Kananga. Les marchandes déballent encore leurs bassines. Devant l'atelier, Tshiela tourne lentement sur elle-même pour montrer les coutures de sa robe, sous l'œil de Tatu Tshimanga."
      },
      situations: [
        S("Le patron d'une boutique te demande ce que tu sais faire. Tu montres la chemise que tu as cousue.", ['Ngakatunga cilamba eci.', 'Udi mumanye kutunga anyi ?', 'Luaku malaba.'], 0, 'ngakatunga : j’ai cousu.', true),
        S("Une jeune fille est assise depuis un mois à côté de ta tante pour apprendre le métier. Ta voisine demande qui elle est.", ['Udi mulongi wa mudimu.', 'Udi mfumu wa mudimu.', 'Udi muena mudimu muimpe.'], 0, 'mulongi wa mudimu : apprentie.', true),
        S("Le patron te fixe rendez-vous pour le lendemain. Tu promets d'être sérieux.", ['Nengikale mulongi wa mudimu muimpe.', 'Udi ukeba cinyi ?', 'Cidi cimpe be !'], 0, 'nengikale : je serai.', true)
      ]
    }
  ]
};
