'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

function WinButton() {
	const [isOpen, setIsOpen] = useState(false);
	const menuRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		}

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	return (
		<div ref={menuRef} className="relative">
			<button
				onClick={() => setIsOpen(!isOpen)}
				aria-expanded={isOpen}
				className={`
					flex justify-center items-center font-bold
					m-0.5 mb-1 px-1 py-0.5
					border-2
					${
						isOpen
							? 'bg-[#dfdfdf] border-[rgb(128,128,128)_rgb(223,223,223)_rgb(223,223,223)_rgb(128,128,128)] [box-shadow:1px_1px_0_#000_inset]'
							: 'border-[rgb(223,223,223)_rgb(128,128,128)_rgb(128,128,128)_rgb(223,223,223)] [box-shadow:1px_1px_0_var(--ButtonHilight)_inset,-1px_-1px_0_var(--ButtonShadow)_inset]'
					}
				`}>
				<Image
					src="/windows/win_start.png"
					alt="Start"
					width={24}
					height={24}
				/>
				<span className="ml-1">Start</span>
			</button>

			{/* Start Menu */}
			{isOpen && (
				<div className="absolute bottom-full left-0 z-50 w-50 bg-[#c0c0c0] border border-[rgb(223,223,223)_rgb(64,64,64)_rgb(64,64,64)_rgb(223,223,223)] shadow-[2px_2px_0_#000] p-1">
					{/* Menu Header */}
					<div className="flex items-center gap-2 bg-[#000080] text-white p-2 mb-1">
						<Image
							src="/windows/win_start.png"
							alt="Windows"
							width={32}
							height={32}
						/>
						<span className="font-bold">Feres's OS</span>
					</div>

					{/* Menu Items */}
					<div className="flex flex-col">
						{[
							'Programs',
							'Documents',
							'Settings',
							'Find',
							'Help',
							'Run...',
						].map((item) => (
							<button
								key={item}
								onClick={() => setIsOpen(false)}
								className="text-left px-3 py-1 hover:bg-[#000080] hover:text-white cursor-pointer">
								{item}
							</button>
						))}
					</div>

					<div className="border-t border-[#808080] mt-1 pt-1">
						<button
							onClick={() => setIsOpen(false)}
							className="w-full text-left px-3 py-1 hover:bg-[#000080] hover:text-white cursor-pointer">
							Shut Down...
						</button>
					</div>
				</div>
			)}
		</div>
	);
}

export default WinButton;
