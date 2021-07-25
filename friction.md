# Airtable Findings & Recommendations

Author: [Ian Jennings](http://jnngs.com)

---

## About

This document was created while on-boarding with Airtable's getting started guide as part of the Developer Relations interview process.

## Friction and Recommendations

### Terminal `$`

![Screenshot of $ notice in Airtable documentation](http://localhost:8080/images/terminal.png)

#### Finding

A note about the documentation using `$` to indicate a CLI command is displayed on the first page.

This is a common identifier for terminal commands. We need to indicate that commands are to be run in terminal. However the `$` will not evaluate, so the user can not directly copy and paste the text from the site.

![Screenshot of $ failing to evaluate in CLI](http://localhost:8080/images/terminal-exec.png)

In addition, this note on `$` in terminal commands is shown too early in the flow. It's shown on the "Getting Started Guide" landing page before any terminal commands appear.

#### Recommendations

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
