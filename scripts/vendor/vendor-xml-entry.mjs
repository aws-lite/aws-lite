export { XMLParser, XMLBuilder } from 'fast-xml-parser'

// As of @smithy/smithy-client v4, getValueFromTextNode lives in @smithy/core; importing via ESM lets esbuild tree-shake the rest of the (large) client submodule
export { getValueFromTextNode } from '@smithy/core/client'
