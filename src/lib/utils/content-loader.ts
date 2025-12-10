/**
 * Content Loader (Dev) - Loads content.ts with HMR support
 *
 * Provides typed access to all text content in the website.
 * Content is stored as markdown strings that can include:
 * - **bold** text
 * - *italic* text
 * - [links](url)
 *
 * Uses .ts file with Vite HMR for live content updates in builder.
 */

// Import TS content - gets proper HMR from Vite
import contentData from '../../content'

// Mutable reference for HMR updates
let parsedContent: Record<string, string> = contentData

// Handle HMR updates for content.ts
if (import.meta.hot) {
  import.meta.hot.accept('../../content', (newModule) => {
    if (newModule) {
      parsedContent = newModule.default
      // Trigger React re-renders via window event
      window.dispatchEvent(new CustomEvent('content-updated'))
    }
  })
}

/**
 * Get content value by fieldId
 * @param fieldId - Dot-notation path (e.g., 'hero.title.0', 'artist.bio')
 * @returns The content string, or empty string if not found
 */
export function getContent(fieldId: string): string {
  return parsedContent[fieldId] ?? ''
}

/**
 * Get all content as a Record
 * Useful for initializing ContentStoreProvider
 */
export function getAllContent(): Record<string, string> {
  return { ...parsedContent }
}

/**
 * Check if a fieldId exists in content
 */
export function hasContent(fieldId: string): boolean {
  return fieldId in parsedContent
}

export default { getContent, getAllContent, hasContent }
