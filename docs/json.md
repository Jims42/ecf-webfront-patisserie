# Structure des données JSON du fichier concours.json

Le fichier contient :

- 6 candidats
- 6 créations pâtissières
- 4 jurés
- 24 évaluations
- 72 notes individuelles

Structure globale : un tableau de 24 objets, chacun représentant une évaluation.

Exemple :

```json
{
  "candidate": "Camille Laurent",
  "pastry": "Tartelette Yuzu & Meringue Croquante",
  "jury": "Hélène Mercier",
  "taste": 19,
  "presentation": 18,
  "originality": 19
}
```

## Vérification des statistiques et du classement

Une fois votre travail terminé, vérifiez vos calculs :


**Statistiques**

| Indicateur | Résultat | 
| --- | --- | 
| Moyenne générale | 	16,9 / 20
| Meilleure note | 	19 / 20
| Moyenne goût | 	17,0 / 20
| Évaluations saisies | 	24 / 24

Les quatre indicateurs correspondent à la maquette CDA.

**Classement calculé (CDA uniquement)**
| Rang	| Candidat	| Moyenne
| --- | --- | --- | 
| 1	| Camille Laurent | 18,3
| 2	| Lucas Bernard	| 17,4
| 3	| Inès Benali	| 17,3
| 4	| Théo Moreau	| 16,6
| 5	| Chloé Petit	| 16,2
| 6	| Hugo Lefèvre	| 15,8