export default function Tech({ list }) {
  return <ul className="tech" aria-label="Technologies">{list.map((name) => <li key={name}>{name}</li>)}</ul>;
}
