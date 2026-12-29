---
'kubb-plugin-playwright': minor
---

Update to Kubb 5.45 and `@kubb/plugin-ts` 6, without the APIs that Kubb v6 removes.

- Needs Kubb 5.45 or newer, and accepts the Kubb v6 beta.
- Path, query and header types are now written inline. To keep the separate operation types, set `operations`:

```diff [kubb.config.ts]
- pluginTs()
+ pluginTs({ operations: 'export' })
```
