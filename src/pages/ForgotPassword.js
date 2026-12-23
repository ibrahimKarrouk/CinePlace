// هذا الملف مسؤول عن صفحة "نسيت كلمة السر" (محاكاة فقط)
import { useState } from 'react';

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);

  // لا يوجد خادم، لذلك لا يتم إرسال أي بريد حقيقي
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="forgot" className="on enter">
      <div className="box">
        <h1>Mot de passe oublié</h1>
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input id="email" type="email" required placeholder="vous@exemple.ma" />
          </div>
          <button className="btn primary">{sent ? 'Lien envoyé (simulation)' : 'Envoyer le lien'}</button>
        </form>
      </div>
    </section>
  );
}
