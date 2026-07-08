import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

describe("VS Code Pets Extension", () => {
  it("spawns an animated pet in the VS Code panel", async (context) => {
    const testdriver = TestDriver(context);

    // Launch VS Code with the vscode-pets extension pre-installed
    await testdriver.provision.vscode({ extensions: ["tonybaloney.vscode-pets"] });
    await testdriver.wait(3000);

    // Dismiss the "Sign in to use GitHub Copilot" welcome modal
    const skipSignIn = await testdriver.find(
      "Continue without Signing In button/link at the bottom of the welcome dialog",
      { timeout: 30000 }
    );
    await skipSignIn.click();

    // Dismiss the "Make It Yours" theme-picker walkthrough modal
    await testdriver.wait(1500);
    await testdriver.pressKeys(["escape"]);
    await testdriver.wait(1500);

    // Open the Command Palette and run the vscode-pets command
    await testdriver.pressKeys(["ctrl", "shift", "p"]);
    await testdriver.wait(1000);
    await testdriver.type("Pets: Start pet coding session");
    await testdriver.wait(1000);
    await testdriver.pressKeys(["enter"]);

    // Give the pet webview time to load and start animating
    await testdriver.wait(5000);

    // Verify the pet coding panel with an animated pet is now visible
    const result = await testdriver.assert(
      "a Pet Coding panel is open showing an animated pet (such as a cat or dog) in VS Code"
    );
    expect(result).toBeTruthy();
  });
});
