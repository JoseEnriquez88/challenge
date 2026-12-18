import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { delay, http, HttpResponse } from 'msw';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import { makeStore } from '../src/app/store';
import { LoginForm } from '../src/features/auth';
import { server } from './server';

const user = { id: 'u1', email: 'ana@example.com', displayName: 'Ana' };

function renderForm() {
  const store = makeStore({ status: 'anonymous', accessToken: null, user: null });
  render(
    <Provider store={store}>
      <LoginForm />
    </Provider>,
  );
  return store;
}

async function fillAndSubmit() {
  const person = userEvent.setup();
  await person.type(screen.getByLabelText('Correo electrónico'), 'ana@example.com');
  await person.type(screen.getByLabelText('Contraseña'), 'una-clave-larga');
  await person.click(screen.getByRole('button', { name: 'Iniciar sesión' }));
  return person;
}

describe('LoginForm', () => {
  it('shows an error for each empty field and sends nothing', async () => {
    let requests = 0;
    server.use(
      http.get('*/api/auth/config', () => HttpResponse.json({ demoEnabled: false })),
      http.post('*/api/auth/login', () => {
        requests++;
        return HttpResponse.json({});
      }),
    );
    renderForm();

    await userEvent.click(screen.getByRole('button', { name: 'Iniciar sesión' }));

    expect(await screen.findByText('Escribe un correo electrónico válido')).toBeInTheDocument();
    expect(screen.getByText('Escribe tu contraseña')).toBeInTheDocument();
    expect(requests).toBe(0);
  });

  it('shows the server message when the credentials are wrong', async () => {
    server.use(
      http.get('*/api/auth/config', () => HttpResponse.json({ demoEnabled: false })),
      http.post('*/api/auth/login', () =>
        HttpResponse.json(
          {
            error: {
              code: 'UNAUTHENTICATED',
              message: 'Correo electrónico o contraseña incorrectos',
              details: [],
              requestId: 'r1',
            },
          },
          { status: 401 },
        ),
      ),
    );
    const store = renderForm();

    await fillAndSubmit();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Correo electrónico o contraseña incorrectos',
    );
    expect(store.getState().session.status).toBe('anonymous');
  });

  it('blocks the button while the request is in flight, then opens the session', async () => {
    server.use(
      http.get('*/api/auth/config', () => HttpResponse.json({ demoEnabled: false })),
      http.post('*/api/auth/login', async () => {
        await delay(100);
        return HttpResponse.json({ accessToken: 'token', user });
      }),
    );
    const store = renderForm();

    await fillAndSubmit();

    expect(screen.getByRole('button', { name: 'Iniciando sesión…' })).toBeDisabled();
    await screen.findByRole('button', { name: 'Iniciar sesión' });
    expect(store.getState().session.status).toBe('authenticated');
  });

  it('offers the demo account only when the server enables it', async () => {
    server.use(http.get('*/api/auth/config', () => HttpResponse.json({ demoEnabled: true })));
    renderForm();

    expect(await screen.findByRole('button', { name: 'Entrar con la cuenta demo' })).toBeEnabled();
  });
});
