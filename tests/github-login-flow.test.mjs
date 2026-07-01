import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("TestDriver → Add to GitHub → GitHub login flow", () => {
  it("walks the add-to-github flow and attempts a GitHub login", async (context) => {
    const testdriver = TestDriver(context);

    // 1. Visit the TestDriver marketing site.
    await testdriver.provision.chrome({
      url: "https://testdriver.ai",
    });

    // Give the landing page a moment to fully render.
    await testdriver.wait(3000);

    // Confirm we're on the TestDriver landing page before we start.
    const landed = await testdriver.assert(
      "the TestDriver landing page is visible with the headline about UI testing for GitHub repositories",
    );
    expect(landed).toBeTruthy();

    // 2. Click the "Add to GitHub" call-to-action.
    const addToGithub = await testdriver.find('the "Add to GitHub" button');
    await addToGithub.click();

    // The button links out to GitHub (via go.testdriver.ai/github), which needs
    // time to redirect through the OAuth / app-install flow to a GitHub login page.
    await testdriver.wait(6000);

    // 3. Confirm we've landed on GitHub's sign-in page.
    const onGithubLogin = await testdriver.assert(
      "a GitHub sign in page is visible with a username/email field and a password field",
    );
    expect(onGithubLogin).toBeTruthy();

    // 4. Enter the (intentionally invalid) email.
    const emailField = await testdriver.find(
      "the username or email address input field on the GitHub sign in form",
    );
    await emailField.click();
    await testdriver.type("test@test.com");

    // 5. Enter the (intentionally invalid) password.
    const passwordField = await testdriver.find(
      "the password input field on the GitHub sign in form",
    );
    await passwordField.click();
    await testdriver.type("1234", { secret: true });

    // 6. Submit the sign in form.
    const signInButton = await testdriver.find(
      'the green "Sign in" submit button on the GitHub sign in form',
    );
    await signInButton.click();

    // Wait for GitHub to process the (expected-to-fail) login.
    await testdriver.wait(5000);

    // 7. Assert the login failed as expected — GitHub should reject these
    //    credentials and keep us on the sign in page with an error.
    const loginRejected = await testdriver.assert(
      "the GitHub login was rejected — an error message about incorrect credentials is shown, or we are still on the GitHub sign in page and not signed in",
    );
    expect(loginRejected).toBeTruthy();
  });
});
