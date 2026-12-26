// Niveau 4, unité 30 : L'argent du ménage (contrat §13).
// Mots relevés dans le corpus de textes traduits (édition « Swahili (Congo) ») :
// mshahara (mushahara), kutumia (feza), mwisho, mahitaji, garama, akiba,
// mfuko, kukopesha, mkopo (mukopo), banke, maskini, tajiri, mali, ili, kwa
// ajili ya, kupanga, makuta. Kukopa n'y paraît que deux fois : aVerifier.
import { m, nom, verbe, p, c, t, r } from './h.mjs';
import { tx, ast, tab, ex } from './fiche.mjs';

export default {
  id: 'u30',
  titre: "L'argent du ménage",
  objectif: "Parler du salaire et des dépenses du mois, mettre de l'argent de côté, emprunter, prêter et acheter à crédit, et dire pourquoi on dépense (ili, kwa ajili ya).",
  grammaire: ['g-ili'],
  nomsPropres: 'lubumbashi kapya musonda kalaba mwape kenya katanga',
  culture: {
    titre: 'Feza, makuta et dollars',
    texte: "À Lubumbashi, on paie le pain, le transport et les beignets en francs congolais, faranga, mais le loyer, les frais scolaires ou une moto se discutent souvent en dollars, dola. Les livres de l'école appellent l'argent feza. Dans la rue, et même dans les textes traduits au Congo, tu entendras aussi makuta : c'était le nom de la petite monnaie du Zaïre, et le mot est resté pour dire « l'argent » tout court. « Kupenda makuta », c'est aimer l'argent.\n\nLe jour qui compte, c'est la fin du mois, mwisho wa mwezi, quand tombe le salaire. Beaucoup de familles vivent à crédit chez la boutiquière du coin jusqu'à ce jour-là : elle note tout dans un cahier, et on règle quand le mshahara arrive. Les femmes du marché, elles, se regroupent souvent pour mettre de l'argent de côté ensemble : chaque semaine, chacune verse sa part, et à tour de rôle l'une d'elles reçoit toute la somme.",
  },
  fiche: {
    id: 'g-ili',
    titre: 'Pour, pour que : ili et kwa ajili ya',
    resume: "Pour dire le but d'une action : ili suivi du subjonctif (ili ninunue, pour que j'achète) ou de l'infinitif (ili kulipa, pour payer). Devant un nom : kwa ajili ya (kwa ajili ya watoto, pour les enfants).",
    blocs: [
      tx("Pourquoi met-on de l'argent de côté ? Pour acheter un vélo, pour payer l'école. Le kiswahili dit ce « pour » avec ili. Après ili, le verbe se met au subjonctif, celui de l'unité 16, avec la personne au début et -e à la fin : ninaweka akiba ili ninunue baiskeli, je mets de côté pour (que je puisse) acheter un vélo. Si c'est la même personne et qu'on ne veut pas la répéter, l'infinitif marche aussi : anafanya kazi ili kulipa shule, il travaille pour payer l'école."),
      tab(['Pour dire…', 'Kiswahili', 'Exemple'], [
        ['pour que je…', 'ili ni-…-e', 'Ninaweka akiba ili ninunue baiskeli.'],
        ['pour que nous…', 'ili tu-…-e', 'Tunapanga feza ili tulipe shule.'],
        ['pour (+ verbe)', 'ili ku-…', 'Baba anafanya kazi ili kulipa nyumba.'],
        ['pour ne pas…', 'ili … -si-…-e', 'Andika kila kitu ili usisahau.'],
        ['pour (+ nom)', 'kwa ajili ya …', 'Hii ni feza kwa ajili ya shule.'],
      ]),
      ex(['Ninaweka akiba ili ninunue baiskeli.', 'Je mets de côté pour acheter un vélo.'], ['Baba anafanya kazi ili tule.', 'Papa travaille pour que nous mangions.'], ['Hii ni feza kwa ajili ya cakula.', "C'est l'argent pour la nourriture."], ['Tupange feza ili tusikope tena.', "Organisons l'argent pour ne plus emprunter."]),
      ast("Ne confonds pas ili et kwa sababu (unité 28). Kwa sababu regarde en arrière, vers la cause : ninafanya kazi kwa sababu ninahitaji feza, parce que j'ai besoin d'argent. Ili regarde en avant, vers le but : ninafanya kazi ili ninunue nyumba, pour acheter une maison. Et au Congo, tu entendras souvent juu à la place de ili : « juu nipate kazi », pour que je trouve du travail."),
    ],
  },
  lecons: [
    {
      titre: 'Le salaire',
      type: 'vocabulaire',
      mots: [
        nom('mshahara', 'salaire', 'mishahara', '3/4 (m-/mi-)', { note: "Au Congo, on entend souvent mushahara. Kupata mshahara : toucher son salaire." }),
        verbe('kutumia', 'dépenser', { autres: ['utiliser', 'se servir de'], note: "Kutumia feza : dépenser de l'argent. Kutumia simu : se servir du téléphone." }),
        nom('mwisho', 'fin', null, '3 (m-)', { autres: ['bout'], note: "Mwisho wa mwezi : la fin du mois, le jour du salaire." }),
        nom('mahitaji', 'besoins', null, '6 (ma-)', { note: "Toujours au pluriel : mahitaji ya nyumba, les besoins de la maison." }),
        nom('garama', 'coût', null, '9/10 (n-)', { autres: ['dépense', 'frais'], note: "Garama ya shule : les frais scolaires. En Tanzanie, on écrit gharama." }),
        nom('akiba', 'réserve', null, '9/10 (n-)', { autres: ['économies', 'épargne'], note: "Kuweka akiba : mettre de côté, économiser." }),
        nom('mfuko', 'poche', 'mifuko', '3/4 (m-/mi-)', { autres: ['sac', 'sachet'], note: "Au Congo, on entend aussi mufuko." }),
      ],
      phrases: [
        p('Baba amepata mshahara.', 'Papa a touché son salaire.'),
        p('Leo ni mwisho wa mwezi.', "Aujourd'hui, c'est la fin du mois."),
        p('Usitumie feza yote!', "Ne dépense pas tout l'argent !"),
        p('Mahitaji ya nyumba ni mengi.', 'La maison a beaucoup de besoins.', { vfr: ['Les besoins de la maison sont nombreux.'] }),
        p('Garama ya shule ni kubwa.', 'Les frais scolaires sont élevés.'),
        p('Mama anaweka akiba kila juma.', 'Maman met de côté chaque semaine.'),
        p('Feza iko katika mfuko wangu.', "L'argent est dans ma poche."),
        p('Mshahara hautoshi.', 'Le salaire ne suffit pas.'),
      ],
    },
    {
      titre: 'Emprunter et prêter',
      type: 'vocabulaire',
      mots: [
        verbe('kukopa', 'emprunter', { autres: ['prendre à crédit'], v: true, note: "Emprunter de l'argent, ou prendre une marchandise qu'on paiera plus tard." }),
        verbe('kukopesha', 'prêter', { note: "Prêter de l'argent. Unaweza kunikopesha ? : tu peux me prêter ?" }),
        nom('mkopo', 'prêt', 'mikopo', '3/4 (m-/mi-)', { autres: ['crédit', 'emprunt'], note: "Kwa mkopo : à crédit. Au Congo, on entend aussi mukopo." }),
        nom('banke', 'banque', 'banke', '9/10 (n-)', { note: "Le mot du Congo, venu du français. En Tanzanie, on dit benki." }),
        m('maskini', 'pauvre', 'adjectif', { note: "Ne change pas : mtu maskini, watu maskini. La pauvreté : umaskini." }),
        m('tajiri', 'riche', 'adjectif', { note: "Aussi un nom : tajiri, un riche ; matajiri, les riches." }),
        nom('mali', 'biens', null, '9/10 (n-)', { autres: ['richesse', 'possessions'], note: "Le dicton de l'unité 27 : afya ni mali, la santé, c'est la richesse." }),
      ],
      phrases: [
        p('Jirani anataka kukopa feza.', "Le voisin veut emprunter de l'argent."),
        p('Unaweza kunikopesha dola kumi?', 'Tu peux me prêter dix dollars ?'),
        p('Mama Musonda amepata mkopo wa banke.', 'Maman Musonda a obtenu un prêt de la banque.'),
        p('Feza yetu iko katika banke.', 'Notre argent est à la banque.'),
        p('Familia hii ni maskini sana.', 'Cette famille est très pauvre.'),
        p('Mzee huyu ni tajiri.', 'Ce vieux monsieur est riche.'),
        p('Deni ni mzigo mzito.', 'Une dette est un lourd fardeau.'),
        p('Mali si kila kitu.', "La richesse n'est pas tout."),
      ],
    },
    {
      titre: 'Pour acheter un vélo',
      type: 'grammaire',
      fiche: 'g-ili',
      mots: [
        m('ili', 'pour que', 'mot-outil', { autres: ['afin de', 'pour'], note: "Suivi du subjonctif : ili ninunue, pour que j'achète. Ou de l'infinitif : ili kulipa, pour payer." }),
        m('kwa ajili ya', 'pour', 'mot-outil', { autres: ['à cause de', 'en faveur de'], note: "Devant un nom : kwa ajili ya watoto, pour les enfants." }),
        verbe('kusahau', 'oublier', { note: "Usisahau ! : n'oublie pas ! Nimesahau : j'ai oublié." }),
      ],
      phrases: [
        p('Ninaweka akiba ili ninunue baiskeli.', 'Je mets de côté pour acheter un vélo.'),
        p('Baba anafanya kazi ili tule.', 'Papa travaille pour que nous mangions.'),
        p('Hii ni feza kwa ajili ya shule.', "C'est l'argent pour l'école."),
        p('Mama anauzisha samaki ili kulipa garama.', 'Maman vend du poisson pour payer les frais.'),
        p('Nimekopa ili ninunue dawa.', "J'ai emprunté pour acheter des médicaments."),
        p('Zawadi hii ni kwa ajili yako.', 'Ce cadeau est pour toi.'),
        p('Andika deni ili usisahau.', 'Note la dette pour ne pas oublier.'),
      ],
      exercices: [
        t('Ninaweka akiba ili ___ baiskeli.', 'Je mets de côté pour acheter un vélo.', ['ninunue', 'ninanunua', 'nilinunua'], "Après ili, le verbe se met au subjonctif : ni-nunu-e."),
        c('Comment dit-on « pour les enfants » ?', ['kwa ajili ya watoto', 'ili watoto', 'kwa sababu watoto'], "Devant un nom, « pour » se dit kwa ajili ya."),
        t('Baba anafanya kazi ili ___.', 'Papa travaille pour que nous mangions.', ['tule', 'tunakula', 'tulikula'], "Ili + subjonctif. Kula perd son ku- au subjonctif : tu-l-e."),
        t('Hii ni feza ___ cakula.', "C'est l'argent pour la nourriture.", ['kwa ajili ya', 'ili', 'kwa nini'], "Cakula est un nom : kwa ajili ya cakula."),
        c('« Andika deni ili usisahau » veut dire :', ['Note la dette pour ne pas oublier.', "Note la dette parce que tu as oublié.", "N'écris pas la dette, tu vas oublier."], "Ili u-si-sahau : pour que tu n'oublies pas. Le -si- fait le négatif du subjonctif."),
        c('Quelle phrase dit un BUT ?', ['Ninafanya kazi ili ninunue nyumba.', 'Ninafanya kazi kwa sababu nina deni.', 'Ninafanya kazi kila siku.'], "Ili regarde vers le but (acheter une maison) ; kwa sababu, vers la cause."),
        t('Mama anauzisha samaki ili ___ garama.', 'Maman vend du poisson pour payer les frais.', ['kulipa', 'analipa', 'alilipa'], "Ili peut aussi être suivi de l'infinitif : ili kulipa."),
        c('Ton ami t\'offre un sac. Il dit « Ni kwa ajili yako ». Que veut-il dire ?', ["C'est pour toi.", "C'est à cause de toi.", "C'est ta faute."], "Kwa ajili yako : pour toi."),
      ],
    },
    {
      titre: 'À crédit chez Mama Mwape',
      type: 'dialogue',
      mots: [
        verbe('kupanga', 'organiser', { autres: ['planifier', 'prévoir', 'ranger'], note: "Kupanga feza : faire le budget, prévoir ses dépenses." }),
      ],
      phrases: [],
      dialogue: {
        contexte: "Le 24 du mois, à Lubumbashi, dans la commune Kenya. Il ne reste presque rien du salaire. Mama Musonda envoie Kalaba à la boutique de Mama Mwape, au coin de la rue, chercher du sucre et de l'huile.",
        personnes: { A: 'Mama Mwape', B: 'Kalaba' },
        repliques: [
          r('A', 'Karibu, Kalaba. Unataka nini?', 'Bienvenue, Kalaba. Tu veux quoi ?'),
          r('B', 'Mama anaomba sukari na mafuta.', "Maman demande du sucre et de l'huile."),
          r('A', 'Sawa. Una feza?', "D'accord. Tu as de l'argent ?"),
          r('B', 'Hapana. Mama anaomba kukopa mpaka mwisho wa mwezi.', "Non. Maman demande à prendre à crédit jusqu'à la fin du mois.", { v: true }),
          r('A', 'Lakini deni lenu ni kubwa sasa.', 'Mais votre dette est déjà grosse.'),
          r('B', 'Baba atapata mshahara Ijumaa. Tutalipa yote.', 'Papa touchera son salaire vendredi. Nous paierons tout.'),
          r('A', 'Sawa basi. Ninaandika hapa, katika buku yangu.', "Bon, d'accord. Je le note ici, dans mon cahier."),
          r('B', 'Asante, mama. Deni ni ngapi sasa?', "Merci, madame. Ça fait combien maintenant, la dette ?"),
          r('A', 'Jumla ni faranga elfu makumi tatu.', 'En tout, trente mille francs.'),
          r('B', 'Baba anasema tutapanga feza vizuri mwezi ujao.', 'Papa dit que le mois prochain, nous organiserons mieux notre argent.'),
        ],
      },
      exercices: [
        c('Pourquoi Kalaba ne paie-t-il pas tout de suite ?', ["La famille n'a plus d'argent avant le salaire", 'Il a perdu le billet', 'La boutique est fermée'], "« Mama anaomba kukopa mpaka mwisho wa mwezi » : jusqu'à la fin du mois, jour du salaire."),
        c('Quand le père touche-t-il son salaire ?', ['Vendredi', 'Demain matin', 'Dans deux semaines'], "« Baba atapata mshahara Ijumaa » : Ijumaa, c'est vendredi."),
        c('Que fait Mama Mwape ?', ['Elle note la dette dans son cahier', 'Elle refuse de servir Kalaba', 'Elle appelle la mère de Kalaba'], "« Ninaandika hapa, katika buku yangu »."),
        c('Combien la famille doit-elle maintenant ?', ['Trente mille francs', 'Trois mille francs', 'Trente dollars'], "« Faranga elfu makumi tatu » : trente mille francs."),
      ],
    },
  ],
};
