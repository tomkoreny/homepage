import { profile } from "../profile";
import { ProfilePage } from "./profile-page";
import { Projects } from "./projects";
import { StageArt } from "./stage-art";
import "./stage.css";

const icons = {
	cv: (
		<>
			<path d="M4 2h11l5 5v15H4zM14 2v6h6" />
			<circle cx="9.5" cy="8" r="1.5" fill="currentColor" stroke="none" />
			<path d="M7.5 12q2-2.5 4 0M8 16h8M8 19h5" />
		</>
	),
	git: (
		<>
			<path d="M6 7.5v9M18 10.5c0 5-12 1-12 6" />
			<circle cx="6" cy="5" r="2.5" />
			<circle cx="6" cy="19" r="2.5" />
			<circle cx="18" cy="8" r="2.5" />
		</>
	),
	email: <path d="M2 5h20v14H2zM2 5l10 8L22 5" />,
};

function Destinations() {
	return (
		<nav aria-label="Primary links">
			{profile.primaryLinks.map(({ id, label, href, description }) => {
				const external = href.startsWith("http");
				return (
					<a
						key={id}
						href={href}
						target={external ? "_blank" : undefined}
						rel={external ? "noopener noreferrer" : undefined}
					>
						<span>{label}</span>
						<svg
							aria-hidden="true"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinejoin="round"
						>
							{icons[id]}
						</svg>
						<span className="sr-only">
							{` — ${description}${external ? " (opens in a new tab)" : ""}`}
						</span>
					</a>
				);
			})}
		</nav>
	);
}

export function Stage() {
	return (
		<ProfilePage className="stage">
			<header className="stage-poster">
				<div className="stage-copy">
					<h1>{profile.name}</h1>
					<p className="stage-subtitle">{profile.subtitle}</p>
					<p>{profile.intro}</p>
					<Destinations />
				</div>
				<StageArt />
			</header>
			<Projects />
		</ProfilePage>
	);
}
