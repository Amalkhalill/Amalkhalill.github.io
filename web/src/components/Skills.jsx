import { Database, Monitor, Server, Wrench } from 'lucide-react';
import { useContent } from '../lib/content.jsx';

const groups = [['Frontend', Monitor], ['Backend', Server], ['Database', Database], ['Tools', Wrench]];

export default function Skills() {
  const { skills } = useContent().content;
  return (
    <section className="skills band" id="skills">
      <div className="wrap">
        <h2>Skills</h2>
        <div className="skill-groups">
          {groups.map(([group, Icon]) => (
            <div key={group}>
              <h3><Icon size={26} strokeWidth={1.75} aria-hidden="true" />{group}</h3>
              <ul>{skills.filter((skill) => skill.group === group).map((skill) => <li key={skill.name}>{skill.name}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
