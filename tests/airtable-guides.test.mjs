import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// Short sample smoke tests targeting the production Airtable Developer Guides
// site — the public app this repository documents. No credentials are required;
// the guides are publicly accessible.
describe("Airtable Developer Guides (production)", () => {
  it("loads the Getting Started guide", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({
      url: "https://www.airtable.com/developers/apps/guides/getting-started",
    });

    const assertResult = await testdriver.assert(
      'The Airtable developer guides "Getting started" page is displayed with guide content',
    );
    expect(assertResult).toBeTruthy();
  });

  it("navigates from the sidebar to the Hello World tutorial", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({
      url: "https://www.airtable.com/developers/apps/guides/getting-started",
    });

    const helloWorld = await testdriver.find(
      "Hello world tutorial link in the guides navigation sidebar",
    );
    await helloWorld.click();
    await testdriver.wait(2000);

    const assertResult = await testdriver.assert(
      'The "Hello world tutorial" guide page is now displayed',
    );
    expect(assertResult).toBeTruthy();
  });
});
