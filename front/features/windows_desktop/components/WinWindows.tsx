'use client';

import type { ReactNode } from 'react';

import {
	Window,
	WindowFrame,
	TitleBar,
	Title,
	WindowControls,
	Content,
	ResizeHandles,
	useWindowManager,
} from 'glazier';

type WinWindowsProps = {
	windowId: string;
	children: ReactNode;
	icon?: ReactNode;
	minWidth?: number;
	minHeight?: number;
	onClose: () => void;
};

function WinWindows({
	windowId,
	children,
	icon,
	minWidth = 300,
	minHeight = 200,
	onClose,
}: WinWindowsProps) {
	const { closeWindow } = useWindowManager();

	return (
		<Window id={windowId} className="absolute">
			<WindowFrame
				windowId={windowId}
				enableDoubleClickMaximize
				enableSnapToEdges
				className="h-full w-full bg-[#c0c0c0]">
				<TitleBar className="flex h-7 items-center justify-between bg-[#000080] px-1 text-white">
					<div className="flex items-center gap-2">
						{icon}
						<Title className="text-sm font-bold" />
					</div>

					<div className="flex items-center gap-1">
						<WindowControls controls={['minimize', 'maximize']} />
						<button
							type="button"
							aria-label="Close"
							onPointerDown={(e) => e.stopPropagation()}
							onClick={onClose}
							className="flex h-5 w-5 items-center justify-center border-2 border-white border-b-black border-r-black bg-[#c0c0c0] text-sm font-bold leading-none text-black active:border-black active:border-b-white active:border-r-white">
							×
						</button>
					</div>
				</TitleBar>

				<Content className="h-full overflow-auto">{children}</Content>

				<ResizeHandles
					windowId={windowId}
					minWidth={minWidth}
					minHeight={minHeight}
				/>
			</WindowFrame>
		</Window>
	);
}

export default WinWindows;
