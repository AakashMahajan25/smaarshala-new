import { useEffect, useRef } from "react";

/*
 * Shows a short looping video (an Instagram reel saved as MP4) when `video` is set,
 * otherwise the photograph. The photograph doubles as the video's poster, so a slot
 * can be switched to video by adding one path to the data.
 *
 * Videos stay muted and only play while on screen. With reduced motion requested,
 * they never autoplay and show controls instead.
 */
export function MediaFrame({ src, video, alt, width, height, loading = "lazy", fetchPriority }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      element.controls = true;
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => { element.controls = true; });
      else element.pause();
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [video]);

  if (video) {
    return (
      <video
        ref={videoRef}
        src={video}
        poster={src}
        width={width}
        height={height}
        aria-label={alt}
        muted
        loop
        playsInline
        preload="none"
      />
    );
  }

  return <img src={src} width={width} height={height} alt={alt} loading={loading} fetchPriority={fetchPriority} decoding="async" />;
}
