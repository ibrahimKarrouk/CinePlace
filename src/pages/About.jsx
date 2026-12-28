import { refundPolicy } from '../utils/tickets';
export default function About() {
  return (
    <section id="about" className="on enter">
      <div className="page-head"><h1>Comment réserver</h1></div>
      <ol className="steps">
        <li>Filtrez les films par nom, catégorie, prix ou horaire</li>
        <li>Le rang A est VIP. Chaque place coûte 15 DH de plus.</li>
        <li>Les cinq dernières places sont vendues au guichet le jour de la séance.</li>
        <li>Connectez-vous puis cliquez sur « Réserver »</li>
        <li>Retrouvez votre billet et son QR code dans « Mes billets »</li>
        <li>{refundPolicy}</li>
        <li>Si vous associez une CIN au billet, présentez-la à l’entrée avec votre QR ou votre référence.</li>
        <li>Démo locale. Utilisez des données fictives. Les comptes et les billets restent dans ce navigateur.</li>
      </ol>
    </section>
  );
}
