import { describe, expect, it } from 'vitest';
import { TestDriver } from 'testdriverai/vitest/hooks';
import { users } from './fixtures/users.js';

describe('TestDriver Sandbox Login Flow', () => {
  it('should log in with valid credentials and reach the product catalog', async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: 'https://testdriver-sandbox.vercel.app/login' });

    const usernameInput = await testdriver.find('the text input field below the Username label');
    await usernameInput.click();
    await testdriver.type(users.standard.username);

    await testdriver.pressKeys(['tab']);
    await testdriver.type(users.standard.password, { secret: true });

    await testdriver.pressKeys(['enter']);

    const assertResult = await testdriver.assert('the merchandise store or product catalog is visible');
    expect(assertResult).toBeTruthy();
  });
});
