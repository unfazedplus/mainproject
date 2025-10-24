/**
 * Formats a date into a standard readable format
 * @param date - Date object or ISO string
 * @returns Formatted date string (e.g., "Jan 15, 2024 at 2:30 PM")
 */
export function formatNewsletterDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric', 
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Creates a new Date object for newsletter creation
 * @returns Current date as ISO string
 */
export function createNewsletterTimestamp(): string {
  return new Date().toISOString();
}