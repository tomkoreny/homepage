import { profile } from "../../profile";
import { InternalLink } from "../internal-link";
import { LinkCard } from "../link-card";
import { ThemeToggle } from "../theme-toggle";
import { TkMark } from "../tk-mark";
import "./rally.css";

export function Rally() {
	return (
		<div className="study study-a">
			<ThemeToggle />
			<div className="punk-shell">
				<main>
					<header className="punk-hero">
						<TkMark />
						<h1>
							<span>Tom</span>{" "}
							<span>Korený</span>
						</h1>
						<div className="hero-copy">
							<p className="role-line">{profile.subtitle}</p>
							<p>{profile.intro}</p>
						</div>
					</header>

					<nav className="primary-links-grid" aria-label="Main destinations">
						{profile.primaryLinks.map((link) => (
							<LinkCard
								key={link.label}
								className={`primary-${link.id}`}
								description={link.description}
								href={link.href}
								label={link.label}
								variant="primary"
							/>
						))}
					</nav>

					<section className="wire-section" aria-labelledby="on-the-wire">
						<h2 id="on-the-wire">On the wire</h2>
						<div className="wire-groups">
							{profile.linkGroups.map((group) => (
								<section className="wire-group" key={group.title}>
									<h3>{group.title}</h3>
									<div className="wire-links">
										{group.links.map((link) => (
											<LinkCard
												key={link.label}
												href={link.href}
												label={link.label}
												relationship={"rel" in link ? link.rel : undefined}
												variant="wire"
											/>
										))}
									</div>
								</section>
							))}
						</div>
					</section>

					<section className="toolbox-section" aria-labelledby="toolbox">
						<h2 id="toolbox">Tools of the trade</h2>
						<ul aria-label="Tools of the trade">
							{profile.tools.map((tool) => (
								<li key={tool}>{tool}</li>
							))}
						</ul>
					</section>
				</main>

				<footer>
					<div className="footer-identity">
						<p>{profile.name} · {new Date().getFullYear()}</p>
						<p className="commercial-details">
							<a
								className="footer-link"
								href={profile.business.aresUrl}
								rel="noopener noreferrer"
								target="_blank"
							>
								IČO {profile.business.ico}
							</a>
							<span aria-hidden="true"> · </span>
							<span>DIČ {profile.business.dic}</span>
						</p>
					</div>
					<InternalLink className="footer-link" href="/privacy">
						Privacy
					</InternalLink>
				</footer>
			</div>
		</div>
	);
}
