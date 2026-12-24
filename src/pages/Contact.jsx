// Contact page: help and booking by phone
const PHONE = '0539 00 00 00'; // replace with the real number
const EMAIL = 'support@cine.ma';

export default function Contact() {
  return (
    <section id="contact" className="on enter">
      <div className="page-head"><h1>Contact</h1></div>
      <div className="panel">
        <p>Un problème, ou envie de réserver par téléphone ? Contactez-nous.</p>
        <p>Téléphone : <a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></p>
        <p>E-mail : <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      </div>
    </section>
  );
}
