import { person } from '../lib/site.js';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span>{person.name}, {person.place}</span>
        <span>Built with MongoDB, Express, React and Node.js. Names and numbers in the screenshots are sample data.</span>
      </div>
    </footer>
  );
}
