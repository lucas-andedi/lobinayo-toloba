import { P, L, C, T, R } from './h.mjs';

export const u01 = {
  id: 'u01',
  titre: 'Saluer',
  objectif: "Saluer quelqu'un à toute heure, prendre de ses nouvelles, le remercier et lui dire au revoir.",
  grammaire: ['g-salutations'],
  culture: {
    titre: 'Moyo : on te souhaite la vie',
    texte:
      "Quand tu dis « Moyo ! » à quelqu'un, tu prononces le mot qui veut dire la vie, et aussi le cœur. Saluer, en ciluba, c'est donc saluer la vie de l'autre : « Moyo webe », ta vie à toi, « Moyo wenu », votre vie à vous tous. Le matin, dans la cour, on ajoute souvent « Mulala bishi ? », comment as-tu dormi ? On répond « Bimpe ! » et on renvoie aussitôt la question : « Kadi wewe ? », et toi ?\n\nAu Kasaï, on ne salue pas un adulte par son prénom tout sec. Une femme plus âgée que toi, même si elle n'est pas ta mère, devient « mamu » ; un homme, « tatu ». Pour un homme qu'on respecte particulièrement, on dit « mukalenge », le même mot qui désigne le chef. Écoute aussi la petite syllabe -ku que les gens collent à la fin des verbes : « Buelaku », entre donc, « Sombaku », assieds-toi donc. Sans elle, ta phrase sonne comme un ordre de militaire ; avec elle, c'est une invitation polie."
  },
  lecons: [
    {
      id: 'u01-l1', titre: 'Moyo !', type: 'vocabulaire',
      lex: [
        L('moyo', 'moyo', 'bonjour', 'interjection', { af: ['salut', 'bonsoir'], ex: ['Moyo, tatu !', 'Bonjour, papa !'], note: "Mot à mot « la vie ». On le dit à toute heure de la journée." }),
        L('moyo-webe', 'moyo webe', 'bonjour (à une personne)', 'expression', { ex: ['Moyo webe, mamu !', 'Bonjour à toi, maman !'], note: "webe veut dire « ton, ta » : tu salues la vie de la personne." }),
        L('moyo-wenu', 'moyo wenu', 'bonjour (à plusieurs personnes)', 'expression', { ex: ['Moyo wenu !', 'Bonjour à vous !'], note: 'wenu veut dire « votre » quand on parle à plusieurs.' }),
        L('eyo', 'eyo', 'oui', 'interjection', { af: ['eyowa', 'ee'], note: "On entend aussi « eyowa » et le simple « ee »." }),
        L('to', 'to', 'non', 'interjection', { note: "Le même petit mot ferme les phrases négatives : « Ciena mumanye to », je ne sais pas." }),
        L('tatu', 'tatu', 'papa', 'nom', { af: ['monsieur', 'père'], note: "Se dit à ton père, mais aussi, par respect, à tout homme plus âgé que toi." }),
        L('mamu', 'mamu', 'maman', 'nom', { af: ['madame', 'mère'], note: 'Se dit à ta mère, mais aussi, par respect, à toute femme plus âgée que toi.' }),
        L('malu-kayi', 'malu kayi ?', 'quelles nouvelles ?', 'expression', { af: ['comment ça va ?'], note: "Mot à mot « quelles affaires ? ». C'est la question qui suit presque toujours « Moyo »." })
      ],
      phrases: [
        P('Moyo, tatu !', 'Bonjour, papa !', { vf: ['Bonjour, monsieur !'] }),
        P('Moyo webe, mamu !', 'Bonjour à toi, maman !', { vf: ['Bonjour, madame !'] }),
        P('Moyo wenu !', 'Bonjour à vous !', { vf: ['Bonjour à tous !'] }),
        P('Eyo, moyo !', 'Oui, bonjour !'),
        P('Malu kayi, tatu ?', 'Quelles nouvelles, papa ?', { vf: ['Comment ça va, papa ?'] }),
        P('To, mamu.', 'Non, maman.', { vf: ['Non, madame.'] })
      ]
    },
    {
      id: 'u01-l2', titre: 'Ça va, merci', type: 'vocabulaire',
      lex: [
        L('malu-mimpe', 'malu mimpe', 'ça va bien', 'expression', { af: ['bonnes nouvelles'], note: "La réponse à « Malu kayi ? » : mot à mot « de bonnes affaires »." }),
        L('bimpe', 'bimpe', 'bien', 'adverbe', { af: ['bon'] }),
        L('ndi-bimpe', 'ndi bimpe', 'je vais bien', 'expression', { af: ['ça va'] }),
        L('kadi-wewe', 'kadi wewe ?', 'et toi ?', 'expression', { note: "kadi veut dire « mais » ou « et » en début de phrase ; wewe, c'est « toi »." }),
        L('tuasakidila', 'tuasakidila', 'merci', 'interjection', { note: "Mot à mot « nous remercions ». On le dit même quand on parle seul." }),
        L('kakese', 'kakese', 'un peu', 'adverbe', { af: ['à peu près'] }),
        L('be', 'be', 'très', 'mot-outil', { note: "Se place après le mot qu'il renforce : bimpe be, très bien." }),
        L('shala-bimpe', 'shala bimpe', 'au revoir (à celui qui reste)', 'expression', { af: ['au revoir', 'reste bien'], note: "Mot à mot « reste bien ». À plusieurs : « Shalayi bimpe »." })
      ],
      phrases: [
        P('Malu mimpe, tatu.', 'Ça va bien, papa.', { vf: ['Bonnes nouvelles, papa.'] }),
        P('Ndi bimpe, kadi wewe ?', 'Je vais bien, et toi ?', { vf: ['Ça va, et toi ?'] }),
        P('Ndi bimpe kakese.', 'Je vais à peu près bien.', { vf: ['Ça va un peu.'] }),
        P('Tuasakidila, mamu !', 'Merci, maman !', { vf: ['Merci, madame !'] }),
        P('Bimpe be, tuasakidila.', 'Très bien, merci.'),
        P('Shala bimpe, tatu !', 'Au revoir, papa !'),
        P('Eyo, ndi bimpe.', 'Oui, je vais bien.')
      ]
    },
    {
      id: 'u01-l3', titre: 'Les mots de la politesse', type: 'grammaire', fiche: 'g-salutations',
      lex: [
        L('waya-bimpe', 'waya bimpe', 'au revoir (à celui qui part)', 'expression', { af: ['bon retour', 'va bien'], note: "Mot à mot « va bien ». C'est la réponse de celui qui reste à « Shala bimpe »." , av: true }),
        L('netumonangane', 'netumonangane', 'à bientôt', 'expression', { af: ['à plus tard', 'on se reverra'], note: 'Mot à mot « nous nous reverrons ».' }),
        L('mulala-bishi', 'mulala bishi ?', 'bien dormi ?', 'expression', { af: ['bonjour (le matin)'], note: "Salutation du matin : « comment as-tu dormi ? ». On répond « Bimpe ! »." }),
        L('wetu', 'wetu !', 'bonjour ! (réponse)', 'interjection', { note: "Mot à mot « notre (cher) ». On l'entend pour répondre à une salutation, surtout entre proches.", av: true }),
        L('ndi-nkulomba', 'ndi nkulomba', "s'il te plaît", 'expression', { af: ['je te prie', 'je te demande'], note: "Mot à mot « je te demande ». Pour une petite demande, on préfère souvent coller -ku au verbe." })
      ],
      phrases: [
        P('Mulala bishi, mamu ?', 'Tu as bien dormi, maman ?', { vf: ['Bonjour, maman, bien dormi ?'] }),
        P('Bimpe, kadi wewe ?', 'Bien, et toi ?'),
        P('Waya bimpe, tatu !', 'Au revoir, papa !', { vf: ['Bon retour, papa !'], av: true }),
        P('Tuasakidila, netumonangane !', 'Merci, à bientôt !'),
        P('Ndi nkulomba, tatu.', "S'il te plaît, papa.", { vf: ['Je t’en prie, papa.'] }),
        P('Wetu, Kabeya !', 'Bonjour, Kabeya !', { av: true })
      ],
      exercices: [
        C("Tu quittes la maison de ta tante, qui reste chez elle. Que lui dis-tu ?", ['Shala bimpe', 'Waya bimpe', 'Malu kayi ?'], 0, "Shala vient du verbe kushala, rester : tu souhaites à celle qui reste de bien rester. C'est elle qui te répondra « Waya bimpe », va bien."),
        C("Ta tante reste à la porte et te regarde partir. Que te dit-elle ?", ['Waya bimpe', 'Shala bimpe', 'Moyo wenu'], 0, "Celui qui reste dit à celui qui part : « Waya bimpe », va bien. Les deux formules vont toujours ensemble.", true),
        C('Tu salues trois camarades en même temps. Que dis-tu ?', ['Moyo wenu !', 'Moyo webe !', 'Moyo, tatu !'], 0, "webe, c'est « ton », pour une seule personne ; wenu, c'est « votre », pour plusieurs."),
        T('Ndi bimpe, ___ wewe ?', 'Je vais bien, et toi ?', ['kadi', 'malu', 'be'], 0, "kadi wewe ? veut dire « et toi ? ». On renvoie toujours la question, c'est la politesse."),
        C('« Malu kayi ? » veut dire mot à mot…', ['Quelles affaires ?', 'Où vas-tu ?', 'Qui es-tu ?'], 0, "malu, ce sont les affaires, les nouvelles ; kayi veut dire « lesquelles ». On te demande comment vont les choses."),
        C("Il est six heures du matin et tu croises ta grand-mère qui sort de la maison. Quelle salutation est la plus naturelle ?", ['Mulala bishi ?', 'Netumonangane !', 'Shala bimpe !'], 0, "Le matin, on demande comment l'autre a dormi : « Mulala bishi ? ». Les deux autres servent à se quitter."),
        T('Bimpe ___, tuasakidila.', 'Très bien, merci.', ['be', 'to', 'kadi'], 0, "be renforce le mot qui le précède : bimpe be, très bien. to sert à dire non ou à fermer une phrase négative."),
        C('Comment dis-tu « merci » ?', ['Tuasakidila', 'Ndi nkulomba', 'Netumonangane'], 0, "Tuasakidila commence par tua-, « nous » : mot à mot « nous remercions ». Ndi nkulomba, c'est « je t'en prie » ; netumonangane, « à bientôt »."),
        C("Tu veux demander poliment à un ami de s'asseoir. Laquelle de ces formes est la plus polie ?", ['Sombaku', 'Somba', 'Shala'], 0, "La petite finale -ku adoucit la demande : « Sombaku », assieds-toi donc. « Somba » tout seul sonne comme un ordre.")
      ]
    },
    {
      id: 'u01-l4', titre: 'Visite chez Mamu Ngalula', type: 'dialogue',
      lex: [
        L('konkonko', 'konkonko', 'toc toc', 'interjection', { note: "Ce qu'on dit à la porte, ou à l'entrée de la parcelle, pour s'annoncer." }),
        L('nganyi', 'nganyi ?', 'qui ?', 'mot-outil', { af: ["qui est là ?"], note: "On l'entend aussi avec un n long : « Nnganyi ? », c'est qui ?" }),
        L('buelaku', 'buelaku', 'entre (s’il te plaît)', 'expression', { af: ['entrez'], note: 'Du verbe kubuela, entrer, avec la finale polie -ku.' }),
        L('sombaku', 'sombaku', "assieds-toi (s'il te plaît)", 'expression', { af: ['asseyez-vous'], note: "Du verbe kusomba, s'asseoir, avec la finale polie -ku." }),
        L('mukalenge', 'mukalenge', 'monsieur', 'nom', { af: ['chef', 'seigneur'], pl: 'bakalenge', cl: '1/2 (mu-/ba-)', note: "Titre de respect pour un homme. Le même mot désigne le chef." })
      ],
      dialogue: {
        contexte: "Un dimanche après-midi à Mbuji-Mayi, Kabeya passe saluer Mamu Ngalula, une amie de sa mère. Il s'arrête devant sa porte.",
        personnes: { A: 'Kabeya', B: 'Mamu Ngalula' },
        repliques: [
          R('A', 'Konkonko !', 'Toc, toc !'),
          R('B', 'Nganyi ?', 'Qui est là ?'),
          R('A', 'Kabeya, mamu.', "C'est Kabeya, maman."),
          R('B', 'Ah, mukalenge Kabeya ! Buelaku, sombaku.', 'Ah, monsieur Kabeya ! Entre, assieds-toi.'),
          R('A', 'Tuasakidila. Moyo webe, mamu !', 'Merci. Bonjour, maman !'),
          R('B', 'Eyo, moyo ! Malu kayi ?', 'Oui, bonjour ! Quelles nouvelles ?'),
          R('A', 'Malu mimpe. Kadi wewe, mamu ?', 'Ça va bien. Et toi, maman ?'),
          R('B', 'Ndi bimpe kakese.', 'Ça va à peu près.'),
          R('A', 'Shala bimpe, mamu. Netumonangane !', 'Au revoir, maman. À bientôt !'),
          R('B', 'Waya bimpe, Kabeya !', 'Au revoir, Kabeya, rentre bien !', true)
        ]
      },
      exercices: [
        C('Qui frappe à la porte ?', ['Kabeya', 'Mamu Ngalula', 'Le papa de Kabeya'], 0, "C'est Kabeya qui dit « Konkonko ! » et qui se présente : « Kabeya, mamu »."),
        C("Quel mot Mamu Ngalula emploie-t-elle pour inviter Kabeya à s'asseoir ?", ['Sombaku', 'Buelaku', 'Konkonko'], 0, "Sombaku vient de kusomba, s'asseoir. Buelaku, c'est « entre »."),
        C('Comment va Mamu Ngalula ?', ['À peu près bien', 'Très bien', 'Elle ne répond pas'], 0, "Elle dit « Ndi bimpe kakese » : kakese, c'est « un peu ». Ça va, sans plus."),
        C('Que dit Kabeya en partant ?', ['Shala bimpe, netumonangane', 'Waya bimpe', 'Moyo wenu'], 0, "Kabeya s'en va et Mamu Ngalula reste : il lui dit donc « Shala bimpe », reste bien.")
      ]
    }
  ]
};

