import { Link, useSearchParams } from 'react-router';
import { LoginForm, withNext } from '../features/auth';

export default function LoginPage() {
  const [params] = useSearchParams();

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6">
      <h1 className="text-3xl font-bold">Ingresar</h1>
      <LoginForm />
      <p className="text-muted">
        ¿No tenés cuenta?{' '}
        <Link to={withNext('/registro', params.get('next'))} className="text-accent underline">
          Creá una
        </Link>
      </p>
    </div>
  );
}
