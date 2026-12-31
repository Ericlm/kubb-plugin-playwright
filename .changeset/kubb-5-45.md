---
'kubb-plugin-playwright': minor
---

Update to Kubb 5.45 and `@kubb/plugin-ts` 6, without the APIs that Kubb v6 removes.

- Needs Kubb 5.45.2 or newer, and also runs on Kubb 6 from `6.0.0-beta.1`.
- `@kubb/plugin-ts` is now a peer dependency, so the plugin uses the version your project installs. Add `@kubb/plugin-ts` 6.0.18 or newer to your project, the first release that runs on both Kubb versions.
- Path, query and header types are now written inline. To keep the separate operation types, set `operations`:

```diff [kubb.config.ts]
- pluginTs()
+ pluginTs({ operations: 'export' })
```
