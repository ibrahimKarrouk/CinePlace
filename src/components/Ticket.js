// This file handles the ticket layout with its QR code
import { QRCodeCanvas } from 'qrcode.react';

export default function Ticket({ booking, onEdit, onCancel }) {
  const { ref, time, title, seats, price, filmId } = booking;

  return (
    <article className="ticket">
      <div className="ticket-main">
        <p className="ticket-kicker">Réf. {ref} <span className="sep">·</span> Séance {time}</p>
        <h2>{title}</h2>
        <p className="ticket-seats">{seats.length} place{seats.length > 1 ? 's' : ''} <span className="sep">·</span> {seats.join(', ')}</p>
        {/* Edit or cancel the booking */}
        <div className="admin-row-actions" style={{ marginTop: 12 }}>
          <button className="btn small" onClick={onEdit}>Modifier</button>
          <button className="btn small" onClick={onCancel}>Annuler</button>
        </div>
      </div>
      <div className="ticket-stub">
        <div className="qr">
          <QRCodeCanvas value={`${ref}|film:${filmId}|${time}|${seats.join(',')}|${price}DH`} size={84} level="M" />
        </div>
        <span className="ticket-price">{price} DH</span>
      </div>
    </article>
  );
}
