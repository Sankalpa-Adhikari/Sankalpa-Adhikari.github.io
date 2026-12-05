/** Parses dates like "Aug 2024" or "12 January 2027"; unknown formats sort last. */
const toTime = (date: string) => {
	const t = Date.parse(/^\D/.test(date) ? `1 ${date}` : date);
	return Number.isNaN(t) ? 0 : t;
};

/** Sorts entries newest first by their `data.date` string. */
export const byDateDesc = <T extends { data: { date: string } }>(a: T, b: T) =>
	toTime(b.data.date) - toTime(a.data.date);
