import config from "@config/site.config.json";

const site = new URL(config.baseUrl);
const siteHost = site.host.replace(/^www\./, "");

export function isExternalWebLink(href?: string | URL | null): boolean {
  if (!href) return false;
  try {
    const url = new URL(href, site);
    return (url.protocol === "http:" || url.protocol === "https:") &&
      url.host.replace(/^www\./, "") !== siteHost;
  } catch {
    return false;
  }
}
