/**
 * Extracts unique hashtags from a given text.
 * @param {string} text - The text containing hashtags.
 * @returns {string[]} - Array of unique hashtags (lowercase, without #).
 */
export function hashtagExtractor(text) {
  if (!text || typeof text !== "string") return [];

  // Match hashtags like #word or #word_with_numbers
  const matches = text.match(/#[\p{L}\p{N}_]+/gu) || [];

  // Remove the "#" and make lowercase
  const hashtags = matches.map(tag => tag.slice(1).toLowerCase());

  // Return unique values
  return [...new Set(hashtags)];
}
