/**
 * Send2Me - Dynamic URL Configuration
 * Copyright (c) 2026 Gaurav Patil
 * Licensed under MIT License
 * https://gauravpatil.site
 *
 * Centralized URL management
 * All URLs are configurable via environment variables
 */

// ============================================================================
// APP URLS - Main application URLs
// ============================================================================

/**
 * Base URL of the application
 * Used for: metadata, canonical URLs, OG tags
 */
export const APP_URLS = {
  /**
   * Main application base URL
   * Env: NEXT_PUBLIC_BASE_URL
   */
  BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || 'https://send2me.eu.cc',

  /**
   * App name for display purposes
   * Env: NEXT_PUBLIC_APP_NAME
   */
  APP_NAME: process.env.NEXT_PUBLIC_APP_NAME || 'Send2Me',

  /**
   * App description for SEO
   * Env: NEXT_PUBLIC_APP_DESCRIPTION
   */
  APP_DESCRIPTION:
    process.env.NEXT_PUBLIC_APP_DESCRIPTION ||
    'Blazing fast peer-to-peer file transfer and live folder sync. Send files up to 10GB directly between devices.',

  /**
   * Official Production Windows Desktop Installer (v0.0.1 Base) hosted on GPHost R2
   */
  DESKTOP_DOWNLOAD_URL:
    process.env.NEXT_PUBLIC_DESKTOP_DOWNLOAD_URL || 'https://gphost.eu.cc/raw/send2me-desktop',
  DESKTOP_SHARE_URL:
    process.env.NEXT_PUBLIC_DESKTOP_SHARE_URL || 'https://gphost.eu.cc/f/send2me-desktop',
  DESKTOP_PORTAL_URL:
    process.env.NEXT_PUBLIC_DESKTOP_PORTAL_URL || 'https://send2me.apps.gauravpatil.site',
  APPS_HUB_URL: 'https://apps.gauravpatil.site',
  DESKTOP_SETUP_FILENAME: 'Send2MeSetup.exe',
  DESKTOP_VERSION: 'v0.0.1',
  DESKTOP_SIZE_LABEL: '33.05 MB',
  DESKTOP_SHA256: '80e56ad7290dad0563cde843d035488c56cebae4f32dd651da3ad22c2e296148',
} as const

// ============================================================================
// DEVELOPER/CONTACT URLS - Personal/Portfolio links
// ============================================================================

export const DEVELOPER_URLS = {
  /**
   * Developer's portfolio website
   * Env: NEXT_PUBLIC_DEVELOPER_URL
   */
  PORTFOLIO: process.env.NEXT_PUBLIC_DEVELOPER_URL || 'https://gauravpatil.site',

  /**
   * Developer's GitHub profile
   * Env: NEXT_PUBLIC_DEVELOPER_GITHUB
   */
  GITHUB: process.env.NEXT_PUBLIC_DEVELOPER_GITHUB || 'https://github.com/AspiringWebGaurav',

  /**
   * Native Rust Desktop source repository
   */
  DESKTOP_GITHUB: 'https://github.com/AspiringWebGaurav/send2me-rust-app',

  /**
   * Developer's Twitter handle (without @)
   * Env: NEXT_PUBLIC_DEVELOPER_TWITTER
   */
  TWITTER_HANDLE: process.env.NEXT_PUBLIC_DEVELOPER_TWITTER || 'gauravpatil',

  /**
   * Developer's name for display
   * Env: NEXT_PUBLIC_DEVELOPER_NAME
   */
  NAME: process.env.NEXT_PUBLIC_DEVELOPER_NAME || 'Gaurav Patil',
} as const

// ============================================================================
// WEBRTC/STUN/TURN SERVER URLS - Connection infrastructure
// ============================================================================

