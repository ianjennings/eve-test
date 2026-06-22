import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("Cars.com", () => {
  it("loads the cars.com homepage", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome and navigate directly to cars.com
    await testdriver.provision.chrome({ url: "https://www.cars.com" });

    // Give the heavy homepage time to fully render
    await testdriver.wait(10000);

    // Verify the cars.com homepage actually loaded
    const result = await testdriver.assert(
      "the cars.com website is loaded in the browser"
    );
    expect(result).toBeTruthy();
  });
});
