"use client";

import { useState } from "react";

const command = "curl tomkoreny.com";

export function CopyCommand() {
	const [feedback, setFeedback] = useState("Copy");
	async function copy() {
		try {
			await navigator.clipboard.writeText(command);
			setFeedback("Copied");
		} catch {
			setFeedback("Select the command to copy");
		}
	}
	return (
		<div>
			<code>{command}</code>
			<button type="button" onClick={copy} onBlur={() => setFeedback("Copy")} aria-live="polite">
				{feedback}
			</button>
		</div>
	);
}
