# kubb-plugin-playwright

## 1.0.1

### Patch Changes

- Import operation types from the file `@kubb/plugin-ts` actually writes. When an operationId matches a schema name, plugin-ts writes the operation types to a renamed file such as `PetOperation.ts`, and the helpers no longer import them from the schema file.
- Port the generator to Kubb's template API (`defineTemplate`, `ctx.file`, `ctx.from`). Kubb 5.34 or newer is now required.

## 0.1.0

### Minor Changes

- Initial release as a community Kubb plugin, extracted from [kubb-labs/plugins#915](https://github.com/kubb-labs/plugins/pull/915). Generates a typed Playwright request helper per OpenAPI operation that returns the native `APIResponse` with a typed `json()`.
