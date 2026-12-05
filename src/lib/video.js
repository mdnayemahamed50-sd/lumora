export function youtubeId(url) {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export function isDirectFile(url) {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

// ইউটিউব হলে অটো থাম্বনেইল, নাহলে ম্যানুয়াল থাম্বনেইল (থাকলে)
export function getThumb(v) {
  if (v.thumbnail) return v.thumbnail;
  const id = youtubeId(v.url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : '';
}

// Vimeo থেকে অটো থাম্বনেইল
export async function vimeoThumb(url) {
  if (!/vimeo\.com\/\d+/.test(url)) return '';
  try {
    const r = await fetch('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent(url));
    const j = await r.json();
    return j.thumbnail_url || '';
  } catch {
    return '';
  }
}

// returns { type: 'iframe' | 'video', src }
export function getPlayer(url) {
  const yt = youtubeId(url);
  if (yt) return { type: 'iframe', src: `https://www.youtube.com/embed/${yt}?autoplay=1&rel=0` };
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return { type: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };
  if (/facebook\.com|fb\.watch/.test(url))
    return { type: 'iframe', src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true` };
  if (isDirectFile(url)) return { type: 'video', src: url };
  return { type: 'iframe', src: url };
}
