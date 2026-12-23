import { Link } from "react-router-dom";

export function Brand({ footer = false }) {
  return (
    <Link to="/" className={`brand ${footer ? "brand-footer" : ""}`} aria-label="BRITECH Technologies home">
      <span className="brand-symbol">B<span>.</span></span>
      <span className="brand-name">
        BRITECH
        <small>TECHNOLOGIES</small>
      </span>
    </Link>
  );
}