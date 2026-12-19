import React from "react";

/** Fixed size of every grid box in the background (px). */
const CELL = 18;
const COLS = 24;
const ROWS = 7;

const TEXT = "GENERATING";

export function GeneratingLoader() {
	/**
	 * Deterministic pseudo-random values (stable across server & client render)
	 * so each background box flickers on its own rhythm like diffusion noise.
	 */
	const cells = Array.from({ length: COLS * ROWS }, (_, i) => {
		const col = i % COLS;
		const row = Math.floor(i / COLS);
		const s = Math.sin(col * 12.9898 + row * 78.233) * 43758.5453;
		const r = s - Math.floor(s);
		return {
			delay: (r * 2.4).toFixed(2),
			duration: (1.6 + r * 2.4).toFixed(2),
			bright: r > 0.82,
		};
	});

	return (
		<div
			className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950 shadow-lg shadow-black/40"
			style={{ width: COLS * CELL, height: ROWS * CELL }}
		>
			{/* Background grid of fixed-size boxes */}
			<div
				className="absolute inset-0 grid"
				style={{ gridTemplateColumns: `repeat(${COLS}, ${CELL}px)` }}
			>
				{cells.map((c, i) => (
					<span
						key={i}
						className={
							c.bright
								? "generating-cell-high shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
								: "generating-cell shadow-[inset_0_0_0_1px_rgba(255,255,255,0.035)]"
						}
						style={{
							animationDelay: `${c.delay}s`,
							animationDuration: `${c.duration}s`,
						}}
					/>
				))}
			</div>

			{/* Vignette so the center box pops */}
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.6),transparent_70%)]" />

			{/* CENTER: GENERATING — each letter unit blinks its content in sequence */}
			<div className="absolute inset-0 flex items-center justify-center">
				<div className="flex items-center gap-[3px] rounded-xl border border-zinc-700/60 bg-zinc-950/85 px-3 py-2 shadow-xl shadow-black/50 backdrop-blur-sm">
					{TEXT.split("").map((ch, i) => (
						<span
							key={i}
							className="generating-blink flex h-6 w-6 items-center justify-center rounded-[5px] border border-zinc-800 bg-zinc-900/60 font-mono text-[13px] font-bold text-violet-300"
							style={{ animationDelay: `${(i * 0.18 - 1.8).toFixed(2)}s` }}
						>
							{ch}
						</span>
					))}
				</div>
			</div>
		</div>
	);
}
