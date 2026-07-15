import { Outlet, NavLink } from "react-router-dom";

function Mainlayout() {
  return (
    <div>
      <nav>
        <div className="nav-brand">
          <h3>Crypto Dashboard</h3>
        </div>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Dashboard
        </NavLink>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Mainlayout;
