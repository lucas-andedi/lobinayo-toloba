// Le dessin de l'imagier (SCENES.md §6) de chaque mot concret du lexique : id du mot -> clé du dessin.
// Le moteur en fait l'exercice « choisis l'image ». Seulement quand le dessin montre bien le sens principal du mot.
export const IMAGES = {
  // Personnes
  tata: 'pere', mama: 'mere', mwana: 'enfant', monganga: 'medecin', molakisi: 'enseignant', moteki: 'vendeuse',
  // Maison
  ndako: 'maison', ekuke: 'porte', lininisa: 'fenetre', kiti: 'chaise', mesa: 'table', mbeto: 'lit', mwinda: 'lampe', sani: 'assiette',
  // Nourriture
  tomati: 'tomate', mai: 'eau', fufu: 'fufu', pondu: 'pondu', mbisi: 'poisson', loso: 'riz', kwanga: 'chikwangue',
  madesu: 'haricots', makayabu: 'poisson-sale', nsoso: 'poulet', nyama: 'viande', likemba: 'banane-plantain', lipa: 'pain', mungwa: 'sel',
  // Argent et ville
  mbongo: 'argent', falanga: 'argent', zando: 'marche', wenze: 'marche', motuka: 'voiture', wewa: 'moto', nzela: 'route',
  'ndako-ya-nzambe': 'eglise', lopitalo: 'hopital',
  // Corps
  'moto-tete': 'tete', liso: 'oeil', litoyi: 'oreille', zolo: 'nez', monoko: 'bouche', lino: 'dent', loboko: 'main',
  lokolo: 'pied', libumu: 'ventre', mokongo: 'dos', suki: 'cheveux',
  // Temps et école
  mbula: 'pluie', kelasi: 'ecole', buku: 'livre', kaye: 'cahier',
};

// Noms propres employés dans les scènes et les situations (en plus de ceux de meta.mjs).
export const PROPRES_EN_PLUS = ['Gloria', 'Victoire', 'Matonge', 'Héritier'];
