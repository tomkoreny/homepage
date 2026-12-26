import { SignPlate } from "./sign-plate";
import { TK_MARK_PATHS, TK_MARK_VIEWBOX } from "./tk-mark";

function Sky() {
	return (
		<>
			<g className="stage-sun">
				<circle cx="1185" cy="195" r="153" fill="#ffb949" />
				<path fill="#ff9141" d="M1033 214h304a153 153 0 0 1-304 0" />
				<path fill="#ffb949" d="M1030 218h310v8h-310zm6 16h298v4h-298z" />
			</g>
			<g className="stage-moon">
				<circle cx="1185" cy="169" r="106" fill="#fff4d3" />
				<path fill="#f1dfb6" d="M1153 68a106 106 0 1 0 138 106 102 102 0 0 1-138-106" />
				<g fill="#f1dfb6">
					<circle cx="1149" cy="120" r="12" />
					<circle cx="1170" cy="111" r="5" />
					<circle cx="1215" cy="195" r="17" />
				</g>
			</g>
			<g className="stage-stars" fill="#fff4d3">
				<defs>
					<path id="stage-star" d="M0-11 2-2 9 0 2 2 0 11-2 2-9 0-2-2Z" />
				</defs>
				<use href="#stage-star" x="987" y="69" />
				<use href="#stage-star" x="1376" y="125" />
				<use href="#stage-star" transform="translate(812 293) scale(.65)" />
				<path d="M732 61h5v5h-5zM845 27h3v3h-3zM1061 115h4v4h-4zM1295 46h4v4h-4zM966 203h5v5h-5zM1383 40h3v3h-3zM1426 161h5v5h-5zM1023 243h3v3h-3zM928 271h3v3h-3zM1466 73h4v4h-4zM780 343h3v3h-3z" />
			</g>
			<g fill="var(--cloud)">
				<path d="M886 152l74-9q13-19 46-13 25-33 69-22 17 4 33 22l49 5-30 6 46 3zm46 10 126-6-21 6zM1248 198l71-7q13-16 32-12 37-41 80-8l84 6-37 13-84 6z" />
				<path d="M720 396l80-9 23-11 29-1q19-22 45-14l26 16 107 7-51 9zm108-44 97-10 146 5-109 5z" />
			</g>
			<path className="stage-birds" fill="var(--pine)" d="M972 213q19-3 31 6 7-14 29-15-17 6-26 24-11-11-34-15m66-31q12-1 20 5 5-8 17-9-10 4-16 15-6-8-21-11m-100 63q12-3 20 3 6-9 20-10-12 5-19 16-8-7-21-9" />
		</>
	);
}

