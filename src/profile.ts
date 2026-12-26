export type ProfileLink = {
	label: string;
	href: string;
	description?: string;
	rel?: string;
};

export type ProfileLinkGroup = {
	title: string;
	links: readonly ProfileLink[];
};

const subtitle = "Developer. Infrastructure tinkerer. Petrolhead.";
const pitch =
	"I write code, automate everything I can, and spend the remaining time on cars, animals, and photography.";

const toolGroups = [
	{ title: "Languages", tools: ["TypeScript", "Python", "Go", "Ruby", "Nix"] },
	{ title: "Interfaces", tools: ["React", "Next.js", "Vue", "Angular", "LVGL"] },
	{ title: "Backend", tools: ["Node.js", "NestJS", "Fastify", "FastAPI", "PostgreSQL"] },
	{
		title: "Infrastructure",
		tools: ["Linux", "NixOS", "Proxmox", "Docker", "Kubernetes", "Terraform", "Tailscale", "Traefik"],
	},
	{ title: "Delivery", tools: ["Git", "CI/CD", "ArgoCD"] },
	{ title: "Monitoring", tools: ["Grafana", "Prometheus", "Loki"] },
];

export type ProjectId = "karts" | "auction" | "bridge" | "desktops" | "keyboard" | "homepage";

export type Project = {
	id: ProjectId;
	title: string;
	description: string;
	href?: string;
	command?: string;
};

const projects = [
	{
		id: "karts",
		title: "A go-kart track",
		description:
			"I’ve been the in-house developer at Korený-racing since 2016. I built the system that manages the track, and an app that turns attendance into wages.",
	},
	{
		id: "auction",
		title: "The Steve Jobs CV auction",
		description:
			"Steve Jobs’ job application went up for auction online. I led frontend development for the site that ran the auction.",
	},
	{
		id: "bridge",
		title: "Teams, but in Matrix",
		description:
			"A two-way bridge. Microsoft Teams chats show up in Matrix, and replies go back.",
		href: "https://git.tomkoreny.com/tomkoreny/teams-matrix-bridge",
	},
	{
		id: "desktops",
		title: "One config, two desktops",
		description:
			"My NixOS machine and my Mac share one flake, so shortcuts, timers, and task lists match on both.",
		href: "https://github.com/tomkoreny/home",
	},
	{
		id: "keyboard",
		title: "A keyboard with a game mode",
		description:
			"The top-right key switches my split keyboard from typing to gaming. A tiny screen shows which layout is on.",
		href: "https://github.com/tomkoreny/qmk_userspace",
	},
	{
		id: "homepage",
		title: "This page, minus the browser",
		description: "Ask for it from a terminal and it answers in plain text.",
		href: "https://github.com/tomkoreny/homepage",
		// The bare domain redirects from HTTP, so curl needs -L.
		command: "curl -L tomkoreny.com",
	},
] as const satisfies readonly Project[];

export const profile = {
	canonicalUrl: "https://www.tomkoreny.com",
	name: "Tom Korený",
	legalName: "Tomáš Korený",
	subtitle,
	intro: `${pitch} Occasionally, I sleep.`,
	// Search and social snippet. Keep it under 160 characters.
	description: `${subtitle} ${pitch}`,
	primaryLinks: [
		{
			id: "cv",
			label: "CV",
			description: "Experience, roles, and the useful details",
			href: "https://cv.tomkoreny.com/tom/tom-koreny-cv",
		},
		{
			id: "git",
			label: "Git",
			description: "Source code, served from home.",
			href: "https://git.tomkoreny.com/tomkoreny",
		},
		{
			id: "email",
			label: "Email",
			description: "tom@tomkoreny.com",
			href: "mailto:tom@tomkoreny.com",
		},
	],
	linkGroups: [
		{
			title: "Work & code",
			links: [
				{ label: "LinkedIn", href: "https://linkedin.com/in/tomkoreny" },
				{ label: "GitHub", href: "https://github.com/tomkoreny" },
			],
		},
		{
			title: "Social",
			links: [
				{ label: "Instagram", href: "https://instagram.com/tomkoreny" },
				{ label: "Facebook", href: "https://facebook.com/puma2254" },
				{ label: "X / Twitter", href: "https://x.com/tomkoreny" },
				{
					label: "Mastodon",
					href: "https://mstdn.tomkoreny.com/@tom",
					rel: "me",
				},
			],
		},
		{
			title: "Communities",
			links: [
				{
					label: "Discord",
					href: "https://discord.com/users/213647399812464640",
				},
				{ label: "Steam", href: "https://steamcommunity.com/id/puma2254" },
			],
		},
		{
			title: "Direct",
			links: [
				{
					label: "Matrix",
					href: "https://matrix.to/#/@tom:tomkoreny.com",
				},
			],
		},
	] satisfies readonly ProfileLinkGroup[],
	projects,
	toolGroups,
	tools: toolGroups.flatMap(({ tools }) => tools),
	business: {
		ico: "09729852",
		dic: "CZ9910135730",
		aresUrl: "https://ares.gov.cz/ekonomicke-subjekty/res/09729852",
	},
	formats: {
		text: "https://www.tomkoreny.com/about.txt",
		json: "https://www.tomkoreny.com/about.json",
	},
} as const;

