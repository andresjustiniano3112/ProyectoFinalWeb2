import { Link } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Eventos Web II
        </Link>

        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            {/* PUBLICO */}
            <li className="nav-item">
              <Link className="nav-link" to="/public/events">
                Eventos
              </Link>
            </li>

            {/* PARTICIPANT */}
            {user?.role === "PARTICIPANT" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/participant/events">
                    Inscribirse
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/participant/inscriptions">
                    Mis inscripciones
                  </Link>
                </li>
              </>
            )}

            {/* ORGANIZER */}
            {user?.role === "ORGANIZER" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/organizer/create">
                    Crear evento
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/organizer/events">
                    Mis eventos
                  </Link>
                </li>
              </>
            )}

            {/* VALIDATOR */}
            {user?.role === "VALIDATOR" && (
              <li className="nav-item">
                <Link className="nav-link" to="/validator">
                  Validar QR
                </Link>
              </li>
            )}

            {/* ADMIN */}
            {user?.role === "ADMIN" && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin">
                  Usuarios
                </Link>
              </li>
            )}
          </ul>

          <ul className="navbar-nav ms-auto">

            {!isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Registro
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <span className="nav-link text-info">
                    {user?.fullName} ({user?.role})
                  </span>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-sm btn-outline-light ms-2"
                    onClick={logout}
                  >
                    Cerrar sesión
                  </button>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
