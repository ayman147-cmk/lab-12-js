// class Personne {
//   constructor(prenom, nom) {
//     this.prenom = prenom;
//     this.nom = nom;
//   }
//   nomComplet() { return `${this.prenom} ${this.nom}`; }
// }

// const p1 = new Personne("ayman", "sakyoud");
// const p2 = new Personne("mohammed", "sakyoud");
// console.log(p1.nomComplet());
// console.log(p2.nomComplet());

// class Compteur {
//   static nbInstances = 0;     // propriété statique (attachée à la classe)
//   #val = 0;                    // champ privé (encapsulation)
//   constructor(initial = 0) {
//     this.#val = initial;
//     Compteur.nbInstances++;
//   }
//   inc() { this.#val++; }
//   get valeur() { return this.#val; }       // getter
//   set valeur(v) { if (Number.isInteger(v)) this.#val = v; }
// }

// const c1 = new Compteur(1);
// const c2 = new Compteur();
// c1.inc();
// console.log(c1.valeur);         // 2
// console.log(Compteur.nbInstances); // 2

// -------------------------------------------------------------------------------------------------

// class CompteBancaire {
//   #solde = 0;
//   constructor(soldeInitial = 0) {
//     if (soldeInitial < 0) throw new Error("Solde initial invalide");
//     this.#solde = soldeInitial;
//   }
//   crediter(montant) { if (montant > 0) this.#solde += montant; }
//   debiter(montant) {
//     if (montant <= 0) return;
//     if (montant > this.#solde) throw new Error("Fonds insuffisants");
//     this.#solde -= montant;
//   }
//   get solde() { return this.#solde; }
// }

// const cb = new CompteBancaire(100);
// cb.debiter(30);
// console.log(cb.solde); // 70

// class Article {
//   constructor({ titre = "(Sans titre)", prix = 0, stock = 0 } = {}) {
//     if (prix < 0 || stock < 0) throw new Error("Valeurs invalides");
//     this.titre = titre;
//     this.prix = prix;
//     this.stock = stock;
//   }
//   enStock() { return this.stock > 0; }
// }

// const a = new Article({ titre: "Stylo", prix: 1.2, stock: 10 });
// const b = new Article();
// console.log(a.enStock(), b.titre);


// // ------------------------------------------------------------------------------------------

// class Animal {
//   constructor(nom) { this.nom = nom; }
//   parler() { return `${this.nom} fait un bruit.`; }
// }

// class Chien extends Animal {
//   parler() { return `${this.nom} aboie.`; } // override
// }

// class Chat extends Animal {
//   parler() { return `${this.nom} miaule.`; }
// }

// const animaux = [new Chien("Rex"), new Chat("Mina")];
// for (const a of animaux) console.log(a.parler()); // polymorphisme

// // ------------------------------------------------------------------------------------------
// class Panier {
//   constructor() { this.lignes = []; }
//   ajouter(article, quantite = 1) {
//     const exist = this.lignes.find(l => l.article === article);
//     exist ? (exist.qte += quantite) : this.lignes.push({ article, qte: quantite });
//   }
//   total() { return this.lignes.reduce((s, l) => s + l.article.prix * l.qte, 0); }
// }

// const stylo = new Article({ titre: "Stylo", prix: 1.2, stock: 10 });
// const panier = new Panier();
// panier.ajouter(stylo, 3);
// console.log(panier.total()); // 3.6

// // --------------------------------------------------------------------------------------------------------

// class Livre {
//   #disponible = true;
//   constructor({ id, titre, auteur }) {
//     this.id = id; this.titre = titre; this.auteur = auteur;
//   }
//   estDisponible() { return this.#disponible; }
//   marquerEmprunte() { if (!this.#disponible) throw new Error("Déjà emprunté"); this.#disponible = false; }
//   marquerRetour() { this.#disponible = true; }
// }

// class Membre {
//   constructor({ id, nom }) { this.id = id; this.nom = nom; this.emprunts = []; }
//   peutEmprunter() { return this.emprunts.filter(e => !e.dateRetour).length < 3; }
// }

// class Emprunt {
//   constructor({ livre, membre, dateEmprunt = new Date(), dateRetour = null }) {
//     this.livre = livre; this.membre = membre; this.dateEmprunt = dateEmprunt; this.dateRetour = dateRetour;
//   }
//   retourner() { this.dateRetour = new Date(); this.livre.marquerRetour(); }
// }

// class Bibliotheque {
//   constructor() { this.livres = []; this.membres = []; this.historique = []; }
//   ajouterLivre(livre) { this.livres.push(livre); }
//   ajouterMembre(m) { this.membres.push(m); }
//   trouverLivre(id) { return this.livres.find(l => l.id === id); }
//   trouverMembre(id) { return this.membres.find(m => m.id === id); }
//   emprunter(idLivre, idMembre) {
//     const livre = this.trouverLivre(idLivre);
//     const membre = this.trouverMembre(idMembre);
//     if (!livre || !membre) throw new Error("Livre ou membre introuvable");
//     if (!livre.estDisponible()) throw new Error("Livre indisponible");
//     if (!membre.peutEmprunter()) throw new Error("Quota atteint");
//     livre.marquerEmprunte();
//     const emprunt = new Emprunt({ livre, membre });
//     membre.emprunts.push(emprunt);
//     this.historique.push(emprunt);
//     return emprunt;
//   }
//   retourner(idLivre, idMembre) {
//     const membre = this.trouverMembre(idMembre);
//     const emprunt = membre?.emprunts.find(e => e.livre.id === idLivre && !e.dateRetour);
//     if (!emprunt) throw new Error("Emprunt introuvable");
//     emprunt.retourner();
//     return emprunt;
//   }
//   livresDisponibles() { return this.livres.filter(l => l.estDisponible()); }
// }

// // Démo rapide
// const bib = new Bibliotheque();
// bib.ajouterLivre(new Livre({ id: 1, titre: "Clean Code", auteur: "R. Martin" }));
// bib.ajouterLivre(new Livre({ id: 2, titre: "YDKJS", auteur: "K. Simpson" }));
// bib.ajouterMembre(new Membre({ id: 1, nom: "Lina" }));

// const emp = bib.emprunter(1, 1);
// console.log("Emprunt:", emp.livre.titre, "par", emp.membre.nom);
// console.log("Dispos:", bib.livresDisponibles().map(l => l.titre));
// bib.retourner(1, 1);
// console.log("Retourné. Dispos:", bib.livresDisponibles().map(l => l.titre));

// --------------------------------------------------------------------------------------------
// Partie 8 :

class Article {
  constructor(prix) { this.prix = prix; }

  set prix(v) {
    if (v < 0) throw new Error("Prix invalide");
    this._prix = v;
  }
  get prix() { return this._prix; }
}

class Livre {
  constructor(titre, auteur) { this.titre = titre; this.auteur = auteur; }

  static fromJSON(json) {
    const data = JSON.parse(json);
    return new Livre(data.titre, data.auteur);
  }
}


class Paiement { effectuer() {
     console.log("Paiement générique");
     } }
class PaiementCarte extends Paiement { effectuer() {
     console.log("Payé par carte"); 
    } }
class PaiementCash extends Paiement {
     effectuer() { console.log("Payé en espèces");

      } }


      