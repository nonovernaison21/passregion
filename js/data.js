/* PASS'Région jeunes — données de démonstration (fictives).
   Aucune vraie donnée personnelle : noms, soldes et partenaires sont inventés
   pour tester le design. Le jour où on branche les vraies données, c'est ce
   fichier qu'on remplacera par les réponses du serveur. */

window.PASS_DATA = {
  avantages: [
    {
      id: "culture", icone: "film", nom: "Culture",
      montant: 32.50, total: 50, couleur: "#0072bc", fond: "#e0f0fb",
      historique: [
        ["Cinéma Le Méliès", "12 déc. 2026", "−7,50 €"],
        ["Théâtre de la Comédie", "28 nov. 2026", "−10,00 €"]
      ]
    },
    {
      id: "sport", icone: "trophy", nom: "Sport",
      montant: 25, total: 40, couleur: "#00916e", fond: "#dcf3ea",
      historique: [
        ["Licence club d’athlétisme", "3 sept. 2026", "−15,00 €"]
      ]
    },
    {
      id: "livres", icone: "book", nom: "Livres",
      montant: 15, total: 30, couleur: "#e2001a", fond: "#ffe3e7",
      historique: [
        ["Librairie Lune et l’Autre", "19 oct. 2026", "−15,00 €"]
      ]
    },
    {
      id: "sorties", icone: "ticket", nom: "Sorties",
      montant: 15, total: 20, couleur: "#7a4fa3", fond: "#efe7f7",
      historique: [
        ["Musée d’Art moderne", "2 nov. 2026", "−5,00 €"]
      ]
    }
  ],

  partenaires: [
    { nom: "Cinéma Le Méliès", categorie: "Culture", ville: "Saint-Étienne", distance: "0,8 km", icone: "film", fond: "#e0f0fb", couleur: "#0072bc" },
    { nom: "Librairie Lune et l’Autre", categorie: "Livres", ville: "Saint-Étienne", distance: "1,2 km", icone: "book", fond: "#ffe3e7", couleur: "#e2001a" },
    { nom: "Stade athlétisme Henri-Lux", categorie: "Sport", ville: "Saint-Étienne", distance: "2,4 km", icone: "trophy", fond: "#dcf3ea", couleur: "#00916e" },
    { nom: "Musée d’Art moderne", categorie: "Culture", ville: "Saint-Priest-en-Jarez", distance: "4,1 km", icone: "landmark", fond: "#e0f0fb", couleur: "#0072bc" },
    { nom: "Escape game Le Labo", categorie: "Sorties", ville: "Lyon", distance: "58 km", icone: "key", fond: "#fff3cf", couleur: "#b7791f" },
    { nom: "Librairie Decitre", categorie: "Livres", ville: "Lyon", distance: "59 km", icone: "book", fond: "#ffe3e7", couleur: "#e2001a" }
  ],

  bonsPlans: [
    {
      icone: "film", titre: "Une place de cinéma à −50 %",
      texte: "Chez les cinémas partenaires, tous les mercredis, sur présentation de ta carte.",
      etiquette: "Culture · jusqu’au 31 janv.",
      degrade: "linear-gradient(135deg,#003a70,#00a3e0)"
    },
    {
      icone: "waves", titre: "Première entrée piscine offerte",
      texte: "Pour découvrir les piscines partenaires près de chez toi, sans entamer ton solde sport.",
      etiquette: "Sport · ce mois-ci",
      degrade: "linear-gradient(135deg,#0072bc,#39c2d7)"
    },
    {
      icone: "book", titre: "Le coin des lycéens",
      texte: "Une sélection de romans et de BD choisis par des libraires de la région.",
      etiquette: "Livres · sélection du moment",
      degrade: "linear-gradient(135deg,#8f0011,#e2001a)"
    }
  ]
};
