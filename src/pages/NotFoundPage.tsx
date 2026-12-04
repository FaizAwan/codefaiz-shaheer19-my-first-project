import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="section page-top not-found">
      <div className="container state glass">
        <span className="eyebrow">Error 404</span>
        <h2>Off the pitch</h2>
        <p className="muted">That page does not exist. Head back to the action.</p>
        <Link to="/" className="btn btn-primary">Back to home</Link>
      </div>
    </section>
  );
}