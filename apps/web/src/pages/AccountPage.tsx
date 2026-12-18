import { useNavigate } from 'react-router';
import { useSession } from '../features/auth';
import { Button } from '../shared/ui/Button';

export default function AccountPage() {
  const { user, signOut } = useSession();
  const navigate = useNavigate();

  async function leave() {
    await signOut();
    await navigate('/');
  }

  return (
    <div className="flex max-w-md flex-col gap-4">
      <h1 className="text-3xl font-bold">Tu cuenta</h1>
      <dl className="rounded-card border-line bg-surface flex flex-col gap-2 border p-4">
        <div>
          <dt className="text-muted text-sm">Nombre</dt>
          <dd>{user?.displayName}</dd>
        </div>
        <div>
          <dt className="text-muted text-sm">Correo electrónico</dt>
          <dd>{user?.email}</dd>
        </div>
      </dl>
      <Button variant="secondary" onClick={leave} className="self-start">
        Cerrar sesión
      </Button>
    </div>
  );
}
