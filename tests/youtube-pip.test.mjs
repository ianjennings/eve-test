import { describe, expect, it } from "vitest";
import { TestDriver } from "testdriverai/vitest/hooks";

// Reproduces the "Dia Test" flow (issue #139):
//   1. Launch Chrome and open a media site with metadata (YouTube) and play a
//      video, so Now Playing / media-key info is published.
//   2. Send Chrome to the background (show desktop), then bring it back to the
//      foreground while the video is still active.
//   3. Trigger Picture-in-Picture on the video.
//
// NOTES on running in the headless Linux sandbox:
//   * YouTube video playback needs software rendering to stay stable, so we
//     relaunch Chrome ourselves with GPU disabled and autoplay enabled.
//   * We close the provisioned about:blank window first so there is a single
//     Chrome window, then drive backgrounding/foregrounding via the window
//     manager (xfwm4 + xdotool) — there is no reliable "show desktop" hotkey.
describe("YouTube Picture-in-Picture flow", () => {
  it("plays a video, backgrounds/foregrounds Chrome, then triggers PiP", async (context) => {
    const testdriver = TestDriver(context);

    // Provision the sandbox, then close its Chrome so we control a single
    // browser instance launched with software-rendering flags below.
    await testdriver.provision.chrome({ url: "about:blank", maximized: true });
    await testdriver.wait(4000);
    await testdriver.exec("sh", "pkill -f chrome || true; sleep 2; echo cleared", 15000);

    // 1. Launch Chrome on a YouTube video page (media with metadata) and let it
    //    autoplay so Now Playing / media-key metadata is published.
    await testdriver.exec(
      "sh",
      "rm -rf /tmp/cprof; setsid google-chrome-stable " +
        "--user-data-dir=/tmp/cprof --no-first-run --no-default-browser-check " +
        "--disable-gpu --use-gl=swiftshader --disable-software-rasterizer " +
        "--disable-dev-shm-usage --autoplay-policy=no-user-gesture-required " +
        '--start-maximized "https://www.youtube.com/watch?v=aqz-KE-bpKQ" ' +
        ">/tmp/c2.log 2>&1 < /dev/null & disown; echo launched",
      15000,
    );
    await testdriver.wait(12000);

    const videoPlaying = await testdriver.assert(
      "a YouTube video (Big Buck Bunny) is loaded and playing in Chrome",
    );
    expect(videoPlaying).toBeTruthy();

    // 2a. Send Chrome to the background (video keeps playing) by minimizing all
    //     of its windows through the window manager.
    await testdriver.exec(
      "sh",
      'for w in $(DISPLAY=:0 xdotool search --name "Google Chrome"); do ' +
        "DISPLAY=:0 xdotool windowminimize $w; done; echo minimized",
      15000,
    );
    await testdriver.wait(3000);
    const backgrounded = await testdriver.assert(
      "Chrome is minimized / in the background and the desktop is visible",
    );
    expect(backgrounded).toBeTruthy();

    // 2b. Bring Chrome back to the foreground with the video still active.
    await testdriver.exec(
      "sh",
      'for w in $(DISPLAY=:0 xdotool search --name "Google Chrome"); do ' +
        "DISPLAY=:0 xdotool windowactivate $w; done; echo activated",
      15000,
    );
    await testdriver.wait(3000);
    const foregrounded = await testdriver.assert(
      "Chrome is back in the foreground with the YouTube video visible",
    );
    expect(foregrounded).toBeTruthy();

    // 3. Trigger Picture-in-Picture: right-click the video twice (the first
    //    right-click shows YouTube's own menu, the second shows Chrome's native
    //    menu) then choose "Picture in picture".
    await testdriver.find("the center of the YouTube video player").rightClick();
    await testdriver.wait(1000);
    await testdriver.find("the center of the YouTube video player").rightClick();
    await testdriver.wait(1000);
    await testdriver.find('the "Picture in picture" menu item').click();
    await testdriver.wait(3000);

    const pipActive = await testdriver.assert(
      "a Picture-in-Picture floating video window is now visible",
    );
    expect(pipActive).toBeTruthy();
  });
});
