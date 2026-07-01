import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("TestDriver.ai — Add to GitHub login flow", () => {
  it("visits testdriver.ai, clicks Add to GitHub, and attempts a GitHub login", async (context) => {
    const testdriver = TestDriver(context);

    // Launch Chrome on the TestDriver.ai marketing site
    await testdriver.provision.chrome({
      url: "https://testdriver.ai",
    });

    // Wait for the landing page to settle
    await testdriver.wait(3000);

    // Click the green "Add to GitHub" call-to-action below the intro text
    const addToGithub = await testdriver.find(
      'the green "Add to GitHub" button below the intro text',
      { timeout: 30000 }
    );
    await addToGithub.click();

    // The click should send us into GitHub's authentication flow
    await testdriver.wait(4000);

    // Confirm we've landed on GitHub's sign-in page
    // (github.com/login — "Sign in to GitHub to continue to @testdriverai")
    const onGithubLogin = await testdriver.assert(
      "the page is a GitHub sign in / login page asking for a username or email address and a password"
    );
    expect(onGithubLogin).toBeTruthy();

    // Enter the (intentionally invalid) test credentials
    const usernameField = await testdriver.find(
      "the 'Username or email address' input field on the GitHub sign in form",
      { timeout: 30000 }
    );
    await usernameField.click();
    await testdriver.type("test@test.com");

    const passwordField = await testdriver.find(
      "the 'Password' input field on the GitHub sign in form"
    );
    await passwordField.click();
    await testdriver.type("1234");

    // Submit the sign in form
    const signInButton = await testdriver.find(
      "the green 'Sign in' submit button on the GitHub login form"
    );
    await signInButton.click();

    // Wait for GitHub to process and reject the credentials
    await testdriver.wait(4000);

    // The login is expected to fail — verify GitHub did not log us in.
    const loginFailed = await testdriver.assert(
      "the login was NOT successful — GitHub shows an 'Incorrect username or password' sign in error, or we are still on the GitHub sign in form"
    );
    expect(loginFailed).toBeTruthy();
  });
});
