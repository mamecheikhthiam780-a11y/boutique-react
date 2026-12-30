import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { Panier } from "./components/Panier";
import { catalogue } from "./catalogue";
import type { Categorie, LignePanier } from "./types";

type FiltreCategorie = "toutes" | Categorie;

function App() {
  const [lignes, setLignes] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState<FiltreCategorie>("toutes");

  const handleAjouter = (id: number) => {
    const produit = catalogue.find((p) => p.id === id);
    if (!produit || produit.stock <= 0) return;

    setLignes((courantes) => {
      const existante = courantes.find((l) => l.produit.id === id);
      if (existante) {
        if (existante.quantite >= produit.stock) return courantes;
        return courantes.map((l) =>
          l.produit.id === id ? { ...l, quantite: l.quantite + 1 } : l
        );
      }
      return [...courantes, { produit, quantite: 1 }];
    });
  };

  const handleDiminuer = (id: number) => {
    setLignes((courantes) =>
      courantes
        .map((l) =>
          l.produit.id === id ? { ...l, quantite: l.quantite - 1 } : l
        )
        .filter((l) => l.quantite > 0)
    );
  };

  const handleSupprimer = (id: number) => {
    setLignes((courantes) => courantes.filter((l) => l.produit.id !== id));
  };

  const handleVider = () => {
    setLignes([]);
  };

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter((produit) => {
    const bonneCategorie =
      categorie === "toutes" || produit.categorie === categorie;
    const bonNom = produit.nom.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });

  const nombreArticles = lignes.reduce((total, l) => total + l.quantite, 0);

  return (
    <>
      <Entete nombreArticles={nombreArticles} />
      <main className="layout-boutique">
        <section className="colonne-catalogue">
          <div className="filtres">
            <input
              type="search"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher un produit"
            />
            <select
              value={categorie}
              onChange={(e) => setCategorie(e.target.value as FiltreCategorie)}
            >
              <option value="toutes">Toutes les catégories</option>
              <option value="vetements">Vêtements</option>
              <option value="chaussures">Chaussures</option>
              <option value="accessoires">Accessoires</option>
              <option value="maison">Maison</option>
            </select>
          </div>
          <Catalogue produits={produitsAffiches} onAjouter={handleAjouter} />
        </section>
        <section className="colonne-panier">
          <Panier
            lignes={lignes}
            onAugmenter={handleAjouter}
            onDiminuer={handleDiminuer}
            onSupprimer={handleSupprimer}
            onVider={handleVider}
          />
        </section>
      </main>
    </>
  );
}

export default App;