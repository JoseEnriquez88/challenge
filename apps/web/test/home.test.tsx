import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { describe, expect, it } from 'vitest';
import { makeStore } from '../src/app/store';
import HomePage from '../src/pages/HomePage';
import { server } from './server';

const route = '*/api/exhibitions/demo-marte-con-curiosity';

function CurrentSearch() {
  return <p>{useLocation().search}</p>;
}

function open() {
  render(
    <Provider store={makeStore({ status: 'anonymous', accessToken: null, user: null })}>
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explorar" element={<CurrentSearch />} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  );
}

describe('home', () => {
  it('searches without a session', async () => {
    server.use(http.get(route, () => new HttpResponse(null, { status: 404 })));
    open();

    await userEvent.type(screen.getByRole('searchbox'), 'apollo 11');
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));

    expect(screen.getByText('?q=apollo+11')).toBeInTheDocument();
  });

  it('links to the demo exhibition only when it is published', async () => {
    server.use(
      http.get(route, () =>
        HttpResponse.json({
          title: 'Curiosity llega a Marte',
          introduction: 'Intro',
          aiAssisted: false,
          publishedAt: '2026-01-01T00:00:00.000Z',
          items: [],
        }),
      ),
    );
    open();

    expect(await screen.findByRole('link', { name: /Curiosity llega a Marte/ })).toHaveAttribute(
      'href',
      '/exhibiciones/demo-marte-con-curiosity',
    );
  });
});
