const fs = require("node:fs/promises");
const path = require("path");
const { Image, eleventyImageTransformPlugin } = require("@11ty/eleventy-img");
const { configureScss } = require("./_lib/scss");

module.exports = async (eleventyConfig) => {
	const { EleventyRenderPlugin } = await import("@11ty/eleventy");

	eleventyConfig.addPlugin(EleventyRenderPlugin);
	eleventyConfig.addWatchTarget("./src/**/*");
	eleventyConfig.addPassthroughCopy("src/assets");

	// Configure SCSS compilation
	configureScss(eleventyConfig);

	// Ignore SCSS partials (files starting with underscore)
	eleventyConfig.ignores.add("src/**/_*.scss");

	// Internal research notes (research/*.md) are knowledgebase material for
	// AGENTS.md, never site pages. They sit outside the src input dir today;
	// this keeps them out of the pipeline even if that ever changes.
	eleventyConfig.ignores.add("research/**");
	eleventyConfig.addPassthroughCopy({
		"src/assets/favicon.ico": "/favicon.ico",
	});

	eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
		formats: ["webp", "jpeg", "svg"],
		widths: ["auto", 1200, 900, 600, 400],
		svgShortCircuit: true,
		htmlOptions: {
			imgAttributes: {
				sizes: "auto",
				loading: "lazy",
				decoding: "async",
			},
		},
	});

	// Page heroes show the page's own <h1>. These two filters let a layout lift
	// that heading out of the rendered markdown and drop it into the hero,
	// rather than every markdown file having to be edited to remove it.
	const H1 = /<h1[^>]*>([\s\S]*?)<\/h1>/i;

	eleventyConfig.addFilter("firstHeading", (html) => {
		const match = H1.exec(typeof html === "string" ? html : "");
		return match ? match[1].replace(/<[^>]+>/g, "").trim() : "";
	});

	eleventyConfig.addFilter("withoutFirstHeading", (html) =>
		typeof html === "string" ? html.replace(H1, "") : html,
	);

	// Chop rendered markdown into roughly equal chunks at <h2> boundaries, so a
	// layout can drop a motif between them instead of presenting one very long
	// slab of prose. Returns fewer chunks than asked for when the page is short.
	eleventyConfig.addFilter("splitContent", (html, parts = 2) => {
		if (typeof html !== "string") return [html];

		const pieces = html.split(/(?=<h2[\s>])/i).filter((piece) => piece.trim());
		if (pieces.length < 2) return [html];

		const wanted = Math.max(1, Math.min(parts, pieces.length));
		const total = pieces.reduce((sum, piece) => sum + piece.length, 0);
		const chunks = [];
		let current = "";
		let consumed = 0;

		pieces.forEach((piece, index) => {
			current += piece;
			consumed += piece.length;

			// Never break inside an unclosed <div> - the markdown wraps some
			// images in one and splitting there would leave torn markup.
			const opened = (current.match(/<div\b/gi) || []).length;
			const closed = (current.match(/<\/div>/gi) || []).length;

			const boundary = (total * (chunks.length + 1)) / wanted;
			const isLastPiece = index === pieces.length - 1;

			if (
				!isLastPiece &&
				chunks.length < wanted - 1 &&
				consumed >= boundary &&
				opened === closed
			) {
				chunks.push(current);
				current = "";
			}
		});

		if (current.trim()) chunks.push(current);
		return chunks;
	});

	// Prefer a town-specific version of a root service when that page exists.
	// This derives the town from the first URL segment, so it works on both a
	// town landing page and any service page beneath it without front matter.
	eleventyConfig.addFilter(
		"localServiceUrl",
		(serviceUrl, currentUrl, pages = []) => {
			if (
				typeof serviceUrl !== "string" ||
				typeof currentUrl !== "string" ||
				!serviceUrl.startsWith("/services/")
			) {
				return serviceUrl;
			}

			const town = currentUrl.split("/").filter(Boolean)[0];
			if (!town) return serviceUrl;

			const localUrl = `/${town}/${serviceUrl.slice("/services/".length)}`;
			return pages.some((entry) => entry.url === localUrl)
				? localUrl
				: serviceUrl;
		},
	);

	// FAQPage JSON-LD for the FAQ motif. Pages that skip the motif hand over
	// an empty or missing list and get an empty string back, so no empty
	// script tag reaches the output.
	eleventyConfig.addFilter("faqJsonLd", (items, pageUrl, siteUrl) => {
		if (!Array.isArray(items) || items.length === 0) return "";

		const questions = items
			.filter(
				(item) =>
					item &&
					typeof item.q === "string" &&
					item.q.trim() &&
					typeof item.a === "string" &&
					item.a.trim(),
			)
			.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: { "@type": "Answer", text: item.a },
			}));

		if (questions.length === 0) return "";

		return JSON.stringify({
			"@context": "https://schema.org",
			"@type": "FAQPage",
			url: `${siteUrl || ""}${pageUrl || ""}`,
			mainEntity: questions,
		});
	});

	// VideoObject JSON-LD for Ashley's house walkthrough video. Emitted from
	// the video page only - the motif also renders on the homepage and every
	// location page, and each of those claiming the video would dilute it.
	// uploadDate is the day the video page went live (commit 1377932);
	// duration is the 4m20s runtime recorded in
	// research/ashley-house-walkthrough-video.md.
	eleventyConfig.addFilter("videoJsonLd", (pageUrl, siteUrl) => {
		const base = `${siteUrl || ""}${pageUrl || ""}`;
		if (!base || base === "/") return "";

		return JSON.stringify({
			"@context": "https://schema.org",
			"@type": "VideoObject",
			name: "Solar and Battery Questions Answered",
			description:
				"Ashley Merritt from Renegade Solar walks round his own house answering the five questions solar customers ask most: what an installation costs, how the panels, batteries and EV charger work together, what the bills look like afterwards, where the kit goes, and how long it takes.",
			thumbnailUrl: [
				`${siteUrl || ""}/assets/photos/ashley-house-walkthrough-video.jpg`,
			],
			uploadDate: "2026-10-24",
			duration: "PT4M20S",
			embedUrl:
				"https://player.mediadelivery.net/embed/417100/025ca079-fc4e-439c-8621-c1526465c3c5",
			url: base,
			publisher: {
				"@type": "Organization",
				name: "Renegade Solar",
				url: "https://www.renegade-solar.co.uk",
			},
		});
	});

	// LocalBusiness JSON-LD, emitted from the base layout on every page.
	// Ratings and counts come from src/_data/reviews.json rather than being
	// hardcoded, so the monthly review update flows through on its own.
	eleventyConfig.addFilter(
		"localBusinessJsonLd",
		(areas, reviews = {}, socials = {}) => {
			const areaServed = [
				...(Array.isArray(areas) ? areas : []),
				"Greater Manchester",
				"North West England",
			]
				.map((area) => (typeof area === "string" ? area.trim() : ""))
				.filter(Boolean);

			const sameAs = Object.values(socials)
				.map((entry) => (typeof entry === "string" ? entry : entry?.url))
				.filter((url) => typeof url === "string" && url);

			return JSON.stringify({
				"@context": "https://schema.org",
				"@type": ["LocalBusiness", "Electrician"],
				name: "Renegade Solar",
				alternateName: "Renegade Electrical Ltd",
				url: "https://www.renegade-solar.co.uk",
				image:
					"https://www.renegade-solar.co.uk/assets/renegade-solar-logo.png",
				telephone: "+447868643147",
				email: "renegadeelectrical99@gmail.com",
				address: {
					"@type": "PostalAddress",
					addressLocality: "Prestwich",
					addressRegion: "Greater Manchester",
					addressCountry: "GB",
				},
				areaServed,
				aggregateRating: {
					ratingValue: reviews.averageRating,
					bestRating: "10",
					ratingCount: reviews.total,
					reviewCount: reviews.total,
				},
				hasCredential: [
					"MCS Certified (NAP-66870)",
					"TrustMark Registered",
					"NAPIT Registered (66870)",
					"Qualitymark Protection Accredited Installer",
					"Octopus Energy Trusted Partner",
				],
				sameAs,
				identifier: {
					"@type": "PropertyValue",
					name: "UK Company Number",
					value: "11368812",
				},
			});
		},
	);

	eleventyConfig.addShortcode("image", async (src, alt, sizes) => {
		let metadata = await Image(src, {
			widths: [150, 300],
			formats: ["webp", "jpeg"],
			outputDir: "./_site/img/",
		});

		let imageAttributes = {
			alt,
			sizes,
			loading: "lazy",
			decoding: "async",
		};

		// You bet we throw an error on a missing alt (alt="" works okay)
		return Image.generateHTML(metadata, imageAttributes);
	});

	eleventyConfig.addShortcode("serviceAreaLinks", async (currentPage) => {
		const inputPath = currentPage.inputPath;
		const fileSlug = currentPage.fileSlug;

		const dirPath = path.dirname(inputPath);
		const areaDir = path.join(dirPath, fileSlug);

		try {
			const files = await fs.readdir(areaDir);
			const mdFiles = files
				.filter(file => file.endsWith(".md"))
				.map(file => file.replace(".md", ""))
				.sort();

			if (mdFiles.length === 0) {
				return "";
			}

			const links = mdFiles.map(area => {
				const title = area
					.split("-")
					.map(word => word.charAt(0).toUpperCase() + word.slice(1))
					.join(" ");
				return `[${title}](/${area}/${fileSlug}/)`;
			});

			if (links.length === 1) {
				return links[0];
			}

			if (links.length === 2) {
				return `${links[0]} and ${links[1]}`;
			}

			const allButLast = links.slice(0, -1).join(", ");
			const last = links[links.length - 1];
			return `${allButLast}, and ${last}`;
		} catch (error) {
			return "";
		}
	});

	return {
		dir: {
			input: "src",
			output: "_site",
			includes: "_includes",
			layouts: "_layouts",
			data: "_data",
		},
		templateFormats: ["liquid", "njk", "md", "html"],
		htmlTemplateEngine: "liquid",
		markdownTemplateEngine: "liquid",
	};
};
