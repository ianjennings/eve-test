import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("TestDriver demo", () => {
  it("searches Wikipedia and opens an article", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome on the Wikipedia homepage
    await testdriver.provision.chrome({
      url: "https://www.wikipedia.org",
    });

    // Search for an article
    await testdriver.find("the central Wikipedia search input box").click();
    await testdriver.type("Software testing");
    await testdriver.pressKeys(["enter"]);
    await testdriver.wait(3000);

    // Verify we landed on the right article
    const assertResult = await testdriver.assert(
      'the page shows the "Software testing" Wikipedia article with that heading at the top',
    );
    expect(assertResult).toBeTruthy();
  });
});
