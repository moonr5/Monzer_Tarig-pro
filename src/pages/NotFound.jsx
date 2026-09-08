import { Link } from "react-router-dom";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Not found");
  return (
    <section className="section">
      <div className="page">
        <p className="text-[11px] uppercase tracking-[0.22em] text-accent">404</p>
        <h1 className="mt-4 font-display text-5xl text-snow">This page does not exist.</h1>
        <Link to="/" className="btn btn-fill mt-8">
          Return home
        </Link>
      </div>
    </section>
  );
}
