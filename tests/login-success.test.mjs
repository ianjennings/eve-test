import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

const LOGIN_URL = "https://testdriver-sandbox.vercel.app/login";

describe("TestDriver Sandbox — Login", () => {
  it("logs in successfully with standard_user", async (context) => {
    const testdriver = TestDriver(context);

    await testdriver.provision.chrome({ url: LOGIN_URL });

    // Fill in the username
    await testdriver.find("Username input field").click();
    await testdriver.type("standard_user");

    // Fill in the password
    await testdriver.find("Password input field").click();
    await testdriver.type("secret_password");

    // Submit the login form
    await testdriver.find("Sign in button").click();
    await testdriver.wait(3000);

    // Verify we reached the logged-in shop/products page
    const loggedIn = await testdriver.assert(
      "the login succeeded and a shop/products page with merchandise items is visible (the login form is no longer shown)"
    );
    expect(loggedIn).toBeTruthy();
  });
});