export const u02 = {
  id: 'u02',
  titre: 'Se présenter',
  objectif: "Dire comment tu t'appelles, d'où tu viens, où tu habites et quelles langues tu parles.",
  grammaire: ['g-pronoms', 'g-questions'],
  culture: {
    titre: 'Mbuyi, Kanku et Mua Kalonji',
    texte:
      "Au Kasaï, un prénom raconte souvent une histoire. Les jumeaux en sont le plus bel exemple : l'aîné des deux s'appelle Mbuyi, le second Kabanga ou Kanku. Et les parents changent de nom avec eux : le père devient Shambuyi, « père de Mbuyi », et la mère Muambuyi, « mère de Mbuyi ». Si tu entends un jour appeler une maman « Mua Kalonji », comprends qu'elle est la mère de Kalonji : beaucoup de femmes sont saluées par le nom de leur enfant, et elles en sont fières.\n\nPour dire d'où tu viens, le ciluba a un petit mot très pratique, muena : la personne de. Un muena Kasai est un Kasaïen, un muena Mbujimayi un enfant de Mbuji-Mayi. Au pluriel, muena devient bena : les gens de Kananga sont les bena Kananga. Tu retrouves ce mot dans le nom même d'un des grands groupes du Kasaï, les Bena Lulua, « les gens de la Lulua », la rivière qui passe près de Kananga."
  },
  lecons: [
    {
      id: 'u02-l1', titre: "Je m'appelle…", type: 'vocabulaire',
      lex: [
        L('meme', 'meme', 'moi', 'pronom', { af: ['je'] }),
        L('wewe', 'wewe', 'toi', 'pronom', { af: ['tu'] }),
        L('yeye', 'yeye', 'lui, elle', 'pronom', { af: ['il', 'elle'], note: "Le ciluba ne distingue pas « il » et « elle » : yeye sert pour les deux." }),
        L('dina', 'dina', 'nom', 'nom', { af: ['prénom'], pl: 'mena', cl: '5/6 (di-/ma-)', note: "Certains livres l'écrivent dîna, avec un accent pour la voyelle longue." }),
        L('dina-dianyi', 'dina dianyi', 'mon nom', 'expression', { ex: ['Dina dianyi ndi Kabeya.', "Je m'appelle Kabeya."] }),
        L('dina-diebe', 'dina diebe', 'ton nom', 'expression', { ex: ['Dina diebe nganyi ?', "Comment t'appelles-tu ?"] }),
        L('ndi', 'ndi', 'je suis', 'verbe', { note: "Forme du verbe « être » (kuikala) avec « je ». Elle sert aussi à former le présent : ndi ndia, je mange." }),
        L('mmeme', 'mmeme', "c'est moi", 'expression', { note: "Ce qu'on répond quand on frappe à la porte et qu'on te demande « Nganyi ? ». Le m long veut dire « c'est »." }),
        L('udi', 'udi', 'tu es, il est', 'verbe', { af: ['elle est'], note: "Même forme pour « tu » et pour « il, elle ». Le contexte, ou wewe et yeye, font la différence." })
      ],
      phrases: [
        P('Dina dianyi ndi Kabeya.', "Je m'appelle Kabeya.", { vf: ['Mon nom est Kabeya.'] }),
        P('Dina diebe nganyi ?', "Comment t'appelles-tu ?", { vf: ['Quel est ton nom ?'] }),
        P('Meme ndi Tshibola.', "Moi, je suis Tshibola.", { vf: ["Moi, c'est Tshibola."] }),
        P('Yeye udi Kalala.', "Lui, c'est Kalala.", { vf: ['Il est Kalala.'] }),
        P('Wewe udi Kanku.', "Toi, tu es Kanku.", { vf: ["Toi, c'est Kanku."] }),
        P('Moyo, ndi Ngalula.', 'Bonjour, je suis Ngalula.', { vf: ["Bonjour, c'est Ngalula."] }),
        P('Mmeme, Kabeya.', "C'est moi, Kabeya.")
      ]
    },
    {
      id: 'u02-l2', titre: "D'où viens-tu ?", type: 'vocabulaire',
      lex: [
        L('muena', 'muena', 'originaire de', 'nom', { af: ['habitant de', 'personne de'], pl: 'bena', cl: '1/2 (mu-/ba-)', ex: ['Ndi muena Mbujimayi.', 'Je suis de Mbuji-Mayi.'], note: 'Au pluriel : bena. Les bena Kananga, ce sont les gens de Kananga.' }),
        L('tuetu', 'tuetu', 'nous', 'pronom'),
        L('nuenu', 'nuenu', 'vous', 'pronom', { note: 'Pour parler à plusieurs personnes.' }),
        L('bobu', 'bobu', 'eux, elles', 'pronom', { af: ['ils', 'elles'] }),
        L('tudi', 'tudi', 'nous sommes', 'verbe'),
        L('badi', 'badi', 'ils sont', 'verbe', { af: ['elles sont'] }),
        L('nudi', 'nudi', 'vous êtes', 'verbe'),
        L('kusomba', 'kusomba', 'habiter', 'verbe', { af: ["s'asseoir"], ex: ['Ndi musombele mu Mbujimayi.', "J'habite à Mbuji-Mayi."], note: "Le même verbe veut dire « s'asseoir » et « habiter ». Pour dire où tu vis : ndi musombele, j'habite." }),
        L('kufuma', 'kufuma', 'venir de', 'verbe', { af: ['sortir de'], ex: ['Ndi mufume ku Kananga.', 'Je viens de Kananga.'] }),
        L('ne', 'ne', 'et', 'mot-outil', { af: ['avec'], note: "Relie deux noms (Kabeya ne Mbuyi, Kabeya et Mbuyi) et veut aussi dire « avec »." })
      ],
      phrases: [
        P('Ndi muena Mbujimayi.', 'Je suis de Mbuji-Mayi.', { vf: ['Je suis originaire de Mbuji-Mayi.'] }),
        P('Tuetu tudi bena Kananga.', 'Nous, nous sommes de Kananga.'),
        P('Ndi musombele mu Mwene-Ditu.', "J'habite à Mwene-Ditu."),
        P('Badi bena Tshikapa.', 'Ils sont de Tshikapa.', { vf: ['Elles sont de Tshikapa.'] }),
        P('Ndi mufume ku Kananga.', 'Je viens de Kananga.'),
        P('Bobu badi basombele mu Kananga.', 'Eux, ils habitent à Kananga.'),
        P('Kabeya ne Mbuyi badi bena Kasai.', 'Kabeya et Mbuyi sont du Kasaï.'),
        P('Nuenu nudi bena Kabinda.', 'Vous, vous êtes de Kabinda.')
      ]
    },
    {
      id: 'u02-l3', titre: 'Je, tu, il : le verbe être', type: 'grammaire', fiche: 'g-pronoms',
      lex: [
        L('anyi', 'anyi', 'est-ce que… ?', 'mot-outil', { af: ['ou'], note: "Placé à la fin d'une phrase, il en fait une question qu'on répond par oui ou non. Entre deux mots, il veut dire « ou »." }),
        L('kuakula', 'kuakula', 'parler', 'verbe', { ex: ['Ndi ngakula Ciluba.', 'Je parle ciluba.'] }),
        L('ciluba', 'Ciluba', 'le ciluba', 'nom', { af: ['le tshiluba'], cl: '7 (ci-)', note: "Le préfixe ci- sert aux noms de langues. Avec une majuscule, comme en français." }),
        L('mfualanse', 'Mfualanse', 'le français', 'nom', { af: ['la langue française'] }),
        L('mulongi', 'mulongi', 'élève', 'nom', { af: ['étudiant'], pl: 'balongi', cl: '1/2 (mu-/ba-)', note: 'Vient de kulonga, apprendre : celui qui apprend.' }),
        L('mulongeshi', 'mulongeshi', 'enseignant', 'nom', { af: ['professeur', 'maître'], pl: 'balongeshi', cl: '1/2 (mu-/ba-)', note: 'Vient de kulongesha, enseigner : celui qui fait apprendre.' })
      ],
      phrases: [
        P('Ndi ngakula Ciluba.', 'Je parle ciluba.'),
        P('Udi wakula Mfualanse anyi ?', 'Tu parles français ?', { vf: ['Est-ce que tu parles français ?'] }),
        P('Nudi balongi anyi ?', 'Vous êtes élèves ?', { vf: ['Est-ce que vous êtes élèves ?'] }),
        P('Yeye udi mulongeshi.', 'Il est enseignant.', { vf: ['Elle est enseignante.'] })
      ],
      exercices: [
        T('Meme ___ mulongi.', 'Je suis élève.', ['ndi', 'udi', 'badi'], 0, "Avec meme (moi), le verbe être prend la forme ndi."),
        T('Tuetu ___ bena Kananga.', 'Nous sommes de Kananga.', ['tudi', 'nudi', 'badi'], 0, "tu- marque « nous » : tu-di. Tuetu et tudi commencent par le même son, c'est un bon repère."),
        C('Comment dit-on « vous êtes » ?', ['nudi', 'tudi', 'udi'], 0, "nu- marque « vous » : nu-di. Comme nuenu, vous."),
        C('« Udi mulongeshi » peut vouloir dire…', ['tu es enseignant, ou il est enseignant', 'je suis enseignant', 'nous sommes enseignants'], 0, "Avec « tu » et avec « il, elle », le verbe a la même forme : udi. Pour lever le doute, on ajoute wewe ou yeye : Wewe udi…, Yeye udi…"),
        T('Ndi ___ Ciluba.', 'Je parle ciluba.', ['ngakula', 'wakula', 'bakula'], 0, "Le verbe kuakula commence par une voyelle. Avec « je », le n- devient ng- devant elle : ngakula."),
        T('Badi ___ Mfualanse.', 'Ils parlent français.', ['bakula', 'tuakula', 'ngakula'], 0, "ba- + akula : les deux a se fondent en un seul, bakula."),
        C('Comment transformer « Udi muena Kananga. » en question ?', ['On ajoute anyi à la fin', 'On met nganyi au début', 'On ajoute to à la fin'], 0, "anyi en fin de phrase la transforme en question à laquelle on répond par oui ou non : Udi muena Kananga anyi ? Tu es de Kananga ?"),
        T('Bobu ___ balongeshi.', 'Eux, ils sont enseignants.', ['badi', 'tudi', 'ndi'], 0, "ba- marque « ils, elles » : badi. Remarque aussi le pluriel balongeshi, avec le même ba-.")
      ]
    },
    {
      id: 'u02-l4', titre: 'Le nouveau de la classe', type: 'dialogue',
      lex: [
        L('penyi', 'penyi ?', 'où ?', 'mot-outil', { ex: ['Udi musombele penyi ?', 'Où habites-tu ?'], note: 'On dit aussi kuepi ? pour demander où.' }),
        L('cimenga', 'cimenga', 'ville', 'nom', { pl: 'bimenga', cl: '7/8 (ci-/bi-)' }),
        L('musoko', 'musoko', 'village', 'nom', { pl: 'misoko', cl: '3/4 (mu-/mi-)' }),
        L('kulonga', 'kulonga', 'apprendre', 'verbe', { af: ['étudier'], ex: ['Ndi ndonga Ciluba.', "J'apprends le ciluba."] })
      ],
      dialogue: {
        contexte: "À Mbuji-Mayi, c'est la rentrée. Kanku, qui a grandi à Kinshasa, arrive dans sa nouvelle école. Dans la cour, Mbuyi vient vers lui.",
        personnes: { A: 'Kanku', B: 'Mbuyi' },
        repliques: [
          R('A', 'Moyo ! Dina dianyi ndi Kanku.', "Bonjour ! Je m'appelle Kanku."),
          R('B', 'Moyo webe ! Meme ndi Mbuyi. Udi mufume penyi ?', "Bonjour ! Moi, c'est Mbuyi. Tu viens d'où ?"),
          R('A', 'Ndi mufume ku Kinshasa, kadi tatu udi muena Mbujimayi.', 'Je viens de Kinshasa, mais mon papa est de Mbuji-Mayi.'),
          R('B', 'Udi wakula Ciluba anyi ?', 'Tu parles ciluba ?'),
          R('A', 'Kakese. Ndi ndonga Ciluba.', "Un peu. J'apprends le ciluba."),
          R('B', 'Bimpe be ! Udi musombele penyi ?', 'Très bien ! Tu habites où ?'),
          R('A', 'Ndi musombele mu cimenga. Kadi wewe ?', 'En ville. Et toi ?'),
          R('B', 'Meme ndi musombele mu musoko.', "Moi, j'habite au village."),
          R('A', 'Tuasakidila, Mbuyi. Netumonangane !', 'Merci, Mbuyi. À bientôt !'),
          R('B', 'Waya bimpe, Kanku !', 'Au revoir, Kanku !', true)
        ]
      },
      exercices: [
        C("D'où vient Kanku ?", ['De Kinshasa', 'De Kananga', 'De Tshikapa'], 0, "Il dit « Ndi mufume ku Kinshasa » : je viens de Kinshasa."),
        C('Kanku parle-t-il ciluba ?', ["Un peu, il l'apprend", 'Très bien', 'Pas du tout'], 0, "Il répond « Kakese. Ndi ndonga Ciluba » : un peu, j'apprends le ciluba."),
        C('Où habite Mbuyi ?', ['Au village', 'En ville', 'À Kinshasa'], 0, "Mbuyi dit « ndi musombele mu musoko » : musoko, c'est le village."),
        C('Le papa de Kanku est originaire de…', ['Mbuji-Mayi', 'Kinshasa', 'Kananga'], 0, "« tatu udi muena Mbujimayi » : muena, la personne de, l'originaire de.")
      ]
    }
  ]
};
