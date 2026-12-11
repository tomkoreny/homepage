import { TK_MARK_PATHS, TK_MARK_VIEWBOX } from "../tk-mark";

export function Camera() {
	return (
		<svg aria-hidden="true" viewBox="0 0 210 148" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
			<path d="M38 61C2 45 4 6 36 14c35 9 23 48 69 37s65-58 90-26c21 27-34 33-21 75" />
			<path d="M39 59C13 42 13 13 35 19c32 8 20 48 68 37s66-56 88-29c14 20-37 29-19 76" />
			<g transform="rotate(-8 104 83)">
				<path fill="var(--page)" d="M38 47h38l10-17h33l9 17h36q6 0 6 6v63q0 6-7 6H38q-6 0-6-6V52q0-5 6-5Z" />
				<path d="M32 65h138M32 113h138M40 47v-6h19v6m76 0v-8h24v8M90 36h25M43 69v39M47 69v39M51 69v39M55 69v39M59 69v39M144 70h18v7h-18Z" />
				<path d="M141 40v5m5-5v5m5-5v5m-67 4h35" strokeWidth="1.3" />
				<circle cx="103" cy="90" r="39" fill="var(--page)" />
				<circle cx="103" cy="90" r="34" strokeDasharray="1 4" />
				<circle cx="103" cy="90" r="29" />
				<circle cx="103" cy="90" r="20" fill="currentColor" />
				<path stroke="var(--page)" d="M89 91q0-13 13-15m10 24 2-3" />
				<circle cx="148" cy="56" r="3" stroke="none" fill="var(--signal)" />
			</g>
		</svg>
	);
}

export function Workstation() {
	return (
		<svg aria-hidden="true" viewBox="0 0 136 92" shapeRendering="crispEdges" fill="#24213b">
			{/* A tube monitor on a desktop case. */}
			<path d="M11 6h66v3h3v47h-3v3h-4v3h6v15H9V62h7v-3h-5v-3H8V9h3Z" />
			<path fill="#ada1c1" d="M11 10h66v45H11zm8 47h51v5H19zm-7 8h64v9H12z" />
			<path fill="#fae3c4" d="M11 9h60v41H11zm1 56h58v7H12z" />
			<path fill="#fff5de" d="M11 9h60v2H13v39h-2z" />
			<path d="M17 14h47v2h2v27h-2v2H17v-2h-2V16h2Zm39 54h11v2H56ZM15 68h16v2H15z" />
			<path fill="#37456a" d="M20 17h41v2h2v21h-2v2H20v-2h-2V19h2z" />
			<svg x="26" y="20" width="28" height="19" viewBox={TK_MARK_VIEWBOX} fill="#97f7d1">
				{TK_MARK_PATHS.map((d) => <path key={d} d={d} />)}
			</svg>
			<path fill="#ffa477" d="M54 38h6v2h-6zM61 49h5v3h-5z" />
			<path d="M58 48h-6v2h6zM4 78h62v3h4v3h3v5H1v-8h3z" />
			<path fill="#fae3c4" d="M6 80h58v2h3v2h2v2H4v-3h2z" />
			<path d="M8 82h54M6 85h14m23 0h22" stroke="#756887" strokeWidth="1.5" strokeDasharray="3 2" />
			{/* The cat and its tail. */}
			<path d="M88 37h4v3h3v3h10v-3h3v-3h4v22h3v5h3v10h5v-3h3V59h-3v-5h-3v-6h6v4h3v5h2v16h-3v4h-4v3H82v-6h3v-8h3v-5h3v-4h-3z" />
			<path fill="#494367" d="M93 60h14v4h3v5h2v7h-9v-6h-4v-6h-6zM85 76h8v2h-8zm13 0h6v2h-6z" />
			<path fill="#ffb397" d="M90 41h2v3h-2zm18 0h2v3h-2zm-10 12h3v2h-3z" />
			<path fill="#fbe886" d="M92 48h4v3h-4zm11 0h4v3h-4z" />
			<path fill="var(--accent)" d="M101 8h2v5h5v2h-5v5h-2v-5h-5v-2h5zm19 17h2v3h3v2h-3v3h-2v-3h-3v-2h3zM87 26h3v3h-3z" />
		</svg>
	);
}
