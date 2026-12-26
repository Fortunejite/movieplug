export const VIDRIFT_EMBED_ORIGIN = "https://embed.vidrift.net";

interface VidRiftCommonOptions {
  title?: string;
  poster?: string | null;
  exit?: boolean;
  autoplay?: boolean;
}

interface VidRiftTvOptions extends VidRiftCommonOptions {
  autonext?: boolean;
  autoskip?: boolean;
}

function buildQueryParams(
  options: VidRiftCommonOptions & { autonext?: boolean; autoskip?: boolean }
): string {
  const params = new URLSearchParams();
  params.set("brandColor", "F20D25");
  params.set("font", "DM Sans");

  if (options.title) {
    params.set("title", options.title);
  }
  if (options.poster && options.poster.startsWith("https://")) {
    params.set("poster", options.poster);
  }
  if (options.exit) {
    params.set("exit", "1");
  }
  if (options.autoplay === false) {
    params.set("autoplay", "0");
  }
  if (typeof options.autonext === "boolean") {
    params.set("autonext", options.autonext ? "1" : "0");
  }
  if (options.autoskip) {
    params.set("autoskip", "1");
  }

  return params.toString();
}

export function getVidRiftMovieUrl(
  tmdbId: number,
  options: VidRiftCommonOptions = {}
): string {
  const query = buildQueryParams({ exit: true, ...options });
  return `${VIDRIFT_EMBED_ORIGIN}/embed/movie/${tmdbId}?${query}`;
}

export function getVidRiftTvUrl(
  tmdbId: number,
  season: number,
  episode: number,
  options: VidRiftTvOptions = {}
): string {
  const query = buildQueryParams({
    exit: true,
    autonext: true,
    autoskip: true,
    ...options,
  });
  return `${VIDRIFT_EMBED_ORIGIN}/embed/tv/${tmdbId}/${season}/${episode}?${query}`;
}
