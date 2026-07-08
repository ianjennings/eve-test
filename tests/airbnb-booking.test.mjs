import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("Airbnb Booking", () => {
  it("searches Airbnb for a stay in Austin, TX for 2 guests next week and attempts to book", async (context) => {
    const testdriver = TestDriver(context);

    // Open Airbnb pre-filtered to Austin, TX for next week (check-in/check-out) with 2 adults.
    // Using URL search params is far more reliable than driving Airbnb's bot-protected UI.
    await testdriver.provision.chrome({
      url: "https://www.airbnb.com/s/Austin--TX/homes?checkin=2026-07-15&checkout=2026-07-17&adults=2",
    });

    // Give the search results time to load.
    await testdriver.wait(12000);

    // Dismiss the "one price for your trip" info dialog if it appears.
    const gotIt = await testdriver.find("'Got it' button in a dialog", {
      timeout: 15000,
    });
    if (gotIt.found()) {
      await gotIt.click();
      await testdriver.wait(2000);
    }

    // Confirm we are looking at Austin, TX results.
    const resultsVisible = await testdriver.assert(
      "the page shows Airbnb stay listings for Austin, TX with prices",
    );
    expect(resultsVisible).toBeTruthy();

    // Open the first listing (opens in a new tab).
    const firstListing = await testdriver.find(
      "the first Airbnb listing card in the results grid",
      { timeout: 20000 },
    );
    await firstListing.click();
    await testdriver.wait(8000);

    // Focus the newly opened listing tab/window.
    await testdriver.focusApplication("Google Chrome");
    await testdriver.wait(2000);

    // Confirm the listing detail page loaded with a booking/reserve panel.
    const onListing = await testdriver.assert(
      "a single Airbnb listing detail page is shown with a reserve or booking price panel",
    );
    expect(onListing).toBeTruthy();

    // The Reserve button lives in the booking panel, which may be below the fold.
    // Scroll down to bring the booking panel into view.
    await testdriver.pressKeys(["escape"]);
    await testdriver.scroll("down");
    await testdriver.wait(2000);

    // Attempt to book by clicking the Reserve button.
    const reserve = await testdriver.find(
      "the 'Reserve' button in the booking price panel",
      { timeout: 20000 },
    );
    await reserve.click();
    await testdriver.wait(6000);

    // Confirm the booking flow advanced (checkout/confirm-and-pay, or a login prompt
    // which Airbnb requires before completing a booking).
    const bookingStarted = await testdriver.assert(
      "the booking flow has started — either a 'Confirm and pay' / request-to-book checkout page, or a prompt to log in to continue the reservation",
    );
    expect(bookingStarted).toBeTruthy();
  });
});
