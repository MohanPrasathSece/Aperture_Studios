/**
 * Content Loader (Production) - Loads content.ts
 *
 * Provides typed access to all text content in the website.
 * Simple static import - no HMR needed in production.
 */

// Import TS content
import contentData from '../../content'

// Static content - loaded once at build time
const parsedContent: Record<string, string> = contentData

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
