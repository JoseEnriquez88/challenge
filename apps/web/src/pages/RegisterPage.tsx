import { Link, useSearchParams } from 'react-router';
import { RegisterForm, withNext } from '../features/auth';

export default function RegisterPage() {
  const [params] = useSearchParams();

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6">
      <h1 className="text-3xl font-bold">Crear cuenta</h1>
      <RegisterForm />
      <p className="text-muted">
        ¿Ya tienes cuenta?{' '}
        <Link to={withNext('/login', params.get('next'))} className="text-accent underline">
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}
