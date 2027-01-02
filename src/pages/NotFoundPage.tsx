import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="not-found-page" aria-labelledby="not-found-title">
      <Link className="not-found-brand" to="/">
        Connexio.
      </Link>

      <img className="not-found-cubes not-found-cubes--left" src="/left-cube-group.svg" alt="" />
      <img className="not-found-cubes not-found-cubes--right" src="/right-cube-group.svg" alt="" />

      <section className="not-found-message">
        <h1 id="not-found-title">404</h1>
        <p>Page was not found</p>
        <small>devs did not implement page for this link.</small>
      </section>
    </main>
  );
}
