import type { Produit } from "../types";
import { formatPrix } from "../outils";

type CarteProduitProps = {
  produit: Produit;
  onAjouter: (id: number) => void;
};

export function CarteProduit({ produit, onAjouter }: CarteProduitProps) {
  const epuise = produit.stock === 0;

  return (
    <article className="carte-produit">
      <h3>{produit.nom}</h3>
      <p>{produit.categorie}</p>
      <p>{formatPrix(produit.prix)}</p>
      <p>{epuise ? "Épuisé" : `Stock : ${produit.stock}`}</p>
      <button disabled={epuise} onClick={() => onAjouter(produit.id)}>
        Ajouter au panier
      </button>
    </article>
  );
}