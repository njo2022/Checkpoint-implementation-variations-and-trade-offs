// Structures de Données en JavaScript : Implémentations de File (Queue) et File de Priorité
// Langue : Français (noms de variables et commentaires)
// Paradigme : Classes ES6

// -----------------------------------------------------------------------------
// Classe ArrayQueue : File à taille fixe utilisant un tableau
// -----------------------------------------------------------------------------
// Concept : Une "file" suit le principe FIFO (First In, First Out — Premier Entré, Premier Sorti).
// Ici, nous utilisons un tableau de taille fixe (new Array(taille)) et des "pointeurs".
// Un pointeur, en algorithmique, est simplement une position ou un index qui indique
// l'endroit où se trouve un élément, ou où insérer/retirer le prochain élément.
// Les indices de tableau commencent à 0 et vont jusqu'à taille-1.
// Nous maintenons deux indices : `debut` (tête de la file) et `fin` (prochaine insertion).
// Pour utiliser efficacement l'espace, nous appliquons l'arithmétique modulaire (cercle) :
// quand `fin` atteint la fin du tableau, il revient à 0.

class ArrayQueue {
  constructor(taille) {
    if (!Number.isInteger(taille) || taille <= 0) {
      console.error("Taille invalide pour ArrayQueue");
      throw new Error("La taille doit être un entier positif");
    }
    this.tableau = new Array(taille); // tableau à capacité fixe
    this.capacite = taille;           // nombre maximum d'éléments
    this.debut = 0;                   // index de la tête (prochain élément à sortir)
    this.fin = 0;                     // index d'insertion (prochain emplacement libre)
    this.compte = 0;                  // nombre d'éléments actuellement stockés
  }

  estVide() {
    return this.compte === 0;
  }

  estPleine() {
    return this.compte === this.capacite;
  }

  taille() {
    return this.compte;
  }

  tete() {
    if (this.estVide()) {
      console.error("Peek impossible : file vide (ArrayQueue)");
      throw new Error("Underflow : la file est vide");
    }
    return this.tableau[this.debut];
  }

  // Enfiler (enqueue) : ajoute un élément en fin de file
  enfiler(valeur) {
    if (this.estPleine()) {
      console.error("Overflow : file pleine (ArrayQueue)");
      throw new Error("Overflow : la file à tableau fixe est pleine");
    }
    this.tableau[this.fin] = valeur;
    // arithmétique modulaire pour rester dans [0, capacite-1]
    this.fin = (this.fin + 1) % this.capacite;
    this.compte++;
  }

  // Défiler (dequeue) : retire l'élément en tête de file
  defiler() {
    if (this.estVide()) {
      console.error("Underflow : file vide (ArrayQueue)");
      throw new Error("Underflow : la file est vide");
    }
    const valeur = this.tableau[this.debut];
    // Optionnel : nettoyer la case
    this.tableau[this.debut] = undefined;
    this.debut = (this.debut + 1) % this.capacite;
    this.compte--;
    return valeur;
  }
}

// -----------------------------------------------------------------------------
// Classe LinkedListQueue : File dynamique utilisant une liste chaînée
// -----------------------------------------------------------------------------
// Concept : Une liste chaînée est constituée de nœuds ; chaque nœud stocke une valeur
// et un "pointeur" vers le nœud suivant. Ici, le pointeur est une référence (`suivant`).
// Avantage : la structure grandit dynamiquement sans capacité fixe.
// Inconvénient : chaque nœud consomme un peu plus de mémoire (valeur + pointeur).

class LinkedListQueue {
  // Classe interne pour représenter un nœud
  static Node = class {
    constructor(valeur) {
      this.valeur = valeur;
      this.suivant = null; // pointeur (référence) vers le prochain nœud
    }
  };

  constructor() {
    this.tete = null;  // premier nœud (début)
    this.queue = null; // dernier nœud (fin)
    this.compte = 0;   // nombre d'éléments
  }

  estVide() {
    return this.compte === 0;
  }

  taille() {
    return this.compte;
  }

  teteValeur() {
    if (this.estVide()) {
      console.error("Peek impossible : file vide (LinkedListQueue)");
      throw new Error("Underflow : la file est vide");
    }
    return this.tete.valeur;
  }

  enfiler(valeur) {
    const nouveau = new LinkedListQueue.Node(valeur);
    if (this.estVide()) {
      this.tete = nouveau;
      this.queue = nouveau;
    } else {
      this.queue.suivant = nouveau; // le dernier nœud pointe vers le nouveau
      this.queue = nouveau;         // le nouveau devient le dernier
    }
    this.compte++;
  }

