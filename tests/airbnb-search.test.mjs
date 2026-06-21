import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("Airbnb Search", () => {
  it("should search for a place in Austin, TX", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome on the Airbnb homepage
    await testdriver.provision.chrome({ url: "https://www.airbnb.com" });

    // Dismiss the "all fees included" info modal if present
    const gotIt = await testdriver.find('the "Got it" button in the center modal popup');
    if (gotIt.found()) {
      await gotIt.click();
      await testdriver.wait(1000);
    }

    // Open the "Where" search destinations field
    const whereField = await testdriver.find(
      'the "Where" search destinations field in the top search bar'
    );
    await whereField.click();
    await testdriver.wait(1000);

    // Type the destination
    await testdriver.type("Austin, TX");
    await testdriver.wait(2000);

    // Select the Austin suggestion from the dropdown
    const austinSuggestion = await testdriver.find(
      "the Austin, Texas option in the location suggestions dropdown",
      { timeout: 15000 }
    );
    await austinSuggestion.click();
    await testdriver.wait(1000);

    // Submit the search
    const searchButton = await testdriver.find(
      "the red search button in the search bar"
    );
    await searchButton.click();

    // Wait for search results to load
    await testdriver.wait(5000);

    // Verify the search results page shows Austin listings
    const result = await testdriver.assert(
      "the search results page is showing places to stay in Austin, Texas"
    );
    expect(result).toBeTruthy();
  });
});
