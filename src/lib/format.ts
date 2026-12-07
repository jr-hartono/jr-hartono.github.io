const month = (date: Date) => date.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });
const year = (date: Date) => date.getUTCFullYear();
const monthYear = (date: Date) => `${month(date)} ${year(date)}`;

/**
 * Formats a project's dates, e.g. "Nov 2025", "Apr – Oct 2026",
 * "Nov 2025 – Mar 2026" or "Nov 2026 – present".
 */
export function formatDates({ start, end }: { start: Date; end?: Date | 'present' }) {
	if (!end) return monthYear(start);
	if (end === 'present') return `${monthYear(start)} – present`;
	if (year(start) !== year(end)) return `${monthYear(start)} – ${monthYear(end)}`;
	if (month(start) === month(end)) return monthYear(start);
	return `${month(start)} – ${monthYear(end)}`;
}
