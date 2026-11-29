import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { NotificationProvider } from '@/state/NotificationContext'
import { APP_URLS } from '@/core/urls'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
 metadataBase: new URL(APP_URLS.BASE_URL),
 title: {
 default: 'Send2Me — Secure P2P File Transfer',
 template: '%s | Send2Me'
 },
 description: 'Blazing fast peer-to-peer encrypted file transfer and live folder sync. No servers, no file limits, no sign-up required. Available on Web and Windows.',
 keywords: ['Send2Me', 'file transfer', 'p2p', 'peer-to-peer', 'encrypted', 'webrtc', 'send files', 'large files', 'secure transfer', 'zero knowledge'],
 authors: [{ name: 'Gaurav Patil', url: 'https://gauravpatil.site' }],
 creator: 'Gaurav Patil',
 openGraph: {
 type: 'website',
 locale: 'en_US',
 url: APP_URLS.BASE_URL,
 title: 'Send2Me — Secure P2P File Transfer',
 description: 'Blazing fast peer-to-peer encrypted file transfer and live folder sync. No servers, no file limits, no sign-up required.',
 siteName: 'Send2Me',
 },
 twitter: {
 card: 'summary_large_image',
 title: 'Send2Me — Secure P2P File Transfer',
 description: 'Blazing fast peer-to-peer encrypted file transfer and live folder sync. No servers, no file limits, no sign-up required.',
 creator: '@gauravpatil',
 },
 robots: {
 index: true,
 follow: true,
 googleBot: {
 index: true,
 follow: true,
 'max-video-preview': -1,
 'max-image-preview': 'large',
 'max-snippet': -1,
 },
 },
 manifest: '/manifest.json',
 icons: {
 icon: [
 { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
 { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
 ],
 apple: [
 { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
 { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
 ],
 },
 appleWebApp: {
 title: 'Send2Me',
 statusBarStyle: 'black-translucent',
 capable: true,
 },
}

export const viewport: Viewport = {
 width: 'device-width',
 initialScale: 1,
 maximumScale: 5,
 viewportFit: 'cover',
 themeColor: [
 { media: '(prefers-color-scheme: light)', color: '#fafafa' },
 { media: '(prefers-color-scheme: dark)', color: '#09090b' },
 ],
}

import { ThemeProvider } from '@/components/ThemeProvider'
import { ServiceWorkerRegistration } from '@/components/ServiceWorkerRegistration'

export default function RootLayout({
 children,
}: {
 children: React.ReactNode
}) {
 return (
 <html lang="en" suppressHydrationWarning>
 <body className={`${inter.className} bg-bg-primary text-text-primary overflow-hidden h-[100dvh] w-full m-0 p-0`}>
 <ThemeProvider
 attribute="class"
 defaultTheme="light"
 enableSystem={false}
 disableTransitionOnChange={false}
 >
 <NotificationProvider>
 {children}
 </NotificationProvider>
 <ServiceWorkerRegistration />
 </ThemeProvider>
 </body>
 </html>
 )
}
