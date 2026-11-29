import Link from 'next/link'
import { Github, Globe } from 'lucide-react'
import { APP_URLS, DEVELOPER_URLS } from '@/core/urls'

export function Footer() {
  return (
    <footer className="w-full mt-auto border-t border-border-subtle/30 py-4 sm:py-5 px-4 sm:px-6 lg:px-8 text-xs sm:text-sm text-text-secondary flex flex-col md:flex-row items-center justify-between gap-3 z-30 relative backdrop-blur-md bg-transparent shrink-0">
      <div className="flex items-center gap-2 text-xs sm:text-sm text-text-muted whitespace-nowrap shrink-0">
        <span>&copy; {new Date().getFullYear()} Send2Me</span>
        <span>&middot;</span>
        <span>
          Built by{' '}
          <a
            href={DEVELOPER_URLS.PORTFOLIO}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-text-primary hover:text-purple-400 transition-colors"
          >
            Gaurav Patil
          </a>
        </span>
      </div>
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-3.5 sm:gap-5 text-xs sm:text-[13px] whitespace-nowrap shrink-0">
        <Link href="/download" className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline transition-colors">Windows App</Link>
        <a href={APP_URLS.APPS_HUB_URL} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-primary transition-colors">Apps Hub</a>
        <Link href="/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-primary transition-colors">Privacy</Link>
        <Link href="/legal/terms" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-primary transition-colors">Terms</Link>
        <Link href="/legal/aup" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-primary transition-colors">Acceptable Use</Link>
        <div className="flex items-center gap-2 sm:pl-3.5 sm:border-l border-border-subtle/60">
          <a href={DEVELOPER_URLS.GITHUB} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-primary transition-colors p-1.5 rounded-full hover:bg-bg-elevated/60" title="GitHub">
            <Github className="w-4 h-4" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href={DEVELOPER_URLS.PORTFOLIO} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-text-primary transition-colors p-1.5 rounded-full hover:bg-bg-elevated/60" title="Portfolio">
            <Globe className="w-4 h-4" />
            <span className="sr-only">Portfolio</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

