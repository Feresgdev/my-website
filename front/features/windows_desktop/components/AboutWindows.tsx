'use client';

import Image from 'next/image';
import WinWindows from './WinWindows';

type Props = {
	windowId: string;
	onClose: () => void;
};

function AboutWindow({ windowId, onClose }: Props) {
	return (
		<WinWindows
			windowId={windowId}
			onClose={onClose}
			icon={
				<Image
					src="/windows/text-document_windows.png"
					alt="About"
					width={18}
					height={18}
				/>
			}>
			<div className="p-4 flex flex-col gap-4">
				<h1 className="text-xl font-bold">About Me</h1>

				<Image
					src="/windows/text-document_windows.png"
					alt="My profile"
					width={120}
					height={120}
				/>

				<p>
					Hello! I'm a developer who loves building web applications and
					experimenting with technology.
				</p>

				<button className="border-2 px-4 py-1 w-fit">Contact Me</button>
			</div>
		</WinWindows>
	);
}

export default AboutWindow;
