// This file handles the "forgot password" page (simulation only)
import { useState } from 'react';

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);

  // There is no server, so no real email is sent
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
