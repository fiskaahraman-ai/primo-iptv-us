'use client';
import { useEffect, useRef } from 'react';

// Muted loop attached after load. Poster (an <img> in the server markup) stays the LCP element and the fallback.
// No video on reduced motion, Save-Data or slow connections.
export default function HeroVideo({ src }) {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return undefined;
    const c = navigator.connection;
    const skip = matchMedia('(prefers-reduced-motion: reduce)').matches || (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) || (navigator.deviceMemory && navigator.deviceMemory < 2);
    if (skip) return undefined;
    let video;
    const attach = () => {
      video = document.createElement('video');
      video.src = src;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.autoplay = true;
      video.preload = 'none';
      video.setAttribute('aria-hidden', 'true');
      video.tabIndex = -1;
      video.className = 'pmo-hero-video';
      video.addEventListener('playing', () => host.classList.add('is-playing'), { once: true });
      host.appendChild(video);
      video.play().catch(() => {});
    };
    const run = () => ('requestIdleCallback' in window ? requestIdleCallback(attach, { timeout: 2500 }) : setTimeout(attach, 1200));
    if (document.readyState === 'complete') run(); else window.addEventListener('load', run, { once: true });
    return () => { if (video) video.remove(); };
  }, [src]);
  return <div ref={ref} className="pmo-hero-video-host" aria-hidden="true" />;
}
