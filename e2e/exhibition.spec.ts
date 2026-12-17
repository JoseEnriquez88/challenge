import { expect, fakeNasaImages, signInAsDemo, test } from './support';

const DEMO_SLUG = 'demo-marte-con-curiosity';

test('a visitor walks the demo exhibition and goes back home', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /Curiosity llega a Marte/ }).click();

  await expect(page.getByRole('heading', { name: 'Curiosity llega a Marte' })).toBeVisible();
  await expect(page.getByText('1 de 4')).toBeVisible();
  await page.getByRole('button', { name: 'Siguiente' }).click();
  await expect(page.getByText('2 de 4')).toBeVisible();

  await page.getByRole('button', { name: 'Volver', exact: true }).click();
  await expect(page).toHaveURL('/');
});

test('the public answer has no private data', async ({ request }) => {
  const response = await request.get(`/api/exhibitions/${DEMO_SLUG}`);
  const body = await response.text();

  expect(Object.keys(JSON.parse(body)).sort()).toEqual([
    'aiAssisted',
    'introduction',
    'items',
    'publishedAt',
    'title',
  ]);
  // The email, a note and a tag of the demo account.
  for (const secret of ['demo@orbita.dev', 'Grava junto al lugar', 'Suelo marciano']) {
    expect(body).not.toContain(secret);
  }
});

test('publishes an exhibition and takes it down', async ({ page, browser, baseURL }) => {
  await signInAsDemo(page);
  await page.getByRole('link', { name: 'Colecciones', exact: true }).click();
  await page.getByRole('link', { name: /Nebulosas del Hubble/ }).click();
  await page.getByRole('link', { name: 'Exhibición' }).click();

  await page.getByRole('button', { name: 'Proponer con IA' }).click();
  await expect(page.getByLabel('Título')).not.toHaveValue('');
  await page.getByLabel('Título').fill('Nebulosas E2E');
  await page.getByRole('button', { name: 'Publicar', exact: true }).click();

  const published = page.getByRole('region', { name: 'Exhibición publicada' });
  const link = await published.getByRole('link').getAttribute('href');

  const visitor = await browser.newContext({ baseURL });
  await fakeNasaImages(visitor);
  const visit = await visitor.newPage();
  await visit.goto(link!);
  await expect(visit.getByRole('heading', { name: 'Nebulosas E2E' })).toBeVisible();

  await published.getByRole('button', { name: 'Retirar' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Retirar' }).click();
  await expect(published).toBeHidden();

  await visit.reload();
  await expect(visit.getByText('Esta exhibición no está disponible')).toBeVisible();
  await visitor.close();
});
