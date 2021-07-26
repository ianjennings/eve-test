# Airtable Findings & Recommendations

Author: [Ian Jennings](http://jnngs.com)

# About

This document was created while on-boarding with Airtable's getting started guide as part of the Developer Relations interview process.

The following findings and recommendations are listed in the order a user would encounter them while onboarding.

# Table of Contents

- [Airtable Findings & Recommendations](#airtable-findings---recommendations)
- [About](#about)
- [Findings and Recommendations](#findings-and-recommendations)
  - [Terminal `$`](#terminal----)
    - [Finding](#finding)
    - [Recommendations](#recommendations)
      - [Remove the `$` from CLI instructions](#remove-the-----from-cli-instructions)
      - [Disable text selection of `$`](#disable-text-selection-of----)
      - [Add the note about `$` to the page where commands first occur.](#add-the-note-about-----to-the-page-where-commands-first-occur)
  - [Add "Paid Account" to prerequisite](#add--paid-account--to-prerequisite)
    - [Finding](#finding-1)
    - [Recommendation](#recommendation)
  - ["Install an App" -> "Add an App"](#-install-an-app------add-an-app-)
    - [Finding](#finding-2)
    - [Recommendation](#recommendation-1)
  - ["Install an App" button does not exist](#-install-an-app--button-does-not-exist)
    - [Finding](#finding-3)
    - [Recommendation](#recommendation-2)
  - [Missing Quote in "Hello Apps"](#missing-quote-in--hello-apps-)
    - [Finding](#finding-4)
    - [Recommendation](#recommendation-3)
  - [Unable to install `@airtable/blocks-cli` on Ubuntu (via WSL)](#unable-to-install---airtable-blocks-cli--on-ubuntu--via-wsl-)
    - [Finding](#finding-5)
    - [Recommendations.](#recommendations)
      - [Add a note about installing via WSL and Ubuntu.](#add-a-note-about-installing-via-wsl-and-ubuntu)
    - [Do not overwrite the system clipboard](#do-not-overwrite-the-system-clipboard)
      - [Finding](#finding-6)
      - [Recommendation](#recommendation-4)
    - [Create a new page for "Files and Directory Structure" Appendix](#create-a-new-page-for--files-and-directory-structure--appendix)
      - [Finding](#finding-7)
      - [Recommendation](#recommendation-5)
  - [Todo list GIF appears too late](#todo-list-gif-appears-too-late)
    - [Finding](#finding-8)
    - [Recommendation](#recommendation-6)
  - [All code samples should include a "copy to clipboard button"](#all-code-samples-should-include-a--copy-to-clipboard-button-)
    - [Finding](#finding-9)
    - [Recommendation](#recommendation-7)
  - ["Install the Blocks CLI" appears every time an app is created](#-install-the-blocks-cli--appears-every-time-an-app-is-created)
    - [Finding](#finding-10)
    - [Recommendations](#recommendations-1)
      - [Add `npm install` to the documentation](#add--npm-install--to-the-documentation)
      - [Only show the command once](#only-show-the-command-once)
  - [Example Chart Block Chart.js is out of date](#example-chart-block-chartjs-is-out-of-date)
    - [Finding](#finding-11)
    - [Recommendations](#recommendations-2)
      - [Note the Chart.JS version in the PDF](#note-the-chartjs-version-in-the-pdf)
      - [Upgrade Chart.JS in the example repository](#upgrade-chartjs-in-the-example-repository)

# Findings and Recommendations

## Terminal `$`

![Screenshot of $ notice in Airtable documentation](images/terminal.png)

https://www.airtable.com/developers/apps/guides/remix-from-github

### Finding

A note about the documentation using `$` to indicate a CLI command is displayed on the first page.

This is a common identifier for terminal commands. We need to indicate that commands are to be run in terminal. However the `$` will not evaluate, so the user can not directly copy and paste the text from the site.

![Screenshot of $ failing to evaluate in CLI](images/terminal-exec.png)

In addition, this note on `$` in terminal commands is shown too early in the flow. It's shown on the "Getting Started Guide" landing page before any terminal commands appear.

### Recommendations

#### Remove the `$` from CLI instructions

The documentation explicitly states that commands should be run via the CLI:

> open your terminal and enter following command

Therefore the `$` is unnecessary and may be removed.

#### Disable text selection of `$`

The `$` may remain within terminal commands. Rather than instructing the user to manually remove the `$`, we can use CSS to prevent the uer from copying the symbol in the first place.

```css
* {
  -webkit-user-select: none;
}
```

#### Add the note about `$` to the page where commands first occur.

As the documentation is expected to be consumed in a linear path, we may make a note of the use of `$` on [the page in which those samples first occur](https://www.airtable.com/developers/apps/guides/remix-from-github).

## Add "Paid Account" to prerequisite

> "you can build apps in any base you already have, as long as it's in a Pro or Enterprise workspace."

https://www.airtable.com/developers/apps/guides/hello-world-tutorial

### Finding

The "Hello World Tutorial" page notes that you need a paid Airtable account to create a block.

The [Getting Started](https://www.airtable.com/developers/apps/guides/getting-started) page includes a list of pre-requisites, but does not include a note that a paid account is required.

The user may navigate to the next page believing they meet all requirements when they may not have a paid account.

It is also more likely that a user will follow a non-linear learning path as they become more familiar. They may never read this footnote and encounter errors later in their experience.

### Recommendation

Add a note that a paid account is required to the [getting started guide](https://www.airtable.com/developers/apps/guides/getting-started)

## "Install an App" -> "Add an App"

![Add an App Text](images/installadd.png)

https://www.airtable.com/developers/apps/guides/hello-world-tutorial#create-a-new-app

### Finding

The text reads "Install an App" while the animation and production application reads "Add an App."

Although small, all instructions should include exact text matches of target ui elements. This allows the user to use "Command+F" search within their browser and is important for user with disabilities.

### Recommendation

Change the instructional text to "Add an App".

## "Install an App" button does not exist

> Open the Apps dashboard by clicking the “Apps” button at the top-right of the screen. From there, click “Install an app”, and then “Build a custom app.

- https://www.airtable.com/developers/apps/guides/hello-world-tutorial#create-a-new-app
- https://www.airtable.com/developers/apps/guides/to-do-list-tutorial#part-1

### Finding

The message under "Create an App" instructs the user to "Install an App." However, this button does not exist within the tutorial animation or the production application

### Recommendation

Remove the instruction to "Install an App."

## Missing Quote in "Hello Apps"

> Now it's time to give our new app a name. We'll call it “Hello Apps.

https://www.airtable.com/developers/apps/guides/hello-world-tutorial#create-a-new-app

### Finding

This text is missing the closing `"`.

### Recommendation

Add a closing `"` so the text appears:

> Now it's time to give our new app a name. We'll call it “Hello Apps".

## Unable to install `@airtable/blocks-cli` on Ubuntu (via WSL)

### Finding

The following command fails while installing blocks-cli on [Ubuntu vis WSL 2](https://ubuntu.com/blog/ubuntu-on-wsl-2-is-generally-available).

```
npm install -g @airtable/blocks-cli
```

My current `node` and `npm` version.

```
ianjennings@Gibson:~/Development-Unix/airtable-interview$ node -v
v14.5.0
ianjennings@Gibson:~/Development-Unix/airtable-interview$ npm -v
6.14.5
```

Abbreviated terminal output:

```sh
ianjennings@Gibson:~/Development-Unix/airtable-interview$ npm install -g @airtable/blocks-cli
npm WARN deprecated resolve-url@0.2.1: https://github.com/lydell/resolve-url#deprecated
npm WARN deprecated urix@0.1.0: Please see https://github.com/lydell/urix#deprecated
npm WARN deprecated @hapi/joi@15.1.1: Switch to 'npm install joi'
npm WARN deprecated @hapi/address@2.1.4: Moved to 'npm install @sideway/address'
npm WARN deprecated @hapi/bourne@1.3.2: This version has been deprecated and is no longer supported or maintained
npm WARN deprecated @hapi/topo@3.1.6: This version has been deprecated and is no longer supported or maintained
npm WARN deprecated @hapi/hoek@8.5.1: This version has been deprecated and is no longer supported or maintained
npm WARN deprecated har-validator@5.1.5: this library is no longer supported
npm WARN deprecated uuid@3.0.1: Please upgrade  to version 7 or higher.  Older versions may use Math.random() in certain circumstances, which is known to be problematic.  See https://v8.dev/blog/math-random for details.
npm WARN deprecated chokidar@2.1.8: Chokidar 2 will break on node v14+. Upgrade to chokidar 3 with 15x less dependencies.
npm WARN deprecated fsevents@1.2.13: fsevents 1 will break on node v14+ and could be using insecure binaries. Upgrade to fsevents 2.
npm WARN tar ENOENT: no such file or directory, open '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/rxjs-56a80582/add/operator/retry.d.ts'
npm WARN tar ENOENT: no such file or directory, open '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/rxjs-56a80582/internal/operators/retry.d.ts'
npm WARN tar ENOENT: no such file or directory, open '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/rxjs-56a80582/operator/retry.d.ts'
npm WARN tar ENOENT: no such file or directory, open '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/rxjs-56a80582/operators/retry.d.ts'
npm WARN tar ENOENT: no such file or directory, open '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/rxjs-56a80582/src/add/operator/retry.ts'
// ...
npm WARN optional SKIPPING OPTIONAL DEPENDENCY: fsevents@~2.3.2 (node_modules/@airtable/blocks-cli/node_modules/chokidar/node_modules/fsevents):
npm WARN notsup SKIPPING OPTIONAL DEPENDENCY: Unsupported platform for fsevents@2.3.2: wanted {"os":"darwin","arch":"any"} (current: {"os":"linux","arch":"x64"})
npm WARN optional SKIPPING OPTIONAL DEPENDENCY: fsevents@^1.2.7 (node_modules/@airtable/blocks-cli/node_modules/watchify/node_modules/chokidar/node_modules/fsevents):
npm WARN notsup SKIPPING OPTIONAL DEPENDENCY: Unsupported platform for fsevents@1.2.13: wanted {"os":"darwin","arch":"any"} (current: {"os":"linux","arch":"x64"})

npm ERR! code EACCES
npm ERR! syscall rename
npm ERR! path /home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/@airtable/blocks-cli-06dad899/node_modules/airtable-blocks-backend-wrapper
npm ERR! dest /home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/airtable-blocks-backend-wrapper-aa53293d
npm ERR! errno -13
npm ERR! Error: EACCES: permission denied, rename '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/@airtable/blocks-cli-06dad899/node_modules/airtable-blocks-backend-wrapper' -> '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/airtable-blocks-backend-wrapper-aa53293d'
npm ERR!  [OperationalError: EACCES: permission denied, rename '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/@airtable/blocks-cli-06dad899/node_modules/airtable-blocks-backend-wrapper' -> '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/airtable-blocks-backend-wrapper-aa53293d'] {
npm ERR!   cause: [Error: EACCES: permission denied, rename '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/@airtable/blocks-cli-06dad899/node_modules/airtable-blocks-backend-wrapper' -> '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/airtable-blocks-backend-wrapper-aa53293d'] {
npm ERR!     errno: -13,
npm ERR!     code: 'EACCES',
npm ERR!     syscall: 'rename',
npm ERR!     path: '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/@airtable/blocks-cli-06dad899/node_modules/airtable-blocks-backend-wrapper',
npm ERR!     dest: '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/airtable-blocks-backend-wrapper-aa53293d'
npm ERR!   },
npm ERR!   errno: -13,
npm ERR!   code: 'EACCES',
npm ERR!   syscall: 'rename',
npm ERR!   path: '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/@airtable/blocks-cli-06dad899/node_modules/airtable-blocks-backend-wrapper',
npm ERR!   dest: '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/airtable-blocks-backend-wrapper-aa53293d'
npm ERR! }
npm ERR!
npm ERR! The operation was rejected by your operating system.
npm ERR! It is likely you do not have the permissions to access this file as the current user
npm ERR!
npm ERR! If you believe this might be a permissions issue, please double-check the
npm ERR! permissions of the file and its containing directories, or try running
npm ERR! the command again as root/Administrator.
npm WARN tar ENOENT: no such file or directory, open '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/rxjs-56a80582/operator/toPromise.d.ts'
npm WARN tar ENOENT: no such file or directory, open '/home/ianjennings/.nvm/versions/node/v14.5.0/lib/node_modules/.staging/rxjs-56a80582/src/add/operator/toPromise.ts'
//...
```

### Recommendations.

#### Add a note about installing via WSL and Ubuntu.

[Windows Subsystem for Linux](https://ubuntu.com/wsl) has emulated filesystem permissions and their implementation is likely different than what the Airtable CLI expects.

More information on this issue can be found [in this GitHub issue](https://github.com/microsoft/WSL/issues/14).

Note that the `npm` module installs fine via PowerShell on Windows:

```
C:\Users\Jennings\Development-Win
λ  npm install -g @airtable/blocks-cli
npm WARN deprecated resolve-url@0.2.1: https://github.com/lydell/resolve-url#deprecated
npm WARN deprecated urix@0.1.0: Please see https://github.com/lydell/urix#deprecated
npm WARN deprecated @hapi/joi@15.1.1: Switch to 'npm install joi'
npm WARN deprecated @hapi/bourne@1.3.2: This version has been deprecated and is no longer supported or maintained
npm WARN deprecated @hapi/topo@3.1.6: This version has been deprecated and is no longer supported or maintained
npm WARN deprecated @hapi/address@2.1.4: Moved to 'npm install @sideway/address'
npm WARN deprecated @hapi/hoek@8.5.1: This version has been deprecated and is no longer supported or maintained
npm WARN deprecated har-validator@5.1.5: this library is no longer supported
npm WARN deprecated querystring@0.2.0: The querystring API is considered Legacy. new code should use the URLSearchParams API instead.
npm WARN deprecated uuid@3.0.1: Please upgrade  to version 7 or higher.  Older versions may use Math.random() in certain circumstances, which is known to be problematic.  See https://v8.dev/blog/math-random for details.
npm WARN deprecated chokidar@2.1.8: Chokidar 2 will break on node v14+. Upgrade to chokidar 3 with 15x less dependencies.
npm WARN deprecated fsevents@1.2.13: fsevents 1 will break on node v14+ and could be using insecure binaries. Upgrade to fsevents 2.
C:\Program Files\nodejs\block -> C:\Program Files\nodejs\node_modules\@airtable\blocks-cli\bin\block

> core-js@3.6.4 postinstall C:\Program Files\nodejs\node_modules\@airtable\blocks-cli\node_modules\core-js
> node -e "try{require('./postinstall')}catch(e){}"

Thank you for using core-js ( https://github.com/zloirock/core-js ) for polyfilling JavaScript standard library!

The project needs your help! Please consider supporting of core-js on Open Collective or Patreon:
> https://opencollective.com/core-js
> https://www.patreon.com/zloirock

Also, the author of core-js ( https://github.com/zloirock ) is looking for a good job -)

npm WARN optional SKIPPING OPTIONAL DEPENDENCY: fsevents@~2.3.2 (node_modules\@airtable\blocks-cli\node_modules\chokidar\node_modules\fsevents):
npm WARN notsup SKIPPING OPTIONAL DEPENDENCY: Unsupported platform for fsevents@2.3.2: wanted {"os":"darwin","arch":"any"} (current: {"os":"win32","arch":"x64"})
npm WARN optional SKIPPING OPTIONAL DEPENDENCY: fsevents@^1.2.7 (node_modules\@airtable\blocks-cli\node_modules\watchify\node_modules\chokidar\node_modules\fsevents):
npm WARN notsup SKIPPING OPTIONAL DEPENDENCY: Unsupported platform for fsevents@1.2.13: wanted {"os":"darwin","arch":"any"} (current: {"os":"win32","arch":"x64"})

+ @airtable/blocks-cli@0.0.64
added 921 packages from 460 contributors in 47.531s
```

### Do not overwrite the system clipboard

![Screenshot of automatic clipboard](/images/clipboard.png)

> In the terminal output, you’ll see something like “Your block is running locally at http://localhost:9000”. It will automatically copy the URL to your clipboard.

https://www.airtable.com/developers/apps/guides/hello-world-tutorial#create-a-new-app

#### Finding

The Airtable CLI automatically copies the server url to the system clipboard after `block run` is executed.

The system clipboard should never be overwritten without consent by the user. It is unclear that `block run` will modify the system clipboard.

Imagine that a user has stored a one-time secret key in their clipboard, then it is unknowingly overwritten by the blocks CLI.

#### Recommendation

Remove the function that automatically overwrites the system clipboard.

The server location may be displayed on an individual line in the terminal to make it easier for the developer to copy and paste:

```
λ block run
Updating bundle...
Bundle updated

✅ Your block is running locally at:
https://localhost:9000
```

### Create a new page for "Files and Directory Structure" Appendix

The `Files and Directory Structure` appears as an `Appendix` in the `Hello World Tutorial`.

https://www.airtable.com/developers/apps/guides/hello-world-tutorial#appendix-files-and-directory-structure

#### Finding

This information is useful beyond hello world and should appear as it's own page.

In addition, the guiding text that says "Next" appears above the appendex, but more information appears below, creating a fork in the onboarding flow.

Having the "Next" navigation link appear as the last child will make navigation more explicit, as there is only one option.

#### Recommendation

Create a single page that explains the directory structure. Add a new navigation link to the left sidebar. Add a link to this new page within the Hello World tutorial.

## Todo list GIF appears too late

There is an animation that shows the creation and deployment of an app on the [To-do list tutorial page](https://www.airtable.com/developers/apps/guides/to-do-list-tutorial#part-1). This animation shows the CLI commands, which have been run in the previous step.

![](https://static.airtable.com/blocks/images/todo-2-setup-apps-rename.gif)

### Finding

By the time the user views this animation, they have already completed [the Hello World tutorial](https://www.airtable.com/developers/apps/guides/hello-world-tutorial) and are familiar with the flow.

### Recommendation

Move this animation to the [Hello World page](https://www.airtable.com/developers/apps/guides/hello-world-tutorial).

## All code samples should include a "copy to clipboard button"

The code samples should include a "copy to clipboard button"

![](./images/copy.png)

### Finding

It takes ~4 keystrokes to copy and paste the code sample.

### Recommendation

Add a "copy to clipboard" button to reduce the number of keystrokes required to 1.

## "Install the Blocks CLI" appears every time an app is created

![](./images/install.png)

### Finding

This prompt shows every time a custom app is created in a base. However, a user only needs to install the CLI locally once. Additional prompts do not provide value to the user.

In addition, it is difficult to find this command if not creating a new app.

### Recommendations

#### Add `npm install` to the documentation

The `npm install -g @airtable/blocks-cli` command is missing from [the documentation guides](https://www.airtable.com/developers/apps/guides/). This makes it difficult to reference in the future.

Add this command to the [Getting Started](https://www.airtable.com/developers/apps/guides/getting-started) page.

#### Only show the command once

Only show the `npm install` guide once. A flag can be stored in local storage that prevents the UI from showing this command more than once to the same machine.

## Example Chart Block Chart.js is out of date

At thet time of writing, the latest version of Chart.js is [3.5.0](https://www.chartjs.org/docs/latest/). The included PDF assignment links to `/latest` but the [apps-simple-chart repo](https://github.com/Airtable/apps-simple-chart/blob/master/package.json#L12) contains chart.js [2.8.0](https://www.chartjs.org/docs/2.8.0/).

### Finding

The PDF contains code samples and links to Chart.JS that are outdated by a major version. This is confusing as code samples and documentation
links do not work.

Notice the difference between these two code samples for stacke dbar charts:

2.8.0

```js
var stackedBar = new Chart(ctx, {
  type: "bar",
  data: data,
  options: {
    scales: {
      xAxes: [
        {
          stacked: true,
        },
      ],
      yAxes: [
        {
          stacked: true,
        },
      ],
    },
  },
});
```

3.5.0

```js
const config = {
  type: "bar",
  data: data,
  options: {
    plugins: {
      title: {
        display: true,
        text: "Chart.js Bar Chart - Stacked",
      },
    },
    responsive: true,
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
      },
    },
  },
};
```

### Recommendations

#### Note the Chart.JS version in the PDF

Add a note that the Chart.js version (2.8.0) in the PDF and update links.

#### Upgrade Chart.JS in the example repository

The example repository may be updated to reference 3.5.0.
