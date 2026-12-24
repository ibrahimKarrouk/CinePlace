// This file handles the seat map
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];
const COLS = [1, 2, 3, 4, 5, 6, 7, 8];

export default function SeatMap({ taken, selected, user, onToggle, poster }) {
  return (
    <div className="auditorium">
      <div className="screen">{poster && <img src={poster} alt="" />}</div><div className="beam" aria-hidden="true" />
      <p className="screen-label">Écran</p>

      <div id="seats">
        {ROWS.map((row) => [
          <span key={row} className="row-letter">{row}</span>,
          ...COLS.map((col) => {
            const seat = row + col;
            const owner = taken[seat]; // who booked this seat, if it is taken
            let className = selected.includes(seat) ? 'sel' : '';
            if (owner) className = owner === user ? 'own' : 'busy';
            return (
              <button key={seat} className={className} disabled={Boolean(owner)}
                aria-label={'Place ' + seat + (owner ? ' réservée' : '')} aria-pressed={selected.includes(seat)} onClick={() => onToggle(seat)}>
                {seat}
              </button>
            );
          }),
        ])}
      </div>

      {/* Color legend */}
      <p className="legend">
        <span><i className="key busy" />Réservé</span>
        <span><i className="key own" />Vos places</span>
        <span><i className="key sel" />Sélection</span>
      </p>
    </div>
  );
}
