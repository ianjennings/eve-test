import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// Sample TestDriver tests for the Airtable Developer (Extensions/Apps) docs —
// the public product this repo's onboarding "findings" document is built
// around. These target the production site and require no credentials.
describe("Airtable Developer Docs", () => {
  it("loads the Getting Started guide", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({
      url: "https://www.airtable.com/developers/apps/guides/getting-started",
    });

    // Dismiss the cookie banner if present so it doesn't overlap content.
    const agree = await testdriver.find(
      'The "Agree" button in the cookie preferences banner',
      { timeout: 15000 },
    );
    if (agree.found()) {
      await agree.click();
    }

    const loaded = await testdriver.assert(
      'The Airtable developer docs Getting Started guide is loaded, showing the "Getting started" heading and a "Prerequisites" section',
    );
    expect(loaded).toBeTruthy();
  });

  it("navigates the sidebar to the Hello world tutorial", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({
      url: "https://www.airtable.com/developers/apps/guides/getting-started",
    });

    const agree = await testdriver.find(
      'The "Agree" button in the cookie preferences banner',
      { timeout: 15000 },
    );
    if (agree.found()) {
      await agree.click();
    }

    await testdriver
      .find('The "Hello world tutorial" link in the left sidebar navigation')
      .click();
    await testdriver.wait(2000);

    const onTutorial = await testdriver.assert(
      'The Hello world tutorial page is shown, with a heading about building your first "Hello, world" extension',
    );
    expect(onTutorial).toBeTruthy();
  });

  it("returns results from the API reference search", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({
      url: "https://www.airtable.com/developers/apps/guides/getting-started",
    });

    const agree = await testdriver.find(
      'The "Agree" button in the cookie preferences banner',
      { timeout: 15000 },
    );
    if (agree.found()) {
      await agree.click();
    }

    await testdriver
      .find('The "Search API reference..." search input in the top navigation bar')
      .click();
    await testdriver.type("Table");
    await testdriver.wait(2000);

    const results = await testdriver.assert(
      "A dropdown of API reference search results is visible below the search box",
    );
    expect(results).toBeTruthy();
  });
});
