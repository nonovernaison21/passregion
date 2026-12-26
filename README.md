# PASS'Région jeunes — refonte proposée

Démo **non officielle**, données fictives. Aucun logo de la Région, aucune vraie
donnée personnelle.

## Structure

```
app/
├── index.html      la page (structure + icônes vectorielles)
├── css/
│   └── style.css   tout le design, ordinateur ET téléphone
└── js/
    ├── data.js     les données de démonstration (fictives)
    └── app.js      les interactions (navigation, recherche, favoris…)
```

HTML + CSS + JavaScript vanilla. **Pas de TypeScript, pas de framework, pas
d'étape de compilation** : on ouvre `index.html` et ça marche.

## Ordinateur / téléphone

Un seul code, deux mises en page, choisies automatiquement selon la largeur
de l'écran (media queries dans `css/style.css`) :

- **Ordinateur (≥ 900 px)** : barre latérale à gauche (nom, navigation,
  compte), contenu large, avantages en 4 colonnes, partenaires et bons plans
  en grille, carte virtuelle et QR côte à côte.
- **Téléphone (< 900 px)** : en-tête compact, navigation fixée en bas comme
  une vraie appli, une seule colonne, avantages en 2 colonnes, fenêtre de
  détail qui monte du bas.

Les proportions sont toujours respectées : la carte virtuelle garde le format
d'une vraie carte (85,6 × 54 mm), le QR reste carré, rien n'est élargi ni
écrasé.

## Identité

Nom **PASS'Région jeunes**, couleurs de la carte officielle : bleu vif, blanc,
accent rouge. Vraies icônes vectorielles, aucun emoji. Mode sombre inclus
(mémorisé sur l'appareil).
