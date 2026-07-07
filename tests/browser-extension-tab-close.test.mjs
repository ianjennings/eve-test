import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// Reproduces issue #142.
//
// Steps:
//   1. Launch Chrome with a browser extension that listens to tab events
//      installed & enabled (uBlock Origin Lite — a Manifest V3 ad blocker whose
//      background service worker registers chrome.tabs event listeners).
//   2. Open several tabs in the window.
//   3. Close a tab (Ctrl+W).
//   4. Repeat closing tabs.
//
// While the extension's chrome.tabs event router is active, this exercises the
// open/close tab lifecycle repeatedly to surface any crash or instability.
describe("Browser Extension + Tab Close", () => {
  it("closes tabs repeatedly with a tab-event-listening extension installed", async (context) => {
    const testdriver = TestDriver(context);

    // 1. Launch Chrome with uBlock Origin Lite installed & enabled.
    await testdriver.provision.chromeExtension({
      extensionId: "ddkjiahejlhfcafbddmgiahcphecmpfh",
    });
    // Give Chrome + the extension's service worker time to fully initialize.
    await testdriver.wait(10000);

    // Confirm Chrome launched with the extension by checking the extensions page.
    await testdriver.pressKeys(["ctrl", "l"]);
    await testdriver.type("chrome://extensions\n");
    await testdriver.wait(3000);
    const extensionEnabled = await testdriver.assert(
      "the chrome://extensions page shows uBlock Origin Lite installed with its toggle enabled",
    );
    expect(extensionEnabled).toBeTruthy();

    // 2. Open several tabs, each navigating to a real page so the extension's
    //    tab-event listeners fire on creation and navigation.
    const urls = [
      "https://example.com\n",
      "https://example.org\n",
      "https://www.wikipedia.org\n",
      "https://www.bing.com\n",
    ];
    for (const url of urls) {
      await testdriver.pressKeys(["ctrl", "t"]);
      await testdriver.wait(1000);
      await testdriver.type(url);
      await testdriver.wait(2500);
    }

    const manyTabs = await testdriver.assert(
      "Chrome has multiple tabs open in the tab strip",
    );
    expect(manyTabs).toBeTruthy();

    // 3 & 4. Close tabs repeatedly with Ctrl+W. Each close fires the extension's
    //        chrome.tabs.onRemoved listener.
    for (let i = 0; i < 4; i++) {
      await testdriver.pressKeys(["ctrl", "w"]);
      await testdriver.wait(1500);
    }

    // Chrome should remain responsive after repeatedly closing tabs — no crash,
    // no "Aw, Snap" error page — proving the extension's tab-event router held up.
    const stillAlive = await testdriver.assert(
      "Chrome is still open and responsive with at least one tab; there is no crash or 'Aw, Snap' error page",
    );
    expect(stillAlive).toBeTruthy();
  });
});
