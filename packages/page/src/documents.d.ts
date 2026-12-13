// Types only: the page() vite plugin serves this module, listing every page by slug.
import type { PageDocument } from './lib/document'

declare const documents: Record<string, () => Promise<{ default: PageDocument }>>
export default documents
