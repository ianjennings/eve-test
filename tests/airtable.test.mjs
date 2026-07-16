import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// Sample TestDriver tests for the app this repo documents: Airtable.
// These target the PRODUCTION site (airtable.com) and only exercise public,
// unauthenticated pages, so they need no credentials or fixtures.
//
// (Airtable's /login page is protected by an anti-bot "press and hold"
// challenge, which is intentionally hostile to automation, so these samples
// stay on the stable public marketing pages instead.)
describe("Airtable production smoke tests", () => {
  it("loads the homepage with the primary navigation", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://www.airtable.com/" });

    // Dismiss the cookie consent banner if it appears.
    const agree = await testdriver.find(
      'The "Agree" button in the cookie preferences banner at the bottom',
      { timeout: 15000 },
    );
    if (agree.found()) {
      await agree.click();
    }

    const result = await testdriver.assert(
      'The Airtable homepage is displayed with a "Log in" link and a "Sign up for free" button in the top navigation',
    );
    expect(result).toBeTruthy();
  });

  it("shows the pricing plan tiers on the pricing page", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({
      url: "https://www.airtable.com/pricing",
    });

    // Dismiss the cookie consent banner if it appears.
    const agree = await testdriver.find(
      'The "Agree" button in the cookie preferences banner at the bottom',
      { timeout: 15000 },
    );
    if (agree.found()) {
      await agree.click();
    }

    const result = await testdriver.assert(
      "The Airtable pricing page shows multiple plan tiers including a Free plan and a Team plan with a price",
    );
    expect(result).toBeTruthy();
  });
});
