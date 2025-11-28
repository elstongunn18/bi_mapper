// Page d'accueil principale de l'application
// Affiche le tableau PAF et les fonctionnalités principales

import PafTable from './components/PafTable';

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">BI Mapper - Gestion PAF</h1>
      <PafTable />
    </main>
  );
}
