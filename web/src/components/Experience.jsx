import { experience } from '../lib/site.js';

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <h2>Experience</h2>
        <ol className="jobs">
          {experience.map((job) => (
            <li key={job.title}>
              <div><h3>{job.title}</h3><p>{job.place}</p><p className="time">{job.time}</p></div>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
