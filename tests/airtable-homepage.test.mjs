import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// Smoke tests against the production Airtable website (https://www.airtable.com)
// — the public app this repo's onboarding findings are written about. No login
// credentials or fixtures ship in this repo, so these cover public flows only.
describe("Airtable production site", () => {
  it("loads the homepage and shows primary calls to action", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://www.airtable.com" });

    // Give the marketing site time to fully render.
    await testdriver.wait(8000);

    const loaded = await testdriver.assert(
      "the Airtable homepage is loaded with a top navigation bar and a primary call-to-action button such as 'Sign up for free' or 'Sign up'"
    );
    expect(loaded).toBeTruthy();
  });
});
