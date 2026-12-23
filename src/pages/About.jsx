// About page and user manual
export default function About() {
  return (
    <section id="about" className="on enter">
      <div className="page-head"><h1>Comment réserver</h1></div>
      <ol className="steps">
        <li>Filtrez les films par nom, catégorie, prix ou horaire</li>
        <li>Choisissez une séance et vos places</li>
        <li>Connectez-vous puis cliquez sur « Réserver »</li>
        <li>Retrouvez votre billet et son QR code dans « Mes billets »</li>
      </ol>
    </section>
  );
}
