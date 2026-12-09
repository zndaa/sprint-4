import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="site-nav">
      <NavLink
        to="/"
        end
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Ana Sayfa
      </NavLink>
      <NavLink
        to="/events"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Etkinlikler
      </NavLink>

      {user ? (
        <>
          <NavLink
            to="/admin"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Yönetim
          </NavLink>
          <span style={{ fontWeight: 600 }}>{user.name}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="buton buton-sil"
          >
            Çıkış
          </button>
        </>
      ) : (
        <>
          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Giriş
          </NavLink>
          <NavLink
            to="/register"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Kayıt
          </NavLink>
        </>
      )}
    </nav>
  );
}