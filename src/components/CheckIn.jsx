import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { admit } from '../features/bookings/bookingsSlice';
import { active, cinProof, status } from '../utils/tickets';

async function decode(source, width, height) {
  const { default: jsQR } = await import('jsqr');
  const canvas = document.createElement('canvas');
  const scale = Math.min(1, 1600 / Math.max(width, height));
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
  return jsQR(frame.data, frame.width, frame.height)?.data;
}

function Camera({ onRead, onClose }) {
  const video = useRef(null);
  useEffect(() => {
    let stopped = false;
    let stream;
    let timer;
    async function scan() {
      const el = video.current;
      if (!el || stopped) return;
      try {
        const value = el.videoWidth && await decode(el, el.videoWidth, el.videoHeight);
        if (stopped) return;
        if (value) onRead(value);
        else timer = setTimeout(scan, 300);
      } catch {
        if (!stopped) onClose('Lecture impossible. Importez une image ou saisissez la référence.');
      }
    }
    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (stopped) return stream.getTracks().forEach(track => track.stop());
        video.current.srcObject = stream;
        await video.current.play();
        scan();
      } catch {
        if (!stopped) onClose('Caméra indisponible. Importez une image ou saisissez la référence.');
      }
    }
    start();
    return () => {
      stopped = true;
      clearTimeout(timer);
      stream?.getTracks().forEach(track => track.stop());
    };
  }, [onRead, onClose]);
  return <video className="scanner" muted playsInline ref={video} />;
}

export default function CheckIn() {
  const users = useSelector(state => state.auth.users);
  const bookings = useSelector(state => state.bookings);
  const dispatch = useDispatch();
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [camera, setCamera] = useState(false);
  const [cin, setCin] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const desk = useRef(null);
  const ticket = bookings.find(b => b.ref === query.trim().toUpperCase().split('|')[0]);

  function close(message) {
    setCamera(false);
    setNotice(message);
  }
  function read(value) {
    close('');
    setCin('');
    setQuery(value.trim().split('|')[0].toUpperCase());
  }
  async function upload(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    read('');
    setBusy(true);
    let image;
    try {
      image = await createImageBitmap(file);
      const code = await decode(image, image.width, image.height);
      if (code) read(code);
      else close('Aucun QR détecté. Essayez une photo plus nette.');
    } catch {
      close('Image illisible. Saisissez la référence.');
    } finally {
      image?.close();
      setBusy(false);
    }
  }
  async function validate(e) {
    e.preventDefault();
    if (!ticket || busy) return;
    setBusy(true);
    try {
      const proof = ticket.cin ? await cinProof(cin, ticket.ref) : null;
      const error = dispatch(admit(ticket.ref, proof));
      setNotice(error || 'Entrée validée · ' + ticket.ref);
    } catch {
      setNotice('Contrôle impossible. Réessayez sur une connexion HTTPS.');
    } finally {
      setBusy(false);
      setCin('');
    }
  }

  return (
    <div className="desk" ref={desk}>
      <div className="page-head"><h1>Contrôle des billets</h1></div>
      <div className="panel">
        <div className="lookup">
          <div className="field">
            <label htmlFor="reference">Référence du billet</label>
            <input id="reference" placeholder="CP-…" value={query} disabled={busy} onChange={e => read(e.target.value)} />
          </div>
          <button className="btn" disabled={busy} onClick={() => { read(''); setCamera(!camera); }}>
            {camera ? 'Fermer la caméra' : 'Scanner un QR'}
          </button>
          <label className="btn upload">Importer un QR<input type="file" disabled={busy} accept="image/*" onChange={upload} /></label>
        </div>
        {camera && <Camera onRead={read} onClose={close} />}
        {query && !ticket && <p className="hint">Référence inconnue.</p>}
        {ticket && <form className="form" onSubmit={validate}>
          <div>
            <strong>{ticket.name || ticket.user} · {ticket.title}</strong>
            <p>{ticket.date} · {ticket.time} · Salle {ticket.hall} · {ticket.seats.join(', ')} · {ticket.price} DH</p>
            <p>{status(ticket)} {ticket.usedAt && ' · ' + new Date(ticket.usedAt).toLocaleString('fr-FR')}</p>
          </div>
          {active(ticket) && <>
            {ticket.cin && <div className="field">
              <label htmlFor="id-check">Vérifiez la pièce d’identité et saisissez la CIN présentée</label>
              <input required id="id-check" autoComplete="off" value={cin} onChange={e => setCin(e.target.value)} />
            </div>}
            <button className="btn primary" disabled={busy}>Valider l’entrée ({ticket.seats.length} place{ticket.seats.length > 1 ? 's' : ''})</button>
          </>}
        </form>}
        {notice && <p className="hint" role="status">{notice}</p>}
      </div>
      <div className="page-head"><h2>Comptes et billets</h2><span>{Object.keys(users).length} comptes</span></div>
      <div className="field">
        <input type="search" aria-label="Rechercher un compte" placeholder="E-mail, nom, film ou référence" value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      {Object.keys(users).sort().map(email => {
        const needle = search.trim().toLowerCase();
        const list = bookings.filter(b => b.user === email &&
          [email, b.name, b.ref, b.title].some(value => value?.toLowerCase().includes(needle)));
        if (!list.length && !email.toLowerCase().includes(needle)) return null;
        return <details key={email} open={needle ? true : undefined}>
          <summary>{email} · {list.length} billet{list.length > 1 ? 's' : ''}</summary>
          {list.map(b => <button key={b.ref} className="record" disabled={busy} onClick={() => {
            read(b.ref);
            desk.current.scrollIntoView({ block: 'start' });
          }}>
            <strong>{b.name || b.user} · {b.title} {b.counter && '· Guichet'}</strong>
            <span>{b.date} · {b.time} · {b.seats.join(', ')} · {b.price} DH</span>
            <span>{b.ref} · {status(b)} {b.cin && '· CIN requise'}</span>
          </button>)}
        </details>;
      })}
    </div>
  );
}
