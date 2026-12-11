type LinkCardProps = {
	className?: string;
	description?: string;
	href: string;
	label: string;
	relationship?: string;
	variant: "primary" | "wire";
};

export function LinkCard({
	className = "",
	description,
	href,
	label,
	relationship,
	variant,
}: LinkCardProps) {
	const opensInNewTab = href.startsWith("http");
	const rel = opensInNewTab
		? `noopener noreferrer${relationship ? ` ${relationship}` : ""}`
		: undefined;

	return (
		<a
			href={href}
			target={opensInNewTab ? "_blank" : undefined}
			rel={rel}
			className={`punk-link punk-link-${variant} ${className}`.trim()}
		>
			<strong>{label}</strong>
			{variant === "primary" && (
				<svg
					aria-hidden="true"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth={opensInNewTab ? 3 : 2}
				>
					<path
						d={
							opensInNewTab
								? "M4 20 20 4M5 4h15v15"
								: "M2 5h20v14H2z M2 5l10 8L22 5"
						}
					/>
				</svg>
			)}
			{description && <small>{description}</small>}
			{opensInNewTab && (
				<span className="sr-only"> (opens in a new tab)</span>
			)}
		</a>
	);
}
