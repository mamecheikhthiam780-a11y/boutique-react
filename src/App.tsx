import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { Panier } from "./components/Panier";
import { catalogue } from "./catalogue";

function App() {
  const handleAjouter = (id: number) => {
    console.log("Produit ajouté :", id);
  };

  return (
    <>
      <Entete nombreArticles={0} />
      <main className="layout-boutique">
        <section className="colonne-catalogue">
          <Catalogue produits={catalogue} onAjouter={handleAjouter} />
        </section>
        <section className="colonne-panier">
          <Panier lignes={[]} />
        </section>
      </main>
    </>
  );
}

export default App;