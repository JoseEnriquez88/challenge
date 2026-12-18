import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { useLoginForm } from '../hooks/useLoginForm';
import { DemoLoginButton } from './DemoLoginButton';

export function LoginForm() {
  const { formError, setFormError, submit, isLoading, ...form } = useLoginForm();

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <Input
        label="Correo electrónico"
        type="email"
        autoComplete="email"
        value={form.values.email}
        error={form.errors.email}
        onChange={(event) => form.setField('email', event.target.value)}
        onBlur={() => form.validateField('email')}
      />
      <Input
        label="Contraseña"
        type="password"
        autoComplete="current-password"
        value={form.values.password}
        error={form.errors.password}
        onChange={(event) => form.setField('password', event.target.value)}
        onBlur={() => form.validateField('password')}
      />
      {formError && (
        <p role="alert" className="text-danger text-sm">
          {formError}
        </p>
      )}
      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Iniciando sesión…' : 'Iniciar sesión'}
      </Button>
      <DemoLoginButton disabled={isLoading} onError={setFormError} />
    </form>
  );
}
