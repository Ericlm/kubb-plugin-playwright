import { pluginTsName } from '@kubb/plugin-ts'
import { File } from '@kubb/renderer-jsx'
import { ast, code, defineTemplate } from '@kubb/kit'
import { Request } from '../components/Request.tsx'
import type { PluginPlaywright } from '../types.ts'
import { getParameters } from '../utils/parameters.ts'

/**
 * Emits typed HTTP helpers with OpenAPI parameters, JSON and form bodies, and native fetch options.
 */
export const playwrightTemplate = defineTemplate<PluginPlaywright>({
  kind: 'Operation',
  render(node, ctx) {
    if (!ast.isHttpOperationNode(node) || node.parameters.some((param) => param.in === 'cookie')) return null

    const content = node.requestBody?.content?.[0]
    const mediaType = content?.contentType.split(';')[0]?.trim().toLowerCase()
    const supportedBody =
      mediaType === 'application/json' ||
      mediaType?.endsWith('+json') ||
      mediaType === 'application/x-www-form-urlencoded' ||
      mediaType === 'multipart/form-data'
    if (node.requestBody && !supportedBody) return null

    const { baseURL } = ctx.options
    // plugin-ts keys its type names on the method and path. Resolve them from the operation as the
    // adapter parsed it, not as this plugin's macros left it.
    const tsNode = ctx.operations.find((operation) => operation.operationId === node.operationId) ?? node
    // Each name carries the import from plugin-ts's own file for the operation, so a file renamed to
    // avoid a schema of the same name (such as `PetOperation.ts`) is followed.
    const types = ctx.from(pluginTsName).resolver

    const [path] = getParameters(node, 'path')
    const [query] = getParameters(node, 'query')
    const [header] = getParameters(node, 'header')
    const responseType = types.response.response(tsNode)
    const pathType = path ? types.param.path(tsNode, path) : undefined
    const queryType = query ? types.param.query(tsNode, query) : undefined
    const headersType = header ? types.param.headers(tsNode, header) : undefined
    const bodyType = content?.schema ? types.response.body(tsNode) : undefined
    const { imports } = code.join([responseType, pathType, queryType, headersType, bodyType])
    const file = ctx.file(node)

    return (
      <File {...file}>
        <File.Import
          names={[
            { name: 'APIRequestContext', space: 'type' },
            { name: 'APIResponse', space: 'type' },
          ]}
          path="@playwright/test"
        />
        {imports.map((imp) => (
          <File.Import key={imp.path} names={ast.file.getNames(imp).map((name) => ({ ...name, space: 'type' as const }))} root={file.path} path={imp.path} />
        ))}
        <Request
          name={ctx.resolver.name(node.operationId)}
          node={node}
          responseType={responseType.name}
          pathType={pathType?.name}
          queryType={queryType?.name}
          headersType={headersType?.name}
          bodyType={bodyType?.name}
          contentType={content?.contentType}
          baseURL={baseURL}
        />
      </File>
    )
  },
})
