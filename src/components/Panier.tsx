import type { LignePanier } from "../types";
import { formatPrix } from "../outils";

type PanierProps = {
  lignes: LignePanier[];
};

export function Panier({ lignes }: PanierProps) {
  const total = lignes.reduce(
    (somme, ligne) => somme + ligne.produit.prix * ligne.quantite,
    0
  );

  return (
    <aside className="panier">
      <h2>Panier</h2>
      {lignes.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <ul>
          {lignes.map((ligne) => (
            <li key={ligne.produit.id}>
              {ligne.produit.nom} × {ligne.quantite} —{" "}
              {formatPrix(ligne.produit.prix * ligne.quantite)}
            </li>
          ))}
        </ul>
      )}
      <p>Total : {formatPrix(total)}</p>
    </aside>
  );
}