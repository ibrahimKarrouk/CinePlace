import { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { formatDate } from '../utils/dates';
import { active, deadline, refundable, status } from '../utils/tickets';

const warning = 'Ne partagez ce billet avec personne. Le cinéma ne rembourse pas un billet utilisé par une autre personne.';

function download(ticket, qr, hall) {
  if (!window.confirm(warning + '\n\nTélécharger le billet ?')) return;
  const image = document.createElement('canvas');
  image.width = 1080;
  image.height = 760;
  const ctx = image.getContext('2d');
  ctx.fillStyle = '#fbf3e4';
  ctx.fillRect(0, 0, image.width, image.height);
  ctx.fillStyle = '#27181a';
  ctx.font = 'bold 46px Georgia';
  ctx.fillText('CinéPlace', 50, 74);
  ctx.font = 'bold 42px Georgia';
  ctx.fillText(ticket.title, 50, 158, 970);
  ctx.font = '30px Arial';
  const lines = [
    ticket.date + ' · ' + ticket.time + ' · Salle ' + hall,
    ticket.name || ticket.user, ticket.ref, ticket.price + ' DH',
    ticket.cin ? 'CIN obligatoire à l’entrée' : '',
  ];
  lines.forEach((line, i) => ctx.fillText(line, 50, 224 + i * 51, 610));
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(qr, 720, 191, 300, 300);
  ctx.font = '26px Arial';
  for (let i = 0; i < ticket.seats.length; i += 12) {
    ctx.fillText(ticket.seats.slice(i, i + 12).join('   '), 50, 505 + i / 12 * 36, 970);
  }
  ctx.font = '24px Arial';
  ctx.fillText('Ne partagez pas ce billet. Un seul contrôle pour toutes les places.', 50, 685);
  ctx.fillText('Aucun remboursement si une autre personne utilise votre billet.', 50, 722);
  const link = document.createElement('a');
  link.download = ticket.ref + '.png';
  link.href = image.toDataURL();
  link.click();
}

export default function Ticket({ booking: b, hall, endTime, fresh, onEdit, onCancel, now }) {
  const qr = useRef(null);
  const open = refundable(b, now);
  const valid = active(b, now);
  return (
    <article className={'ticket' + (fresh ? ' fresh' : '')}>
      <div className="ticket-main">
        <p className="ticket-kicker">Réf. {b.ref} · {formatDate(b.date)} · {b.time} – {endTime}</p>
        <h2>{b.title}</h2>
        <p className="ticket-seats">{b.name || b.user} {b.cin && '· CIN obligatoire à l’entrée'}</p>
        <p className="ticket-seats">Salle {hall} · {b.seats.join(', ')}</p>
        <p className="ticket-seats">{open ? 'Remboursable avant le ' + new Date(deadline(b)).toLocaleString('fr-FR')
          : valid ? 'Non remboursable' : status(b, now)}</p>
        <div className="admin-row-actions">
          {valid && <button className="btn small" onClick={() => download(b, qr.current, hall)}>Télécharger</button>}
          {open && <>
            <button className="btn small" onClick={onEdit}>Modifier</button>
            <button className="btn small" onClick={() => {
              if (window.confirm('Rembourser ' + b.price + ' DH et libérer toutes les places ? (Simulation)')) onCancel();
            }}>Rembourser</button>
          </>}
        </div>
      </div>
      <div className="ticket-stub">
        {valid && <div className="qr"><QRCodeCanvas ref={qr} value={b.ref} size={300} marginSize={4} level="M" /></div>}
        <span className="ticket-price">{b.price} DH</span>
      </div>
    </article>
  );
}
