import { readApiProblem } from '../../../shared/api/apiProblem';
import { Button } from '../../../shared/ui/Button';
import { useDemoLoginMutation, useGetAuthConfigQuery } from '../api';

interface DemoLoginButtonProps {
  disabled?: boolean;
  onError: (message: string) => void;
}

/** Appears only when the server has the demo account enabled. */
export function DemoLoginButton({ disabled = false, onError }: DemoLoginButtonProps) {
  const { data: config } = useGetAuthConfigQuery();
  const [demoLogin, { isLoading }] = useDemoLoginMutation();

  if (!config?.demoEnabled) return null;

  async function enter() {
    try {
      await demoLogin().unwrap();
    } catch (error) {
      onError(readApiProblem(error).message);
    }
  }

  return (
    <Button variant="secondary" onClick={enter} disabled={disabled || isLoading}>
      {isLoading ? 'Entrando…' : 'Entrar con la cuenta demo'}
    </Button>
  );
}
