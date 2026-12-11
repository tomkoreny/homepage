import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfilePage } from "../profile-page";
import { Stage } from "../stage";
import { Letter, PasteUp, Shell, Split } from "./openings";
import { Rack } from "./rack";
import { Rally } from "./rally";
import { Switcher } from "./switcher";
import "./lab.css";

export const metadata: Metadata = {
	title: "Homepage studies",
	robots: { index: false, follow: false },
};

const studies = [
	{ id: "a", label: "Rally", view: Rally },
	{ id: "b", label: "Split", view: Split },
	{ id: "c", label: "Paste-up", view: PasteUp },
	{ id: "d", label: "Letter", view: Letter },
	{ id: "e", label: "Stage", view: Stage },
	{ id: "f", label: "Rack", view: Rack },
	{ id: "g", label: "Shell", view: Shell },
];
const options = studies.map(({ id, label }) => ({ id, label }));

export default async function DesignLab({ searchParams }: {
	searchParams: Promise<{ v?: string | string[] }>;
}) {
	const { v = "e" } = await searchParams;
	const study = studies.find(({ id }) => id === v);
	if (process.env.HOMEPAGE_LAB !== "1" || !study) notFound();
	const View = study.view;

	return (
		<>
			<Switcher options={options} active={study.id} />
			{View === Stage || View === Rally ? (
				<View />
			) : (
				<ProfilePage className={`study-${study.id}`}><View /></ProfilePage>
			)}
		</>
	);
}
