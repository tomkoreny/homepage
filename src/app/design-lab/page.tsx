import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profile } from "../../profile";
import { InternalLink } from "../internal-link";
import Home from "../page";
import { ThemeToggle } from "../theme-toggle";
import { Letter, PasteUp, Shell, Split } from "./openings";
import { Rack } from "./rack";
import { Stage } from "./stage";
import { Switcher } from "./switcher";
import "./lab.css";

export const metadata: Metadata = {
	title: "Homepage studies",
	robots: { index: false, follow: false },
};

const studies = [
	{ id: "a", label: "Rally", view: Home },
	{ id: "b", label: "Split", view: Split },
	{ id: "c", label: "Paste-up", view: PasteUp },
	{ id: "d", label: "Letter", view: Letter },
	{ id: "e", label: "Stage", view: Stage },
	{ id: "f", label: "Rack", view: Rack },
	{ id: "g", label: "Shell", view: Shell },
];
const options = studies.map(({ id, label }) => ({ id, label }));

function Directory() {
	return (
		<div className="study-directory">
			<section className="study-social">
				<h2>On the wire</h2>
				<div className="study-groups">
					{profile.linkGroups.map(({ title, links }) => (
						<div className="study-group" key={title}>
							<h3>{title}</h3>
							<div>
								{links.map((link) => (
									<a key={link.href} href={link.href} rel={"rel" in link ? link.rel : undefined}>
										{link.label}
									</a>
								))}
							</div>
						</div>
					))}
				</div>
			</section>
			<section className="study-tools">
				<h2>Tools of the trade</h2>
				<ul>{profile.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
			</section>
		</div>
	);
}

function Colophon() {
	const { name, business } = profile;
	return (
		<footer className="study-footer">
			<span>{name} · {new Date().getFullYear()}</span>
			<a href={business.aresUrl}>IČO {business.ico}</a>
			<span>DIČ {business.dic}</span>
			<InternalLink className="study-privacy" href="/privacy">Privacy</InternalLink>
		</footer>
	);
}

export default async function DesignLab({ searchParams }: {
	searchParams: Promise<{ v?: string | string[] }>;
}) {
	const { v = "b" } = await searchParams;
	const study = studies.find(({ id }) => id === v);
	if (process.env.HOMEPAGE_LAB !== "1" || !study) notFound();
	const View = study.view;

	return (
		<>
			<Switcher options={options} active={study.id} />
			<div className={`study study-${study.id}`}>
				{View === Home ? <Home /> : (
					<>
						<main className="concept">
							<ThemeToggle />
							<View />
							<Directory />
						</main>
						<Colophon />
					</>
				)}
			</div>
		</>
	);
}
