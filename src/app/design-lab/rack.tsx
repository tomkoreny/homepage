import { profile } from "../../profile";
import { TkMark } from "../tk-mark";
import { RackArt } from "./rack-art";
import "./rack.css";

function Mounts() {
	return (
		<div className="rack-mounts" aria-hidden="true">
			<span />
			<span />
		</div>
	);
}

export function Rack() {
	return (
		<div className="rack">
			<div className="rack-unit">
				<header className="rack-plate rack-profile">
					<Mounts />
					<div className="rack-signature">
						<TkMark />
						<h1>{profile.name}</h1>
						<div className="rack-grille" aria-hidden="true" />
					</div>
					<div className="rack-copy">
						<p>{profile.subtitle}</p>
						<p>{profile.intro}</p>
					</div>
				</header>
				<nav className="rack-plate rack-keys" aria-label="Primary links">
					<Mounts />
					{profile.primaryLinks.map(({ id, label, href }) => {
						const external = href.startsWith("http");
						return (
							<a
								key={id}
								className={`rack-${id}`}
								href={href}
								target={external ? "_blank" : undefined}
								rel={external ? "noopener noreferrer" : undefined}
							>
								<span className="rack-keycap">
									{label}
									<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
										<path d={external ? "M5 19 19 5M6 5h13v13" : "M2 5h20v14H2z M2 5l10 8L22 5"} />
									</svg>
								</span>
								{external && <span className="sr-only"> (opens in a new tab)</span>}
							</a>
						);
					})}
				</nav>
				<div className="rack-plate rack-return" aria-hidden="true">
					<Mounts />
				</div>
				<RackArt />
			</div>
		</div>
	);
}
