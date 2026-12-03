import { NavLink } from 'react-router-dom';
import { useAuth } from "./authContext";

const SideBar = () => {
  const { logout } = useAuth();

  return (
    <aside className="app-sidebar">
      <h1 className="sidebar-title">FixMate</h1>
      <nav className="side-menu" aria-label="Main navigation">
        <NavLink
          to="/products"
          className={({ isActive }) => `side-menu-link${isActive ? ' active' : ''}`}
        >
          My Devices
        </NavLink>
        <NavLink
          to="/report-issue"
          className={({ isActive }) => `side-menu-link${isActive ? ' active' : ''}`}
        >
          Report an Issue
        </NavLink>
        <NavLink
          to="/repair-records"
          className={({ isActive }) => `side-menu-link${isActive ? ' active' : ''}`}
        >
          Repair Records
        </NavLink>
        <NavLink
          to="/suggestions"
          className={({ isActive }) => `side-menu-link${isActive ? ' active' : ''}`}
        >
          Service Suggestions
        </NavLink>
      </nav>
      <button className="sidebar-logout" type="button" onClick={logout}>
        Log out
      </button>
    </aside>
  );
};

export default SideBar;
