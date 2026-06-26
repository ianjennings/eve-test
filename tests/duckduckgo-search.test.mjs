import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("DuckDuckGo Search", () => {
  it("searches for cars", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({
      url: "https://duckduckgo.com",
    });

    // Click the search box and search for "cars"
    await testdriver
      .find("the search input box in the center of the DuckDuckGo homepage")
      .click();
    await testdriver.type("cars");
    await testdriver.pressKeys(["enter"]);

    // Wait for the results page to load
    await testdriver.find("search results list for cars", { timeout: 30000 });

    // Verify the search results are shown
    const result = await testdriver.assert(
      "search results for 'cars' are displayed on the page"
    );
    expect(result).toBeTruthy();
  });
});
