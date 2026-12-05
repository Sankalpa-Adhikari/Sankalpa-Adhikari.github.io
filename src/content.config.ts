import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const faqsCollection = defineCollection({
	loader: file("src/content/faq.json"),
	schema: z.object({
		question: z.string(),
		answer: z.string(),
	}),
});

const fieldNotesCollection = defineCollection({
	loader: file("src/content/field-notes.json"),
	schema: ({ image }) =>
		z.object({
			num: z.string(),
			date: z.string(),
			title: z.string(),
			desc: z.string(),
			image: image(),
			embedUrl: z.string().optional(),
			link: z.string().optional(),
			linkLabel: z.string().optional(),
		}),
});

const publicationsCollection = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
	schema: z.object({
		publisher: z.string(),
		publishedYear: z.number(),
		title: z.string(),
		authors: z.string(),
		tags: z.array(z.string()),
	}),
});

const eventsCollection = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
	schema: z.object({
		title: z.string(),
		year: z.string(),
		description: z.string(),
		tags: z.array(z.string()),
		images: z.array(z.string()),
	}),
});
const openingsCollection = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/openings" }),
	schema: z.object({
		location: z.string(),
		title: z.string(),
		description: z.string(),
		tags: z.array(z.string()),
	}),
});

const caseStudiesCollection = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/case-studies" }),
	schema: ({ image }) =>
		z.object({
			src: image(),
			date: z.string(),
			title: z.string(),
			subtitle: z.string(),
		}),
});
const productsCollection = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
	schema: ({ image }) =>
		z.object({
			index: z.string(),
			name: z.string(),
			tag: z.string(),
			title: z.string(),
			description: z.string(),
			status: z.string(),
			pitch: z.string().optional(),
			media: z.array(image()),
			metricsImage: image(),
			stats: z.array(
				z.object({
					label: z.string(),
					value: z.string(),
				}),
			),
			highlights: z.array(z.string()),
		}),
});
const teamCollection = defineCollection({
	loader: file("src/content/team.json"),
	schema: ({ image }) =>
		z.object({
			firstName: z.string(),
			lastName: z.string(),
			role: z.string(),
			tag: z.string(),
			/** Portrait photo; without one the card shows initials. */
			src: image().optional(),
		}),
});
// Openly licensed photos (Wikimedia Commons), credited on /credits.
const photosCollection = defineCollection({
	loader: file("src/content/photos.json"),
	schema: ({ image }) =>
		z.object({
			image: image(),
			caption: z.string(),
			title: z.string(),
			author: z.string(),
			page: z.string(),
			license: z.string(),
			licenseUrl: z.string(),
		}),
});
export const collections = {
	faqs: faqsCollection,
	fieldNotes: fieldNotesCollection,
	publications: publicationsCollection,
	events: eventsCollection,
	openings: openingsCollection,
	"case-studies": caseStudiesCollection,
	products: productsCollection,
	team: teamCollection,
	photos: photosCollection,
};
