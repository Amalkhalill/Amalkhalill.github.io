import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Link, useParams } from 'react-router';
import ChatDemo from '../components/ChatDemo.jsx';
import QuizDemo from '../components/QuizDemo.jsx';
import RushDemo from '../components/RushDemo.jsx';
import Shots from '../components/Shots.jsx';
import Tech from '../components/Tech.jsx';
import { useContent } from '../lib/content.jsx';
import NotFound from './NotFound.jsx';

const demos = { quiz: QuizDemo, rush: RushDemo, chat: ChatDemo };

export default function ProjectPage() {
  const { slug } = useParams();
  const { content, loading } = useContent();
  const list = content.projects.filter((p) => p.featured);
  const index = list.findIndex((p) => p.slug === slug);
  if (index < 0) return loading ? <section className="lost"><p className="wrap" role="status">Loading the project</p></section> : <NotFound />;

  const project = list[index];
  const next = list[(index + 1) % list.length];
  const Demo = demos[project.demo];

  return (
    <article className="case" key={slug}>
      <title>{`${project.title}, by Amal Khalil`}</title>
      <header className="case-top"><div className="wrap">
        <div>
          <Link className="back" to={{ pathname: '/', hash: '#projects' }}><ArrowLeft size={18} aria-hidden="true" />All projects</Link>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          <Tech list={project.tech} />
          {(project.live || project.github) && (
            <div className="btns">
              {project.live && <a className="btn main" href={project.live} target="_blank" rel="noopener">Open the app</a>}
              {project.github && <a className="btn" href={project.github} target="_blank" rel="noopener">Code on GitHub</a>}
            </div>
          )}
        </div>
        {Demo && <Demo />}
      </div></header>

      {project.images.length > 0 && <section className="band"><div className="wrap"><h2>Screens</h2><Shots name={project.title} shots={project.images} /></div></section>}

      <section><div className="wrap story">
        {project.problem && <div><h2>The problem</h2><p>{project.problem}</p></div>}
        {project.role && <div><h2>My part</h2><p>{project.role}</p>{project.note && <p>{project.note}</p>}</div>}
        {project.features.length > 0 && (
          <div className="wide"><h2>What it does</h2><ul className="points">{project.features.map((f) => <li key={f}><Check size={22} aria-hidden="true" />{f}</li>)}</ul></div>
        )}
      </div></section>

      {project.challenges.length > 0 && (
        <section className="band"><div className="wrap">
          <h2>Challenges</h2>
          <ul className="challenges">{project.challenges.map((c) => <li key={c.title}><h3>{c.title}</h3><p>{c.text}</p></li>)}</ul>
        </div></section>
      )}

      {next !== project && <Link className="next" to={`/projects/${next.slug}`}><span className="wrap"><small>Next project</small><strong>{next.title}<ArrowRight size={40} aria-hidden="true" /></strong></span></Link>}
    </article>
  );
}
