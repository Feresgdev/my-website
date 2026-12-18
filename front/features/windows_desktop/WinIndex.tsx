import TaskBar from './components/TaskBar';
import WinDesktop from './components/WinDesktop';
import WinProvider from './components/WinProvider';

function WinIndex() {
	return (
		<WinProvider>
			<div className="flex flex-col w-full h-screen overflow-hidden bg-[#fff5b7]">
				<WinDesktop />
				<TaskBar />
			</div>
		</WinProvider>
	);
}

export default WinIndex;
