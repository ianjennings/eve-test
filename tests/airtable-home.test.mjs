import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// Smoke tests for the Airtable production website (the product this repo's
// onboarding findings and "Simple chart" block example are about).
// These target public pages only — no credentials required.
describe("Airtable homepage", () => {
  it("loads the homepage with nav and auth buttons", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://www.airtable.com" });

    const homeLoaded = await testdriver.assert(
      'the Airtable homepage is loaded with the Airtable logo, a top navigation bar, and a "Log in" button visible',
    );
    expect(homeLoaded).toBeTruthy();
  });

  it("navigates to the login page when Log in is clicked", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://www.airtable.com" });

    await testdriver.find('the "Log in" button in the top right of the header').click();
    await testdriver.wait(3000);

    const onLogin = await testdriver.assert(
      "the browser navigated to the Airtable login page (the URL contains airtable.com/login)",
    );
    expect(onLogin).toBeTruthy();
  });
});
