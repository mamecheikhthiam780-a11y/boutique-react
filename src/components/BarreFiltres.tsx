import type { Categorie } from "../types";

export type FiltreCategorie = "toutes" | Categorie;

type BarreFiltresProps = {
  recherche: string;
  categorie: FiltreCategorie;
  onRechercheChange: (valeur: string) => void;
  onCategorieChange: (valeur: FiltreCategorie) => void;
};

export function BarreFiltres({
  recherche,
  categorie,
  onRechercheChange,
  onCategorieChange,
}: BarreFiltresProps) {
  return (
    <div className="filtres">
      <input
        type="search"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
        placeholder="Rechercher un produit"
      />
      <select
        value={categorie}
        onChange={(e) =>
          onCategorieChange(e.target.value as FiltreCategorie)
        }
      >
        <option value="toutes">Toutes les catégories</option>
        <option value="vetements">Vêtements</option>
        <option value="chaussures">Chaussures</option>
        <option value="accessoires">Accessoires</option>
        <option value="maison">Maison</option>
      </select>
    </div>
  );
}