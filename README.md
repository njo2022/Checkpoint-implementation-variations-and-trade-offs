# Structures de Données en JavaScript : Queues & Priority Queues

Ce dépôt contient les travaux pratiques sur les variations d'implémentation des files (FIFO) et des files de priorité. L'objectif est de comparer l'efficacité des tableaux par rapport aux listes chaînées et aux tas binaires.

## Contenu du projet

* **File (Queue)** :
  * `ArrayQueue` : Implémentation avec un tableau à taille fixe (statique).
  * `LinkedListQueue` : Implémentation avec une liste chaînée (dynamique).
* **File de Priorité (Priority Queue)** :
  * `MinHeapPriorityQueue` : Utilisation d'un arbre binaire (tas) pour une performance optimale.
  * `OrderedArrayPriorityQueue` : Utilisation d'un tableau maintenu trié.

## Prérequis

* [Node.js](https://nodejs.org/) installé sur votre machine.

## Exécution

Pour tester les implémentations, ouvrez un terminal et lancez la commande suivante :

```bash
node queues.js
```

## Critères d'Évaluation

- Logique algorithmique (complexité).
- Gestion des cas d'erreurs (Edge Cases).
- Qualité et clarté du code (Commentaires).