const blue = "\u001b[38;2;38;60;255m";
const orange = "\u001b[38;2;255;90;31m";
const bold = "\u001b[1m";
const reset = "\u001b[0m";

const ansiBanner = [
	`${blue}████████╗${orange}██╗  ██╗${reset}`,
	`${blue}╚══██╔══╝${orange}██║ ██╔╝${reset}`,
	`${blue}   ██║   ${orange}█████╔╝ ${reset}`,
	`${blue}   ██║   ${orange}██╔═██╗ ${reset}`,
	`${blue}   ██║   ${orange}██║  ██╗${reset}`,
	`${blue}   ╚═╝   ${orange}╚═╝  ╚═╝${reset}`,
].join("\n");

function renderLinks(links: readonly ProfileLink[]) {
	return links.map(
		(link) =>
			`  ${link.label.padEnd(14)} ${link.href}${link.description ? `  —  ${link.description}` : ""}`,
	);
}

export function renderProfileText({ ansi = false } = {}) {
	const section = (title: string) =>
		ansi ? `${orange}${bold}[ ${title} ]${reset}` : `[ ${title} ]`;
	const heading = ansi
		? `${ansiBanner}\n\n${bold}${profile.name}${reset}`
		: `TK / ${profile.name.toUpperCase()}`;
	const lines = [
		heading,
		profile.subtitle,
		"",
		profile.intro,
		"",
		section("PRIMARY"),
		...renderLinks(profile.primaryLinks),
	];

	for (const group of profile.linkGroups) {
		lines.push("", section(group.title.toUpperCase()), ...renderLinks(group.links));
	}

	lines.push("", section("THINGS I’VE BUILT"));
	for (const project of profile.projects) {
		lines.push(`  ${project.title}`, `    ${project.description}`);
		if ("href" in project) lines.push(`    ${project.href}`);
	}

	lines.push(
		"",
		section("TOOLS OF THE TRADE"),
		...profile.toolGroups.map(({ title, tools }) =>
			`  ${title.padEnd(14)} ${tools.join(" / ")}`,
		),
		"",
		section("BUSINESS"),
		`  IČO ${profile.business.ico}  ·  DIČ ${profile.business.dic}`,
		`  ${profile.business.aresUrl}`,
		"",
		section("FORMATS"),
		`  ${profile.formats.text}`,
		`  ${profile.formats.json}`,
	);

	return `${lines.join("\n")}\n`;
}

export function getProfileDocument() {
	return {
		schemaVersion: 1,
		type: "Person",
		canonicalUrl: profile.canonicalUrl,
		identity: {
			name: profile.name,
			legalName: profile.legalName,
			subtitle: profile.subtitle,
			intro: profile.intro,
		},
		primaryLinks: profile.primaryLinks,
		onTheWire: profile.linkGroups,
		projects: profile.projects.map((project) => ({
			title: project.title,
			description: project.description,
			...("href" in project ? { href: project.href } : {}),
		})),
		tools: profile.tools,
		business: profile.business,
		formats: profile.formats,
	};
}

const alternateLinks = [
	'<https://www.tomkoreny.com/about.txt>; rel="alternate"; type="text/plain"',
	'<https://www.tomkoreny.com/about.json>; rel="alternate"; type="application/json"',
].join(", ");

export function createTextProfileResponse({
	ansi = false,
	vary = false,
} = {}) {
	return new Response(renderProfileText({ ansi }), {
		headers: {
			"Cache-Control": "public, max-age=300, stale-while-revalidate=86400",
			"Content-Language": "en",
			"Content-Type": "text/plain; charset=utf-8",
			Link: alternateLinks,
			...(vary ? { Vary: "Accept, User-Agent" } : {}),
			"X-Content-Type-Options": "nosniff",
		},
	});
}

export function createJsonProfileResponse({ vary = false } = {}) {
	return new Response(`${JSON.stringify(getProfileDocument(), null, 2)}\n`, {
		headers: {
			"Cache-Control": "public, max-age=300, stale-while-revalidate=86400",
			"Content-Language": "en",
			"Content-Type": "application/json; charset=utf-8",
			Link: alternateLinks,
			...(vary ? { Vary: "Accept, User-Agent" } : {}),
			"X-Content-Type-Options": "nosniff",
		},
	});
}
