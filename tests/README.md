# TestDriver Tests

End-to-end tests powered by [TestDriver](https://testdriver.ai) computer-use AI.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add your TestDriver API key (get one at https://console.testdriver.ai/team):

   ```bash
   cp .env.example .env
   # then edit .env and set TD_API_KEY
   ```

## Running

```bash
npx vitest run
# or a single test:
npx vitest run tests/airbnb-austin.test.mjs
```

After each run, look for `TESTDRIVER_RUN_URL=...` in the output to view the
recording and results in the TestDriver console.

## Tests

- `airbnb-austin.test.mjs` — Searches Airbnb for a stay in Austin, TX for 2
  guests next week and asserts that Austin results are shown.
