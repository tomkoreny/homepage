import type { Metadata } from "next";
import { profile } from "../profile";
import { Stage } from "./stage";

const { description } = profile;

// Prerendered. The daily refresh keeps the footer year right without a deploy.
export const revalidate = 86400;

export const metadata: Metadata = {
	title: "Tom Korený — Software Developer & DevOps Engineer",
	description,
	alternates: {
		canonical: "/",
		types: {
			"text/plain": "/about.txt",
			"application/json": "/about.json",
		},
	},
	openGraph: {
		title: "Tom Korený — Software Developer & DevOps Engineer",
		description,
		url: "/",
		siteName: "Tom Korený",
		locale: "en_US",
		type: "website",
		images: [
			{
				url: "/opengraph-image",
				width: 1200,
				height: 630,
				alt: "Tom Korený — Software Developer and DevOps Engineer",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Tom Korený — Software Developer & DevOps Engineer",
		description,
		images: ["/twitter-image"],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
			"max-video-preview": -1,
		},
	},
};

const siteUrl = profile.canonicalUrl;
const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

const structuredData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			"@id": websiteId,
			url: profile.canonicalUrl,
			name: profile.name,
			description,
			inLanguage: "en",
			author: { "@id": personId },
		},
		{
			"@type": "Person",
			"@id": personId,
			name: profile.name,
			url: profile.canonicalUrl,
			description,
			jobTitle: "Software Developer and DevOps Engineer",
			homeLocation: {
				"@type": "Place",
				name: "Prague, Czech Republic",
			},
			knowsAbout: profile.tools,
			sameAs: profile.linkGroups.flatMap((group) =>
				group.links.map((link) => link.href),
			),
			mainEntityOfPage: { "@id": websiteId },
		},
	],
};

export default function Home() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
				}}
			/>

			<Stage />
		</>
	);
}
