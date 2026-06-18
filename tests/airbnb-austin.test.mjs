import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

/**
 * Searches Airbnb for a stay in Austin, TX for 2 guests next week.
 *
 * The test drives the real Airbnb homepage with computer-use (AI vision),
 * so it tolerates layout changes by describing elements in natural language
 * rather than relying on brittle CSS selectors.
 */
describe("Airbnb Search", () => {
  it("finds an Airbnb in Austin, TX for 2 guests next week", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome on the Airbnb homepage.
    await testdriver.provision.chrome({
      url: "https://www.airbnb.com/",
    });

    // Wait for the homepage (and its search bar) to be ready.
    const searchBar = await testdriver.find(
      'the "Where" destination search input in the main search bar',
      { timeout: 30000 },
    );
    await searchBar.click();

    // Type the destination.
    await testdriver.type("Austin, TX");
    await testdriver.wait(2000);

    // Pick the Austin suggestion from the autocomplete dropdown.
    const austinSuggestion = await testdriver.find(
      'the "Austin, Texas" option in the location suggestions dropdown',
      { timeout: 15000 },
    );
    await austinSuggestion.click();
    await testdriver.wait(2000);

    // The date picker should open automatically. Choose next week's dates.
    // Check-in: next Monday. Check-out: the following Monday.
    const checkIn = await testdriver.find(
      "the check-in date cell for next Monday in the calendar",
      { timeout: 15000 },
    );
    await checkIn.click();
    await testdriver.wait(1000);

    const checkOut = await testdriver.find(
      "the check-out date cell one week after the selected check-in date",
      { timeout: 15000 },
    );
    await checkOut.click();
    await testdriver.wait(1000);

    // Open the guests panel and set 2 guests.
    const guestsButton = await testdriver.find(
      'the "Who" / guests section of the search bar',
      { timeout: 15000 },
    );
    await guestsButton.click();
    await testdriver.wait(1000);

    // Increment adults to 2.
    const addAdult = await testdriver.find(
      'the plus / increase button for the "Adults" guest count',
      { timeout: 15000 },
    );
    await addAdult.click();
    await testdriver.wait(500);
    await addAdult.click();
    await testdriver.wait(500);

    // Submit the search.
    const searchButton = await testdriver.find(
      "the main Search button in the search bar",
      { timeout: 15000 },
    );
    await searchButton.click();

    // Wait for the results page to load.
    await testdriver.wait(5000);

    // Verify we landed on Austin search results with listings.
    const onResults = await testdriver.assert(
      "the page shows Airbnb search results for stays in Austin, Texas with listing cards visible",
    );
    expect(onResults).toBeTruthy();

    const guestsApplied = await testdriver.assert(
      "the search reflects 2 guests and dates roughly one week apart next week",
    );
    expect(guestsApplied).toBeTruthy();
  });
});
