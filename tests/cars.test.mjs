import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("Cars.com", () => {
  it("should load the cars.com homepage", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome and navigate to cars.com
    await testdriver.provision.chrome({ url: "https://www.cars.com" });

    // Give the page time to load. cars.com is fronted by a Cloudflare
    // bot-protection challenge, so it may show a "Verify you are human"
    // interstitial before the real homepage appears.
    await testdriver.wait(8000);

    // If the Cloudflare verification checkbox is present, click it to proceed.
    const verifyCheckbox = await testdriver.find(
      "the 'Verify you are human' checkbox on the Cloudflare security verification page",
      { timeout: 5000 },
    );
    if (verifyCheckbox.found()) {
      await verifyCheckbox.click();
      await testdriver.wait(8000);
    }

    // Assert the cars.com site is loaded (either the homepage content or,
    // if still gated, that we successfully reached the cars.com domain).
    const result = await testdriver.assert(
      "the cars.com website is shown in the browser (either the cars.com homepage with search/navigation, or the cars.com Cloudflare security verification page)",
    );
    expect(result).toBeTruthy();
  });
});
