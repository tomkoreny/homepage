const leads = [
	{ id: "cv", from: 230, to: 435, curve: "C230 173 276 225 361 225 Q435 225 435 164" },
	{ id: "git", from: 500, to: 840, curve: "C500 202 592 228 723 228 Q840 228 840 164" },
	{ id: "email", from: 770, to: 160, curve: "C770 201 640 268 428 268 C230 268 160 229 160 164" },
];

// The upper jacks line up with the three equal columns of the key strip.
export function RackArt() {
	return (
		<svg className="rack-art" viewBox="0 0 1000 280" preserveAspectRatio="none" aria-hidden="true">
			<defs>
				<linearGradient id="rack-steel" x2="0.34" y2="1">
					<stop stopColor="#747570" />
					<stop offset=".22" stopColor="#fffef4" />
					<stop offset=".43" stopColor="#bdbeb7" />
					<stop offset=".68" stopColor="#72716c" />
					<stop offset=".87" stopColor="#e5e3d8" />
					<stop offset="1" stopColor="#616260" />
				</linearGradient>
				<g id="rack-port">
					<circle cy="2" r="24" fill="#161815" opacity=".55" />
					<circle r="24" fill="#353633" stroke="#000" />
					<path d="M-12-20H12L23 0 12 20H-12L-23 0Z" fill="url(#rack-steel)" />
					<path d="M-12-20H12L8-14H-8ZM-12 20-23 0-16 0-8 14Z" fill="#fff" opacity=".65" />
					<path d="M12-20 23 0H16L8-14ZM-12 20H12L8 14H-8Z" fill="#171915" opacity=".45" />
					<circle r="16" fill="url(#rack-steel)" stroke="#676966" />
					<circle r="13" fill="#343738" stroke="#f2f1e7" strokeWidth="1.3" />
					<circle cy="-1.6" r="11" fill="#080909" />
					<path d="M-8 8Q0 15 8 8" fill="none" stroke="#9f9880" strokeWidth="1.5" />
				</g>
				<pattern id="rack-slots" width="11" height="50" patternUnits="userSpaceOnUse" y="109">
					<rect x="1" y="2" width="5" height="47" rx="2.5" fill="#fff" opacity=".5" />
					<rect x="1" y="1" width="5" height="46" rx="2.5" fill="#151818" />
					<rect x="1" y="1" width="3" height="44" rx="1.5" fill="#050607" />
				</pattern>
				<linearGradient id="rack-rubber">
					<stop stopOpacity=".52" />
					<stop offset=".13" stopOpacity=".06" />
					<stop offset=".3" stopColor="#fff" stopOpacity=".43" />
					<stop offset=".48" stopColor="#fff" stopOpacity=".06" />
					<stop offset=".8" stopOpacity=".18" />
					<stop offset="1" stopOpacity=".58" />
				</linearGradient>
				<radialGradient id="rack-elbow" cx=".35" cy=".21" r=".77">
					<stop stopColor="#fff" stopOpacity=".62" />
					<stop offset=".43" stopColor="#fff" stopOpacity="0" />
					<stop offset=".86" stopOpacity=".3" />
					<stop offset="1" stopOpacity=".56" />
				</radialGradient>
				<path id="rack-boot" d="M-13 7H13L10 36Q0 39-10 36Z" />
				<g id="rack-plug" fill="currentColor">
					<circle r="19" fill="#1c1d1b" />
					<circle cy="2" r="18" />
					<circle cy="2" r="18" fill="url(#rack-elbow)" />
					<use href="#rack-boot" />
					<use href="#rack-boot" fill="url(#rack-rubber)" />
					<path d="M-12 16Q0 19 12 16M-11.5 21Q0 24 11.5 21M-11 26Q0 29 11 26M-10.5 31Q0 34 10.5 31" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="2.5" />
				</g>
			</defs>
			<path d="M209 109h165v50H209zM484 109h297v50H484z" fill="url(#rack-slots)" />
			{leads.map(({ id, from, to }) => (
				<g key={id}>
					<use href="#rack-port" x={from - 65} y="45" />
					<use href="#rack-port" x={from} y="45" />
					<use href="#rack-port" x={from + 65} y="45" />
					<use href="#rack-port" x={to} y="134" />
				</g>
			))}
			{leads.map(({ id, from, to, curve }) => (
				<g key={id} className={`rack-lead rack-${id}`}>
					<g fill="none" strokeLinecap="round">
						<defs>
							<path id={`rack-route-${id}`} d={`M${from} 75 ${curve}`} />
						</defs>
						<use href={`#rack-route-${id}`} stroke="currentColor" strokeWidth="17" />
						<use href={`#rack-route-${id}`} stroke="#000" strokeWidth="17" strokeOpacity=".44" />
						<use href={`#rack-route-${id}`} stroke="currentColor" strokeWidth="14" x="-.6" y="-1.4" />
						<use href={`#rack-route-${id}`} stroke="#fff" strokeWidth="8" x="-1.4" y="-3" strokeOpacity=".12" />
						<use href={`#rack-route-${id}`} stroke="#fff" strokeWidth="3" x="-2.6" y="-4.3" strokeOpacity=".25" />
					</g>
					<use href="#rack-plug" x={from} y="45" />
					<use href="#rack-plug" x={to} y="134" />
				</g>
			))}
		</svg>
	);
}
