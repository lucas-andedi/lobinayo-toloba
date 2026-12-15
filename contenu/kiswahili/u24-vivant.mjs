// Unité 24, version 2. Le feuilleton : à Kisangani, Hamisi, 15 ans, aide son
// père, Fundi Bakari, menuisier au bord de l'avenue. Dans la parcelle voisine,
// sa grand-mère Bibi Faida modèle des pots et Mama Zuhura coud. Hamisi, lui,
// rêve d'être chanteur ; et Mama Zuhura vient commander une table.
import { P, E, S, L, p } from './h.mjs';

export const images = {
  mseremala: 'menuisier',
  mshonaji: 'couturier',
};

const hamisi = (pose, regard, bulle, tient = null) => P('Hamisi', 'ado', 'm', 'tshirt', 'ebene', 'courts', pose, regard, tient, bulle);
const bakari = (pose, regard, bulle) => P('Fundi Bakari', 'adulte', 'm', 'chemise', 'cacao', 'ras', pose, regard, null, bulle);
const zuhura = (pose, regard, bulle) => P('Mama Zuhura', 'adulte', 'f', 'pagne', 'brun', 'foulard', pose, regard, null, bulle);
const faida = (pose, regard, bulle) => P('Bibi Faida', 'aine', 'f', 'pagne', 'ebene', 'gris', pose, regard, null, bulle);

