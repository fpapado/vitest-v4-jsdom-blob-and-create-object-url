# Vitest v4 issue with JSDOM, URL.createObjectURL, Blob

It seems that Vitest v4 (4.0.6 at the time of writing) leads to tests throwing, if they use `URL.createObjectURL` with a `Blob`. The `Blob` global seems to be changed in a way that makes it incompatible with what `URL.createObjectURL` expects.

```shell
pnpm install
pnpm test
```

```shell
 FAIL  blob-url-jsdom.spec.ts > createObjectUrl in JSDOM and Vitest 4 > constructs Blob
AssertionError: expected [Function] to not throw an error but 'TypeError [ERR_INVALID_ARG_TYPE]: The…' was thrown

- Expected:
undefined

+ Received:
"TypeError [ERR_INVALID_ARG_TYPE]: The \"obj\" argument must be an instance of Blob. Received an instance of Blob"

 ❯ blob-url-jsdom.spec.ts:6:55
      4| describe("createObjectUrl in JSDOM and Vitest 4", () => {
      5|   it("constructs Blob", async () => {
      6|     expect(() => URL.createObjectURL(new Blob())).not.toThrow();
       |                                                       ^
      7|   });
      8| });
```
