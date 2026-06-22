import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("Cars.com", () => {
  it("loads the cars.com homepage", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome on the cars.com homepage
    await testdriver.provision.chrome({ url: "https://www.cars.com" });

    // Wait for the page to finish loading
    await testdriver.wait(10000);

    // Assert the homepage loaded with its logo and search experience
    const assertResult = await testdriver.assert(
      "the cars.com homepage is loaded with the cars.com logo and a vehicle search area visible"
    );
    expect(assertResult).toBeTruthy();
  });
});
