const FALLBACK_SITE_URL = "https://fatimahhassan.vercel.app";

export const siteUrl = (
  import.meta.env.VITE_SITE_URL as string | undefined
)?.replace(/\/+$/, "") ?? FALLBACK_SITE_URL;