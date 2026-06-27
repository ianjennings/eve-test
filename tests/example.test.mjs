import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("example.com", () => {
  it("shows the 'Example Domain' heading", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome and navigate to the page under test.
    await testdriver.provision.chrome({
      url: "https://example.com",
    });

    // Wait for the page to finish loading.
    await testdriver.find("the 'Example Domain' heading text", {
      timeout: 30000,
    });

    // Verify the heading reads "Example Domain".
    const assertResult = await testdriver.assert(
      "the page heading reads 'Example Domain'",
    );
    expect(assertResult).toBeTruthy();
  });
});
