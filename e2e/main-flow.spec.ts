import { expect, test } from './support';

test('signs in, searches, saves and asks for the AI context', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Correo electrónico').fill('demo@orbita.dev');
  await page.getByLabel('Contraseña').fill('orbita-demo-2026');
  await page.getByRole('button', { name: 'Iniciar sesión', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Cuenta demo' })).toBeVisible();

  await page.getByRole('link', { name: 'Explorar', exact: true }).click();
  await page.getByLabel('Texto').fill('odyssey');
  await expect(page.getByRole('article')).toHaveCount(1);

  const card = page.getByRole('article').filter({ hasText: 'Mars Odyssey Orbiter' });
  await card.getByRole('button', { name: 'Guardar' }).click();
  const picker = page.getByRole('dialog');
  await picker.getByText('Nueva colección').click();
  await picker.getByLabel('Nombre').fill('Recorrido E2E');
  await picker.getByRole('button', { name: 'Crear y guardar' }).click();
  await expect(picker.getByText('Guardada en «Recorrido E2E»')).toBeVisible();
  await picker.getByRole('button', { name: 'Listo' }).click();
  await expect(card.getByRole('button', { name: 'Guardada' })).toBeVisible();

  await card.getByRole('link').click();
  await page.getByRole('button', { name: 'Generar contexto' }).click();
  await expect(page.getByRole('heading', { name: 'Datos curiosos' })).toBeVisible();
});
