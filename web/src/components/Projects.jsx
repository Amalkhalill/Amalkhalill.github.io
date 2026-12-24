import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { useContent } from '../lib/content.jsx';
import { asset } from '../lib/site.js';
import Tech from './Tech.jsx';

export default function Projects() {
  const { projects } = useContent().content;
  const more = projects.filter((project) => !project.featured);

  return (
    <section className="projects band" id="projects">
      <div className="wrap">
        <h2>Projects</h2>
        {projects.filter((project) => project.featured).map((project) => (
          <article key={project.slug} className="card">
            {project.images[0] && (
              <Link className="pic" to={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true">
                <img src={asset(project.images[0].src)} width="1680" height="1050" alt="" />
              </Link>
            )}
            <div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <Tech list={project.tech} />
              <Link className="btn" to={`/projects/${project.slug}`} aria-label={`${project.title}: case study${project.demo ? ' and demo' : ''}`}>
                {project.demo ? 'Case study and demo' : 'Case study'} <ArrowRight size={19} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
        {more.length > 0 && (
          <div className="more">
            {more.map((project) => (
              <article key={project.slug}><h3>{project.title}</h3><p>{project.summary}</p><Tech list={project.tech} />
                {project.github && <a href={project.github} target="_blank" rel="noopener">Code on GitHub</a>}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
