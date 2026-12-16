# ecf-webfront-patisserie

Kit de démarrage pour l'ECF Web Frontend Pâtisserie.

**Ce kit contient :**

- Un fichier `concours.json` contenant les résultats de la finale du concours
- Un fichier `index.html` pour la structure HTML de l'application
- Un fichier `style.css` pour la mise en forme de l'interface utilisateur
- Un fichier `main.js` pour les fonctionnalités UI/UX
- Les maquettes

Vous avez la liberté de créer d’autres fichiers si vous le jugez nécessaire. **Toutefois, vous ne devez pas renommer ou supprimer les fichiers existants**.

## Le concours de pâtisserie

L'association *Les Toqués du Sucre* organise chaque année un concours de pâtisserie amateur.

Cette année, six pâtissiers ont atteint l'épreuve finale.

Chaque candidat présente une création originale devant un jury composé de professionnels.

Les créations sont évaluées selon trois critères :

Goût : note sur 20.
Présentation : note sur 20.
Originalité : note sur 20.

L'association souhaite disposer d'une application web permettant de consulter les évaluations et de découvrir le classement final.


## Interface Utilisateur

Les DWWM et les CDA doivent implémenter la page web correspondant à la maquette suivante dans le fichier `index.html` : 

![Maquette DWWM et CDA](./docs/ecf-patisserie-maquette-DWWM.jpg)


## KIT d'icônes 

| Nom | Icône |
| --- | --- |
| Gâteau | 🎂 |
| Statistiques | 📊 |
| Trophée | 🏆 |
| Couverts | 🍴 |
| Check | ☑ |

## CDA uniquement

Les CDA doivent ajouter le contenu suivant à la suite de la section "Les six candidats et leurs créations".

![Bonus CDA](./docs/ecf-patisserie-maquette-CDA.jpg)







## Jeu de données

Le fichier [src/data/concours.json](./src/data/concours.json) contient les résultats de la finale.


```json
[
    {
        "candidate": "Camille Laurent",
        "pastry": "Tartelette Yuzu & Meringue Croquante",
        "grades": [19, 18, 19],
        "image": "camille_laurent.jpg"
    },
    {
        "candidate": "Lucas Bernard",
        "pastry": "Paris-Brest Praliné Noisette",
        "grades": [18, 17, 17],
        "image": "lucas_bernard.jpg"
    },
    {
        "candidate": "Inès Benali",
        "pastry": "Entremet Framboise & Pistache",
        "grades": [17, 18, 17],
        "image": "ines_benali.jpg"
    },
    {
        "candidate": "Théo Moreau",
        "pastry": "Mille-Feuille Vanille Bourbon",
        "grades": [17, 17, 16],
        "image": "theo_moreau.jpg"
    },
    {
        "candidate": "Chloé Petit",
        "pastry": "Saint-Honoré Caramel Beurre Salé",
        "grades": [16, 17, 16],
        "image": "chloe_petit.jpg"
    },
    {
        "candidate": "Hugo Lefèvre",
        "pastry": "Forêt Noire Revisitée Griotte",
        "grades": [15, 16, 16],
        "image": "hugo_lefevre.jpg"
    }
]
```

Chaque objet JSON représente un candidat de la finale du concours de pâtisserie.

**Il contient quatre propriétés :**

| Propriété	| Type	| Description | Exemple
| --- | --- | --- | --- |
| candidate	| String	| Nom du candidat | Camille Laurent | 
| pastry	| String	| Nom de la pâtisserie présentée | Tartelette Yuzu & Meringue Croquante | 
| grades	| Array	| Tableau contenant trois notes sur 20 | [19, 18, 19] | 
| image	| String	| Nom du fichier image du candidat | camille_laurent.jpg | 

### Notes

Les trois notes du tableau `grades` correspondent, dans l'ordre, aux critères suivants :

1. Goût
2. Présentation
3. Originalité

### Images 

Les images sont stockées dans le répertoire `/data/` du dossier `src`.

Par exemple, pour la candidate "**Camille Laurent**", l'image est située à l'emplacement [data/camille_laurent.jpg](./src/data/camille_laurent.jpg)


## Travail à réaliser :

1. Créer un FORK de ce dépôt et le cloner sur votre machine locale
2. Implémenter le code HTML (index.html) et CSS (assets/style.css) correspondant à la maquette fournie
    - *Les maquettes sont dans le répertoire [docs](./docs/)*
3. Créer un COMMIT "HTML CSS OK"
4. Dans le fichier assets/main.js, implémenter les fonctionnalités demandées ci-dessous.
5. Créer un COMMIT "JS OK"
6. Pousser votre travail sur Github/Gitlab
7. Transmettez le lien de votre dépôt à l'évaluateur


## Évaluation

Les points suivants seront évalués :

- Respect de la maquette (on est pas au pixel près... pas de panique ;))
- Le chargement des données JSON est fonctionnel
- Les données chargées sont affichées dans l'UI


## Travail supplémentaire pour les CDA

- Section "Classement général des six candidats"
1. Calculer les moyennes 
2. Établir le classement et l'afficher dans le bon ordre.