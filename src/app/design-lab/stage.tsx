import { profile } from "../../profile";
import { StageArt } from "./stage-art";
import "./stage.css";

export function Stage() {
	return (
		<header className="stage-poster">
			<div className="stage-copy">
				<h1>{profile.name}</h1>
				<p className="stage-subtitle">{profile.subtitle}</p>
				<p>{profile.intro}</p>
				<nav aria-label="Primary links">
					{profile.primaryLinks.map(({ id, label, href }) => {
						const external = href.startsWith("http");
						return (
							<a
								key={id}
								href={href}
								target={external ? "_blank" : undefined}
								rel={external ? "noopener noreferrer" : undefined}
							>
								<span>{label}</span>
								<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">
									{external ? (
										<path strokeWidth="3" d="M4 20 20 4M5 4h15v15" />
									) : (
										<path strokeWidth="2.5" d="M2 5h20v14H2zM2 5l10 8L22 5" />
									)}
								</svg>
								{external && <span className="sr-only"> (opens in a new tab)</span>}
							</a>
						);
					})}
				</nav>
			</div>
			<StageArt />
		</header>
	);
}
