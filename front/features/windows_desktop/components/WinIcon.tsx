'use client';

import { useDraggable } from '@dnd-kit/react';
import Image from 'next/image';

type Props = {
	id: string;
	label: string;
	icon: string;
	x: number;
	y: number;
	onOpen: () => void;
};

function DesktopIcon({ id, label, icon, x, y, onOpen }: Props) {
	const { ref, isDragging } = useDraggable({ id });

	return (
		<div
			ref={ref}
			onDoubleClick={onOpen}
			style={{
				position: 'absolute',
				left: x,
				top: y,
			}}
			className={`flex w-20 flex-col items-center gap-1 p-2 cursor-pointer ${
				isDragging ? 'opacity-60' : ''
			}`}>
			<Image
				src="/windows/text-document_windows.png"
				alt="About"
				width={40}
				height={40}
			/>
			<span className="text-sm text-center">{label}</span>
		</div>
	);
}

export default DesktopIcon;