function Forest() {
	return (
		<>
			<defs>
				<path
					id="stage-fir"
					d="M-3 0-4-26-18-22-15-28-38-22-24-36-45-32-31-45-15-69-27-61-25-67-40-60-26-77-36-74-21-90-12-106-22-101-20-106-31-101-14-124-23-120-12-138-7-151-18-145-10-160-13-158-4-177 0-202 4-177 12-159 9-161 17-145 8-149 17-131 24-124 13-126 22-111 30-102 21-105 24-100 12-105 21-86 36-72 27-74 36-62 23-67 24-62 14-67 27-47 41-35 33-36 45-25 23-31 31-23 4-27 4 0Z"
				/>
				<g id="stage-copse">
					<use href="#stage-fir" transform="translate(0 2) scale(.74 .71)" />
					<use href="#stage-fir" transform="translate(31 -6) scale(.43 .56)" />
					<use href="#stage-fir" transform="translate(63 4) scale(.9 1)" />
					<use href="#stage-fir" transform="translate(98 8) scale(.83 .68)" />
					<use href="#stage-fir" transform="translate(135 3) scale(.63 .84)" />
					<path d="M-20 1v-64l85-44 86 41V0Z" />
				</g>
				<g id="stage-wood">
					<use href="#stage-copse" transform="scale(.7 .85)" />
					<use href="#stage-copse" transform="translate(216 -8) scale(-.84 .64)" />
					<use href="#stage-copse" transform="translate(242 5) scale(.68 .97)" />
					<use href="#stage-copse" transform="translate(343 -3) scale(.72 .71)" />
				</g>
			</defs>
			<path fill="var(--peak)" d="M474 633 774 478l73-42 77-75 38-11 36-43 27 3 43-49 57 53 24 6 42-38 15-3 28-37 22-7 54-56 22 17 28 43 23 10 66 66 121-69v404Z" />
			<path fill="var(--rock)" d="m843 468 144-95 34-48-5 29 52-93 57 53 24 6-49 49-9-41-33 51-41 14-81 85zm209-63 95-63 28-37 60-50-14 48 89-124 22 17 28 43 23 10 71 76-204 92z" />
			<path fill="var(--snow)" d="m892 394 32-33 38-11 36-43 27 3 43-49 57 53 24 6-28 4-22-12 3 20-32-36-18 25-6-11-51 45 11-27-30 30-31 4zm238-57 61-55 15-3 28-37 22-7 54-56 22 17 28 43 23 10 39 40-57-32-19-4 5 21-19-19-20-42-34 61 5-31-31 34-16 2-31 32 6-21-34 33z" />
			<path fill="var(--ridge)" d="m548 614 249-136 74-23 171-47 97-59 70-12 74-31 41-3 47-20 86-7 143 84v307Z" />
			<g fill="var(--ridge)">
				<use href="#stage-wood" transform="translate(897 467) skewY(-17) scale(.32 .19)" />
				<use href="#stage-wood" transform="translate(1031 433) skewY(-30) scale(.31 .21)" />
				<use href="#stage-wood" transform="translate(1142 382) skewY(-17) scale(.45 .25)" />
			</g>
			<path fill="var(--meadow)" d="M320 738q288-172 519-205c231-33 246-113 397-130l364-36v513H0Z" />
			<path fill="var(--grass)" d="M668 587c85-49 355-81 390-126l188-42-301 145-197 32zm411-126q231 2 514-115v379l-259-141Z" />
			<g fill="var(--spruce)">
				<path d="M548 614q133-78 301-104l148-57-64 56-149 49-126 57zm534-153q227-45 334-120l184-94v291l-115-72-195 7-102-11z" />
				<use href="#stage-wood" transform="translate(724 557) skewY(-13) scale(.33 .31)" />
				<use href="#stage-wood" transform="translate(847 519) skewY(-21) scale(.31 .29)" />
				<use href="#stage-wood" transform="translate(1126 457) skewY(-13) scale(.39 .29)" />
				<use href="#stage-wood" transform="translate(1276 419) skewY(-21) scale(.61 .51)" />
			</g>
			<g fill="var(--pine)">
				<path d="M1223 465q122 1 185-79l192-38v228l-221-69-45-26z" />
				<use href="#stage-copse" transform="translate(1296 478) scale(.59 .53)" />
				<use href="#stage-wood" transform="translate(1369 448) scale(.85 .92)" />
				<use href="#stage-fir" transform="translate(1465 485) scale(1.38 1.53)" />
				<use href="#stage-fir" transform="translate(1557 473) scale(2.07 2.34)" />
			</g>
		</>
	);
}

function Road() {
	return (
		<>
			<path fill="var(--verge)" d="M1270 398c-57 30-288 42-321 89-36 51 228 33 204 70S455 604-94 886h1445c120-228 346-334 0-382-109-15-388 8-322-24 63-31 228-47 271-85Z" />
			<path fill="var(--road)" d="M1277 397c-63 32-259 42-312 82-76 54 260 44 201 86C1117 600 490 620-85 879v31h1350c59-92 340-309 125-377-100-32-461-19-374-55 47-27 227-49 273-83Z" />
			<path fill="var(--rubber)" d="M104 874c610-232 1043-200 1164-305C1185 670 686 692 104 874m663-142c294-89 656-121 594-180 98 62-247 98-594 180m363-221q227 13 241 55-32-34-241-55zM688 880q405-141 641-218-180 76-458 218zm301 0 415-205-82 85-131 120z" />
			<path fill="var(--paint)" d="M0 852c531-243 1120-239 1181-286 22-17-24-27-78-36 64 10 115 19 89 39C1126 620 541 623 0 871zm1288-331c355 42 95 235-70 359h30c145-118 404-314 40-359z" />
			<path fill="var(--paint)" d="M1220 421l41-13-38 14zm-84 19 37-9-31 9zm-103 22 48-12-38 11zm-48 21q-12 6 2 11-19-5-7-11zm51 21 68 6-58-3zm137 13 59 9-8 2-55-9zm102 25q25 11 31 22l-9 2q-6-12-30-22zm16 67 18-3q-10 17-42 36l-20 3q33-18 44-36zm-135 84 24-1-96 43-32 2zm-227 93 37-3-175 72-53 4z" />
			<path fill="var(--grass)" d="M0 637q198 44 385-2 152-38 389-58L525 669Q255 724 0 853Zm1600-144-256 9 138 44-30 9 148 78Z" />
			<path fill="var(--spruce)" d="M0 627q150-83 327-7l113 28 153-40 132 1-204 50 83-6-203 30 55-15L0 825z" />
			<g fill="var(--spruce)">
				<use href="#stage-wood" transform="translate(182 674) scale(.72 .53)" />
				<use href="#stage-copse" transform="translate(553 651) scale(.72 .49)" />
			</g>
			<g fill="var(--shade)">
				<path d="m0 774 201-39 238-74 107 3-159 39 80-8-200 46-162 61L0 823zm603-128 171-44 35 6-133 24zM1600 478l-244-4 90 19-44 4 198 61z" />
				<use href="#stage-fir" transform="translate(1473 502) scale(.93 1.35)" />
				<use href="#stage-fir" transform="translate(1609 554) scale(2.73 2.29)" />
			</g>
			<use href="#stage-copse" transform="translate(1278 408) scale(.25 .23)" fill="var(--spruce)" />
			<defs>
				<g id="stage-post">
					<path fill="var(--paint)" d="M-6 0v-62l13-4V0z" />
					<path fill="var(--shade)" d="M-6-53 7-56v18l-13 3zM4 0l3-66 4 4v60z" />
					<path fill="#ff652e" d="M-3-49h6v9h-6z" />
				</g>
			</defs>
			<use href="#stage-post" transform="translate(537 667) scale(.92)" />
			<use href="#stage-post" transform="translate(927 599) scale(.52)" />
			<use href="#stage-post" transform="translate(1095 575) scale(.38)" />
			<use href="#stage-post" transform="translate(1155 543) scale(.29)" />
			<use href="#stage-post" transform="translate(1043 522) scale(.23)" />
			<use href="#stage-post" transform="translate(1408 525) scale(.45)" />
			<use href="#stage-post" transform="translate(1492 592) scale(.78)" />
		</>
	);
}

