import { ArrowRight, Download } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { asset, person, settings } from '../lib/site.js';

export default function Hero() {
  const stage = useRef(null);

  // The screens turn a little with the mouse. Skipped on touch and reduced motion.
  const turn = (event) => {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    stage.current.style.setProperty('--x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    stage.current.style.setProperty('--y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  return (
    <section className="hero" onPointerMove={turn}>
      <div className="wrap">
        <div className="hero-text">
          <h1>{person.name}</h1>
          <p className="role">{person.title} in Lahore</p>
          <p>I build web apps with React and Node.js, from the database to the screen. Open a project to see how it works and try a small demo.</p>
          <div className="btns">
            <Link className="btn main" to={{ pathname: '/', hash: '#projects' }}>View projects <ArrowRight size={19} aria-hidden="true" /></Link>
            {settings.cv && <a className="btn" href={asset(settings.cv)} target="_blank" rel="noopener"><Download size={19} aria-hidden="true" />Download CV</a>}
          </div>
        </div>
        <div className="stage" ref={stage}>
          <div className="tilt">
            <img className="far" src={asset('images/dd-deals.webp')} width="1680" height="1050" alt="DealDrop live deals" />
            <img className="near" src={asset('images/lms-student.webp')} width="1680" height="1050" alt="EduLMS student dashboard" />
          </div>
          <img className="phone" src={asset('images/dd-phone.webp')} width="780" height="1688" alt="DealDrop on a phone" />
          <img className="phone two" src={asset('images/lab-phone.webp')} width="780" height="1560" alt="Lab chat assistant on a phone" />
        </div>
      </div>
    </section>
  );
}
