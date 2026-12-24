import { useCallback, useEffect, useRef, useState } from 'react';
import { Zap } from 'lucide-react';

const CUSTOMERS = 1000;
const RESERVED = 36; // from the DealDrop load test, 23 December 2026
const COLUMNS = 40;
const ROWS = CUSTOMERS / COLUMNS;

const shuffled = () => {
  const list = [...Array(CUSTOMERS).keys()];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
};

// Replays the load test result: 1,000 dots, one for each customer.
export default function RushDemo() {
  const canvas = useRef(null);
  const state = useRef({ order: null, seen: CUSTOMERS, frame: 0 });
  const [seen, setSeen] = useState(CUSTOMERS);

  const draw = useCallback(() => {
    const el = canvas.current;
    const { order, seen: count } = state.current;
    const ratio = devicePixelRatio || 1;
    const cell = el.clientWidth / COLUMNS;
    const width = Math.round(el.clientWidth * ratio);
    if (el.width !== width) { el.width = width; el.height = Math.round(cell * ROWS * ratio); }
    const ctx = el.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, el.clientWidth, cell * ROWS);
    order.forEach((place, i) => {
      const won = i < RESERVED && i < count;
      ctx.fillStyle = won ? '#6d95ff' : i < count ? '#33406e' : '#c4cff5';
      ctx.beginPath();
      ctx.arc(((place % COLUMNS) + 0.5) * cell, (Math.floor(place / COLUMNS) + 0.5) * cell, cell * (won ? 0.44 : 0.25), 0, 7);
      ctx.fill();
    });
  }, []);

  useEffect(() => {
    const current = state.current;
    current.order = shuffled();
    const sizer = new ResizeObserver(draw);
    sizer.observe(canvas.current);
    return () => { sizer.disconnect(); cancelAnimationFrame(current.frame); };
  }, [draw]);

  const show = (count) => { state.current.seen = count; setSeen(count); draw(); };
  const play = () => {
    cancelAnimationFrame(state.current.frame);
    state.current.order = shuffled();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { show(CUSTOMERS); return; }
    const start = performance.now();
    const tick = (now) => {
      const part = Math.min(1, Math.max(0, now - start) / 1700);
      show(Math.round(CUSTOMERS * part * part));
      if (part < 1) state.current.frame = requestAnimationFrame(tick);
    };
    state.current.frame = requestAnimationFrame(tick);
  };

  return (
    <div className="demo rush">
      <div className="demo-bar"><strong>1,000 customers, 50 units, one moment</strong></div>
      <div className="demo-body">
        <canvas ref={canvas} role="img" aria-label="1,000 dots, one for each customer. The 36 who reserved are blue." />
        <div className="nums">
          <div><b>{seen.toLocaleString('en-US')}</b>customers</div>
          <div><b className="hit">{Math.min(RESERVED, seen)}</b>reservations</div>
          <div><b>0</b>units oversold</div>
        </div>
        <button className="btn main" type="button" onClick={play}><Zap size={18} aria-hidden="true" />Replay the rush</button>
      </div>
      <p className="demo-note">Replay of a DealDrop load test from 23 December 2026. Blue dots reserved, some of them two units. Dot positions are illustrative.</p>
    </div>
  );
}
