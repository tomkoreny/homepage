import { profile } from "../../profile";
import { TkMark } from "../tk-mark";
import { Camera, Workstation } from "./sketches";
import { CopyCommand } from "./copy-command";
import "./print.css";
import "./personal.css";

function Destinations() {
	return (
		<nav className="study-destinations" aria-label="Main destinations">
			{profile.primaryLinks.map(({ id, label, href, description }) => (
				<a key={id} href={href}>
					<strong>{label}</strong>
					<span>{description}</span>
				</a>
			))}
		</nav>
	);
}

export function Split() {
	return (
		<>
			<header className="split-bio">
				<TkMark />
				<h1>{profile.name}</h1>
				<p>{profile.subtitle}</p>
				<p>{profile.intro}</p>
			</header>
			<Destinations />
		</>
	);
}

export function PasteUp() {
	return (
		<header className="paste-up">
			<div className="paste-title">
				<h1>Tom<br />Korený</h1>
				<TkMark />
			</div>
			<div className="paste-copy">
				<p>{profile.subtitle}</p>
				<p>{profile.intro}</p>
			</div>
			<Destinations />
		</header>
	);
}

export function Letter() {
	const [cv, git, email] = profile.primaryLinks;
	return (
		<header className="letter">
			<TkMark />
			<div className="letter-name">
				<h1>{profile.name}</h1>
				<Camera />
			</div>
			<p>{profile.subtitle}</p>
			<p>{profile.intro}</p>
			<p>
				You can read <a href={cv.href}>my CV</a>, browse the code I host at home on{" "}
				<a href={git.href}>Git</a>, or write to <a href={email.href}>{email.description}</a>.
			</p>
		</header>
	);
}

export function Shell() {
	return (
		<header className="shell-intro">
			<div className="shell-command">
				<CopyCommand />
				<div>
					<a href="/about.txt">about.txt</a>
					<a href="/about.json">about.json</a>
				</div>
			</div>
			<div className="shell-profile">
				<div>
					<h1>{profile.name}</h1>
					<p>{profile.subtitle}</p>
					<p>{profile.intro}</p>
				</div>
				<Workstation />
			</div>
			<Destinations />
		</header>
	);
}
