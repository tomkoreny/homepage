"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export function Switcher({ options, active }: {
	options: { id: string; label: string }[];
	active: string;
}) {
	const nav = useRef<HTMLElement>(null);
	useEffect(() => {
		function navigate(event: KeyboardEvent) {
			if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
			if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
			const links = nav.current!.querySelectorAll("a");
			const current = options.findIndex(({ id }) => id === active);
			const step = event.key === "ArrowLeft" ? -1 : 1;
			event.preventDefault();
			links[(current + step + links.length) % links.length].click();
		}
		window.addEventListener("keydown", navigate);
		return () => window.removeEventListener("keydown", navigate);
	}, [active, options]);

	return (
		<nav ref={nav} className="study-switcher" aria-label="Homepage designs">
			{options.map(({ id, label }) => (
				<Link
					key={id}
					href={`/design-lab?v=${id}`}
					aria-label={`${id.toUpperCase()}. ${label}`}
					aria-current={id === active ? "page" : undefined}
					onNavigate={() => window.scrollTo(0, 0)}
				>
					<b>{id.toUpperCase()}</b><span>{label}</span>
				</Link>
			))}
		</nav>
	);
}
