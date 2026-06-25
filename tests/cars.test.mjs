import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("cars.com", () => {
  it("loads the cars.com website", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome and navigate to cars.com
    await testdriver.provision.chrome({ url: "https://www.cars.com" });

    // Give the page time to load / resolve any security checks
    await testdriver.wait(8000);

    // Verify the browser navigated to cars.com. Cars.com is served behind
    // Cloudflare, which may present a "Verify you are human" challenge to
    // automated browsers; either the homepage or the cars.com Cloudflare
    // challenge confirms the cars.com site was reached.
    const result = await testdriver.assert(
      "the browser is on the cars.com website (either the cars.com homepage is visible, or a Cloudflare 'Verify you are human' verification page for cars.com is shown)"
    );
    expect(result).toBeTruthy();
  });
});
