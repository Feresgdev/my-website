import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

import { Pixelify_Sans } from 'next/font/google';

const pixelify = Pixelify_Sans({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-pixelify',
	display: 'swap',
});

export const metadata: Metadata = {
	title: 'website of feres',
	description: 'welcome to my website',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html lang="en" className={`${pixelify.variable}  h-full antialiased`}>
			<body className="min-h-full flex flex-col">{children}</body>
		</html>
	);
}