  defiler() {
    if (this.estVide()) {
      console.error("Underflow : file vide (LinkedListQueue)");
      throw new Error("Underflow : la file est vide");
    }
    const valeur = this.tete.valeur;
    this.tete = this.tete.suivant; // avance la tête
    if (!this.tete) {
      this.queue = null; // si plus d'éléments, la queue redevient null
    }
    this.compte--;
    return valeur;
  }
}

// -----------------------------------------------------------------------------
// Classe MinHeapPriorityQueue : File de priorité avec Tas Binaire (Min-Heap)
// -----------------------------------------------------------------------------
// Concept : Un tas binaire min (min-heap) est un arbre binaire implémenté via un tableau
// où chaque parent est toujours plus petit (priorité plus faible) que ses enfants.
// - Insertion : placer à la fin et "remonter" (bubbleUp) tant que la propriété est violée.
// - Extraction (défiler) : retirer la racine, mettre le dernier élément à la racine, puis
//   "descendre" (bubbleDown) pour rétablir la propriété du tas.

class MinHeapPriorityQueue {
  constructor() {
    // Chaque élément est un objet { valeur, priorite }
    this.elements = [];
  }

  estVide() {
    return this.elements.length === 0;
  }

  taille() {
    return this.elements.length;
  }

  tete() {
    if (this.estVide()) {
      console.error("Peek impossible : file de priorité vide (MinHeapPriorityQueue)");
      throw new Error("Underflow : la file de priorité est vide");
    }
    return this.elements[0];
  }

  enfiler(valeur, priorite) {
    if (priorite === undefined) {
      console.error("Priorité manquante pour MinHeapPriorityQueue");
      throw new Error("Chaque élément doit avoir une priorité (nombre)");
    }
    if (typeof priorite !== 'number' || Number.isNaN(priorite)) {
      console.error("Priorité invalide pour MinHeapPriorityQueue");
      throw new Error("La priorité doit être un nombre valide");
    }
    const elem = { valeur, priorite };
    this.elements.push(elem);
    this._bubbleUp(this.elements.length - 1);
  }

  defiler() {
    if (this.estVide()) {
      console.error("Underflow : file de priorité vide (MinHeapPriorityQueue)");
      throw new Error("Underflow : la file de priorité est vide");
    }
    const min = this.elements[0];
    const dernier = this.elements.pop();
    if (this.elements.length > 0) {
      this.elements[0] = dernier;
      this._bubbleDown(0);
    }
    return min;
  }

  // Méthode de remontée (bubbleUp) : compare l'élément au parent et échange si nécessaire
  _bubbleUp(index) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.elements[index].priorite < this.elements[parent].priorite) {
        this._echanger(index, parent);
        index = parent;
      } else {
        break;
      }
    }
  }

  // Méthode de descente (bubbleDown) : compare l'élément aux enfants et échange avec le plus petit
  _bubbleDown(index) {
    const n = this.elements.length;
    while (true) {
      const gauche = 2 * index + 1;
      const droite = 2 * index + 2;
      let plusPetit = index;

      if (gauche < n && this.elements[gauche].priorite < this.elements[plusPetit].priorite) {
        plusPetit = gauche;
      }
      if (droite < n && this.elements[droite].priorite < this.elements[plusPetit].priorite) {
        plusPetit = droite;
      }
      if (plusPetit !== index) {
        this._echanger(index, plusPetit);
        index = plusPetit;
      } else {
        break;
      }
    }
  }

  _echanger(i, j) {
    const tmp = this.elements[i];
    this.elements[i] = this.elements[j];
    this.elements[j] = tmp;
  }
}

// -----------------------------------------------------------------------------
// Classe OrderedArrayPriorityQueue : File de priorité avec tableau trié
// -----------------------------------------------------------------------------
// Concept : À chaque insertion, on place l'élément au bon endroit pour que le tableau
// reste trié par priorité croissante. Le plus petit (priorité min) est en tête.
// Inconvénient : l'insertion nécessite de déplacer les éléments => coût O(n),
// alors qu'un tas binaire réalise insertion/extraction en O(log n).

class OrderedArrayPriorityQueue {
  constructor() {
    this.elements = []; // tableau d'objets { valeur, priorite } trié par priorité croissante
  }

  estVide() {
    return this.elements.length === 0;
  }

  taille() {
    return this.elements.length;
  }

  tete() {
    if (this.estVide()) {
      console.error("Peek impossible : file de priorité vide (OrderedArrayPriorityQueue)");
      throw new Error("Underflow : la file de priorité est vide");
    }
    return this.elements[0];
  }

  enfiler(valeur, priorite) {
    if (priorite === undefined) {
      console.error("Priorité manquante pour OrderedArrayPriorityQueue");
      throw new Error("Chaque élément doit avoir une priorité (nombre)");
    }
    if (typeof priorite !== 'number' || Number.isNaN(priorite)) {
      console.error("Priorité invalide pour OrderedArrayPriorityQueue");
      throw new Error("La priorité doit être un nombre valide");
    }
    const elem = { valeur, priorite };
    // Trouver la première position où elem.priorite est <= prochaine priorite plus grande
    let i = 0;
    while (i < this.elements.length && this.elements[i].priorite <= priorite) {
      i++;
    }
    this.elements.splice(i, 0, elem); // insère et décale le suffixe
  }

