import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("DuckDuckGo search", () => {
  it("searches for cars and shows results", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome on the DuckDuckGo homepage
    await testdriver.provision.chrome({ url: "https://duckduckgo.com" });

    // Focus the search box and enter the query
    await testdriver
      .find('the search input box in the center of the page')
      .click();
    await testdriver.type("cars");

    // Submit the search
    await testdriver.pressKeys(["enter"]);
    await testdriver.wait(3000);

    // Verify the results page loaded for the query "cars"
    const result = await testdriver.assert(
      'the page shows DuckDuckGo search results for the query "cars"'
    );
    expect(result).toBeTruthy();
  });
});
