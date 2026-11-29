import type { Metadata } from 'next'
import DownloadClient from './DownloadClient'
import { APP_URLS } from '@/core/urls'

export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'Download Send2Me for Windows (v0.0.1)',
  description:
    'Download Send2MeSetup.exe (v0.0.1) for Windows 10/11 x64. Direct peer-to-peer file transfers up to 10GB and live folder sync via Rust, Tauri, and Iroh QUIC.',
  alternates: {
    canonical: `${APP_URLS.BASE_URL}/download`,
  },
  openGraph: {
    title: 'Download Send2Me for Windows (v0.0.1)',
    description:
      'Direct peer-to-peer file transfer and live folder sync for Windows 10/11 x64.',
    url: `${APP_URLS.BASE_URL}/download`,
    siteName: 'Send2Me',
  },
}

export default function DownloadPage() {
  return <DownloadClient />
}
