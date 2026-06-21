import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("Airbnb search", () => {
  it("searches Airbnb for a place in Austin, TX", async (context) => {
    // TestDriver captures before/after screenshots for every command.
    const testdriver = TestDriver(context);

    // 1. Launch Chrome and open Airbnb.
    await testdriver.provision.chrome({ url: "https://www.airbnb.com" });

    // Give the homepage time to fully render (Airbnb is JS-heavy).
    await testdriver.wait(5000);

    // Dismiss a cookie/consent banner if one is present. Airbnb sometimes
    // shows an "OK" / "Accept" dialog that can block the search bar.
    const acceptCookies = await testdriver.find(
      "Accept or OK button on a cookie consent banner",
      { timeout: 8000 },
    );
    if (acceptCookies.found()) {
      await acceptCookies.click();
      await testdriver.wait(1000);
    }

    // 2. Open the destination search field.
    const searchBar = await testdriver.find(
      'the "Where" destination search input in the top search bar',
      { timeout: 20000 },
    );
    expect(searchBar.found()).toBeTruthy();
    await searchBar.click();
    await testdriver.wait(1500);

    // 3. Type the destination.
    await testdriver.type("Austin, TX");
    await testdriver.wait(2000);

    // 4. Select the Austin suggestion from the autocomplete dropdown.
    const suggestion = await testdriver.find(
      'the "Austin, Texas" option in the location suggestions dropdown',
      { timeout: 10000 },
    );
    if (suggestion.found()) {
      await suggestion.click();
      await testdriver.wait(1500);
    }

    // 5. Submit the search.
    const searchButton = await testdriver.find(
      "the red/pink Search button (magnifying glass) in the search bar",
      { timeout: 10000 },
    );
    expect(searchButton.found()).toBeTruthy();
    await searchButton.click();

    // 6. Wait for the results page to load.
    await testdriver.wait(6000);

    // 7. Verify the results are for Austin.
    const result = await testdriver.assert(
      "the page shows Airbnb stays/listings for Austin, Texas",
    );
    expect(result).toBeTruthy();
  });
});
