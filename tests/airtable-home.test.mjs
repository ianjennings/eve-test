import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// Smoke tests for the production Airtable website (https://www.airtable.com).
// This repo ("eve-test") documents Airtable's developer onboarding and ships an
// Airtable "block" example, so the app it represents is Airtable's public site.
// These short tests verify the production marketing site loads and its primary
// content / calls-to-action are present.
//
// Note: airtable.com/login sits behind a "Verify it's you" press-and-hold bot
// challenge, so it is intentionally NOT covered here — a CAPTCHA wall makes for
// a flaky smoke test. We stick to the public marketing pages, which are stable
// and unauthenticated.

// Dismiss the cookie-consent banner if it appears, so it doesn't cover content.
// The banner is region/consent dependent, so its absence is not a failure.
async function dismissCookieBanner(testdriver) {
  try {
    const agree = await testdriver.find(
      'The "Agree" button in the Cookie Preferences banner',
      { timeout: 8000 },
    );
    if (agree.found()) {
      await agree.click();
      await testdriver.wait(1500);
    }
  } catch (e) {
    // No cookie banner shown — continue.
  }
}

describe("Airtable production smoke tests", () => {
  it("loads the Airtable marketing homepage with its primary CTA", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://www.airtable.com" });

    // Give the marketing page (and its cookie banner) time to render.
    await testdriver.wait(5000);
    await dismissCookieBanner(testdriver);

    // The hero "Get started for free" call-to-action is the stable primary CTA.
    const cta = await testdriver.find('The "Get started for free" button', {
      timeout: 20000,
    });
    expect(cta.found()).toBeTruthy();

    const result = await testdriver.assert(
      'The Airtable homepage is displayed with a "Get started for free" button and top navigation links such as Pricing and Log in',
    );
    expect(result).toBeTruthy();
  });

  it("loads the Airtable pricing page with plan tiers", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://www.airtable.com/pricing" });

    await testdriver.wait(5000);
    await dismissCookieBanner(testdriver);

    // The pricing page lists plan tiers; the Business plan heading is stable.
    const plan = await testdriver.find(
      'A pricing plan tier heading such as "Team", "Business", or "Enterprise"',
      { timeout: 20000 },
    );
    expect(plan.found()).toBeTruthy();

    const result = await testdriver.assert(
      "The Airtable pricing page is displayed showing multiple plan tiers (such as Free/Team, Business, and Enterprise) with pricing information",
    );
    expect(result).toBeTruthy();
  });
});
