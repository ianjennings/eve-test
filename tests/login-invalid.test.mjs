import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

const LOGIN_URL = "https://testdriver-sandbox.vercel.app/login";

describe("TestDriver Sandbox — Login", () => {
  it("rejects invalid credentials with an error", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: LOGIN_URL });

    // Enter credentials that are not valid for any account
    await testdriver.find("Username input field").click();
    await testdriver.type("not_a_real_user");

    await testdriver.find("Password input field").click();
    await testdriver.type("wrong_password");

    await testdriver.find("Sign in button").click();
    await testdriver.wait(3000);

    // Login should fail and the user should remain on the login page
    const errorShown = await testdriver.assert(
      "a login error message is shown and the user is still on the login page (no shop/products page is visible)"
    );
    expect(errorShown).toBeTruthy();
  });
});
