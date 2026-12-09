const T = (texte) => ({ type: 'texte', texte });
const A = (texte) => ({ type: 'astuce', texte });
const TAB = (entetes, lignes) => ({ type: 'tableau', entetes, lignes });
const EX = (...exemples) => ({ type: 'exemples', exemples: exemples.map(([texte, fr, av]) => (av ? { texte, fr, aVerifier: true } : { texte, fr })) });

export const grammaire = [
  {
    id: 'g-salutations',
    titre: 'Saluer, remercier, prendre congé',
    resume: "Mbote pour saluer à toute heure, matondo pour remercier, et deux au revoir différents selon que tu pars ou que tu restes.",
    blocs: [
      T("Bonne nouvelle : en kikongo ya leta, un seul mot salue du matin au soir. Mbote, c'est « bonjour », « bonsoir » et « salut » à la fois. Le même mot veut dire « bien » : c'est pour ça que la question Nge kele mbote ? se traduit mot à mot « tu es bien ? », et la réponse Mono kele mbote, « je suis bien ». Quand tu salues plusieurs personnes, tu dis Mbote na beno ! : bonjour à vous."),
      TAB(['Tu dis…', 'En kikongo ya leta', 'Mot à mot'], [
        ['Bonjour !', 'Mbote !', 'bien'],
        ['Bonjour à vous !', 'Mbote na beno !', 'bien avec vous'],
        ['Tu vas bien ?', 'Nge kele mbote ?', 'toi être bien ?'],
        ['Je vais bien.', 'Mono kele mbote.', 'moi être bien'],
        ['Merci (beaucoup).', 'Matondo (mingi). / Melesi (mingi).', 'mercis (beaucoup)'],
        ["S'il te plaît. / Pardon.", 'Pardo.', 'pardon'],
        ['Au revoir (à celui qui part).', 'Kwenda mbote.', 'va bien'],
        ['Au revoir (à celui qui reste).', 'Bikala mbote.', 'reste bien']
      ]),
      T("Les deux au revoir te demandent de réfléchir une seconde : qui s'en va ? Si ton ami quitte ta maison, toi qui restes, tu lui dis kwenda mbote, « va bien ». Lui, qui part, te répond bikala mbote, « reste bien ». À plusieurs : beno bikala mbote."),
      T("On ne salue jamais sec. On ajoute un titre : tata pour un homme adulte, mama pour une femme adulte, yaya pour un aîné, mpangi pour un frère, une sœur ou quelqu'un de son âge. Au marché de Matadi, la vendeuse que tu ne connais pas est mama ; c'est la politesse ordinaire."),
      EX(
        ['Mbote, mama ! Nge kele mbote ?', 'Bonjour, madame ! Tu vas bien ?'],
        ['Ee, mono kele mbote. Matondo.', 'Oui, je vais bien. Merci.'],
        ['Mbote na beno !', 'Bonjour à vous !'],
        ['Kwenda mbote, yaya !', 'Au revoir, grand frère !'],
        ['Beno bikala mbote !', 'Au revoir à vous (qui restez) !']
      ),
      A("Pour ne plus confondre kwenda mbote et bikala mbote : kwenda, c'est le verbe « aller ». Tu ne dis « va » qu'à celui qui va quelque part. Celui qui part, lui, souhaite à l'autre de bien « rester » (kubikala).")
    ]
  },
  {
    id: 'g-pronoms',
    titre: 'Les pronoms et le verbe kele',
    resume: "Six pronoms qui ne changent jamais, et un verbe être, kele, qui reste le même pour tout le monde.",
    blocs: [
      T("En kikongo ya leta, le pronom fait tout le travail. Le verbe, lui, ne bouge pas : on dit mono kele (je suis), beto kele (nous sommes), bo kele (ils sont). Si tu as déjà entendu le kikongo des villages, tu remarqueras la différence : là-bas, « nous sommes » se dit tukele, avec un préfixe collé au verbe. Ici, rien de tout ça."),
      TAB(['Français', 'Kikongo ya leta', 'Exemple'], [
        ['je, moi', 'mono', 'Mono kele mbote.'],
        ['tu, toi', 'nge', 'Nge kele nani ?'],
        ['il, elle, lui', 'yandi', 'Yandi kele nduku na mono.'],
        ['il, ça (une chose)', 'yo', 'Yo kele mbote.'],
        ['nous', 'beto', 'Beto kele bantu ya Kikwit.'],
        ['vous', 'beno', 'Beno kele mbote ?'],
        ['ils, elles, eux', 'bo', 'Bo ke zinga na Boma.']
      ]),
      T("Le même pronom sert partout : comme sujet (mono ke tuba, je parle), comme complément (yandi ke zola mono, il m'aime) et pour la possession (zina na mono, mon nom). Yandi ne fait pas de différence entre « il » et « elle » : c'est la situation qui te le dit. Pour une chose ou un animal, prends yo."),
      T("Le verbe être a deux formes. Kele est la forme du présent, qu'on raccourcit souvent en ke dans la conversation : mono ke mbote. Son infinitif est kuvanda, que tu retrouveras au passé (vandaka) et au futur (ta vanda). Et kele sert aussi à dire « avoir » : kele na ou kele ti, « être avec ». Mono kele ti bana tatu : j'ai trois enfants."),
      EX(
        ['Zina na mono kele Makiese.', 'Je m’appelle Makiese.'],
        ['Yandi kele mwana ya nkento.', 'C’est une fille.'],
        ['Beto ke tuba Kikongo.', 'Nous parlons kikongo.'],
        ['Bo me katuka na Matadi.', 'Ils viennent de Matadi.'],
        ['Mono kele ti mbongo fioti.', 'J’ai un peu d’argent.']
      ),
      A("Dans de vieux livres ou chez des gens qui parlent aussi le kikongo des villages, tu liras bau ou bawu pour « ils ». La forme courante aujourd'hui, celle des journaux et de la Bible récente, est bo. Bo sert aussi pour notre « on » : bo ke tuba nde…, on dit que…")
    ]
  },
  {
    id: 'g-possessifs',
    titre: 'Mon, ton, son : les possessifs',
    resume: "Le possesseur se place après l'objet possédé : na devant un pronom (tata na mono), ya devant un nom (nzo ya tata).",
    blocs: [
      T("Le français met « mon » devant : mon père. Le kikongo ya leta fait l'inverse : il nomme d'abord la chose ou la personne, puis le possesseur, avec un petit mot de liaison entre les deux. Tata na mono, c'est mot à mot « père de moi ». Ce petit mot change selon le possesseur."),
      TAB(['Possesseur', 'Liaison', 'Exemple', 'Traduction'], [
        ['un pronom (mono, nge, yandi…)', 'na', 'mama na nge', 'ta mère'],
        ['un nom (tata, Nsimba, mwana…)', 'ya', 'nzo ya tata', 'la maison de papa'],
        ['une qualité', 'ya', 'mwana ya bakala', 'un garçon (enfant de sexe masculin)']
      ]),
      TAB(['Français', 'Kikongo ya leta'], [
        ['mon enfant', 'mwana na mono'],
        ['ton enfant', 'mwana na nge'],
        ['son enfant', 'mwana na yandi'],
        ['notre enfant', 'mwana na beto'],
        ['votre enfant', 'mwana na beno'],
        ['leur enfant', 'mwana na bo']
      ]),
      T("Ya est le grand mot de liaison de la langue. Il relie deux noms (zina ya mama, le nom de maman), il donne une qualité (nkento ya kitoko, une belle femme ; nzo ya nene, une grande maison) et il précise le sexe dans la famille (mpangi ya nkento, une sœur). Tu le verras partout."),
      T("Pour montrer du doigt, deux petits mots se placent eux aussi après le nom : yai pour ce qui est près de toi (mwana yai, cet enfant-ci) et yina pour ce qui est plus loin (nkento yina, cette femme-là)."),
      EX(
        ['Bibuti na mono ke zinga na Boma.', 'Mes parents habitent à Boma.'],
        ['Zina ya mama na mono kele Lusamba.', 'Ma mère s’appelle Lusamba.'],
        ['Leke na yandi ya bakala kele toko.', 'Son petit frère est un jeune homme.'],
        ['Nkento yina kele mama ya Nsimba.', 'Cette femme-là est la mère de Nsimba.'],
        ['Bana na beto ke zinga ti nkaka.', 'Nos enfants vivent chez leur grand-mère.']
      ),
      A("Tu entendras parfois ya mono, ya nge, surtout en dehors du Kwilu et du Kongo-Central. La forme la plus répandue, celle des livres et de la radio, reste na mono, na nge. Pour toi, une règle simple suffit : pronom derrière, na devant.")
    ]
  },
  {
    id: 'g-pluriel',
    titre: 'Un enfant, des enfants : le pluriel',
    resume: "La plupart des noms forment leur pluriel avec ba- ; quelques familles de mots changent leur début : mu-/mi-, di-/ma-, ki-/bi-.",
    blocs: [
      T("Le kikongo ya leta a gardé les classes des langues bantoues, mais il les a beaucoup simplifiées : elles servent surtout à distinguer le singulier du pluriel. Et il n'y a plus d'accord : le verbe, le nombre ou l'adjectif ne changent pas avec le nom. Mwana me kwisa, bana me kwisa : l'enfant est arrivé, les enfants sont arrivés."),
      T("La règle la plus fréquente, tu la connais peut-être du lingala : on ajoute ba- devant le nom. Nzo devient banzo, mama devient bamama, mpangi devient bampangi. Quand tu ne sais pas, c'est presque toujours ba-."),
      TAB(['Singulier', 'Pluriel', 'Sens', 'Règle'], [
        ['nzo', 'banzo', 'maison(s)', 'on ajoute ba-'],
        ['nduku', 'banduku', 'ami(s)', 'on ajoute ba-'],
        ['muntu', 'bantu', 'personne(s)', 'mu- devient ba-'],
        ['mwana', 'bana', 'enfant(s)', 'mw- devient b-'],
        ['mukanda', 'mikanda', 'livre(s)', 'mu- devient mi-'],
        ['disu', 'meso', 'œil, yeux', 'di- devient ma- (ou me-)'],
        ['diboko', 'maboko', 'bras', 'di- devient ma-'],
        ['kima', 'bima', 'chose(s)', 'ki- devient bi-'],
        ['kilumbu', 'bilumbu', 'jour(s)', 'ki- devient bi-']
      ]),
      EX(
        ['Bantu mingi ke tuba Kikongo.', 'Beaucoup de gens parlent kikongo.'],
        ['Mono kele ti bampangi tatu.', 'J’ai trois frères et sœurs.'],
        ['Bima yonso kele na nzo.', 'Toutes les affaires sont à la maison.'],
        ['Bana me lala.', 'Les enfants se sont endormis.']
      ),
      A("Piège amusant : ntu (la tête) au pluriel ferait bantu… comme « les gens ». Pour ne pas confondre, on écrit ba-ntu, avec un trait d'union, quand il s'agit des têtes.")
    ]
  },
  {
    id: 'g-nombres',
    titre: 'Compter de 1 à 1000',
    resume: "Dix chiffres à retenir ; ensuite on construit : kumi na mosi (11), makumi zole (20), nkama tanu (500). Le nombre se place après le nom.",
    blocs: [
      T("Tout repose sur les dix premiers nombres. Après dix, on assemble avec na, « et » : kumi na mosi, dix et un, c'est onze. Pour les dizaines, on compte des « dix » : makumi zole, deux dizaines, c'est vingt. Les centaines se comptent avec nkama : nkama tatu, trois cents."),
      TAB(['Chiffre', 'Kikongo ya leta', 'Chiffre', 'Kikongo ya leta'], [
        ['1', 'mosi', '6', 'sambanu'],
        ['2', 'zole', '7', 'nsambwadi'],
        ['3', 'tatu', '8', 'nana'],
        ['4', 'iya', '9', 'uvwa'],
        ['5', 'tanu', '10', 'kumi']
      ]),
      TAB(['Nombre', 'Kikongo ya leta', 'Comment c’est fait'], [
        ['11', 'kumi na mosi', 'dix et un'],
        ['15', 'kumi na tanu', 'dix et cinq'],
        ['20', 'makumi zole', 'deux dizaines'],
        ['25', 'makumi zole na tanu', 'deux dizaines et cinq'],
        ['50', 'makumi tanu', 'cinq dizaines'],
        ['100', 'nkama mosi', 'une centaine'],
        ['500', 'nkama tanu', 'cinq centaines'],
        ['1000', 'funda mosi', 'un millier']
      ]),
      T("Comme tout ce qui qualifie un nom, le nombre se met après : bana tatu, trois enfants ; bamvula kumi na sambanu, seize ans. Pour demander « combien ? », tu mets ikwa à la même place : bana ikwa ?, combien d'enfants ? Pour un prix : ntalu ikwa ?"),
      EX(
        ['Mono kele ti bampangi iya.', 'J’ai quatre frères et sœurs.'],
        ['Ntalu kele nkama tanu.', 'Ça coûte cinq cents francs.'],
        ['Nge kele ti bamvula ikwa ?', 'Quel âge as-tu ?'],
        ['Makumi zole na tanu.', 'Vingt-cinq.', true],
        ['Mafunda ya bantu.', 'Des milliers de gens.']
      ),
      A("Au marché, beaucoup de gens disent les grands montants en français : « cinq mille », « deux mille cinq cents ». Ne t'en étonne pas, mais apprends quand même les nombres en kikongo : les petits nombres, eux, se disent toujours en kikongo, et ils reviennent sans cesse (bana tatu, mbala zole, bilumbu tanu).")
    ]
  },
  {
    id: 'g-present',
    titre: 'Le présent : ke devant le verbe',
    resume: "Ke + verbe dit ce qui se passe maintenant ; ke + verbe en -aka dit ce qu'on fait d'habitude.",
    blocs: [
      T("Pour conjuguer au présent, tu ne touches pas au verbe : tu enlèves ku- de l'infinitif et tu poses ke devant. Kudia (manger) donne mono ke dia, je mange, je suis en train de manger. C'est le même ke que celui de kele : mot à mot, « je suis manger »."),
      TAB(['Infinitif', 'Présent', 'Traduction'], [
        ['kudia', 'mono ke dia', 'je mange'],
        ['kunwa', 'nge ke nwa', 'tu bois'],
        ['kulamba', 'yandi ke lamba', 'elle cuisine'],
        ['kutuba', 'beto ke tuba', 'nous parlons'],
        ['kuzola', 'beno ke zola', 'vous voulez, vous aimez'],
        ['kuwa', 'bo ke wa nzala', 'ils ont faim']
      ]),
      T("Pour une habitude, ajoute -aka à la fin du verbe, en gardant ke devant : bo ke diaka kwanga mingi, ils mangent beaucoup de chikwangue (d'habitude, souvent). Tu entendras sans cesse cette forme : yandi ke tubaka Kikongo, il parle kikongo (c'est sa langue de tous les jours)."),
      T("Quand deux verbes se suivent, le deuxième garde son ku- : mono ke zola kudia, je veux manger ; yandi ke yantika kusala, il commence à travailler. Retiens bien kuzola : il veut dire à la fois « aimer » et « vouloir »."),
      T("Beaucoup de sensations se disent avec kuwa, « sentir, percevoir » : mono ke wa nzala, j'ai faim ; mono ke wa madidi, j'ai froid ; mono ke wa mpasi, j'ai mal. On peut aussi dire mono kele na nzala, « je suis avec la faim »."),
      EX(
        ['Mama ke lamba saka-saka.', 'Maman prépare du saka-saka.'],
        ['Nge ke zola kunwa masa ?', 'Tu veux boire de l’eau ?'],
        ['Bo ke diaka fufu konso kilumbu.', 'Ils mangent du fufu tous les jours.'],
        ['Mono ke wa nzala mingi.', 'J’ai très faim.']
      ),
      A("Dans la conversation rapide, ke peut même avaler le pronom : mu ke wa, « moi je sens ». Et souviens-toi qu'après ke, le verbe perd toujours son ku- : ke dia, jamais « ke kudia ».")
    ]
  },
  {
    id: 'g-negation',
    titre: 'Dire non : ve à la fin',
    resume: "Pour mettre une phrase à la négative, on ajoute ve à la fin, et rien d'autre ne change.",
    blocs: [
      T("C'est la règle la plus facile du kikongo ya leta, et une de celles qu'on oublie le plus au début. Tu dis ta phrase normalement, puis tu poses ve tout au bout. Mono ke dia : je mange. Mono ke dia ve : je ne mange pas. Le verbe ne bouge pas, le temps non plus."),
      TAB(['Phrase affirmative', 'Phrase négative', 'Traduction'], [
        ['Mono kele mbote.', 'Mono kele mbote ve.', 'Je ne vais pas bien.'],
        ['Yandi ke tuba Lingala.', 'Yandi ke tuba Lingala ve.', 'Il ne parle pas lingala.'],
        ['Beto me dia.', 'Beto me dia ve.', "Nous n'avons pas mangé."],
        ['Bo kwisaka.', 'Bo kwisaka ve.', 'Ils ne sont pas venus.'],
        ['Mama kele na nzo.', 'Mama kele na nzo ve.', "Maman n'est pas à la maison."]
      ]),
      T("Pour défendre quelque chose, prends le verbe nu et ajoute ve : dia ve !, ne mange pas ! ; lala ve na kiti !, ne dors pas sur la chaise ! Pour « rien » ou « personne », on dit « pas une chose », « pas une personne » : mono me mona kima mosi ve, je n'ai rien vu ; muntu mosi ve kwisaka, personne n'est venu."),
      T("Seul, ve répond « non » à une question. Le oui, c'est ee."),
      EX(
        ['Mono ke wa nzala ve.', 'Je n’ai pas faim.'],
        ['Yandi ke sala kima mosi ve.', 'Il ne fait rien.'],
        ['Kota ve !', 'N’entre pas !'],
        ['Nge ke zola madesu ? — Ve.', 'Tu veux des haricots ? — Non.']
      ),
      A("Si ta phrase est longue, garde un œil sur la place de ve : à la fin de la proposition. Le français coupe la négation en deux (« ne… pas ») et la colle au verbe ; le kikongo ya leta la garde pour la fin, comme une signature.")
    ]
  },
  {
    id: 'g-accompli',
    titre: "C'est fait : me devant le verbe",
    resume: "Me + verbe dit qu'une action est faite, accomplie : mono me dia, j'ai mangé.",
    blocs: [
      T("Me (on dit aussi mene) se place devant le verbe, exactement comme ke, et il veut dire que l'action est terminée, que c'est fait. Mono me dia : j'ai mangé, je suis rassasié. Yandi me kwisa : il est arrivé, il est là. C'est la forme qu'on utilise le plus pour parler de ce qui vient de se passer."),
      TAB(['Présent (ke)', 'Accompli (me)', 'Traduction de me'], [
        ['mono ke dia', 'mono me dia', "j'ai mangé"],
        ['yandi ke bela', 'yandi me bela', 'il est tombé malade'],
        ['mwana ke lala', 'mwana me lala', "l'enfant s'est endormi"],
        ['beto ke beluka', 'beto me beluka', 'nous sommes guéris'],
        ['madia ke mana', 'madia me mana', 'il ne reste plus à manger']
      ]),
      T("Avec certains verbes, me décrit un état : yandi me lala, il dort (il s'est endormi) ; yandi me bela, il est malade (il est tombé malade). Tu peux dire aussi yandi ke bela, la différence est mince : me insiste sur le moment où c'est arrivé."),
      T("Me sert aussi pour dire d'où tu viens : mono me katuka na Kikwit, je viens de Kikwit (mot à mot « j'ai quitté Kikwit »)."),
      EX(
        ['Munganga me mona yandi.', 'Le médecin l’a examiné.'],
        ['Nge me nwa nkisi ?', 'Tu as pris le médicament ?'],
        ['Mono me beluka.', 'Je suis guéri.'],
        ['Yaya na mono me kwela.', 'Mon grand frère est marié.']
      ),
      A("Pour la négation, même règle que partout : ve à la fin. Mono me dia ve, je n'ai pas mangé. Et comme avec ke, le verbe perd son ku- : me dia, jamais « me kudia ».")
    ]
  },
  {
    id: 'g-lieux',
    titre: 'Où ? Na, les directions et les ordres',
    resume: "Na veut dire à, dans, chez ; on précise avec zulu, nsi, kati, ntwala, nima ; pour donner un ordre, le verbe se dit sans ku-.",
    blocs: [
      T("Un seul petit mot suffit pour presque tous les lieux : na. Mono kele na zandu, je suis au marché ; yandi ke zinga na Boma, il habite à Boma ; kota na nzo, entre dans la maison. Le même na sert aussi pour « avec » : mono ke kwenda na yandi, je vais avec lui. C'est le reste de la phrase qui fait le sens."),
      T("Pour être précis, on ajoute un mot de position, puis ya et le lieu : na zulu ya mesa, mot à mot « au-dessus de la table »."),
      TAB(['Kikongo ya leta', 'Français', 'Exemple'], [
        ['na zulu ya', 'sur, au-dessus de', 'na zulu ya mesa'],
        ['na nsi ya', 'sous, en dessous de', 'na nsi ya mbeto'],
        ['na kati ya', 'dans, au milieu de', 'na kati ya nzo'],
        ['na ntwala ya', 'devant', 'na ntwala ya lupitalu'],
        ['na nima ya', 'derrière', 'na nima ya zandu'],
        ['pene-pene ya', 'près de', 'pene-pene ya dibundu'],
        ['na diboko ya kitata', 'à droite', 'kwenda na diboko ya kitata'],
        ['na diboko ya kimama', 'à gauche', 'zandu kele na diboko ya kimama']
      ]),
      T("Pour demander où se trouve quelque chose, wapi se place à la fin, à l'endroit même où viendra la réponse : Lupitalu kele wapi ? — Lupitalu kele pene-pene ya dibundu."),
      T("Pour donner un ordre ou un conseil à une personne, prends le verbe sans ku- : kwenda !, va ! ; kwisa !, viens ! ; kota !, entre ! À plusieurs, mets beno devant : beno kwisa !, venez ! Pour proposer de faire ensemble : beto kwenda !, allons-y !"),
      EX(
        ['Lupitalu kele wapi ?', 'Où est l’hôpital ?'],
        ['Kwenda na ntwala, luta zandu.', 'Va tout droit, passe le marché.'],
        ['Mbongo kele na zulu ya mesa.', 'L’argent est sur la table.'],
        ['Beno kota na nzo !', 'Entrez dans la maison !'],
        ['Matadi kele ntama ve.', 'Matadi n’est pas loin.']
      ),
      A("Droite et gauche se disent « la main du côté du père » (kitata) et « la main du côté de la mère » (kimama). Pour les retenir, répète-les en tendant la main qu'on donne pour saluer : diboko ya kitata, la droite. L'autre, diboko ya kimama, c'est la gauche.")
    ]
  },
  {
    id: 'g-passe',
    titre: 'Le passé : -aka au bout du verbe',
    resume: "Pour raconter ce qui s'est passé, on ajoute -aka au verbe : mono kwendaka, je suis allé. Être au passé : vandaka.",
    blocs: [
      T("Le passé se fabrique à la fin du verbe : tu enlèves ku- et tu ajoutes -aka. Kukwenda (aller) donne mono kwendaka, je suis allé, j'allais. Il n'y a pas de ke devant. C'est la forme des récits : ce qu'on a fait hier, ce qui s'est passé l'an dernier, les histoires que racontent les anciens."),
      TAB(['Infinitif', 'Passé', 'Traduction'], [
        ['kukwenda', 'mono kwendaka', 'je suis allé'],
        ['kudia', 'nge diaka', 'tu as mangé'],
        ['kukwisa', 'yandi kwisaka', 'il est venu'],
        ['kusolula', 'beto solulaka', 'nous avons bavardé'],
        ['kusala', 'beno salaka', 'vous avez travaillé'],
        ['kuvanda (être)', 'bo vandaka', 'ils étaient']
      ]),
      T("Le verbe être au passé, c'est vandaka : mazono mono vandaka na Matadi, hier j'étais à Matadi. Et vandaka suivi d'un verbe en ku- dit ce qu'on était en train de faire : yandi vandaka kudia, il était en train de manger."),
      T("Quelle différence avec me ? Me regarde le résultat, ici et maintenant : mono me dia, j'ai mangé (donc je n'ai plus faim). -aka raconte un fait passé, avec une distance : mazono mono diaka fufu, hier j'ai mangé du fufu."),
      EX(
        ['Mazono mono kwendaka na zandu.', 'Hier, je suis allé au marché.'],
        ['Yandi vandaka na lupitalu.', 'Il était à l’hôpital.'],
        ['Munganga pesaka yandi nkisi.', 'Le médecin lui a donné un médicament.'],
        ['Mono kwisaka ve mazono.', 'Je ne suis pas venu hier.']
      ),
      A("Ne confonds pas le -aka du passé (mono diaka, j'ai mangé) avec le -aka de l'habitude, qui va toujours avec ke (mono ke diaka, je mange d'habitude). C'est le ke qui fait la différence.")
    ]
  },
  {
    id: 'g-futur',
    titre: 'Le futur : ta (ou ata) devant le verbe',
    resume: "Ta + verbe dit ce qui va arriver : mono ta kwenda, j'irai. Dans le Kwilu, on dit souvent ata.",
    blocs: [
      T("Le futur marche comme le présent : un petit mot devant le verbe sans ku-. Ce petit mot, c'est ta : mbasi mono ta kwenda na Kikwit, demain j'irai à Kikwit. Beaucoup de gens, surtout dans le Kwilu et le Kwango, disent ata : mono ata kwenda. Les deux sont corrects et tout le monde les comprend."),
      TAB(['Présent', 'Futur', 'Traduction du futur'], [
        ['mono ke kwenda', 'mono ta kwenda', "j'irai"],
        ['nge ke vutuka', 'nge ta vutuka', 'tu reviendras'],
        ['yandi kele mbote', 'yandi ta vanda mbote', 'il ira bien'],
        ['beto ke sala', 'beto ta sala', 'nous travaillerons'],
        ['bo ke dia', 'bo ta dia', 'ils mangeront']
      ]),
      T("Attention au verbe être : au futur, kele laisse la place à son infinitif vanda. Yandi ta vanda munganga, elle sera médecin. On ne dit jamais « ta kele »."),
      T("Pour un futur tout proche, beaucoup de gens se contentent du présent avec un mot de temps : mbasi mono ke kwenda na Boma, demain je vais à Boma. Comme en français."),
      EX(
        ['Mbasi beto ta kwenda na zandu.', 'Demain, nous irons au marché.'],
        ['Nge ta vanda munganga ya mbote.', 'Tu seras un bon médecin.'],
        ['Mono ta kwisa kutala nge.', 'Je viendrai te voir.'],
        ['Bo ta vutuka ve.', 'Ils ne reviendront pas.']
      ),
      A("Récapitulons les petits mots devant le verbe : ke, c'est maintenant ; me, c'est fait ; ta (ata), c'est à venir. Pour le passé raconté, rien devant, mais -aka au bout. Quatre outils, et tu peux parler de tous les temps.")
    ]
  },
  {
    id: 'g-questions',
    titre: 'Poser des questions, dire « il faut » et « je peux »',
    resume: "Le mot interrogatif reste à la place de la réponse ; keti annonce une question en oui ou non ; fwete et lenda se placent devant le verbe.",
    blocs: [
      T("En kikongo ya leta, on ne retourne pas la phrase pour poser une question. Le mot interrogatif se met à l'endroit exact où viendra la réponse, très souvent à la fin. Nge ke zinga wapi ? — Mono ke zinga na Bandundu. Le wapi de la question a simplement été remplacé par na Bandundu."),
      TAB(['Mot', 'Sens', 'Exemple'], [
        ['nani', 'qui ?', 'Nge kele nani ?'],
        ['inki (nki)', 'quoi ?', 'Nge ke sala inki ?'],
        ['wapi', 'où ?', 'Bo ke zinga wapi ?'],
        ['ikwa', 'combien ?', 'Ntalu ikwa ?'],
        ['sambu na inki', 'pourquoi ?', 'Sambu na inki nge ke dila ?'],
        ['inki mutindu', 'comment ?', 'Inki mutindu nge me kwisa ?'],
        ['keti', 'est-ce que', 'Keti nge ke tuba Kikongo ?']
      ]),
      T("Pour une question qui attend oui ou non, il suffit souvent de monter la voix à la fin : nge me dia ? Pour être plus clair, mets keti au début : keti nge me dia ?, est-ce que tu as mangé ? (On entend aussi nki au même endroit.)"),
      T("Deux verbes très utiles se placent directement devant un autre verbe, sans ke : fwete, « devoir », et lenda, « pouvoir ». Nge fwete tanga mukanda yai : tu dois lire ce livre. Nge lenda baka yo : tu peux le prendre. La négation, comme toujours, va à la fin : nge lenda kwenda ve, tu ne peux pas y aller."),
      EX(
        ['Sambu na inki nge kele ve na nzo-nkanda ?', 'Pourquoi tu n’es pas à l’école ?'],
        ['Inki mutindu nge ke sonika zina na nge ?', 'Comment écris-tu ton nom ?'],
        ['Keti nge lenda sadisa mono ?', 'Est-ce que tu peux m’aider ?'],
        ['Beto fwete longuka mingi.', 'Nous devons beaucoup étudier.'],
        ['Bana ikwa ke longuka na nzo-nkanda yai ?', 'Combien d’élèves étudient dans cette école ?']
      ),
      A("Pour vérifier ta question, réponds-y toi-même : remplace le mot interrogatif par la réponse. Si la phrase obtenue est correcte, ta question l'est aussi. Nge ke sala inki ? → Mono ke sala kisalu.")
    ]
  }
];
