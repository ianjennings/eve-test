import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("DuckDuckGo Search", () => {
  it("should search for cars on DuckDuckGo", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome on the DuckDuckGo homepage
    await testdriver.provision.chrome({ url: "https://duckduckgo.com" });

    // Wait for the page to fully load
    await testdriver.wait(6000);

    // Find and click the search input box
    await testdriver
      .find("DuckDuckGo search input box in the center of the page")
      .click();

    // Type the search query
    await testdriver.type("cars");

    // Submit the search
    await testdriver.pressKeys(["enter"]);

    // Wait for the results page to load
    await testdriver.wait(4000);

    // Verify the search results for "cars" are displayed
    const assertResult = await testdriver.assert(
      'the DuckDuckGo search results page is showing results for "cars"'
    );
    expect(assertResult).toBeTruthy();
  });
});
