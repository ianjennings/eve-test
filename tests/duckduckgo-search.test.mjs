import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("DuckDuckGo Search", () => {
  it("searches for cars on DuckDuckGo", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome and navigate to DuckDuckGo
    await testdriver.provision.chrome({ url: "https://duckduckgo.com" });

    // Wait for the search page to render
    const searchBox = await testdriver.find(
      "DuckDuckGo search input text box in the center of the page",
      { timeout: 60000 }
    );
    await searchBox.click();

    // Type the search query and submit
    await testdriver.type("cars");
    await testdriver.pressKeys(["enter"]);

    // Wait for the results page to load
    await testdriver.wait(3000);

    // Verify search results for "cars" are displayed
    const result = await testdriver.assert(
      "the page shows DuckDuckGo search results for the query 'cars'"
    );
    expect(result).toBeTruthy();
  });
});
