// Unité 22, version vivante : Chadrack chez son grand-père à Bolenge, puis sa cousine Bolumbu à Kingasani.
// L'arrivée chez le chef du village, la découverte du quartier, le chemin expliqué, puis la dernière soirée.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u22-l1': {
    scene: Sc('parcelle', 'soir', 'fleuve', [
      Pe('Koko Ekofo', 'aine', 'm', 'chemise', 'ebene', 'gris', 'montre', 'droite', null, null),
      Pe('Chadrack', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'salue', 'droite', null, 'Mbote, tata kapita!'),
      Pe('Kapita', 'aine', 'm', 'boubou', 'ebene', 'gris', 'assis', 'gauche', null, 'Boyei malamu na Bolenge!'),
    ], ['palmier', 'feu', 'chaise'],
    "Cinq heures du soir à Bolenge, au bord du fleuve, à une demi-heure de Mbandaka. Chadrack est arrivé de Kinshasa le matin même. Son grand-père, Koko Ekofo, l'emmène d'abord saluer le chef du village, assis devant sa maison sous les palmiers.",
    [
      R('Koko Ekofo', 'Oyo kapita ya mboka.', 'Voici le chef du village.'),
      R('Chadrack', 'Mbote, tata kapita!', 'Bonjour, chef !'),
      R('Kapita', 'Mbote, mwana. Boyei malamu na Bolenge!', 'Bonjour, mon petit. Soyez les bienvenus à Bolenge !'),
    ]),
    situations: [
      Q("Ta grand-mère te tend un seau vide et te montre le sentier qui descend vers la source. Tu lui réponds en partant.",
        ['Nakei kotoka mai.', 'Nakei kosomba mai.', 'Nakei kolala.'],
        "Kotoka mai : puiser de l'eau. À la source, on ne l'achète pas !"),
      Q("En arrivant au village, ton grand-père te présente le vieil homme qui dirige le village.",
        ['Mbote, tata kapita!', 'Mbote, leki na ngai!', 'Kende malamu, kapita!'],
        "On salue le chef avec respect : « tata kapita ». Leki, c'est un petit frère ; kende malamu se dit à celui qui s'en va."),
      Q("Il fait nuit et il n'y a pas de courant. Ta tante demande avec quoi allumer le feu.",
        ['Na nkoni.', 'Na mai.', 'Na zelo.'],
        "Nkoni : le bois de chauffage. Avec de l'eau ou du sable, tu éteindrais le feu."),
      Q("Ton cousin de Kinshasa demande ce qu'on fait le soir au village, sans télévision.",
        ['Tosakanaka sambole na koko.', 'Tosalaka na biro.', 'Tosombaka bilamba na zando.'],
        "Le soir, autour du grand-père : les devinettes. On ne travaille pas au bureau la nuit !"),
    ],
    plusLoin: [
      M('nkumu', 'chef coutumier, notable'),
      M('bonkumu', 'la chefferie'),
      M('mouta', 'villageois, étranger au lieu'),
      M('mosenzi', 'villageois (souvent moqueur, en ville)', { aVerifier: true }),
    ],
  },

  'u22-l2': {
    scene: Sc('rue', 'midi', 'aucun', [
      Pe('Bolumbu', 'ado', 'f', 'pagne', 'ebene', 'tresses', 'montre', 'droite', null, 'Makelele ezali mingi awa!'),
      Pe('Chadrack', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'rit', 'gauche', null, 'Ee, oyo ezali engumba!'),
    ], ['boutique', 'moto', 'taxi-bus'],
    "Un mois plus tard, à Kingasani. Bolumbu, la cousine de Bolenge, est venue passer la fin des vacances à Kinshasa. Sur l'avenue, les motos klaxonnent, les vendeurs crient, la musique sort de chaque boutique : elle n'en revient pas.",
    [
      R('Bolumbu', 'Makelele ezali mingi awa!', "Qu'est-ce qu'il y a comme bruit ici !"),
      R('Chadrack', 'Ee, oyo ezali engumba!', "Eh oui, c'est la ville !"),
      R('Bolumbu', 'Magazini oyo ezali monene mpenza.', 'Ce magasin est vraiment grand.'),
    ]),
    situations: [
      Q("Ton voisin de bus te demande où tu habites. Tu habites Kingasani.",
        ['Nafandaka na kartie ya Kingasani.', 'Nasombaka na zando ya Kingasani.', 'Nauti na kelasi ya Kingasani.'],
        "Kofanda : habiter. Les autres disent que tu fais tes courses au marché ou que tu sors de l'école."),
      Q("Ton petit frère et ses amis crient dans la cour pendant que grand-père fait la sieste.",
        ['Bosala makelele te!', 'Bosala makelele mingi!', 'Bobina malamu!'],
        "Bosala makelele te : ne faites pas de bruit. Sans te, tu leur demanderais d'en faire encore plus !"),
      Q("Ta mère veut cuisiner, mais rien ne sort du robinet. Elle te demande ce qui se passe.",
        ['Robine ezali na mai te.', 'Robine ezali na mai mingi.', 'Mai ezali elengi.'],
        "Robine ezali na mai te : il n'y a pas d'eau au robinet."),
      Q("Une dame du village demande ce que fait ton père, qui pose des briques sur le terrain derrière la maison.",
        ['Azali kotonga ndako.', 'Azali kotonga suki.', 'Azali koloba mbisi.'],
        "Kotonga ndako : construire une maison. Kotonga suki, c'est tresser les cheveux !"),
    ],
    plusLoin: [
      M('mofandi', 'habitant'),
      M('mokili', 'le monde'),
      M('ekolo', 'le pays, la nation'),
      M('nzela ya monene', 'la grande route', { aVerifier: true }),
    ],
  },

  'u22-l3': {
    scene: Sc('rue', 'soir', 'aucun', [
      Pe('Bolumbu', 'ado', 'f', 'pagne', 'ebene', 'tresses', 'ecoute', 'droite', null, 'Zando ezali wapi?'),
      Pe('Chadrack', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'montre', 'gauche', null, 'Ezali pene na ndako ya Nzambe.'),
    ], ['eglise', 'marche'],
    "Le lendemain, à l'entrée de la rue. Bolumbu veut aller seule acheter du pain au marché. Chadrack lui explique le chemin en montrant les repères du quartier.",
    [
      R('Bolumbu', 'Zando ezali wapi?', 'Où est le marché ?'),
      R('Chadrack', 'Ezali pene na ndako ya Nzambe.', "Il est près de l'église."),
      R('Bolumbu', 'Mpe kelasi na yo?', 'Et ton école ?'),
      R('Chadrack', 'Ezali mosika te, nsima ya zando.', "Elle n'est pas loin, derrière le marché."),
    ]),
    situations: [
      Q("Un passant cherche le marché. Il est juste derrière l'église, tu le vois d'ici.",
        ['Ezali nsima ya ndako ya Nzambe.', 'Ezali liboso ya ndako ya Nzambe.', 'Ezali mosika mingi.'],
        "Nsima ya : derrière. Liboso ya serait devant, et le marché n'est pas loin du tout."),
      Q("Ton correspondant de Goma demande s'il y a une source dans ton village.",
        ['Ee, ezali na liziba moko.', 'Ee, ezali na magazini moko.', 'Te, nazali na mbongo te.'],
        "Ezali na : il y a. Il te parle de source, pas de magasin ni d'argent."),
      Q("Tu expliques à un camarade que ton village se trouve sur l'autre rive du fleuve.",
        ['Ezali na ngambo ya ebale.', 'Ezali na kati ya ebale.', 'Ezali na nse ya ebale.'],
        "Ngambo ya ebale : de l'autre côté du fleuve. Dans le fleuve ou dessous, il serait sous l'eau !"),
    ],
  },

  'u22-l4': {
    scene: Sc('fleuve', 'matin', 'fleuve', [
      Pe('Bolumbu', 'ado', 'f', 'pagne', 'ebene', 'tresses', 'porte', 'droite', 'bassine', 'Olingi engumba to mboka?'),
      Pe('Chadrack', 'ado', 'm', 'tshirt', 'cacao', 'ras', 'salue', 'gauche', null, 'Nakobosana mboka te.'),
    ], ['bateau'],
    "Le matin du départ, au port de Kinshasa. Le bateau pour Mbandaka se charge de sacs et de passagers. Avant de monter, Bolumbu repose une dernière fois la question de la veille."),
    situations: [
      Q("Ton cousin repart au village. Tu lui promets de ne jamais l'oublier.",
        ['Nakobosana yo te.', 'Nabosani yo.', 'Nakolanda yo te.'],
        "Nakobosana yo te : je ne t'oublierai pas. « Nabosani yo » : je t'ai oublié !"),
      Q("Ton ami de Lubumbashi demande si tu préfères la ville ou le village. Tu aimes le calme.",
        ['Nalingi mboka, kimia ezali mingi.', 'Nalingi mboka, makelele ezali mingi.', 'Nazali na mboka te.'],
        "Kimia : le calme. Le bruit (makelele), c'est plutôt la ville."),
      Q("Ta grand-mère te demande ce que les devinettes de grand-père t'ont appris.",
        ['Bwanya.', 'Makelele.', 'Mbongo.'],
        "Bwanya : la sagesse. C'est ce que donnent les devinettes, selon le livre de lecture."),
    ],
  },
};
