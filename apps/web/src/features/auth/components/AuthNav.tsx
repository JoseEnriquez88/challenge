import { NavLink } from 'react-router';
import { useSession } from '../hooks/useSession';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'text-accent' : 'text-muted';

/** Account links for the header. Empty until the session is known, so nothing flickers. */
export function AuthNav() {
  const { status, user } = useSession();

  if (status === 'authenticated' && user) {
    return (
      <li>
        <NavLink to="/cuenta" className={linkClass}>
          {user.displayName}
        </NavLink>
      </li>
    );
  }

  if (status === 'anonymous') {
    return (
      <>
        <li>
          <NavLink to="/login" className={linkClass}>
            Iniciar sesión
          </NavLink>
        </li>
        <li>
          <NavLink to="/registro" className={linkClass}>
            Crear cuenta
          </NavLink>
        </li>
      </>
    );
  }

  return null;
}
