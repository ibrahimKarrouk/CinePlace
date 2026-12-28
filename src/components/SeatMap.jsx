import { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { ROWS, COLS, isVip, status, VIP } from '../utils/tickets';

export default function SeatMap({ taken, selected, user, admin, blocked, onToggle, poster }) {
  const [focus, setFocus] = useState('');
  const ticket = admin && taken[focus];
  return (
    <div className="auditorium">
      <div className="screen">{poster && <img src={poster} alt="" />}</div><div className="beam" aria-hidden="true" />
      <p className="screen-label">Écran</p>
      <div id="seats" onMouseLeave={() => setFocus('')} onBlur={() => setFocus('')}>
        {ROWS.map(row => [
          <span key={row} className="row-letter">{row}</span>,
          ...COLS.map(col => {
            const seat = row + col;
            const b = taken[seat];
            const picked = selected.includes(seat);
            const kind = b ? (!admin && b.user === user ? 'own' : 'busy') : picked ? 'sel' : isVip(seat) ? 'vip' : '';
            return (
              <button type="button" key={seat} className={kind} disabled={b ? !admin : blocked && !picked}
                aria-label={'Place ' + seat + (isVip(seat) ? ' VIP' : '') + (b ? ' réservée' : '')}
                aria-pressed={picked} onMouseEnter={() => setFocus(seat)} onFocus={() => setFocus(seat)}
                onClick={() => b ? setFocus(seat) : onToggle(seat)}>{seat}</button>
            );
          }),
        ])}
      </div>
      <p className="legend">
        <span><i className="key vip" />VIP · rang A (+{VIP} DH)</span>
        <span><i className="key busy" />Réservé</span>
        {!admin && <span><i className="key own" />Vos places</span>}
        <span><i className="key sel" />Sélection</span>
      </p>
      {admin && <div className={ticket ? 'seat-info inspecting' : 'seat-info'} aria-live="polite">
        {ticket ? <>
          <QRCodeCanvas value={ticket.ref} size={104} marginSize={4} />
          <div><strong>{focus} · {ticket.name || ticket.user}</strong>
            <p>{ticket.counter ? 'Guichet' : ticket.user}</p>
            <p>{ticket.ref} · {status(ticket)}</p>
            <p>{ticket.seats.join(', ')} · {ticket.price} DH {ticket.cin && '· CIN requise'}</p>
          </div>
        </> : 'Survolez ou touchez une place réservée pour voir le billet.'}
      </div>}
    </div>
  );
}
