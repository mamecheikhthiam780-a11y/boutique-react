import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { Panier } from "./components/Panier";
import { catalogue } from "./catalogue";
import type { LignePanier } from "./types";

function App() {
  const [lignes, setLignes] = useState<LignePanier[]>([]);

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

  const nombreArticles = lignes.reduce((total, l) => total + l.quantite, 0);

  return (
    <>
      <Entete nombreArticles={nombreArticles} />
      <main className="layout-boutique">
        <section className="colonne-catalogue">
          <Catalogue produits={catalogue} onAjouter={handleAjouter} />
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