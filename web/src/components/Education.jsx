import { useContent } from '../lib/content.jsx';
import { education } from '../lib/site.js';

export default function Education() {
  const { certificates } = useContent().content;
  return (
    <section id="education">
      <div className="wrap edu">
        <div><h2>Education</h2><h3>{education.title}</h3><p>{education.place}</p><p className="grade">{education.result}</p></div>
        <div>
          <h2>Certificates</h2>
          <ul>
            {certificates.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{[item.issuer, item.date].filter(Boolean).join(', ')}</p>
                {item.url && <a href={item.url} target="_blank" rel="noopener" aria-label={`See certificate: ${item.title}`}>See certificate</a>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
