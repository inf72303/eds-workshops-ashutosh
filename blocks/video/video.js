function getEmbedUrl(url) {
  const { hostname, pathname, searchParams } = url;

  if (hostname === 'youtu.be') {
    const videoId = pathname.slice(1);
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  }

  if (hostname === 'www.youtube.com' || hostname === 'youtube.com') {
    const videoId = searchParams.get('v');
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  }

  if (hostname === 'player.vimeo.com') {
    return url.href;
  }

  if (hostname === 'vimeo.com') {
    const videoId = pathname.split('/').filter(Boolean).at(-1);
    return videoId ? `https://player.vimeo.com/video/${videoId}` : null;
  }

  return null;
}

function createVideo(url) {
  const video = document.createElement('video');
  video.src = url.href;
  video.controls = true;
  video.preload = 'metadata';
  video.playsInline = true;
  return video;
}

function createEmbed(url) {
  const embedUrl = getEmbedUrl(url);
  if (!embedUrl) return null;

  const iframe = document.createElement('iframe');
  iframe.src = embedUrl;
  iframe.title = 'Video player';
  iframe.allow = 'autoplay; fullscreen; picture-in-picture';
  iframe.allowFullscreen = true;
  return iframe;
}

export default function decorate(block) {
  const source = block.querySelector('a[href]');
  if (!source) return;

  const url = new URL(source.href);
  const player = getEmbedUrl(url) ? createEmbed(url) : createVideo(url);

  if (!player) return;

  block.replaceChildren(player);
}