export default [
  // l1 : L'atelier du menuisier
  {
    scene: {
      decor: 'rue', moment: 'matin', paysage: 'fleuve',
      personnages: [
        bakari('parle', 'droite', 'Hamisi, lete nyundo!'),
        hamisi('ecoute', 'gauche', 'Hii hapa, baba.'),
      ],
      objets: ['chaise', 'table'],
      recit: "Huit heures, sur une avenue de Kisangani. Sous le manguier, Fundi Bakari termine une chaise. Son fils Hamisi, en vacances, ramasse les copeaux de bois.",
      echange: [
        E('Fundi Bakari', 'Hamisi, lete nyundo!', 'Hamisi, apporte le marteau !'),
        E('Hamisi', 'Hii hapa, baba.', 'Le voici, papa.'),
        E('Fundi Bakari', 'Sasa, tupige misumari.', 'Maintenant, enfonçons les clous.'),
      ],
    },
    situations: [
      S("Tu as besoin du marteau. Tu demandes à ton petit frère de te l'apporter.", ['Lete nyundo, tafazali.', 'Lete msumeno, tafazali.', 'Lete misumari, tafazali.'], "Nyundo : le marteau. Msumeno, c'est la scie ; misumari, les clous."),
      S("Un client demande en quoi est faite la chaise de ton père.", ['Ni ca mbao.', 'Ni ca cuma.', 'Ni ca udongo.'], "Mbao : le bois de planche. Cuma, c'est le fer ; udongo, la terre."),
      S("Ton ami demande ce que fait ton oncle, qui chauffe et frappe le fer toute la journée.", ['Ni mhunzi.', 'Ni mseremala.', 'Ni mshonaji.'], "Mhunzi : le forgeron. Mseremala travaille le bois."),
    ],
    phrases: [
      p('Mseremala ana nyundo mbili.', 'Le menuisier a deux marteaux.'),
      p('Tunanunua misumari dukani.', 'Nous achetons des clous à la boutique.'),
    ],
    plusLoin: [
      L('randa', 'rabot'),
      L('shoka', 'hache'),
      L('koleo', 'tenailles, pince'),
      L('gundi', 'colle'),
      L('karakana', 'atelier'),
      L('ufundi', 'savoir-faire, artisanat'),
    ],
  },
  // l2 : La potière et le tailleur
  {
    scene: {
      decor: 'parcelle', moment: 'midi', paysage: 'fleuve',
      personnages: [
        faida('assis', 'droite', 'Ni vya udongo wa mto.'),
        hamisi('parle', 'gauche', 'Bibi, vyungu hivi ni vizuri!'),
        zuhura('parle', 'gauche', 'Mkasi wangu uko wapi?'),
      ],
      objets: ['marmite', 'bassine'],
      recit: "À midi, Hamisi passe dans la parcelle voisine. Sa grand-mère, Bibi Faida, est assise par terre au milieu de ses pots qui sèchent au soleil. Sous l'auvent, Mama Zuhura, la couturière, cherche ses ciseaux partout.",
      echange: [
        E('Hamisi', 'Bibi, vyungu hivi ni vizuri!', 'Grand-mère, ces pots sont beaux !'),
        E('Bibi Faida', 'Asante. Ni vya udongo wa mto.', "Merci. Ils sont faits avec la terre de la rivière."),
        E('Mama Zuhura', 'Hamisi, mkasi wangu uko wapi?', 'Hamisi, où sont mes ciseaux ?'),
      ],
    },
    situations: [
      S("Une voisine demande le métier de ta grand-mère, qui modèle des pots en argile.", ['Ni mfinyanzi.', 'Ni mshonaji.', 'Ni mhunzi.'], "Mfinyanzi : la potière, le potier."),
      S("Ta mère, couturière, veut couper un pagne. Elle ne trouve pas l'outil.", ['Mkasi uko wapi?', 'Sindano iko wapi?', 'Cerehani iko wapi?'], "Pour couper, il faut le mkasi, les ciseaux."),
      S("Il fait chaud. Tu expliques que tu dors sur une natte et non sur le lit.", ['Ninalala juu ya mkeka.', 'Ninalala cini ya kitanda.', 'Ninasuka mkeka.'], "Juu ya mkeka : sur la natte. Kusuka mkeka, c'est la tresser."),
    ],
    phrases: [
      p('Mshonaji anapima nguo.', 'Le tailleur mesure le vêtement.'),
      p('Vyungu hivi ni vya udongo.', 'Ces pots sont en terre.'),
    ],
    plusLoin: [
      L('kufinyanga', "modeler l'argile"),
      L('msusi', 'coiffeur, tresseur'),
      L('kinyozi', 'barbier'),
      L('mfumaji', 'tisserand'),
      L('kitambaa', 'tissu'),
      L('sonara', 'bijoutier'),
    ],
  },
  // l3 : Celui qui coud, celui qui chante
  {
    scene: {
      decor: 'rue', moment: 'soir', paysage: 'fleuve',
      personnages: [
        bakari('parle', 'droite', 'Unataka kuwa fundi?'),
        hamisi('rit', 'gauche', 'Ninataka kuwa mwimbaji!'),
      ],
      objets: ['radio', 'chaise'],
      recit: "Le soir, l'atelier ferme. Fundi Bakari range ses outils et demande à son fils s'il veut reprendre le métier. Hamisi chante à tue-tête la chanson qui passe à la radio.",
      echange: [
        E('Fundi Bakari', 'Hamisi, unataka kuwa fundi?', 'Hamisi, tu veux devenir artisan ?'),
        E('Hamisi', 'Hapana, baba. Ninataka kuwa mwimbaji!', 'Non, papa. Je veux devenir chanteur !'),
        E('Fundi Bakari', 'Mwimbaji? Basi imba!', 'Chanteur ? Alors chante !'),
      ],
    },
    situations: [
      S("On te demande le métier de l'homme qui monte les murs de briques de la nouvelle école.", ['Ni mjenzi.', 'Ni mpishi.', 'Ni mwimbaji.'], "Mjenzi : le maçon, de kujenga, bâtir."),
      S("La chaîne de ton vélo a cassé. Tu cherches quelqu'un pour le réparer.", ['Fundi wa baiskeli iko wapi?', 'Mshonaji wa baiskeli iko wapi?', 'Mpishi wa baiskeli iko wapi?'], "Fundi wa… : l'artisan de… Le tailleur et le cuisinier n'y peuvent rien."),
      S("Tu annonces à ton père le métier dont tu rêves : la chanson.", ['Ninataka kuwa mwimbaji.', 'Ninataka kuwa mvuvi.', 'Ninataka kuwa mjenzi.'], "Mwimbaji : le chanteur, de kuimba."),
    ],
    phrases: [
      p('Mfinyanzi anatengeneza vyungu.', 'La potière fabrique des pots.'),
    ],
  },
  // l4 : Une table pour Mama Zuhura (dialogue)
  {
    scene: {
      decor: 'rue', moment: 'matin', paysage: 'fleuve',
      personnages: [
        zuhura('parle', 'droite', 'Nimekuja kuagiza meza.'),
        bakari('ecoute', 'gauche', 'Meza ya namna gani?'),
        hamisi('assis', 'gauche', null),
      ],
      objets: ['table', 'lit'],
      recit: "Mardi matin, Mama Zuhura traverse l'avenue jusqu'à l'atelier. Sa famille s'agrandit : il lui faut une grande table. Hamisi rabote une planche en écoutant la discussion.",
    },
    situations: [
      S("Tu veux qu'un menuisier te fabrique un lit. Tu entres dans son atelier.", ['Nimekuja kuagiza kitanda.', 'Nimekuja kuuzisha kitanda.', 'Nimekuja kulala kitandani.'], "Kuagiza : commander. Kuuzisha, c'est vendre."),
      S("Le menuisier annonce un prix trop élevé pour toi.", ['Ni gali kidogo. Punguza, tafazali.', 'Ni rahisi sana!', 'Asante, ni sawa.'], "Gali : cher. Punguza : baisse le prix."),
      S("Tu veux savoir quand ta table sera finie.", ['Itakuwa tayari lini?', 'Ilikuwa tayari jana?', 'Bei yake ni ngapi?'], "Tayari : prêt. Itakuwa : elle sera."),
    ],
  },
];
