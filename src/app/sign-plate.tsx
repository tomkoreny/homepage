import type { ReactNode } from "react";

/** A road sign plate centred on 0,0. The field inside the frame spans 124 by 85. */
export function SignPlate({ field, children }: { field: string; children: ReactNode }) {
	return (
		<g fill="#052f33">
			<rect x="-73" y="-53" width="146" height="107" rx="8" />
			<rect x="-68" y="-49" width="136" height="97" rx="4" fill="#fff3c9" />
			<path fill={field} d="M-62-43H62v85H-62z" />
			{children}
		</g>
	);
}
