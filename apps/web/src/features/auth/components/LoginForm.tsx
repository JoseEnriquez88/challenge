import { type FormEvent, useState } from 'react';
import { loginRequestSchema } from '@orbita/contracts';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { useSchemaForm } from '../../../shared/hooks/useSchemaForm';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { useLoginMutation } from '../api';
import { DemoLoginButton } from './DemoLoginButton';

export function LoginForm() {
  const form = useSchemaForm(loginRequestSchema, { email: '', password: '' });
  const [login, { isLoading }] = useLoginMutation();
  const [formError, setFormError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);

    const values = form.validate();
    if (!values) return;

    try {
      await login(values).unwrap();
    } catch (error) {
      const problem = readApiProblem(error);
      form.setFieldErrors(problem.fields);
      setFormError(problem.message);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <Input
        label="Email"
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
        {isLoading ? 'Ingresando…' : 'Ingresar'}
      </Button>
      <DemoLoginButton disabled={isLoading} onError={setFormError} />
    </form>
  );
}
