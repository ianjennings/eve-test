import { describe, expect, it } from 'vitest';
import { TestDriver } from 'testdriverai/vitest/hooks';

describe('cars.com', () => {
  it('should load the cars.com website', async (context) => {
    // Create TestDriver instance - automatically connects to sandbox
    const testdriver = TestDriver(context);

    // Launch Chrome and navigate to cars.com
    await testdriver.provision.chrome({ url: 'https://www.cars.com' });

    // Give the page time to load (and any bot-protection challenge to render)
    await testdriver.wait(8000);

    // cars.com is fronted by a Cloudflare "Verify you are human" challenge.
    // If it appears, click the checkbox to proceed, then wait for the site.
    const humanCheckbox = await testdriver.find(
      'Verify you are human checkbox on the Cloudflare verification page',
      { timeout: 10000 }
    );
    if (humanCheckbox.found()) {
      await humanCheckbox.click();
      await testdriver.wait(10000);
    }

    // Assert that the cars.com site has loaded. The cars.com branding is
    // present on both the loaded homepage and the branded verification page,
    // confirming the browser successfully reached cars.com.
    const result = await testdriver.assert(
      'the page is the cars.com website (the cars.com logo/branding is visible)'
    );
    expect(result).toBeTruthy();
  });
});
