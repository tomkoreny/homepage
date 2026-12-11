import type { ReactNode } from "react";
import { profile } from "../profile";
import { InternalLink } from "./internal-link";
import { ThemeToggle } from "./theme-toggle";
import "./profile-page.css";

function Directory() {
	return (
		<div className="study-directory">
			<section className="study-social" aria-labelledby="on-the-wire">
				<h2 id="on-the-wire">On the wire</h2>
				<div className="study-groups">
					{profile.linkGroups.map(({ title, links }) => (
						<div className="study-group" key={title}>
							<h3>{title}</h3>
							<div>
								{links.map((link) => (
									<a
										key={link.href}
										href={link.href}
										target="_blank"
										rel={"rel" in link ? `${link.rel} noopener noreferrer` : "noopener noreferrer"}
									>
										{link.label}
										<span className="sr-only"> (opens in a new tab)</span>
									</a>
								))}
							</div>
						</div>
					))}
				</div>
			</section>
			<section className="study-tools" aria-labelledby="toolbox">
				<h2 id="toolbox">Tools of the trade</h2>
				<div className="study-groups">
					{profile.toolGroups.map(({ title, tools }) => (
						<div className="study-group" key={title}>
							<h3>{title}</h3>
							<ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}

export function ProfilePage({ className, children }: {
	className: string;
	children: ReactNode;
}) {
	const { name, business } = profile;
	return (
		<div className={`study ${className}`}>
			<main className="concept">
				<ThemeToggle />
				{children}
				<Directory />
			</main>
			<footer className="study-footer">
				<span>{name} · {new Date().getFullYear()}</span>
				<a href={business.aresUrl} target="_blank" rel="noopener noreferrer">IČO {business.ico}</a>
				<span>DIČ {business.dic}</span>
				<InternalLink className="study-privacy" href="/privacy">Privacy</InternalLink>
			</footer>
		</div>
	);
}