export const WEBRTC_URLS = {
 /**
 * STUN servers for NAT traversal
 * Env: NEXT_PUBLIC_STUN_SERVERS (comma-separated)
 */
 STUN_SERVERS: (process.env.NEXT_PUBLIC_STUN_SERVERS || 
 'stun:stun.l.google.com:19302,stun:stun1.l.google.com:19302'
 ).split(',').map(url => url.trim()),
 
 /**
 * TURN server URL (primary)
 * Env: NEXT_PUBLIC_TURN_URL
 */
 TURN_URL: process.env.NEXT_PUBLIC_TURN_URL || null,
 
 /**
 * TURN server username
 * Env: NEXT_PUBLIC_TURN_USERNAME
 */
 TURN_USERNAME: process.env.NEXT_PUBLIC_TURN_USERNAME || null,
 
 /**
 * TURN server credential
 * Env: NEXT_PUBLIC_TURN_CREDENTIAL
 */
 TURN_CREDENTIAL: process.env.NEXT_PUBLIC_TURN_CREDENTIAL || null,
 
 /**
 * Fallback TURN servers (used when primary TURN is not configured)
 * Env: NEXT_PUBLIC_FALLBACK_TURN_URLS (comma-separated)
 * Env: NEXT_PUBLIC_FALLBACK_TURN_USERNAME
 * Env: NEXT_PUBLIC_FALLBACK_TURN_CREDENTIAL
 */
 FALLBACK_TURN: {
 URLS: (process.env.NEXT_PUBLIC_FALLBACK_TURN_URLS ||
 ''
 ).split(',').filter(url => url.trim()).map(url => url.trim()),
 USERNAME: process.env.NEXT_PUBLIC_FALLBACK_TURN_USERNAME || '',
 CREDENTIAL: process.env.NEXT_PUBLIC_FALLBACK_TURN_CREDENTIAL || '',
 },
} as const

// ============================================================================
// SOCIAL/SHARING URLS - Social media and sharing
// ============================================================================

export const SOCIAL_URLS = {
 /**
 * Twitter share intent URL (base)
 */
 TWITTER_SHARE: 'https://twitter.com/intent/tweet',
 
 /**
 * LinkedIn share URL (base)
 */
 LINKEDIN_SHARE: 'https://www.linkedin.com/sharing/share-offsite/',
 
 /**
 * Get Twitter profile URL
 */
 getTwitterProfile: (handle?: string) => 
 `https://twitter.com/${handle || DEVELOPER_URLS.TWITTER_HANDLE}`,
 
 /**
 * Get GitHub profile URL
 */
 getGitHubProfile: (username?: string) => 
 username || DEVELOPER_URLS.GITHUB,
} as const

// ============================================================================
// HELPER FUNCTIONS - URL utilities
// ============================================================================

/**
 * Get the full URL for a given path
 */
export function getFullUrl(path: string = ''): string {
 const base = APP_URLS.BASE_URL
 const normalizedPath = path.startsWith('/') ? path : `/${path}`
 return `${base}${normalizedPath}`
}

/**
 * Get the OG image URL
 */
export function getOgImageUrl(): string {
 return getFullUrl('/og-image.png')
}

/**
 * Get canonical URL for a page
 */
export function getCanonicalUrl(path: string = ''): string {
 return getFullUrl(path)
}

/**
 * Get Twitter profile URL
 */
export function getTwitterUrl(): string {
 return SOCIAL_URLS.getTwitterProfile()
}

/**
 * Get GitHub profile URL
 */
export function getGitHubUrl(): string {
 return SOCIAL_URLS.getGitHubProfile()
}

/**
 * Get portfolio URL
 */
export function getPortfolioUrl(): string {
 return DEVELOPER_URLS.PORTFOLIO
}

/**
 * Generate ICE servers configuration for WebRTC
 */
export function getIceServers(): RTCIceServer[] {
 const iceServers: RTCIceServer[] = []
 
 // Add STUN servers
 for (const stunUrl of WEBRTC_URLS.STUN_SERVERS) {
 iceServers.push({ urls: stunUrl })
 }
 
 // Add primary TURN server if configured
 if (WEBRTC_URLS.TURN_URL && WEBRTC_URLS.TURN_USERNAME && WEBRTC_URLS.TURN_CREDENTIAL) {
 iceServers.push({
 urls: WEBRTC_URLS.TURN_URL,
 username: WEBRTC_URLS.TURN_USERNAME,
 credential: WEBRTC_URLS.TURN_CREDENTIAL,
 })
 } else if (WEBRTC_URLS.FALLBACK_TURN.URLS.length > 0 && WEBRTC_URLS.FALLBACK_TURN.USERNAME && WEBRTC_URLS.FALLBACK_TURN.CREDENTIAL) {
 // Add fallback TURN servers
 for (const turnUrl of WEBRTC_URLS.FALLBACK_TURN.URLS) {
 iceServers.push({
 urls: turnUrl,
 username: WEBRTC_URLS.FALLBACK_TURN.USERNAME,
 credential: WEBRTC_URLS.FALLBACK_TURN.CREDENTIAL,
 })
 }
 }
 
 return iceServers
}

// ============================================================================
// TYPE EXPORTS
// ============================================================================

export type AppUrls = typeof APP_URLS
export type DeveloperUrls = typeof DEVELOPER_URLS
export type WebRtcUrls = typeof WEBRTC_URLS
export type SocialUrls = typeof SOCIAL_URLS