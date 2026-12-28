import { useEffect, useRef, useState } from 'react';
import './demo-payment.css';
import { cinProof, reference, refundPolicy } from '../utils/tickets';

const EMPTY = { holder: '', number: '', expiry: '', code: '' };

export default function DemoPayment({ total, onCancel, onConfirm }) {
  const [protect, setProtect] = useState(false);
  const [pending, setPending] = useState(false);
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
  const submit = async (event) => {
    event.preventDefault();
    if (pending || !fields.holder.trim()) return;
    setPending(true);
    try {
      const ref = reference();
      const cin = protect ? await cinProof(fields.cin, ref) : null;
      if (dialog.current?.open) onConfirm({ ref, name: fields.holder, cin });
    } catch {
      alert('Impossible de préparer le billet. Réessayez en HTTPS.');
    } finally {
      setPending(false);
    }
  };

  return (
    <dialog ref={dialog} className="demo-payment" aria-labelledby="payment-title" onCancel={cancel}>
      <div className="payment-heading">
        <p className="hero-kicker">CinéPlace · Paiement fictif</p>
        <h2 id="payment-title">Confirmer la réservation</h2>
      </div>
      <p className="payment-note" id="payment-note">
        Saisissez des données fictives. Aucun paiement réel n’est effectué.
        Seuls le nom et, si vous le souhaitez, une empreinte de la CIN sont conservés avec le billet.
      </p>
      <form className="form" onSubmit={submit} autoComplete="off" aria-describedby="payment-note">
        <div className="field">
          <label htmlFor="demo-holder">Nom du spectateur</label>
          <input id="demo-holder" name="holder" value={fields.holder} onChange={change}
            placeholder="Ex. Nom de démonstration" autoComplete="off" required pattern=".*\S.*" maxLength={80} autoFocus />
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
        <label className="protect">
          <input type="checkbox" checked={protect} onChange={e => {
            setProtect(e.target.checked);
            if (e.target.checked) alert('Vous devrez présenter cette CIN à l’entrée du cinéma.');
          }} /> Protéger ce billet avec une CIN (facultatif)
        </label>
        {protect && <div className="field">
          <label htmlFor="cin">CIN fictive à présenter à l’entrée</label>
          <input id="cin" name="cin" required pattern="[A-Za-z0-9]{4,16}" maxLength={16}
            placeholder="Ex. AB123456" onChange={change} value={fields.cin || ''} />
        </div>}
        <p className="policy">{refundPolicy}</p>
        <p className="payment-total">Total <strong>{total} DH</strong></p>
        <div className="payment-actions">
          <button type="button" className="btn" onClick={cancel}>Retour</button>
          <button type="submit" disabled={pending} className="btn primary">Continuer et réserver</button>
        </div>
      </form>
    </dialog>
  );
}
