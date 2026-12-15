import { type FormEvent, useState } from 'react';
import { PASSWORD_MIN_LENGTH, registerRequestSchema } from '@orbita/contracts';
import { readApiProblem } from '../../../shared/api/apiProblem';
import { useSchemaForm } from '../../../shared/hooks/useSchemaForm';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { useRegisterMutation } from '../api';

export function RegisterForm() {
  const form = useSchemaForm(registerRequestSchema, { displayName: '', email: '', password: '' });
  const [register, { isLoading }] = useRegisterMutation();
  const [formError, setFormError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);

    const values = form.validate();
    if (!values) return;

    try {
      await register(values).unwrap();
    } catch (error) {
      const problem = readApiProblem(error);
      form.setFieldErrors(problem.fields);
      setFormError(problem.message);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <Input
        label="Nombre visible"
        autoComplete="nickname"
        value={form.values.displayName}
        error={form.errors.displayName}
        onChange={(event) => form.setField('displayName', event.target.value)}
        onBlur={() => form.validateField('displayName')}
      />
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
        label={`Contraseña (mínimo ${PASSWORD_MIN_LENGTH} caracteres)`}
        type="password"
        autoComplete="new-password"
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
        {isLoading ? 'Creando cuenta…' : 'Crear cuenta'}
      </Button>
    </form>
  );
}
