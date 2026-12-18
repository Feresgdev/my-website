import React from 'react';
import WinDivider from './WinDivider';
import WinButton from './WinButton';

function TaskBar() {
	return (
		<div className="pb-0.2 flex justify-between bottom-0 w-full fixed z-50 h-9 bg-[#C0C0C0] border-b-0 border-t-white border-r-white border-l-white border outline-1 outline-[#dfdfdf]">
			<WinButton /> <WinDivider />
		</div>
	);
}

export default TaskBar;