  defiler() {
    if (this.estVide()) {
      console.error("Underflow : file de priorité vide (OrderedArrayPriorityQueue)");
      throw new Error("Underflow : la file de priorité est vide");
    }
    return this.elements.shift(); // retire l'élément en tête (priorité minimale)
  }
}

// -----------------------------------------------------------------------------
// Bloc de test : démonstrations et sorties explicites
// -----------------------------------------------------------------------------
(function tests() {
  console.log("\n==================== Tests ArrayQueue ====================");
  const q1 = new ArrayQueue(3);
  q1.enfiler(10);
  q1.enfiler(20);
  q1.enfiler(30);
  console.log("Tête (ArrayQueue):", q1.tete());
  console.log("Taille (ArrayQueue):", q1.taille());
  try {
    console.log("Tentative d'overflow (ArrayQueue) ...");
    q1.enfiler(40);
  } catch (e) {
    console.log("Overflow capturé (ArrayQueue):", e.message);
  }
  console.log("Défile (ArrayQueue):", q1.defiler()); // 10
  console.log("Défile (ArrayQueue):", q1.defiler()); // 20
  q1.enfiler(40);
  console.log("Tête (ArrayQueue):", q1.tete()); // 30 (wrap-around fonctionnel)
  console.log("Défile (ArrayQueue):", q1.defiler()); // 30
  console.log("Défile (ArrayQueue):", q1.defiler()); // 40
  try {
    console.log("Tentative d'underflow (ArrayQueue) ...");
    q1.defiler();
  } catch (e) {
    console.log("Underflow capturé (ArrayQueue):", e.message);
  }

  console.log("\n==================== Tests LinkedListQueue ====================");
  const q2 = new LinkedListQueue();
  q2.enfiler("A");
  q2.enfiler("B");
  q2.enfiler("C");
  console.log("Tête (LinkedListQueue):", q2.teteValeur());
  console.log("Taille (LinkedListQueue):", q2.taille());
  console.log("Défile (LinkedListQueue):", q2.defiler()); // A
  console.log("Défile (LinkedListQueue):", q2.defiler()); // B
  console.log("Tête (LinkedListQueue):", q2.teteValeur()); // C
  console.log("Défile (LinkedListQueue):", q2.defiler()); // C
  try {
    console.log("Tentative d'underflow (LinkedListQueue) ...");
    q2.defiler();
  } catch (e) {
    console.log("Underflow capturé (LinkedListQueue):", e.message);
  }

  console.log("\n==================== Tests MinHeapPriorityQueue ====================");
  const pq1 = new MinHeapPriorityQueue();
  pq1.enfiler("Tâche A", 5);
  pq1.enfiler("Tâche B", 1);
  pq1.enfiler("Tâche C", 3);
  pq1.enfiler("Tâche D", 2);
  console.log("Tête (MinHeap):", pq1.tete()); // priorité 1
  console.log("Défile (MinHeap):", pq1.defiler()); // B (1)
  console.log("Défile (MinHeap):", pq1.defiler()); // D (2)
  console.log("Défile (MinHeap):", pq1.defiler()); // C (3)
  console.log("Défile (MinHeap):", pq1.defiler()); // A (5)
  try {
    console.log("Tentative d'underflow (MinHeap) ...");
    pq1.defiler();
  } catch (e) {
    console.log("Underflow capturé (MinHeap):", e.message);
  }

  console.log("\n==================== Tests OrderedArrayPriorityQueue ====================");
  const pq2 = new OrderedArrayPriorityQueue();
  pq2.enfiler("Job X", 7);
  pq2.enfiler("Job Y", 2);
  pq2.enfiler("Job Z", 4);
  pq2.enfiler("Job W", 2);
  console.log("État trié (OrderedArrayPQ):", pq2.elements);
  console.log("Tête (OrderedArrayPQ):", pq2.tete()); // priorité 2
  console.log("Défile (OrderedArrayPQ):", pq2.defiler()); // Y (2)
  console.log("Défile (OrderedArrayPQ):", pq2.defiler()); // W (2)
  console.log("Défile (OrderedArrayPQ):", pq2.defiler()); // Z (4)
  console.log("Défile (OrderedArrayPQ):", pq2.defiler()); // X (7)
  try {
    console.log("Tentative d'underflow (OrderedArrayPQ) ...");
    pq2.defiler();
  } catch (e) {
    console.log("Underflow capturé (OrderedArrayPQ):", e.message);
  }
})();
