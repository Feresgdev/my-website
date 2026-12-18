'use client';

import { useState } from 'react';
import { useWindowManager } from 'glazier';
import DesktopIcon from './WinIcon';
import AboutWindow from './AboutWindows';

function WinDesktop() {
	const { state, openWindow, focusWindow, restoreWindow, closeWindow } =
		useWindowManager();
	const [closedIds, setClosedIds] = useState<Set<string>>(new Set());

	function handleClose(id: string) {
		closeWindow(id);
		setClosedIds((prev) => new Set(prev).add(id));
	}

	function launchWindow(id: string, title: string) {
		setClosedIds((prev) => {
			const next = new Set(prev);
			next.delete(id);
			return next;
		});

		const existing = state.windows.find((window) => window.id === id);

		if (existing) {
			if (existing.displayState === 'minimized') {
				restoreWindow(id);
			} else {
				focusWindow(id);
			}
			return;
		}

		openWindow({
			id,
			title,
			position: { x: 120, y: 80 },
			size: { width: 500, height: 400 },
		});
	}

	return (
		<div className="relative flex-1 w-full">
			<DesktopIcon
				id="about-icon"
				label="About Me"
				icon="/windows/win_start.png"
				x={30}
				y={30}
				onOpen={() => launchWindow('about-window', 'About Me')}
			/>

			{state.windows
				.filter((window) => !closedIds.has(window.id))
				.map((window) => {
					switch (window.id) {
						case 'about-window':
							return (
								<AboutWindow
									key={window.id}
									windowId={window.id}
									onClose={() => handleClose(window.id)}
								/>
							);
						default:
							return null;
					}
				})}
		</div>
	);
}

export default WinDesktop;
