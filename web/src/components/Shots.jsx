import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { asset } from '../lib/site.js';

export default function Shots({ name, shots }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(null);
  const move = (step) => setOpen((i) => (i + step + shots.length) % shots.length);

  useEffect(() => {
    if (open !== null && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  const onKey = (event) => {
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
  };

  return (
    <>
      <div className="shots">
        {shots.map(({ src, caption }, i) => (
          <button key={src} type="button" onClick={() => setOpen(i)} aria-label={`Enlarge: ${caption}`}>
            <img src={asset(src)} width="1680" height="1050" alt={`${name}, ${caption}`} />
            <span>{caption}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="viewer" aria-label={`${name} screenshots`} onClose={() => setOpen(null)} onKeyDown={onKey}>
        {open !== null && (
          <>
            <div className="viewer-bar">
              <strong>{name}: {shots[open].caption}</strong>
              <button type="button" onClick={() => move(-1)} aria-label="Previous screenshot"><ArrowLeft /></button>
              <button type="button" onClick={() => move(1)} aria-label="Next screenshot"><ArrowRight /></button>
              <button type="button" onClick={() => dialog.current.close()} aria-label="Close"><X /></button>
            </div>
            <div className="viewer-pic"><img src={asset(shots[open].src)} alt={`${name}, ${shots[open].caption}`} /></div>
          </>
        )}
      </dialog>
    </>
  );
}
