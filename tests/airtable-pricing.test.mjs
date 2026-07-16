import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// Smoke test for the Airtable production pricing page — a key public page
// a prospective user hits during onboarding. No credentials required.
describe("Airtable pricing page", () => {
  it("displays the plan tiers", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://www.airtable.com/pricing" });

    const tiersVisible = await testdriver.assert(
      "the Airtable pricing page is displayed with multiple plan tiers including Free, Team, Business, and Enterprise",
    );
    expect(tiersVisible).toBeTruthy();
  });
});
