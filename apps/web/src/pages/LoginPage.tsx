import { Link, useSearchParams } from 'react-router';
import { LoginForm, withNext } from '../features/auth';

export default function LoginPage() {
  const [params] = useSearchParams();

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6">
      <h1 className="text-3xl font-bold">Iniciar sesión</h1>
      <LoginForm />
      <p className="text-muted">
        ¿No tienes cuenta?{' '}
        <Link to={withNext('/registro', params.get('next'))} className="text-accent underline">
          Crea una
        </Link>
      </p>
    </div>
  );
}
