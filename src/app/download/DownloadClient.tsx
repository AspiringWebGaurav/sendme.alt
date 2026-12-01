'use client'

import Link from 'next/link'
import { Navbar } from '@/layout/Navbar'
import { Footer } from '@/layout/Footer'
import {
  ShieldCheck,
  Zap,
  Lock,
  Globe,
  Download,
} from 'lucide-react'
import { APP_URLS } from '@/core/urls'

export default function DownloadClient() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-bg-primary text-text-primary relative">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <Navbar variant="landing" />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 flex flex-col items-center justify-center text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25 mb-5">
          <span>Windows 10/11 x64 &bull; {APP_URLS.DESKTOP_VERSION}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
          Send2Me for Windows
        </h1>

        <p className="mt-3 text-sm sm:text-base text-text-secondary max-w-xl leading-relaxed">
          Direct peer-to-peer file transfers up to 10GB and live folder sync powered by Rust, Tauri, and Iroh QUIC. Zero cloud storage and zero signups.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-xl">
          <a
            href={APP_URLS.DESKTOP_DOWNLOAD_URL}
            download={APP_URLS.DESKTOP_SETUP_FILENAME}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download for Windows ({APP_URLS.DESKTOP_SIZE_LABEL})</span>
          </a>

          <Link
            href="/transfer?mode=send"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full glass-panel hover-glass text-text-primary font-semibold text-sm transition-all"
          >
            <Globe className="w-4 h-4" />
            <span>Open Web Transfer</span>
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-text-muted font-mono">
          <span>Fresh desktop installer arriving soon</span>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full max-w-3xl text-left">
          <div className="p-4 rounded-2xl glass-panel border border-border-subtle">
            <div className="flex items-center gap-2 font-semibold text-sm text-text-primary mb-1">
              <Lock className="w-4 h-4 text-purple-500" />
              <span>Zero Cloud Storage</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              Encrypted direct QUIC and WebRTC peer tunnels move files without central storage servers.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-panel border border-border-subtle">
            <div className="flex items-center gap-2 font-semibold text-sm text-text-primary mb-1">
              <Zap className="w-4 h-4 text-cyan-500" />
              <span>Live Folder Sync</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              Automatically synchronize selected local directories between paired Windows devices.
            </p>
          </div>

          <div className="p-4 rounded-2xl glass-panel border border-border-subtle">
            <div className="flex items-center gap-2 font-semibold text-sm text-text-primary mb-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Silent Dynamic OTA</span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              Hardware AES-GCM verification, S2M tray standby, and atomic rollback-safe updates.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
