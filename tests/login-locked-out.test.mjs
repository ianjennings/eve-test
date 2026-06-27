import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

const LOGIN_URL = "https://testdriver-sandbox.vercel.app/login";

describe("TestDriver Sandbox — Login", () => {
  it("blocks the locked_out_user and shows an error", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: LOGIN_URL });

    // Use the documented locked-out account
    await testdriver.find("Username input field").click();
    await testdriver.type("locked_out_user");

    await testdriver.find("Password input field").click();
    await testdriver.type("secret_password");

    await testdriver.find("Sign in button").click();
    await testdriver.wait(3000);

    // The locked-out user must NOT reach the shop, and an error should appear
    const errorShown = await testdriver.assert(
      "an error or 'locked out' message is shown and the user is still on the login page (no shop/products page is visible)"
    );
    expect(errorShown).toBeTruthy();
  });
});
