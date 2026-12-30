import type { LignePanier } from "../types";
import { formatPrix } from "../outils";

type PanierProps = {
  lignes: LignePanier[];
  onAugmenter: (id: number) => void;
  onDiminuer: (id: number) => void;
  onSupprimer: (id: number) => void;
  onVider: () => void;
};

export function Panier({
  lignes,
  onAugmenter,
  onDiminuer,
  onSupprimer,
  onVider,
}: PanierProps) {
  const total = lignes.reduce(
    (somme, ligne) => somme + ligne.produit.prix * ligne.quantite,
    0
  );

  return (
    <aside className="panier">
      <div className="panier-entete">
        <h2>Panier</h2>
        {lignes.length > 0 && (
          <button type="button" onClick={onVider}>
            Vider
          </button>
        )}
      </div>

      {lignes.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <ul className="panier-liste">
          {lignes.map((ligne) => {
            const maxAtteint = ligne.quantite >= ligne.produit.stock;

            return (
              <li key={ligne.produit.id} className="panier-ligne">
                <div>
                  <strong>{ligne.produit.nom}</strong>
                  <div>
                    {formatPrix(ligne.produit.prix * ligne.quantite)}
                  </div>
                </div>
                <div className="panier-actions">
                  <button
                    type="button"
                    onClick={() => onDiminuer(ligne.produit.id)}
                    aria-label={`Diminuer la quantité de ${ligne.produit.nom}`}
                  >
                    -
                  </button>
                  <span>{ligne.quantite}</span>
                  <button
                    type="button"
                    onClick={() => onAugmenter(ligne.produit.id)}
                    disabled={maxAtteint}
                    aria-label={`Augmenter la quantité de ${ligne.produit.nom}`}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => onSupprimer(ligne.produit.id)}
                  >
                    Supprimer
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <p className="panier-total">Total : {formatPrix(total)}</p>
    </aside>
  );
}