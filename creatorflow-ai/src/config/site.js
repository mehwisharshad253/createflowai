export const SITE_CONFIG = {
  appName: 'CreatorFlow AI',
  supportEmail: import.meta.env.VITE_SUPPORT_EMAIL || 'mehwisharshad253@gmail.com',
  // Set VITE_COMMUNITY_URL in Vercel to your real WhatsApp Group or Discord invite link.
  // Until then, clicking "Join Community" opens a working email invite request (no broken links).
  communityUrl: import.meta.env.VITE_COMMUNITY_URL || '',
  communityLabel: import.meta.env.VITE_COMMUNITY_LABEL || 'Seller Community',
  get communityHref() {
    if (this.communityUrl) return this.communityUrl
    return `mailto:${this.supportEmail}?subject=${encodeURIComponent(
      'Join CreatorFlow AI Seller Community (WhatsApp / Discord)'
    )}`
  },
  get supportMailto() {
    return `mailto:${this.supportEmail}?subject=${encodeURIComponent('CreatorFlow AI Support')}`
  },
}
