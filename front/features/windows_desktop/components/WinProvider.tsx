'use client';

import { WindowManagerProvider } from 'glazier';
import type { ReactNode } from 'react';

type Props = {
	children: ReactNode;
};

function WinProvider({ children }: Props) {
	return <WindowManagerProvider>{children}</WindowManagerProvider>;
}

export default WinProvider;
