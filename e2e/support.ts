import { type BrowserContext, expect, type Page, test as base } from '@playwright/test';

const PICTURE =
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#334155"/></svg>';

/** The browser gets every NASA picture from here, without network. */
export async function fakeNasaImages(context: BrowserContext): Promise<void> {
  await context.route(/^https:\/\/[a-z0-9.-]+\.nasa\.gov\//, (route) =>
    route.fulfill({ contentType: 'image/svg+xml', body: PICTURE }),
  );
}

/** Every test also fails if the content security policy blocks something. */
export const test = base.extend({
  context: async ({ context }, use) => {
    const blocked: string[] = [];
    // The browser event, because the wording of the console messages varies.
    await context.exposeFunction('reportBlocked', (violation: string) => blocked.push(violation));
    await context.addInitScript(() => {
      const { reportBlocked } = window as unknown as { reportBlocked: (violation: string) => void };
      document.addEventListener('securitypolicyviolation', (event) => {
        reportBlocked(`${event.violatedDirective} ${event.blockedURI}`);
      });
    });
    await fakeNasaImages(context);

    await use(context);

    expect(blocked).toEqual([]);
  },
});

export async function signInAsDemo(page: Page): Promise<void> {
  await page.goto('/login');
  await page.getByRole('button', { name: 'Entrar con la cuenta demo' }).click();
  await expect(page.getByRole('link', { name: 'Cuenta demo' })).toBeVisible();
}

export { expect };
