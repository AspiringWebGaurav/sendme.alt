'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navbar } from '@/layout/Navbar'
import { Footer } from '@/layout/Footer'
import { APP_URLS } from '@/core/urls'
import {
  Download,
  ExternalLink,
  ShieldCheck,
  Zap,
  Lock,
  Copy,
  Check,
  Eye,
  EyeOff,
  Globe,
} from 'lucide-react'

export default function DownloadClient() {
  const [startingDownload, setStartingDownload] = useState(false)
  const [showHash, setShowHash] = useState(false)
  const [copiedHash, setCopiedHash] = useState(false)

  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(APP_URLS.DESKTOP_SHA256)
      setCopiedHash(true)
      setTimeout(() => setCopiedHash(false), 2000)
    } catch {}
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-bg-primary text-text-primary relative">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <Navbar variant="landing" />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 flex flex-col items-center justify-center text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Production Release &bull; {APP_URLS.DESKTOP_VERSION}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
          Send2Me for Windows
        </h1>

        <p className="mt-3 text-sm sm:text-base text-text-secondary max-w-xl leading-relaxed">
          Native Rust &amp; Tauri v2 desktop client for direct peer-to-peer file transfers up to 10GB and live folder synchronization with zero cloud storage.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-xl">
          <a
            href={APP_URLS.DESKTOP_DOWNLOAD_URL}
            download={APP_URLS.DESKTOP_SETUP_FILENAME}
            data-downex-bypass="true"
            onClick={() => {
              setStartingDownload(true)
              setTimeout(() => setStartingDownload(false), 2200)
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-purple-500/20 transition-all active:scale-[0.98]"
          >
            <Download className={`w-4 h-4 ${startingDownload ? 'animate-bounce' : ''}`} />
            <span>
              {startingDownload
                ? `Downloading ${APP_URLS.DESKTOP_SETUP_FILENAME}...`
                : `Download ${APP_URLS.DESKTOP_SETUP_FILENAME} (${APP_URLS.DESKTOP_VERSION})`}
            </span>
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
          <span>{APP_URLS.DESKTOP_SETUP_FILENAME} &bull; {APP_URLS.DESKTOP_SIZE_LABEL} &bull; Win 10/11 x64</span>
          <span>|</span>
          <button
            type="button"
            onClick={() => setShowHash((v) => !v)}
            className="inline-flex items-center gap-1 hover:text-text-primary transition-colors cursor-pointer"
          >
            {showHash ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showHash ? 'Hide SHA-256' : 'SHA-256 Checksum'}</span>
          </button>
          <span>|</span>
          <a
            href={APP_URLS.DESKTOP_SHARE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline hover:text-text-primary transition-colors"
          >
            <span>GPHost CDN</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span>|</span>
          <a
            href={APP_URLS.DESKTOP_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline hover:text-text-primary transition-colors"
          >
            <span>send2me.apps.gauravpatil.site</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {showHash && (
          <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel border border-border-subtle text-xs font-mono text-text-primary max-w-full">
            <span className="truncate select-all">{APP_URLS.DESKTOP_SHA256}</span>
            <button
              type="button"
              onClick={handleCopyHash}
              className="inline-flex items-center gap-1 text-purple-500 font-semibold shrink-0 cursor-pointer"
            >
              {copiedHash ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedHash ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        )}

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
