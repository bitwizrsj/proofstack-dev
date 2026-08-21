import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="bracket">{"<"}</span>
        Bench
        <span className="bracket">{"/>"}</span>
        <span className="brand-caret" aria-hidden="true" />
      </Link>
      <span className="topbar-meta">react problems · in-browser sandbox</span>
    </header>
  );
}
