import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="lost"><div className="wrap">
      <title>Page not found</title>
      <h1>This page does not exist</h1>
      <p className="lead">The address may be old or have a typing mistake.</p>
      <Link className="btn main" to="/">Go to the home page</Link>
    </div></section>
  );
}
