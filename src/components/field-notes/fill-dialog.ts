/** Fills the field-notes dialog from a card's data attributes: a video when the note has one, otherwise its photo, plus an optional link. */
export function fillFieldNoteDialog(root: ParentNode, data: DOMStringMap) {
	const { title, date, desc, embed, image, link, linkLabel } = data;
	const get = <T extends HTMLElement>(id: string) =>
		root.querySelector<T>(`#${id}`);

	const iframe = get<HTMLIFrameElement>("dialog-iframe");
	const img = get<HTMLImageElement>("dialog-image");
	if (iframe) {
		iframe.src = embed || "";
		iframe.classList.toggle("hidden", !embed);
	}
	if (img) {
		img.src = embed ? "" : image || "";
		img.alt = title || "";
		img.classList.toggle("hidden", Boolean(embed));
	}

	const setText = (id: string, text = "") => {
		const el = get(id);
		if (el) el.textContent = text;
	};
	setText("dialog-title", title);
	setText("dialog-date", date);
	setText("dialog-desc", desc);

	const anchor = get<HTMLAnchorElement>("dialog-link");
	if (anchor) {
		anchor.href = link || "#";
		anchor.classList.toggle("hidden", !link);
		anchor.classList.toggle("inline-flex", Boolean(link));
		const external = Boolean(link && /^https?:/.test(link));
		anchor.target = external ? "_blank" : "";
		anchor.rel = external ? "noopener noreferrer" : "";
		setText("dialog-link-label", linkLabel || "Read more");
	}
}
