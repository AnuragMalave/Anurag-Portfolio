export type SchaefflerPrototype = {
  url: string;
  embedUrl: string | null;
};

const figmaHosts = new Set(["figma.com", "www.figma.com", "embed.figma.com"]);

export function resolveSchaefflerPrototype(
  configuredUrl: string | null | undefined,
  embedEnabled = false,
): SchaefflerPrototype | null {
  if (!configuredUrl?.trim()) return null;

  try {
    const url = new URL(configuredUrl.trim());
    const prototypePath = /^\/proto\/([a-zA-Z0-9_-]+)(?:\/|$)/.exec(url.pathname);
    if (
      url.protocol !== "https:" ||
      !figmaHosts.has(url.hostname) ||
      url.username || url.password || url.port ||
      !prototypePath ||
      /^(?:FILE_ID|FILE_KEY|YOUR_FILE_ID|YOUR_FILE_KEY|YOUR_FIGMA_FILE_ID|PASTE_YOUR_FIGMA_PROTOTYPE_LINK_HERE)$/i.test(prototypePath[1]) ||
      ["node-id", "starting-point-node-id"].some((parameter) => /^(?:\.{3}|…|NODE_ID|YOUR_NODE_ID)$/i.test(url.searchParams.get(parameter) ?? ""))
    ) return null;

    url.hostname = "www.figma.com";
    url.searchParams.delete("embed-host");

    let embedUrl: string | null = null;
    if (embedEnabled) {
      // Figma's supported embed URL format; preserve the prototype's flow IDs.
      // https://developers.figma.com/docs/embeds/embed-figma-prototype/
      const embed = new URL(url);
      embed.hostname = "embed.figma.com";
      embed.searchParams.set("embed-host", "anurag-portfolio");
      if (!embed.searchParams.has("scaling")) embed.searchParams.set("scaling", "contain");
      embedUrl = embed.href;
    }

    return { url: url.href, embedUrl };
  } catch {
    return null;
  }
}
