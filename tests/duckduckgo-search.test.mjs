import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("DuckDuckGo Search", () => {
  it("searches for cars on DuckDuckGo", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: "https://duckduckgo.com" });

    await testdriver
      .find("the main search input box in the center of the page")
      .click();
    await testdriver.type("cars");
    await testdriver.pressKeys(["enter"]);

    await testdriver.wait(3000);

    const result = await testdriver.assert(
      "the search results page for 'cars' is displayed",
    );
    expect(result).toBeTruthy();
  });
});
