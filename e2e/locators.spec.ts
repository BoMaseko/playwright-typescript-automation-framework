import { test, expect } from '@playwright/test';

test('locators demo', async ({ page }) => {
  page.on('request', (request) => console.log(request.url(), request.method()));
  page.on('response', (Response) => console.log(Response.url(), Response.status()));

  await page.route(/png/, (route) => route.abort());
  await page.route('**/*', (route) => {
    const headers = {
      ...route.request().headers(),
      'test-header': 'Bongz Automation',
    };
    route.continue({ headers });
  });

  await page.route('**/web/index.php/api/v2/dashboard/shortcuts', (route) =>
    route.fulfill({
      status: 200,
      json: {
        data: {
          'leave.assign_leave': false,
          'leave.leave_list': true,
          'leave.apply_leave': true,
          'leave.my_leave': true,
          'time.employee_timesheet': true,
          'time.my_timesheet': true,
        },
        meta: [],
        rels: [],
      },
    }),
  );

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.locator('input:below(:text("username"))').first().fill('Admin');

  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: /login/i }).click();
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByText('Assign Leave', { exact: true })).toBeVisible();
});
