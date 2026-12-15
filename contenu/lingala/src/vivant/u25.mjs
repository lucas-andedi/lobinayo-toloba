// Unité 25, version vivante : Nadine et son père, Papa Bolamba, de Gemena à Lisala.
// Le camion embourbé sur la piste, le port d'Akula, le nom peint sur la baleinière, puis la nuit sur le fleuve.
import { R, Pe, Sc, Q, M } from '../lib.mjs';

export default {
  'u25-l1': {
    scene: Sc('arret-bus', 'midi', 'savane', [
      Pe('Le chauffeur', 'adulte', 'm', 'tshirt', 'ebene', 'casquette', 'montre', 'droite', null, 'Kamio ekangami na potopoto!'),
      Pe('Papa Bolamba', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'parle', 'gauche', null, 'Bato nyonso, bokita!'),
      Pe('Nadine', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'ecoute', 'gauche', null, 'Nzela oyo ebebi mingi!'),
    ], ['route', 'pont', 'pluie'],
    "Midi, sur la piste entre Gemena et Akula, dans la province du Sud-Ubangi. Il a plu toute la matinée. Le camion chargé de sacs de maïs et de passagers s'est enfoncé dans la boue juste avant un petit pont de bois.",
    [
      R('Le chauffeur', 'Kamio ekangami na potopoto!', 'Le camion est coincé dans la boue !'),
      R('Papa Bolamba', 'Bato nyonso, bokita! Topusa!', 'Tout le monde descend ! Poussons !'),
      R('Nadine', 'Nzela oyo ebebi mingi!', 'Cette route est vraiment abîmée !'),
    ]),
    situations: [
      Q("La voiture de ton oncle s'est enfoncée dans la boue. Il appelle les passants à l'aide.",
        ['Bosalisa biso kopusa!', 'Bosalisa biso kolya!', 'Bokende malamu!'],
        "Kopusa : pousser. C'est maintenant qu'il faut des bras, pas pour manger !"),
      Q("Ton ami de Kinshasa demande pourquoi votre voyage depuis Gemena a duré deux jours.",
        ['Nzela ebebi mingi.', 'Nzela ezali kitoko mingi.', 'Kamio ezali sika.'],
        "Nzela ebebi : la route est abîmée. Une belle route ou un camion neuf n'expliqueraient pas le retard."),
      Q("Au village, on te demande comment tu es venu. Tu as voyagé assis sur les sacs d'un camion.",
        ['Nayaki na kamio.', 'Nayaki na mpepo.', 'Nayaki na bwato.'],
        "Kamio : le camion. L'avion et la pirogue, ce sera pour un autre voyage."),
    ],
    plusLoin: [
      M('etalaka', 'la passerelle, le petit pont'),
      M('mokumbi', 'le transporteur, le porteur'),
      M('putulu', 'la poussière', { aVerifier: true }),
    ],
  },

  'u25-l2': {
    scene: Sc('fleuve', 'matin', 'fleuve', [
      Pe('Kapiteni', 'adulte', 'm', 'chemise', 'ebene', 'casquette', 'montre', 'droite', null, 'Bokumba mikumba na bwato!'),
      Pe('Papa Bolamba', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'porte', 'gauche', 'bidon', null),
      Pe('Nadine', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'parle', 'gauche', null, 'Tata, tokolongwa ntango nini?'),
    ], ['bateau', 'pirogue'],
    "Le lendemain matin, au port d'Akula, sur la Mongala. Une longue baleinière de bois est amarrée à la berge ; des porteurs montent les sacs, les bidons d'huile et les poules. Le capitaine surveille le chargement.",
    [
      R('Kapiteni', 'Bokumba mikumba na bwato!', 'Chargez les bagages dans le bateau !'),
      R('Nadine', 'Tata, tokolongwa ntango nini?', 'Papa, on part quand ?'),
      R('Papa Bolamba', 'Kapiteni alobi tokolongwa na mpokwa.', 'Le capitaine a dit que nous partirons ce soir.'),
    ]),
    situations: [
      Q("Au port, un porteur propose de monter ton gros sac sur la baleinière.",
        ['Ee, kumba mokumba na ngai.', 'Ee, teka mokumba na ngai.', 'Ee, bwaka mokumba na ngai.'],
        "Kokumba : porter, transporter. Tu ne veux ni qu'il vende ton sac ni qu'il le jette !"),
      Q("Au milieu du fleuve, le bruit du moteur s'arrête et le bateau dérive. Ton voisin demande ce qui se passe.",
        ['Motele ebebi.', 'Motele ezali sika.', 'Motele ezali kitoko.'],
        "Kobeba : s'abîmer, tomber en panne. Neuf ou beau, le moteur tournerait encore."),
      Q("Ton cousin pêcheur pagaie seul depuis une heure contre le courant. Tu proposes de l'aider.",
        ['Pesa ngai nkai, nasalisa yo.', 'Pesa ngai mbisi, nalya yango.', 'Pesa ngai mbongo.'],
        "Nkai : la pagaie. Les deux autres phrases ne l'aident pas beaucoup."),
    ],
    plusLoin: [
      M('mokatisi', 'le passeur, le conducteur du bac'),
      M('moluka', 'la rivière, le bras de rivière (livre de 3e année)'),
      M('nzela ya mai', 'la voie d’eau', { aVerifier: true }),
      M('baleinière', 'le grand bateau de bois du fleuve (mot français employé tel quel)'),
    ],
  },

  'u25-l3': {
    scene: Sc('fleuve', 'soir', 'fleuve', [
      Pe('Nadine', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'montre', 'droite', null, 'Tala, nkombo ekomami na bwato!'),
      Pe('Papa Bolamba', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'parle', 'droite', null, null),
      Pe('Kapiteni', 'adulte', 'm', 'chemise', 'ebene', 'casquette', 'rit', 'gauche', null, 'Etongamaki awa na Akula.'),
    ], ['bateau', 'lune'],
    "Six heures du soir. La baleinière est prête à partir. Sur la coque, un nom est peint en grandes lettres rouges ; Nadine le lit à voix haute, et le capitaine, fier de son bateau, s'approche.",
    [
      R('Nadine', 'Tala, nkombo ekomami na bwato!', 'Regarde, un nom est écrit sur le bateau !'),
      R('Papa Bolamba', 'Bwato oyo esalemi na mabaya.', 'Ce bateau est fait en bois.'),
      R('Kapiteni', 'Ee! Etongamaki awa na Akula.', 'Oui ! Il a été construit ici, à Akula.'),
    ]),
    situations: [
      Q("Le chauffeur t'explique pourquoi le camion n'avance plus : un arbre est tombé en travers de la route.",
        ['Nzela ekangami.', 'Nzela etongami.', 'Nzela ekomami.'],
        "Ekangami : elle est bloquée. Etongami dirait qu'elle est construite, ekomami qu'elle est écrite !"),
      Q("Ton ami demande en quoi est fait le grand bateau blanc amarré au port.",
        ['Esalemi na ebende.', 'Esalemi na mabele.', 'Etongami na makasu.'],
        "Esalemi na ebende : il est fait en fer. Un bateau en terre ou en noix de cola coulerait vite."),
      Q("Tu montres à ton petit frère un vieux pont et lui expliques qu'il a été construit il y a longtemps.",
        ['Gbagba oyo etongamaki kala.', 'Gbagba oyo ekotongama.', 'Gbagba oyo ezali kotonga.'],
        "-aki pour le passé : etongamaki. Ekotongama parlerait d'un pont qui n'existe pas encore."),
    ],
  },

  'u25-l4': {
    scene: Sc('fleuve', 'nuit', 'fleuve', [
      Pe('Nadine', 'ado', 'f', 'tshirt', 'brun', 'tresses', 'assis', 'droite', null, 'Nazali kobanga.'),
      Pe('Papa Bolamba', 'adulte', 'm', 'chemise', 'cacao', 'courts', 'parle', 'gauche', null, 'Kapiteni ayebi ebale.'),
    ], ['bateau', 'lune', 'lampe'],
    "Dix heures du soir, sur le pont de la baleinière. Les passagers dorment sur leurs sacs, une lampe tempête se balance au-dessus du moteur. Le vent s'est levé et le bateau tangue sur les vagues."),
    situations: [
      Q("Au port, une foule se presse devant le guichet. Tu dis à ton petit frère de se mettre dans la file.",
        ['Telema na molongo.', 'Kima na molongo.', 'Lala na molongo.'],
        "Kotelema na molongo : faire la queue. On n'y court pas et on n'y dort pas !"),
      Q("Ta mère s'inquiète parce que le bateau a du retard. Tu la rassures au téléphone.",
        ['Kotungisa motema te, mama.', 'Tungisa motema, mama.', 'Nalembi te, mama.'],
        "Kotungisa motema te : ne t'inquiète pas. Sans te, tu lui dirais de s'inquiéter !"),
      Q("Tu demandes au capitaine quand le bateau arrivera à Mbandaka.",
        ['Bwato ekokoma na Mbandaka ntango nini?', 'Bwato ekomaki na Mbandaka ntango nini?', 'Bwato ezali na Mbandaka?'],
        "Le futur : ekokoma, il arrivera. Ekomaki demande quand il est déjà arrivé."),
    ],
  },
};
