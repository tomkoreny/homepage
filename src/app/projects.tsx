import type { ReactNode } from "react";
import { profile, type ProjectId } from "../profile";
import { SignPlate } from "./sign-plate";
import "./projects.css";

const cream = "#fff4d3";
const orange = "#ff6226";

// Column stagger of the split keyboard, from the outer column to the inner one.
const stagger = [5, 5, 1, -2, 1, 2];
const keyHalf = stagger.flatMap((y, column) =>
	[0, 1, 2].map((row) => ({ x: column * 8, y: y + row * 8 })),
);

const signs: Record<ProjectId, { tilt: number; field: string; art: ReactNode }> = {
	// After the yellow clock boards that announce a time control.
	rally: {
		tilt: 3,
		field: "#ffb949",
		art: (
			<>
				<circle cy="-1" r="37" />
				<circle cy="-1" r="30" fill={cream} />
				<path fill={orange} d="M0-1V-27A26 26 0 0 1 22.500-14z" />
				<path stroke="#052f33" strokeWidth="5" d="M0-28v7M0 19v7M-27-1h7M20-1h7" />
				<path fill="none" stroke="#052f33" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" d="M0-18V-1l15-9" />
			</>
		),
	},
	karts: {
		tilt: -4,
		field: orange,
		art: (
			<>
				<path d="M-56 30H56v4H-56z" />
				<path fill={cream} d="M-55 19q3-12 18-14l19 2 9 8h41l4 8h-91z" />
				<path d="M13 14 25-13h8l-4 29H13z" />
				<path d="M-9 14Q-6-12 9-14q12-1 12 10l-3 18z" />
				<path fill="none" stroke="#052f33" strokeWidth="5" strokeLinecap="round" d="M7-6-13 1m-7 7 9-15" />
				<circle cx="8" cy="-23" r="13" fill={cream} />
				<path d="M-6-27H9v8H-4z" />
				<circle cx="-36" cy="19" r="12" />
				<circle cx="35" cy="17" r="14" />
				<circle cx="-36" cy="19" r="4" fill={cream} />
				<circle cx="35" cy="17" r="5" fill={cream} />
			</>
		),
	},
	bridge: {
		tilt: -2,
		field: "#419a92",
		art: (
			<>
				<path fill={cream} d="M-46-27H14v-12l34 21L14 3V-9h-60z" />
				<path d="M46 9h-60V-3l-34 21 34 21V27h60z" />
			</>
		),
	},
	desktops: {
		tilt: 5,
		field: "#cbede2",
		art: (
			<>
				<path d="M-52-33h66v46h-66zm25 46h16v11h9v5h-34v-5h9z" />
				<path fill="#419a92" d="M-47-28h56v36h-56z" />
				<path fill={orange} d="M-47-28h56v6h-56z" />
				<path stroke="#cbede2" strokeWidth="3" d="M0-7h43v33H0zM-8 26h59l5 9h-69z" />
				<path fill="#ffb949" d="M6-1h31v21H6z" />
				<path fill={orange} d="M6-1h31v5H6z" />
			</>
		),
	},
	keyboard: {
		tilt: -5,
		field: "#97ca89",
		art: [-1, 1].map((side) => (
			<g key={side} transform={`scale(${side} 1) translate(8 -14) rotate(12)`}>
				{keyHalf.map(({ x, y }) => (
					<rect
						key={`${x} ${y}`}
						// Column 0 is the outer edge, so the far right key sits at x 40.
						x={40 - x}
						y={y}
						width="6.5"
						height="6.5"
						rx="1"
						fill={side === 1 && x === 0 && y === stagger[0] ? orange : undefined}
					/>
				))}
				<path d="M14 26h6.5v7H14zM5 27l6.500 0v9H5zM-4 29h6.500v9H-4z" />
			</g>
		)),
	},
	homepage: {
		tilt: 2,
		field: "#0a2837",
		art: (
			<>
				<path fill={cream} d="M-44-27h12l22 24-22 24h-12l22-24z" />
				<path fill={orange} d="M-2 11h40v10H-2z" />
			</>
		),
	},
};

export function Projects() {
	return (
		<section className="projects" aria-labelledby="built">
			<h2 id="built">Things I’ve built</h2>
			<ul>
				{profile.projects.map((project) => {
					const { id, title, description } = project;
					const { tilt, field, art } = signs[id];
					return (
						<li key={id}>
							<svg viewBox="-78 -64 156 168" aria-hidden="true" focusable="false">
								<path fill="var(--verge)" d="M-7 0h7v104h-7z" />
								<path fill="var(--post)" d="M0 0h8v104H0z" />
								<g transform={`rotate(${tilt})`}>
									<SignPlate field={field}>{art}</SignPlate>
								</g>
							</svg>
							<div>
								<h3>
									{"href" in project ? (
										<a href={project.href} target="_blank" rel="noopener noreferrer">
											{title}
											<span className="sr-only"> (opens in a new tab)</span>
										</a>
									) : (
										title
									)}
								</h3>
								<p>{description}</p>
								{"command" in project && <code>{project.command}</code>}
							</div>
						</li>
					);
				})}
			</ul>
		</section>
	);
}
