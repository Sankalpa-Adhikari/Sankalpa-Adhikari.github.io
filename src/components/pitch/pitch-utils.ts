// Shared helpers for pitch pages.

export const NPR_PER_USD = 140;
export const LAKH = 100_000;
export const CRORE = 10_000_000;

/** A number with at most two decimals, trailing zeros dropped. */
export const fmtUnit = (x: number) => String(Number(x.toFixed(2)));

/** Money in Nepali units: lakh (1,00,000) and crore (1,00,00,000). */
export const npr = (v: number) => {
	const a = Math.abs(v);
	if (a >= CRORE) return `NPR ${fmtUnit(a / CRORE)} crore`;
	if (a >= LAKH) return `NPR ${fmtUnit(a / LAKH)} lakh`;
	return `NPR ${a.toLocaleString("en-IN")}`;
};

export const usdK = (v: number) => `US$${Math.round(v / NPR_PER_USD / 1000)}k`;

/** Section numbering derived from one ordered list of section ids. */
export function sectionIndex(order: readonly string[]) {
	const idx = (id: string) => {
		const i = order.indexOf(id);
		if (i < 0) throw new Error(`Unknown pitch section: ${id}`);
		return String(i + 1).padStart(2, "0");
	};
	return { idx, total: String(order.length) };
}

export interface Source {
	n: number;
	label: string;
	href: string;
}
