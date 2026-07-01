import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("TestDriver → Add to GitHub → GitHub login flow", () => {
  it("visits testdriver.ai, clicks Add to GitHub, and attempts a GitHub login", async (context) => {
    const testdriver = TestDriver(context);

    // 1. Visit testdriver.ai
    await testdriver.provision.chrome({
      url: "https://testdriver.ai",
    });

    // Confirm the landing page loaded
    const landing = await testdriver.assert(
      "the TestDriver.ai landing page is visible with an 'Add to GitHub' button",
    );
    expect(landing).toBeTruthy();

    // 2. Click "Add to GitHub" — this kicks off the GitHub App install / OAuth flow
    const addToGithub = await testdriver.find("the 'Add to GitHub' button");
    await addToGithub.click();

    // The click opens GitHub (either a sign-in page or the app authorization page).
    // Give the navigation time to complete.
    await testdriver.wait(5000);

    // 3. We should have landed on a GitHub page that requires signing in.
    const onGithub = await testdriver.assert(
      "the page is a GitHub page (github.com) showing a sign in form or a prompt to sign in to GitHub",
    );
    expect(onGithub).toBeTruthy();

    // Fill in the GitHub username/email field
    const emailField = await testdriver.find(
      "the GitHub 'Username or email address' input field",
      { timeout: 30000 },
    );
    await emailField.click();
    await testdriver.type("test@test.com");

    // Fill in the password field
    const passwordField = await testdriver.find(
      "the GitHub 'Password' input field",
    );
    await passwordField.click();
    await testdriver.type("1234", { secret: true });

    // Submit the sign in form
    const signInButton = await testdriver.find("the green 'Sign in' button");
    await signInButton.click();

    // Wait for GitHub to process and reject the (invalid) credentials
    await testdriver.wait(5000);

    // 4. The login is expected to FAIL. Assert we are still on the GitHub
    //    sign-in screen and/or an incorrect-credentials error is shown, and
    //    that we did NOT reach an authenticated GitHub session.
    const loginFailed = await testdriver.assert(
      "the login did not succeed: we are still on a GitHub sign in page, " +
        "typically showing an 'Incorrect username or password' error, and " +
        "the user is not signed in to a GitHub dashboard",
    );
    expect(loginFailed).toBeTruthy();
  });
});
