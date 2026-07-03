
/*

When you enable retries:
1. If a test fails, Playwright retries it from scratch.
2. Each retry starts with a clean browser context and page.
3. Playwright logs both the failure and the retry time.

By default, retries are set to zero for local executions. 

*/