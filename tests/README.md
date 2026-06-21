# TestDriver.ai tests

End-to-end tests powered by [TestDriver.ai](https://testdriver.ai) computer-use AI.

## Setup

1. Install dependencies (from the repo root):

   ```bash
   npm install
   ```

2. Add your TestDriver API key. Copy `.env.example` to `.env` and fill it in:

   ```bash
   cp .env.example .env
   # then edit .env and set TD_API_KEY=...
   ```

   Get your API key at https://console.testdriver.ai/team

## Running

```bash
# Run all tests
npm test

# Run a single test
npx vitest run tests/airbnb-austin-search.test.mjs
```

After each run, TestDriver prints a `TESTDRIVER_RUN_URL=...` link to a recording
of the session in the console at https://console.testdriver.ai.

## Tests

- `airbnb-austin-search.test.mjs` — Launches Chrome, opens Airbnb, searches for a
  place in **Austin, TX**, submits the search, and asserts that Austin listings
  are shown.