function RallySign() {
	return (
		<g transform="translate(801 617)">
			<path fill="var(--shade)" d="M-9 1h22l-159 47-64 4zM-8 4v-72H8V1z" />
			<path fill="var(--verge)" d="M-7 3v-71h6V2Z" />
			<g transform="rotate(-8 0 -99) translate(0 -102)">
				<SignPlate field="#ff6226">
					<svg x="-54" y="-37" width="108" height="73" viewBox={TK_MARK_VIEWBOX}>
						{TK_MARK_PATHS.map((path) => <path key={path} d={path} />)}
					</svg>
				</SignPlate>
			</g>
		</g>
	);
}

const lamps = [
	{ x: 25, y: 115, lens: "headlamp" },
	{ x: 52, y: 122, lens: "spot" },
	{ x: 83, y: 123, lens: "spot" },
	{ x: 113, y: 119, lens: "headlamp" },
];

// Drawn in place rather than through <use>, where WebKit skips CSS animation.
function Wheel({ transform }: { transform: string }) {
	return (
		<g transform={transform}>
			<circle r="32" fill="#0a1f2c" />
			<circle r="24" fill="#c3d6c6" />
			<circle r="21" fill="#fcf3d9" />
			<circle r="18" fill="#254556" />
			<path className="stage-spokes" stroke="#fff4d3" strokeWidth="6" d="M0-20v40M-20 0h40M-14-14l28 28M-14 14l28-28" />
			<circle r="8" fill="#fff4d3" />
			<circle r="4" fill="#0a1f2c" />
		</g>
	);
}

