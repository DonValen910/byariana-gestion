import { Link, useLocation } from "react-router";
import { view } from "../../constant/view";
import "./header.css";

export default function Header() {
  const location = useLocation();
  console.log(location);

  return (
    <header className="header">
      <h1 className="header__title">ByAriana</h1>

      <nav className="header__navegation">
        {view.map((v) => (
          <li key={v.id}>
            <Link
              className={location.pathname === v.to ? v.classLocation : v.class}
              to={v.to}
            >
              {v.name}
            </Link>
          </li>
        ))}
      </nav>
    </header>
  );
}
