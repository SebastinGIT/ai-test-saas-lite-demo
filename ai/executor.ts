import { Page } from 'playwright';

export async function executeSteps(page: Page, steps: string[]) {

  const actions = [
    {
      keys: ['goto', 'open'],
      action: async () => await page.goto('/practice-test-login')
    },
    {
      keys: ['username'],
      action: async () => await page.fill('#username', 'student')
    },
    {
      keys: ['password'],
      action: async () => await page.fill('#password', 'Password123')
    },
    {
      keys: ['login', 'click'],
      action: async () => await page.click('#submit')
    },
    {
        keys: ['logout'],
        action: async () => await page.getByText('Log out').click()
    },
  ];

  for (const step of steps) {
      if (typeof step !== 'string') continue;
      if (step.trim().length < 3) continue;
          const text = step.toLowerCase();
          console.log('STEP →', text);

    for (const item of actions) {
      if (item.keys.some(k => text.includes(k))) {
        await item.action();
        break;
      }
    }
  }
  console.log('Test execution completed');
}
