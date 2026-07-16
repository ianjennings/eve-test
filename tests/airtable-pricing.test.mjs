import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// Second short smoke test against production Airtable: the public pricing page.
// Verifies a real, public marketing flow without needing any login/credentials.
describe("Airtable production site — pricing", () => {
  it("shows pricing plans on the public pricing page", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://www.airtable.com/pricing" });

    // Let the pricing page render its plan cards.
    await testdriver.wait(8000);

    // Dismiss the cookie consent banner if it is covering the page.
    const cookieButton = await testdriver.find(
      "cookie consent banner accept button (for example 'Accept all cookies' or 'Accept')",
      { timeout: 10000 }
    );
    if (cookieButton.found()) {
      await cookieButton.click();
      await testdriver.wait(2000);
    }

    const plansVisible = await testdriver.assert(
      "the Airtable pricing page is showing subscription plan tiers (for example a Free plan and paid plans such as Team, Business or Enterprise) with prices"
    );
    expect(plansVisible).toBeTruthy();
  });
});
