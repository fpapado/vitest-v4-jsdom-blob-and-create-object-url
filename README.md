# Vitest v4 issue with JSDOM, URL.createObjectURL, Blob

It seems that Vitest v4 (4.0.6 at the time of writing) leads to tests throwing, if they use `URL.createObjectURL` with a `Blob`. The `Blob` global seems to be changed in a way that makes it incompatible with what `URL.createObjectURL` expects.

```shell
pnpm install
pnpm test
```

```shell
FAIL  blob-url-jsdom.spec.ts > createObjectUrl > constructs URL (if present)
AssertionError: expected [Function] to not throw an error but 'TypeError [ERR_INVALID_ARG_TYPE]: The…' was thrown

- Expected:
undefined

+ Received:
"TypeError [ERR_INVALID_ARG_TYPE]: The \"obj\" argument must be an instance of Blob. Received an instance of Blob"

 ❯ blob-url-jsdom.spec.ts:10:12
      8|         URL.createObjectURL(new Blob());
      9|       }
     10|     }).not.toThrow();
       |            ^
     11|   });
     12| });
```

Whereas in v3, all tests pass (because `URL.createObjectUrl` is not defined):

```shell
pnpm add vitest@^3 -DE
pnpm test
```

```shell
 ✓ blob-url-node.spec.ts (1 test) 2ms
 ✓ blob-url-happy-dom.spec.ts (1 test) 1ms
 ✓ blob-url-jsdom.spec.ts (1 test) 1ms
```