function CarBody() {
	return (
		<g className="stage-body">
			<defs>
				<path id="stage-beam" d="M-11 0h22l-373 222h-294Z" />
				<path id="stage-headlamp" fill="var(--lamp)" d="M-14-7 14-6 15 7-15 6Z" />
				<g id="stage-spot">
					<circle r="14" fill="#071e2a" />
					<circle r="11" fill="var(--lamp)" />
					<path fill="#f8b437" d="M-10-2a10 10 0 0 0 18 7q-10 6-18-7" />
				</g>
			</defs>
			<path fill="#0a1f2c" d="m220 26 39-41h3l-36 43zm52-8 40-8 8 7-27 11z" />
			<path fill="#ff5a14" stroke="#0a2531" strokeWidth="3" strokeLinejoin="round" d="M8 100 19 89l41-17 39-47q4-6 17-7l155-8q20-1 31 11l38 36 4 24 5 4-1 17-16 5q-8-25-25-22-29 5-30 50l-69 17q-3-51-37-44-31 6-32 53l-132-8-5-20 6-5Z" />
			<path fill="#ffb235" d="m11 97 49-23 104 6-34 21zm52-23 38-47 13-6 147-8-59 15-89-3zm69 28 35-22 169-24 4 6-174 25z" />
			<path fill="#e33812" d="m9 100 122 3 8 55-130-7zm197 28 72-16-2 22-67 16zm106-50 30-8 1 13-21 5z" />
			<path fill="#112e3d" d="m72 70 34-41q2-3 9-3l88 3-42 47zm104 5 38-45q3-4 10-5l57-5q8-1 13 5l27 30z" />
			<path fill="#477381" d="m78 68 32-39 86 3-9 12-45-1-17 27zm108 2 33-40 25-2-38 40zm69-9 5-34 20-2-5 33z" />
			<path fill="#a1d3cb" d="m80 68 32-39h32l-33 40zm50-22 16-17h11l-19 17zm68 10 22-26 17-1-15 17zm63-28 11-2-9 16z" />
			<path fill="#fff1cf" d="m100 42 10-13 86 3-9 12zm122-12 27-2-1 4-29 3z" />
			<path fill="#0c2231" d="m110 68 5-19 1 20 28 2 4-15-1 17zm-65 3-8-8-10 3 1 8 15 2zm141-4-4-9-17 1-4 8 3 4 14 1 3 6 9-1z" />
			<path fill="#ff6727" d="m164 64 3-4 13-1 1 5z" />
			<path fill="#fff1cf" d="M204 111 331 65l-12 12-110 48zm-179-18 36-15 18 1-38 16zm89 4 26-15 12 1-23 15z" />
			<path fill="#0c2231" d="m203 106 83-28-10 9-71 26zm5 33 69-17v9l-68 17zm-9-59 15-3-1 4-15 3zm37-6 13-2v4l-13 2zM76 85l25 1-4 3-26-1zm-8 5 25 1-5 3-27-2z" />
			<path fill="none" stroke="#983d20" strokeWidth="1.5" d="M255 66l-1 55-45 10m-29-53 2 23" />
			<g transform="translate(230 103) skewY(-11) scale(.83 1)">
				<circle r="24" fill="#fff4d3" />
				{/* Race number 52, drawn as part of the livery. */}
				<path fill="#0a2531" d="M-17-12h15v5h-10v4h7l3 3v9l-3 3h-13V7h10V2h-9ZM2-12h12l4 4v7L8 6v1h10v5H2V3l10-7v-3H2Z" />
			</g>
			<path fill="#0a2531" d="m8 101 123 5 4 30-129-7zm-5 30 135 7-1 15-130-8zm4 17 132 8-1 7-128-7zm323-78 11-4 2 13-12 5zm2 22 15-4v12l-12 3z" />
			<path fill="#61838a" d="m11 104 117 5-3 3-114-5zm40 10 40 1v4l-40-2zm-4 7 47 2v3l-48-2zm-31 17 85 5-38 1z" />
			<path fill="#ffcd3c" d="m9 124 17 1v4l-17-1zm105 5 16 1v5l-16-1z" />
			<path fill="#f7351d" d="m333 72 8-3 1 8-9 3z" />
			{/* Project over the bumper, then paint each lens at its beam origin. */}
			<g className="stage-beams" fill="#ffdb75">
				{lamps.map(({ x, y }) => (
					<use key={x} href="#stage-beam" x={x} y={y} />
				))}
			</g>
			{lamps.map(({ x, y, lens }) => (
				<use key={x} href={`#stage-${lens}`} x={x} y={y} />
			))}
		</g>
	);
}

function RallyCar() {
	return (
		<g className="stage-car">
			<g transform="translate(893 553) scale(1.07)">
				<path fill="#091f2f" d="M-87 185 70 145l272-56 41 22-187 69z" />
				<g fill="#0a1f2c">
					<path d="M9 123 338 65l3 40-166 64-138-6-22-11Z" />
					<ellipse cx="45" cy="141" rx="26" ry="30" />
					<ellipse cx="160" cy="145" rx="29" ry="32" />
					<ellipse cx="293" cy="117" rx="24" ry="28" />
				</g>
				<Wheel transform="translate(173 145) skewY(-9) scale(.84 1)" />
				<Wheel transform="translate(305 117) skewY(-8) scale(.67 .87)" />
				<CarBody />
			</g>
		</g>
	);
}

function NearBank() {
	return (
		<g fill="var(--shade)">
			<use href="#stage-fir" transform="translate(186 790) scale(.99 1.05)" />
			<use href="#stage-fir" transform="translate(116 801) scale(1.32 1.09)" />
			<use href="#stage-fir" transform="translate(16 810) scale(2.05 1.98)" />
			<path d="M0 716q135 77 310 29L0 880zm1112 164 152-74-19-4 127-63-32 4 61-36 26-60 12 14 21-55 68-14 72-88v376z" />
			<use href="#stage-fir" transform="translate(1568 788) scale(2.4 2.02)" />
			<path fill="var(--pine)" d="m1188 880 209-100-30 3 88-56 43-19-7-6 109-53v49l-97 48 27-7zM0 839l119-61-23-1 110-31-63 39z" />
			<path fill="var(--grass)" d="m1371 874 70-44-21 1 101-48-35 27 70-16zm139-33 90-35v20zM0 807l71-36-20 18z" />
		</g>
	);
}

export function StageArt() {
	return (
		<svg className="stage-art" viewBox="0 0 1600 880" aria-hidden="true" focusable="false">
			<Sky />
			<Forest />
			<Road />
			<RallySign />
			<RallyCar />
			<NearBank />
		</svg>
	);
}
