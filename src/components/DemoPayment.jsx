import { useEffect, useRef, useState } from 'react';
import './demo-payment.css';

const EMPTY = { holder: '', number: '', expiry: '', code: '' };

export default function DemoPayment({ total, onCancel, onConfirm }) {
  const dialog = useRef(null);
  const [fields, setFields] = useState(EMPTY);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  const change = (event) => {
    const { name, value } = event.target;
    setFields((old) => ({ ...old, [name]: value }));
  };
  const cancel = () => {
    setFields(EMPTY);
    onCancel();
  };
  const submit = (event) => {
    event.preventDefault();
    // Demo only. Card details never leave this component.
    setFields(EMPTY);
    onConfirm();
  };

  return (
    <dialog ref={dialog} className="demo-payment" aria-labelledby="payment-title" onCancel={cancel}>
      <div className="payment-heading">
        <p className="hero-kicker">CinéPlace · Paiement fictif</p>
        <h2 id="payment-title">Confirmer la réservation</h2>
      </div>
      <p className="payment-note" id="payment-note">
        Saisissez des données fictives. Aucun paiement réel n’est effectué.
        Les informations saisies sont effacées après confirmation ou fermeture.
      </p>
      <form className="form" onSubmit={submit} autoComplete="off" aria-describedby="payment-note">
        <div className="field">
          <label htmlFor="demo-holder">Nom du titulaire</label>
          <input id="demo-holder" name="holder" value={fields.holder} onChange={change}
            placeholder="Ex. Nom de démonstration" autoComplete="off" required autoFocus />
        </div>
        <div className="field">
          <label htmlFor="demo-number">Numéro de carte</label>
          <input id="demo-number" name="number" value={fields.number} onChange={change}
            placeholder="Numéro fictif" autoComplete="off" required />
        </div>
        <div className="payment-row">
          <div className="field">
            <label htmlFor="demo-expiry">Date d’expiration</label>
            <input id="demo-expiry" name="expiry" value={fields.expiry} onChange={change}
              placeholder="MM/AA" autoComplete="off" required />
          </div>
          <div className="field">
            <label htmlFor="demo-code">Code à 3 chiffres</label>
            <input id="demo-code" name="code" type="password" value={fields.code} onChange={change}
              placeholder="Code fictif" autoComplete="off" inputMode="numeric" minLength={3} maxLength={3} required />
          </div>
        </div>
        <p className="payment-total">Total <strong>{total} DH</strong></p>
        <div className="payment-actions">
          <button type="button" className="btn" onClick={cancel}>Retour</button>
          <button type="submit" className="btn primary">Continuer et réserver</button>
        </div>
      </form>
    </dialog>
  );
}
