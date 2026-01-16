# Concepts et Compromis des Structures de Données

Ce document explique les principes théoriques appliqués dans ce projet.

## 1. La File (Queue) - Principe FIFO
Le principe est le **First In, First Out** (Premier Entré, Premier Sorti).

### Tableau Fixe vs Liste Chaînée
* **Tableau Fixe** : L'espace est réservé à l'avance. C'est très rapide en accès mémoire, mais si on dépasse la taille, on obtient une erreur de type "Overflow".
* **Liste Chaînée** : Chaque élément est un objet (Nœud) qui connaît l'adresse du suivant. C'est flexible, mais chaque nœud consomme un peu plus de mémoire à cause du pointeur vers le suivant.

---

## 2. La File de Priorité
Ici, l'ordre de sortie n'est pas basé sur l'arrivée, mais sur une valeur de priorité.

### Le Tas Binaire (Min-Heap)
C'est la structure la plus efficace. Elle organise les éléments sous forme d'arbre où le parent est toujours plus petit que ses enfants.
* **Insertion** : On place l'élément à la fin et on le fait "remonter" (`bubbleUp`).
* **Extraction** : On retire la racine, on place le dernier élément à sa place, et on le fait "descendre" (`bubbleDown`).

### Le Tableau Ordonné
C'est plus simple : à chaque insertion, on parcourt le tableau pour placer l'élément au bon endroit afin qu'il reste trié. 
* **Inconvénient** : Décaler les éléments du tableau à chaque insertion est très coûteux en temps ($O(n)$) par rapport au Tas ($O(\log n)$).

---

## 3. Cas Limites (Edge Cases)
Dans ce projet, nous avons porté une attention particulière à :
1. **Underflow** : Empêcher de retirer un élément si la file est vide.
2. **Overflow** : Empêcher l'ajout si le tableau fixe est saturé.
3. **Peek** : S'assurer que regarder l'élément de tête ne modifie pas la structure.
