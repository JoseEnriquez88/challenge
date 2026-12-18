import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { describe, expect, it } from 'vitest';
import { makeStore } from '../src/app/store';
import HomePage from '../src/pages/HomePage';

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
    open();

    await userEvent.type(screen.getByRole('searchbox'), 'apollo 11');
    await userEvent.click(screen.getByRole('button', { name: 'Buscar' }));

    expect(screen.getByText('?q=apollo+11')).toBeInTheDocument();
  });
});
