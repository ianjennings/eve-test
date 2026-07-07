import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("Command Bar", () => {
  it("opens the command bar, types a query, then quickly dismisses and re-opens it while suggestions resolve", async (context) => {
    const testdriver = TestDriver(context);

    // 1. Launch Chrome and open a normal browsing window.
    await testdriver.provision.chrome({ url: "https://www.google.com" });
    await testdriver.wait(2000);

    // 2. Open a new tab (Ctrl+T on Linux; the equivalent of Cmd+T) to land on
    //    the New Tab Page.
    await testdriver.pressKeys(["ctrl", "t"]);
    await testdriver.wait(2000);

    const newTabVisible = await testdriver.assert(
      "the Chrome New Tab Page is showing (Google logo and a 'Search Google or type a URL' box)",
    );
    expect(newTabVisible).toBeTruthy();

    // 3. Press Ctrl+L (the command-bar shortcut; Cmd+L on macOS) to open the
    //    command bar / omnibox on the New Tab content pane.
    await testdriver.pressKeys(["ctrl", "l"]);
    await testdriver.wait(500);

    // 4. Type a query so suggestions are computed.
    await testdriver.type("weather");
    await testdriver.wait(1500);

    // Confirm suggestions are computed from the first query.
    const suggestionsVisible = await testdriver.assert(
      "the command bar contains the text 'weather' and a dropdown of search suggestions is showing below it",
    );
    expect(suggestionsVisible).toBeTruthy();

    // 5. Quickly dismiss and re-open the command bar with Ctrl+L a second time
    //    while suggestions from the first query are still resolving. Escape
    //    dismisses the command bar; immediately re-opening with Ctrl+L (no wait)
    //    races the still-resolving suggestions from the first query.
    await testdriver.pressKeys(["escape"]);
    await testdriver.pressKeys(["ctrl", "l"]);
    await testdriver.wait(1500);

    // The command bar should re-open cleanly and remain usable after the rapid
    // dismiss/re-open (no crash, no stuck/stale suggestion state).
    const commandBarReopened = await testdriver.assert(
      "the command bar / address bar is focused and usable again after being dismissed and re-opened, and the browser has not crashed",
    );
    expect(commandBarReopened).toBeTruthy();
  });
});
