// This file handles the ticket layout with its QR code
import { useEffect, useState } from 'react';
import { useReducedMotion } from '../utils/motion';
import { QRCodeCanvas } from 'qrcode.react';
import { formatDate } from '../utils/dates';

export default function Ticket({ booking, hall, endTime, fresh, onEdit, onCancel }) {
  const reduce = useReducedMotion();
  const [torn, setTorn] = useState(false);
  useEffect(() => { if (!torn) return; const timer = setTimeout(onCancel, 500); return () => clearTimeout(timer); }, [torn, onCancel]);
  const { ref, date, time, title, seats, price, filmId } = booking;

  return (
    <article className={'ticket' + (fresh ? ' fresh' : '') + (torn ? ' torn' : '')}>
      <div className="ticket-main">
        <p className="ticket-kicker">Réf. {ref} <span className="sep">·</span> {formatDate(date)} · {time}{endTime ? ' – ' + endTime : ''}</p>
        <h2>{title}</h2>
        {hall && <p className="ticket-seats">Salle {hall}</p>}
        <p className="ticket-seats">{seats.length} place{seats.length > 1 ? 's' : ''} <span className="sep">·</span> {seats.join(', ')}</p>
        {/* Edit or cancel the booking */}
        <div className="admin-row-actions" style={{ marginTop: 12 }}>
          <button className="btn small" onClick={onEdit}>Modifier</button>
          <button className="btn small" disabled={torn} onClick={() => reduce ? onCancel() : setTorn(true)}>Annuler</button>
        </div>
      </div>
      <div className="ticket-stub">
        <div className="qr">
          <QRCodeCanvas value={`${ref}|film:${filmId}|${date}|${time}-${endTime}|salle:${hall || "?"}|${seats.join(',')}|${price}DH`} size={84} level="M" />
        </div>
        <span className="ticket-price">{price} DH</span>
      </div>
    </article>
  );
}
